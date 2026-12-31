# Architecture Overview (`bts-soft`)

This document provides a comprehensive technical reference for the codebase architecture, package boundaries, design patterns, dependency graph, and Architectural Decision Records (ADRs) of the `bts-soft` NestJS monorepo.

---

## 1. Monorepo Topology & Workspace Management

`bts-soft` is structured as a `pnpm` workspace (`pnpm@10.18.1`) with TypeScript (`>= 5.9.3`), targeting Node.js `>= 20.17.0` and NestJS `>= 11.0.0`.

```text
bts-soft/
├── package.json              # Root workspace orchestration (build:all, test:*, start)
├── pnpm-workspace.yaml       # Workspace package glob definitions
├── tsconfig.base.json        # Shared TypeScript compiler baseline
├── Makefile                  # Cross-platform GNU Make targets (install, build, test, docker, clean, publish)
├── Taskfile.yml              # go-task v3 targets mirroring Makefile
├── scripts/
│   └── run-tests.mjs         # Unified unit & e2e test runner with error pinpoint reporting
├── packages/
│   ├── core/                 # @bts-soft/core (v3.5.3) - Unified meta-package
│   ├── common/               # @bts-soft/common (v1.6.6) - Shared NestJS utilities & ORM bases
│   ├── cache/                # @bts-soft/cache (v1.2.5) - Redis abstraction & health checks
│   ├── validation/           # @bts-soft/validation (v1.3.5) - DTO decorators, pipe & rate limiter
│   ├── notifications/        # @bts-soft/notifications (v2.2.4) - 13-channel BullMQ engine
│   └── upload/               # @bts-soft/upload (v1.7.3) - Standalone media & chunked upload engine
```

---

## 2. Package Dependency Graph

```text
                    +-------------------+
                    |  @bts-soft/core   |  (Pure re-export meta-package)
                    +-------------------+
                      /    |      |    \
                     /     |      |     \
                    v      v      v      v
+--------------------+ +------+ +----------+ +-----------------------+
| @bts-soft/common   | |cache | |validation| | @bts-soft/notifications|
+--------------------+ +------+ +----------+ +-----------------------+
          |                ^         ^                  ^
          | (optional)     |         | (optional)       |
          +----------------+---------+------------------+
                           |
                    +-------------------+
                    | @bts-soft/upload  |  (Standalone; excluded from core)
                    +-------------------+
```

### Dependency Invariants

1. **Acyclic Graph:** No circular dependencies exist between packages. `@bts-soft/cache` acts as the shared Redis foundation.
2. **Meta-Package Purity:** `@bts-soft/core` contains zero runtime business logic; it pins compatible versions of `common`, `cache`, `validation`, and `notifications` and re-exports their public symbols.
3. **Optional Peer Isolation:** Heavy infrastructure dependencies (such as TypeORM, Sequelize, Mongoose, or `@nestjs/graphql`) are declared as optional peer dependencies or isolated behind sub-path exports.

---

## 3. Detailed Package Architecture

### 3.1 `@bts-soft/core` (`v3.5.3`)
- **Entry Point:** `packages/core/src/index.ts`
- **Responsibility:** Single-import entry point for NestJS applications.
- **Symbol Disambiguation:** Both `@bts-soft/validation` and `@bts-soft/notifications` define `RateLimiterConfig`. `@bts-soft/core` exports `RateLimiterConfig` from `@bts-soft/validation` and re-exports `@bts-soft/notifications`'s config as `NotificationRateLimiterConfig`.

### 3.2 `@bts-soft/common` (`v1.6.6`)
- **Core & Agnostic Bases:** `AgnosticEntity`, `AgnosticResponse`, `BaseEntity`, `BaseResponse`.
- **ORM Adapters:**
  - `PrismaBase` exported from the main entry point (`@bts-soft/common` and `@bts-soft/core`).
  - `TypeOrmBaseEntity`, `SequelizeBaseEntity`, and `MongooseBaseEntity` isolated behind sub-path exports (`@bts-soft/common/typeorm`, `@bts-soft/common/sequelize`, `@bts-soft/common/mongoose`, `@bts-soft/common/prisma`).
- **Transport & Cross-Cutting Layer:**
  - Interceptors: `GeneralResponseInterceptor` (`ResponseFormatter`), `SqlInjectionInterceptor`, `RequestLoggingInterceptor`, `MainInterceptor`.
  - Filters: `RestExceptionFilter` (REST), `errorHandling.filter` (GraphQL).
  - Decorators & DTOs: `@CurrentUser()`, `@Public()`, `@SkipSqlCheck()`, `CurrentUserDto`, pagination DTOs.
  - GraphQL: `GraphqlModule`, `GraphqlBaseEntity`, `GraphqlBaseResponse`.
- **Resilience & Observability:**
  - `ResilienceModule`: `DistributedLockService`, `@DistributedLock()`, `IdempotencyInterceptor`, `@Idempotent()`.
  - `CommonLoggerService` & `RequestContext` (AsyncLocalStorage-backed correlation IDs).
  - Infrastructure modules: `ConfigModule`, `ThrottlingModule`, `TranslationModule`, `IdGenerator` (`ulid` / `uuid` / `snowflake` / `cuid`).

### 3.3 `@bts-soft/cache` (`v1.2.5`)
- **Facade Pattern:** `RedisService` provides a unified API over 15 specialized internal Redis services:
  - `core.service`, `stringRedis.service`, `hashRedis.service`, `ListORedis.service`, `sortedORedis.service`, `streamRedis.service`, `bitmapRedis.service`, `geoRedis.service`, `hyperLogLogRedis.service`, `numberRedis.service`, `pubSubRedis.service`, `lockRedis.service`, `transactionRedis.service`, `operationRedis.service`, `utilityRedis.service`.
- **Configuration & Health:** `RedisModule`, `RedisConfigService`, `createRedisClient`, `RedisServiceProvider`, `createRedisKeyvStore` *(internal)*, `RedisHealth`, `RedisObservabilityService`.

### 3.4 `@bts-soft/validation` (`v1.3.5`)
- **Composite Decorators:** 15 DTO decorators (`IdField`, `TextField`, `CapitalTextField`, `EmailField`, `PasswordField`, `PhoneField`, `UrlField`, `NationalIdField`, `NameField`, `DescriptionField`, `NumberField`, `DateField`, `BooleanField`, `UsernameField`, `EnumField`) + `LowerWords` / `CapitalizeWords`.
- **Validation Pipe:** Patches `NestValidationPipe.prototype.createExceptionFactory` for flattened `BadRequestException.message` strings (`isPatched`).
- **Rate Limiter Engine:** `RateLimiter` guard factory, `@RateLimit()` decorator, `createAlgorithm` supporting 5 algorithms (`FixedWindowCounter`, `SlidingWindowCounter`, `SlidingWindowLog`, `TokenBucket`, `LeakingBucket`), and pluggable stores (`InMemoryStore`, `RedisStore`).

### 3.5 `@bts-soft/notifications` (`v2.2.4`)
- **Registry & Factory:** `ChannelRegistry` and `NotificationChannelFactory` manage 13 `INotificationChannel` implementations:
  - Email (`MailChannel`: Nodemailer, AWS SES, Twilio Mail)
  - SMS (`SmsChannel`: Twilio, Vonage, SMSMisr)
  - Push (`FirebaseChannel`, `OneSignalChannel`, `WebPushChannel`)
  - In-App (`InAppChannel`: Pusher)
  - Chat (`TelegramChannel` + `TelegramModule`/`Service`/`Controller`, `WhatsAppChannel`, `DiscordChannel`, `TeamsChannel`, `SlackChannel`, `MessengerChannel`)
  - Webhook (`WebhookChannel` with `ssrf-validator` and `safe-agent`)
- **Queueing & Fault Tolerance:** `NotificationModule`, `NotificationService`, `NotificationProcessor`, `NotificationProcessors` (BullMQ), `CircuitBreakerService` (`RedisCircuitBreakerStore`), `DeadLetterQueueService`, `NotificationDeliveryReceiptService`, `NotificationOutboxRelay`, `NotificationLogRetentionService`.
- **Templating & Observability:** `TemplateService` (Handlebars + `LruCache` + `nestjs-i18n`), `LoggingNotificationObserver`, `NotificationMetricsObserver`.

### 3.6 `@bts-soft/upload` (`v1.7.3`)
- **Design Patterns:** Strategy (`UploadStrategy`, `DeleteStrategy`, `LocalUploadStrategy`, `LocalDeleteStrategy`), Command (`UploadCommand`, `DeleteCommand`), Factory (`UploadFactory`), and Observer (`UploadObserver`).
- **Services & Processing:** `UploadService`, `ChunkedUploadService`, `LocalChunkStorageService`, `UploadQueueService`, `UploadProcessor` (BullMQ), `CdnService` (Cloudinary), `FileValidatorService`, `InputProcessorService`, `RateLimiterService`, `UploadJobService`, `UploadWebhookController`, `UploadNotificationController`.

---

## 4. Architectural Decision Records (ADRs)

### ADR-001: Sub-Path Exports for ORM Adapters
- **Context:** Supporting Prisma, TypeORM, Sequelize, and Mongoose in `@bts-soft/common` would force every consumer to install all four ORMs if exported from the root index.
- **Decision:** Export `PrismaBase` from the root index and isolate TypeORM, Sequelize, and Mongoose behind `@bts-soft/common/typeorm`, `@bts-soft/common/sequelize`, and `@bts-soft/common/mongoose`.
- **Consequence:** Consumers only install the ORM they actually use.

### ADR-002: Exclusion of `@bts-soft/upload` from `@bts-soft/core`
- **Context:** Media upload orchestration requires `cloudinary`, `graphql-upload-minimal`, and `bullmq` upload workers.
- **Decision:** Keep `@bts-soft/upload` standalone rather than bundling it into `@bts-soft/core`.
- **Consequence:** Microservices that do not handle file uploads avoid unnecessary dependencies.
