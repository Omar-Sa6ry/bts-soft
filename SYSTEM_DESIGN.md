# System Design (`bts-soft`)

This document details the runtime architecture, request/response data flows, distributed state management, fault-tolerance mechanisms, security boundaries, and scalability characteristics of the `bts-soft` ecosystem.

---

## 1. End-to-End Request Lifecycle

Every incoming REST or GraphQL request traverses a deterministic, defense-in-depth pipeline:

```text
Client Request (HTTP REST / GraphQL)
  |
  +--> [1] RateLimiter Guard (@bts-soft/validation)
  |      - Guards execute before interceptors in NestJS
  |      - Extracts client IP (extractIp) or custom key
  |      - Evaluates quota using configured algorithm (InMemoryStore in guard;
  |        RedisStore via createAlgorithm(config, new RedisStore(redisService)))
  |      - Emits onAllowed / onLimitReached observability hooks
  |
  +--> [2] RequestLoggingInterceptor (@bts-soft/common)
  |      - Initializes AsyncLocalStorage RequestContext with correlation ID
  |      - Records start timestamp and logs incoming request metadata
  |
  +--> [3] SqlInjectionInterceptor (@bts-soft/common)
  |      - Recursively inspects body, query, and route params (or GraphQL args)
  |      - Bypassed only when @SkipSqlCheck() metadata is present
  |
  +--> [4] ValidationPipe (@bts-soft/validation)
  |      - Strips unknown properties (whitelist: true)
  |      - Transforms plain objects to DTO class instances (transform: true)
  |      - Validates composite decorators and formats structured errors
  |
  +--> [5] Domain Execution
  |      - Persistence via ORM Base (PrismaBase / TypeORM / Sequelize / Mongoose)
  |      - Caching via RedisService (@bts-soft/cache)
  |      - Concurrency control via DistributedLockService & IdempotencyInterceptor
  |      - Async side effects via NotificationService / UploadService
  |
  +--> [6] Response / Error Normalization (@bts-soft/common)
         - GeneralResponseInterceptor wraps success payloads via ResponseFormatter
         - RestExceptionFilter (REST) or errorHandling.filter (GraphQL) formats errors
```

---

## 2. Distributed Caching Architecture (`@bts-soft/cache`)

`RedisService` acts as a unified facade over 15 specialized Redis services (119 methods), allowing applications to use both simple key-value caching and advanced Redis data structures without managing raw client connections:

- **Core & Strings:** `get`, `set` (with TTL), `del`, `exists`, `expire`.
- **Data Structures:** Hashes, Lists, Sets, Sorted Sets, Streams, Bitmaps, Geospatial indexes, and HyperLogLog.
- **Coordination:** Pub/Sub messaging, distributed locks (`lockRedis.service`), and atomic transactions (`transactionRedis.service`).
- **Health & Telemetry:** `RedisHealth` provides startup `PING` verification and `check()` for Kubernetes liveness/readiness probes, while `RedisObservabilityService` tracks cache hit/miss ratios and command latency.

---

## 3. Rate Limiting Engine (`@bts-soft/validation`)

`@bts-soft/validation` implements a pluggable rate-limiting engine via `createAlgorithm`:

| Algorithm | Behavior | Best For |
| :--- | :--- | :--- |
| `FixedWindowCounter` | Counts requests in fixed time buckets. | Simple, low-overhead quotas. |
| `SlidingWindowCounter` | Smooths boundary bursts across adjacent windows. | General API protection. |
| `SlidingWindowLog` | Tracks exact timestamps per request. | Strict burst prevention. |
| `TokenBucket` | Refills tokens at a steady rate; allows controlled bursts. | Public APIs with burst tolerance. |
| `LeakingBucket` | Enforces a constant outflow rate. | Downstream service protection. |

- **Stores:** `InMemoryStore` for single-instance/testing; `RedisStore` (via `@bts-soft/cache`) for horizontally scaled clusters.

---

## 4. Asynchronous Notification Engine (`@bts-soft/notifications`)

To isolate HTTP/GraphQL request threads from external provider latency and outages, notifications flow through a multi-stage resilient pipeline:

```text
NotificationService.send(message)
  |
  +--> [1] RedisDeduplicationStore
  |      - Drops duplicate payloads within a configurable TTL window
  |
  +--> [2] RedisUserPreferenceRepository
  |      - Checks user opt-in/opt-out for (NotificationCategory, ChannelType)
  |      - Records NotificationSkipReason if opted out
  |
  +--> [3] RedisRateLimiter
  |      - Enforces per-recipient and per-channel quotas
  |
  +--> [4] BullMQ Queue (NotificationPriority + RetryPolicy)
         |
         v
  NotificationProcessor
         |
         +--> [5] TemplateService
         |      - Compiles Handlebars templates cached in LruCache
         |      - Resolves localized strings via nestjs-i18n (II18nService)
         |
         +--> [6] CircuitBreakerService (RedisCircuitBreakerStore)
         |      - CLOSED: Normal execution
         |      - OPEN: Fails fast when failure threshold is reached
         |      - HALF_OPEN: Probes provider recovery after cooldown
         |
         +--> [7] ChannelRegistry -> INotificationChannel (13 channels)
                |
                +--> Success: NotificationDeliveryReceiptService + Observers
                +--> Exhausted Retries: DeadLetterQueueService (DLQ)
```

### Transactional Outbox & Log Retention
- **`NotificationOutboxRepository` & `NotificationOutboxRelay`:** Persists notification intents alongside database transactions and relays them to BullMQ, preventing lost notifications if Redis is momentarily unreachable.
- **`NotificationLogRetentionService`:** Periodically prunes or archives historical `NotificationLog` entries.

---

## 5. Media & Chunked Upload Engine (`@bts-soft/upload`)

`@bts-soft/upload` separates validation, storage strategy, and background processing:

1. **Validation & Input Normalization:** `FileValidatorService` checks MIME types, extensions, and file sizes; `InputProcessorService` normalizes DTOs (`CreateImageDto`, `CreateVideoDto`, `CreateAudioDto`, `CreateFileDto`, `CreateModel3dDto`).
2. **Strategy & Command Execution:** `UploadCommand` / `DeleteCommand` delegate to `UploadFactory`, which selects either Cloudinary CDN (`UploadStrategy`) or local filesystem (`LocalUploadStrategy`).
3. **Chunked & Queued Uploads:** `ChunkedUploadService` and `LocalChunkStorageService` assemble resumable file chunks, while `UploadQueueService` and `UploadProcessor` (BullMQ) handle heavy background processing and emit events via `UploadObserver`.

---

## 6. Concurrency & Idempotency (`@bts-soft/common`)

- **`DistributedLockService` & `@DistributedLock()`:** Prevents race conditions across distributed workers using Redis-backed locks.
- **`IdempotencyInterceptor` & `@Idempotent()`:** Ensures mutating requests with the same idempotency key return cached results instead of executing twice.

---

## 7. Security Boundaries

1. **Input Validation:** `ValidationPipe` + 15 composite decorators enforce strict schema, type, and format boundaries.
2. **SQL Injection Defense:** `SqlInjectionInterceptor` screens all incoming payloads before controllers/resolvers execute.
3. **SSRF Prevention:** `SsrfValidator` and `SafeAgentFactory` in `@bts-soft/notifications` block private, loopback, link-local, ULA, CGNAT, and unspecified IP ranges on outbound `WebhookChannel`, `DiscordChannel`, `TeamsChannel`, and `SlackChannel` (webhook mode) requests.
4. **Rate Limiting:** Redis-backed rate limiters protect API routes, notification channels, and upload endpoints.

---

## 8. Scalability & Observability

- **Stateless Horizontal Scaling:** All shared state (caching, rate limits, circuit breakers, deduplication, BullMQ queues, distributed locks) resides in Redis.
- **Correlation & Telemetry:** `CommonLoggerService` + `RequestContext` propagate correlation IDs across async boundaries, while `RedisObservabilityService`, `LoggingNotificationObserver`, and `NotificationMetricsObserver` emit structured operational metrics.
