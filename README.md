<p align="center">
  <img src="./assets/bts-soft-banner.gif" alt="BTS Software — Enterprise NestJS Infrastructure Toolkit" width="100%" />
</p>

# BTS Software (`bts-soft`) — Enterprise NestJS Toolkit Monorepo

[![npm @bts-soft/core](https://img.shields.io/npm/v/@bts-soft/core?style=flat-square&color=CB3837&logo=npm&label=%40bts-soft%2Fcore)](https://www.npmjs.com/package/@bts-soft/core)
[![Node.js](https://img.shields.io/badge/Node.js-%3E%3D20.17.0-339933?style=flat-square&logo=node.js&logoColor=white)](https://nodejs.org)
[![NestJS](https://img.shields.io/badge/NestJS-%3E%3D11.0.0-E0234E?style=flat-square&logo=nestjs&logoColor=white)](https://nestjs.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![pnpm](https://img.shields.io/badge/pnpm-10.18.1-F69220?style=flat-square&logo=pnpm&logoColor=white)](https://pnpm.io)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=flat-square)](https://opensource.org/licenses/MIT)

**Author:** Omar Sabry — Backend Software Engineer  
**Connect:** [Portfolio](https://omarsabry.vercel.app/) | [npm | Profile](https://www.npmjs.com/~omarsabry) | [GitHub](https://github.com/Omar-Sa6ry) | [Omar Sabry | LinkedIn](https://www.linkedin.com/in/engomarsabry/)

---

## Overview

**BTS Software (`bts-soft`)** is a production-grade NestJS monorepo engineered to provide a complete, modular, and resilient backend infrastructure toolkit. It eliminates repetitive boilerplate across microservices and monolithic NestJS applications by offering six cohesive, independently versioned npm packages—including a unified meta-package (`@bts-soft/core`) for one-step installation.

### Packages in This Monorepo

| Package | Version | npm | Purpose |
| :--- | :--- | :--- | :--- |
| `@bts-soft/core` | `3.4.0` | [npm](https://www.npmjs.com/package/@bts-soft/core) | Meta-package bundling `common`, `cache`, `validation`, and `notifications` at pinned compatible versions. |
| `@bts-soft/common` | `1.6.3` | [npm](https://www.npmjs.com/package/@bts-soft/common) | Shared NestJS utilities: ORM-agnostic base entities, REST/GraphQL response formatters, SQL injection protection, logging, throttling, i18n, and resilience. |
| `@bts-soft/cache` | `1.2.3` | [npm](https://www.npmjs.com/package/@bts-soft/cache) | NestJS Redis abstraction layer with `RedisService` facade, `CacheManager` integration, health checks, and observability. |
| `@bts-soft/validation` | `1.3.3` | [npm](https://www.npmjs.com/package/@bts-soft/validation) | Composite DTO validation decorators, custom `ValidationPipe`, word transformations, and configurable rate limiting for REST and GraphQL. |
| `@bts-soft/notifications` | `2.1.9` | [npm](https://www.npmjs.com/package/@bts-soft/notifications) | Multi-channel notification engine powered by BullMQ, supporting 13 channels, circuit breakers, DLQ, outbox relay, deduplication, and i18n templates. |
| `@bts-soft/upload` | `1.7.2` | [npm](https://www.npmjs.com/package/@bts-soft/upload) | Standalone media & file upload orchestration for REST and GraphQL using Strategy, Command, and Observer patterns with Cloudinary, local storage, chunked uploads, and BullMQ. |

---

## Table of Contents

1. [Monorepo Structure and Workspace Management](#monorepo-structure-and-workspace-management)
2. [System Design and Architecture](#system-design-and-architecture)
   - [Dependency Graph](#dependency-graph)
   - [Request Lifecycle Flow](#request-lifecycle-flow)
   - [Notification Delivery Pipeline](#notification-delivery-pipeline)
   - [Media Upload Pipeline](#media-upload-pipeline)
   - [Core Architectural Principles](#core-architectural-principles)
3. [Package 1: @bts-soft/core](#package-1-bts-softcore)
4. [Package 2: @bts-soft/common](#package-2-bts-softcommon)
5. [Package 3: @bts-soft/cache](#package-3-bts-softcache)
6. [Package 4: @bts-soft/validation](#package-4-bts-softvalidation)
7. [Package 5: @bts-soft/notifications](#package-5-bts-softnotifications)
8. [Package 6: @bts-soft/upload](#package-6-bts-softupload)
9. [End-to-End Production Example](#end-to-end-production-example)
10. [Security Model](#security-model)
11. [Environment Variable Reference](#environment-variable-reference)
12. [Development, Building, and Testing](#development-building-and-testing)
13. [Frequently Asked Questions](#frequently-asked-questions)
14. [About the Author](#about-the-author)

---

## Monorepo Structure and Workspace Management

The repository is managed with **pnpm workspaces** (`pnpm@10.18.1`) and TypeScript (`>=5.9.3` across packages).

```text
bts-soft/
├── package.json              # Root workspace scripts (build:all, start)
├── packages/
│   ├── core/                 # @bts-soft/core (v3.4.0) - Unified meta-package
│   ├── common/               # @bts-soft/common (v1.6.3) - Shared NestJS utilities & ORM bases
│   ├── cache/                # @bts-soft/cache (v1.2.3) - Redis abstraction & health checks
│   ├── validation/           # @bts-soft/validation (v1.3.3) - DTO decorators, pipe & rate limiter
│   ├── notifications/        # @bts-soft/notifications (v2.1.9) - 13-channel BullMQ engine
│   └── upload/               # @bts-soft/upload (v1.7.2) - Standalone media/chunked upload engine
```

### Root Workspace Commands

```bash
# Install all workspace dependencies
pnpm install

# Build all packages in topological order
pnpm run build:all
```

---

## System Design and Architecture

`bts-soft` is architected as a layered, domain-isolated infrastructure suite. Each package has a single, well-defined responsibility and communicates through clean interfaces and NestJS dependency injection.

### Dependency Graph

```text
                    +-------------------+
                    |  @bts-soft/core   |  (Meta-package: re-exports 4 packages)
                    +-------------------+
                      /    |      |    \
                     /     |      |     \
                    v      v      v      v
+--------------------+ +------+ +----------+ +-----------------------+
| @bts-soft/common   | |cache | |validation| | @bts-soft/notifications|
+--------------------+ +------+ +----------+ +-----------------------+
                           ^         ^                  ^
                           |         | (optional)       |
                           +---------+------------------+
                           |
                    +-------------------+
                    | @bts-soft/upload  |  (Standalone: not in @bts-soft/core)
                    +-------------------+
```

### Request Lifecycle Flow

Every incoming REST or GraphQL request traverses a predictable, defense-in-depth pipeline:

```text
Incoming Request (HTTP / GraphQL)
  |
  +--> [1] RequestLoggingInterceptor (@bts-soft/common)
  |      - Initializes RequestContext with correlation ID
  |      - Records request start timestamp
  |
  +--> [2] SqlInjectionInterceptor (@bts-soft/common)
  |      - Inspects body, query, and params for SQL injection patterns
  |      - Skipped if route is decorated with @SkipSqlCheck()
  |
  +--> [3] RateLimiterGuard (@bts-soft/validation + @bts-soft/cache)
  |      - Evaluates sliding/fixed window limits in Redis
  |      - Emits observability hooks on allow/block
  |
  +--> [4] ValidationPipe (@bts-soft/validation)
  |      - Whitelists, transforms, and validates DTOs
  |      - Formats structured validation errors
  |
  +--> [5] Controller / Resolver -> Domain Service
  |      - Reads/writes via ORM Base (PrismaBase / TypeORM / Sequelize / Mongoose)
  |      - Caches hot data via RedisService (@bts-soft/cache)
  |      - Dispatches async events via NotificationService (@bts-soft/notifications)
  |      - Handles media uploads via UploadService (@bts-soft/upload)
  |
  +--> [6] GeneralResponseInterceptor (@bts-soft/common)
         OR RestExceptionFilter / errorHandling.filter
         - Wraps output in standardized ResponseFormatter envelope
```

### Notification Delivery Pipeline

The notification engine decouples request handling from external provider latency and failures:

```text
NotificationService.send()
  |
  +--> RedisDeduplicationStore (prevents duplicate sends within TTL window)
  +--> RedisUserPreferenceRepository (checks user opt-in/opt-out per category)
  +--> RedisRateLimiter (enforces per-recipient / per-channel quotas)
  |
  +--> BullMQ Queue (NotificationPriority + RetryPolicy)
         |
         v
  NotificationProcessor
         |
         +--> TemplateService (Handlebars + LRUCache + nestjs-i18n)
         +--> CircuitBreakerService (RedisCircuitBreakerStore: CLOSED / OPEN / HALF_OPEN)
         +--> ChannelRegistry -> INotificationChannel (13 channels)
                |
                +--> Success: NotificationDeliveryReceiptService + Observers
                +--> Failure: Retry with backoff -> DeadLetterQueueService (DLQ)
```

### Media Upload Pipeline

`@bts-soft/upload` uses **Strategy**, **Command**, and **Observer** patterns to orchestrate synchronous and chunked asynchronous uploads:

```text
Upload Request (REST Multipart / GraphQL Upload)
  |
  +--> FileValidatorService (MIME type, size, extension checks)
  +--> InputProcessorService (normalizes image, video, audio, file, 3D model DTOs)
  +--> RateLimiterService (upload quota enforcement)
  |
  +--> UploadCommand / DeleteCommand
         |
         +--> UploadFactory -> Strategy (Cloudinary CDN or Local Storage)
         +--> ChunkedUploadService + LocalChunkStorageService (resumable chunks)
         +--> UploadQueueService -> BullMQ -> UploadProcessor (background processing)
         +--> UploadObserver (lifecycle events & webhooks)
```

### Core Architectural Principles

1. **Transport Agnosticism (REST + GraphQL):** Validation decorators, rate limiters, exception filters, response formatters, and upload handlers operate seamlessly across Express/REST and Apollo/GraphQL.
2. **ORM Agnosticism:** `@bts-soft/common` provides `AgnosticEntity` and `AgnosticResponse` alongside dedicated adapters for Prisma, TypeORM, Sequelize, and Mongoose isolated behind sub-path exports.
3. **Resilience by Default:** Critical paths are protected by circuit breakers, exponential-backoff retries, dead-letter queues (DLQ), transactional outbox relays, and Redis-backed deduplication.
4. **Observability First:** Structured request-context logging (`LoggerService`, `RequestContext`), Redis observability hooks (`RedisObservabilityService`), and notification/upload lifecycle observers are built in.

---

## Package 1: @bts-soft/core

`@bts-soft/core` (`v3.4.0`) is the recommended entry point for most NestJS applications. It re-exports all public symbols from `@bts-soft/common`, `@bts-soft/cache`, `@bts-soft/validation`, and `@bts-soft/notifications` at pinned, integration-tested versions.

### Installation

```bash
npm install @bts-soft/core @nestjs/common @nestjs/core
```

### Symbol Disambiguation

Both `@bts-soft/validation` and `@bts-soft/notifications` export a `RateLimiterConfig` type. `@bts-soft/core` disambiguates them cleanly:

```typescript
import {
  RateLimiterConfig, // From @bts-soft/validation
  NotificationRateLimiterConfig, // Type alias for RateLimiterConfig from @bts-soft/notifications
} from '@bts-soft/core';
```

---

## Package 2: @bts-soft/common

`@bts-soft/common` (`v1.6.3`) is the standard library for BTS Soft NestJS applications.

### Agnostic Bases and ORM Adapters

- **Agnostic Bases:** `AgnosticEntity`, `AgnosticResponse`, `BaseEntity`, `BaseResponse`.
- **Prisma:** `PrismaBase` is exported directly from `@bts-soft/common` (and `@bts-soft/core`).
- **Sub-Path ORM Exports:** Heavy ORM peer dependencies are isolated behind sub-path exports so you only install what you use:
  - `@bts-soft/common/typeorm`
  - `@bts-soft/common/sequelize`
  - `@bts-soft/common/mongoose`
  - `@bts-soft/common/prisma`

### Interceptors and Exception Filters

| Component | Type | Purpose |
| :--- | :--- | :--- |
| `GeneralResponseInterceptor` | Interceptor | Wraps controller return values in a standardized `ResponseFormatter` envelope. |
| `SqlInjectionInterceptor` | Interceptor | Inspects incoming request body, query, and params for SQL injection patterns. |
| `RequestLoggingInterceptor` | Interceptor | Logs incoming requests, HTTP methods, paths, and execution duration using `RequestContext`. |
| `MainInterceptor` | Interceptor | Composite interceptor combining core request/response handling. |
| `RestExceptionFilter` | Filter | Global REST exception filter formatting `HttpException` and unexpected errors into JSON envelopes. |
| `errorHandling.filter` | Filter | GraphQL-specific exception filter for Apollo/GraphQL resolvers. |

### Decorators, DTOs, and Infrastructure Modules

- **Decorators:** `@CurrentUser()`, `@Public()`, `@SkipSqlCheck()`
- **DTOs:** `CurrentUserDto`, pagination DTOs (`dtos/pagination`)
- **GraphQL:** `GraphqlModule`, `GraphqlBaseEntity`, `GraphqlBaseResponse`
- **Modules:** `ConfigModule`, `ThrottlingModule`, `TranslationModule`, `resilience`
- **Logging:** `LoggerService`, `RequestContext`
- **Utilities:** `id-generator` (ULID), `displayConsoles`

---

## Package 3: @bts-soft/cache

`@bts-soft/cache` (`v1.2.3`) is a NestJS Redis abstraction layer built on `redis`, `cache-manager`, and `cache-manager-ioredis`.

### Key Exports

- **`RedisModule`**: Configures and exports the Redis client, `CacheManager` integration, and `RedisService`.
- **`RedisService`**: High-level facade for `get`, `set` (with TTL), `del`, `exists`, `expire`, JSON serialization, pattern invalidation, and atomic counters.
- **`RedisConfigService` & `RedisClientFactory` & `RedisServiceProvider`**: Centralized configuration and connection lifecycle management.
- **`RedisHealthIndicator`** (`redis.health`): NestJS health check integration for Kubernetes liveness/readiness probes.
- **`RedisObservabilityService`**: Metrics and observability hooks for cache hits, misses, errors, and latency.

```typescript
import { Injectable } from '@nestjs/common';
import { RedisService } from '@bts-soft/cache';

@Injectable()
export class SessionCacheService {
  constructor(private readonly redis: RedisService) {}

  async saveSession(sessionId: string, payload: Record<string, unknown>) {
    await this.redis.set(`session:${sessionId}`, JSON.stringify(payload), 3600);
  }
}
```

---

## Package 4: @bts-soft/validation

`@bts-soft/validation` (`v1.3.3`) provides DTO validation, data transformation, custom `ValidationPipe` error formatting, and configurable rate limiting.

### Composite DTO Validation Decorators (15 Decorators)

| Decorator | Purpose |
| :--- | :--- |
| `IdValidate` | Validates entity/resource identifiers (UUID, ULID, or numeric IDs). |
| `TextField` | General-purpose text validation with length and trimming rules. |
| `CapitalField` | Validates and transforms text to capitalized format. |
| `EmailField` | Validates email format and normalizes casing/whitespace. |
| `PasswordField` | Enforces strong password complexity rules. |
| `PhoneField` | Validates international phone numbers using `libphonenumber-js`. |
| `UrlField` | Validates well-formed HTTP/HTTPS URLs. |
| `NationalIdField` | Validates national identification number formats. |
| `NameField` | Validates person/entity names with safe character rules. |
| `DescriptionField` | Validates longer descriptive text blocks. |
| `NumberField` | Validates numeric values, ranges, and type coercion. |
| `DateField` | Validates and transforms date inputs. |
| `BooleanField` | Validates and transforms boolean inputs. |
| `UsernameField` | Validates usernames (allowed characters, length). |
| `EnumField` | Validates values against a TypeScript enum. |

Plus `WordsTransform` for string normalization, custom `ValidationPipe`, and `RateLimiterGuard` with `RateLimiterConfig`.

---

## Package 5: @bts-soft/notifications

`@bts-soft/notifications` (`v2.1.9`) is an enterprise-grade, multi-channel notification engine powered by BullMQ.

### Supported Channels (13 Channels)

| Category | Channel | Supported Providers / Integrations |
| :--- | :--- | :--- |
| **Email** | `MailChannel` | `NodemailerProvider` (SMTP), `SesMailProvider` (`@aws-sdk/client-ses`), `TwilioMailProvider` |
| **SMS** | `SmsChannel` | `TwilioSmsProvider`, `VonageSmsProvider`, `SmsMisrProvider` |
| **Push** | `FirebaseChannel` | Firebase Cloud Messaging (`firebase-admin`) |
| **Push** | `OneSignalChannel` | OneSignal (`@onesignal/node-onesignal`) |
| **Push** | `WebPushChannel` | Web Push VAPID (`web-push`) |
| **In-App** | `InAppChannel` | `PusherInAppProvider` (`pusher`) |
| **Chat** | `TelegramChannel` | Telegram Bot API + `TelegramModule`, `TelegramService`, `TelegramController` |
| **Chat** | `WhatsAppChannel` | WhatsApp Business API |
| **Chat** | `DiscordChannel` | Discord Webhooks / Bot |
| **Chat** | `TeamsChannel` | Microsoft Teams Webhooks |
| **Chat** | `SlackChannel` | Slack Webhooks / API |
| **Chat** | `MessengerChannel` | Facebook Messenger |
| **Webhook** | `WebhookChannel` | Custom HTTP Webhooks with SSRF protection |

### Reliability, Security & Observability

- **Queueing:** `NotificationModule`, `NotificationService`, `NotificationProcessor`, `NotificationProcessors` (`@nestjs/bullmq`).
- **Circuit Breaker:** `CircuitBreakerService` + `RedisCircuitBreakerStore`.
- **DLQ & DLR:** `DeadLetterQueueService` + `NotificationDeliveryReceiptService`.
- **Outbox & Retention:** `NotificationOutboxRelay`, `NotificationOutboxRepository`, `NotificationLogRetentionService`.
- **Deduplication & Preferences:** `RedisDeduplicationStore`, `RedisUserPreferenceRepository`, `RedisRateLimiter`.
- **Templates & i18n:** `TemplateService` (Handlebars + `LRUCache` + `nestjs-i18n`).
- **SSRF Protection:** `ssrf-validator`, `safe-agent`.
- **Observers:** `LoggingNotificationObserver`, `NotificationMetricsObserver`.

---

## Package 6: @bts-soft/upload

`@bts-soft/upload` (`v1.7.2`) is a standalone NestJS + GraphQL media and file upload orchestration package built with **Strategy**, **Command**, and **Observer** patterns.

### Installation

```bash
npm install @bts-soft/upload @nestjs/common @nestjs/core
```

### Key Features and Exports

- **Commands:** `UploadCommand`, `DeleteCommand` (`IUploadCommand`).
- **DTOs:** `CreateImageDto`, `CreateVideoDto`, `CreateAudioDto`, `CreateFileDto`, `CreateModel3dDto`, `UploadResult`, `UploadJobDto`.
- **Strategies:** `UploadStrategy`, `DeleteStrategy`, `LocalUploadStrategy`, `LocalDeleteStrategy` (Cloudinary CDN and local filesystem).
- **Chunked & Queued Uploads:** `ChunkedUploadService`, `LocalChunkStorageService`, `UploadQueueService`, `UploadProcessor` (`@nestjs/bullmq`).
- **Services & Validation:** `UploadService`, `CdnService`, `UploadJobService`, `FileValidatorService`, `InputProcessorService`, `RateLimiterService`.
- **Controllers & GraphQL:** `UploadWebhookController`, `UploadNotificationController`, `main.graphql`.
- **Observer:** `UploadObserver` (`IUploadObserver`).

---

## End-to-End Production Example

```typescript
// main.ts
import { NestFactory } from '@nestjs/core';
import {
  ValidationPipe,
  RestExceptionFilter,
  GeneralResponseInterceptor,
  SqlInjectionInterceptor,
  RequestLoggingInterceptor,
  LoggerService,
} from '@bts-soft/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { bufferLogs: true });
  const logger = app.get(LoggerService);
  app.useLogger(logger);

  app.useGlobalPipes(new ValidationPipe());
  app.useGlobalFilters(new RestExceptionFilter());
  app.useGlobalInterceptors(
    new RequestLoggingInterceptor(),
    new SqlInjectionInterceptor(),
    new GeneralResponseInterceptor(),
  );

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
```

---

## Security Model

1. **Input Validation:** Strict `class-validator` rules and `ValidationPipe` whitelist/forbidNonWhitelisted enforcement.
2. **SQL Injection Screening:** `SqlInjectionInterceptor` inspects incoming REST/GraphQL inputs, with explicit opt-out via `@SkipSqlCheck()`.
3. **SSRF Prevention:** `ssrf-validator` and `safe-agent` block private/loopback/link-local IP ranges on outbound webhook notifications.
4. **Rate Limiting:** Configurable per-route, per-upload, and per-notification-channel rate limiting backed by Redis.
5. **File Upload Validation:** `FileValidatorService` enforces MIME types, file extensions, and size limits before storage or CDN upload.

---

## Environment Variable Reference

| Variable | Package | Description |
| :--- | :--- | :--- |
| `REDIS_HOST` | `cache` / `notifications` / `upload` | Redis server hostname (default: `localhost`). |
| `REDIS_PORT` | `cache` / `notifications` / `upload` | Redis server port (default: `6379`). |
| `REDIS_PASSWORD` | `cache` / `notifications` / `upload` | Redis authentication password (optional). |
| `MAIL_HOST` / `MAIL_PORT` | `notifications` | SMTP server host and port for Nodemailer. |
| `MAIL_USER` / `MAIL_PASS` | `notifications` | SMTP credentials. |
| `TWILIO_ACCOUNT_SID` / `TWILIO_AUTH_TOKEN` | `notifications` | Twilio credentials for SMS/Mail. |
| `TELEGRAM_BOT_TOKEN` | `notifications` | Telegram Bot API token. |
| `FIREBASE_PROJECT_ID` | `notifications` | Firebase project ID for FCM push notifications. |
| `CLOUDINARY_CLOUD_NAME` / `API_KEY` / `API_SECRET` | `upload` | Cloudinary CDN credentials. |
| `NODE_ENV` | `common` | Runtime environment (`development`, `production`, `test`). |

---

## Development, Building, and Testing

```bash
# Build all packages in the monorepo
pnpm run build:all

# Run unit tests for a specific package
pnpm --filter @bts-soft/validation test
pnpm --filter @bts-soft/cache test
pnpm --filter @bts-soft/notifications test
pnpm --filter @bts-soft/upload test
```

---

## Frequently Asked Questions

**1. Should I install `@bts-soft/core` or individual packages?**  
Install `@bts-soft/core` if you want the full NestJS infrastructure suite (`common`, `cache`, `validation`, `notifications`) with pinned compatible versions. Install individual packages if you only need one specific capability, and install `@bts-soft/upload` separately when you need media/chunked uploads.

**2. Can I use this toolkit with GraphQL instead of REST?**  
Yes. `@bts-soft/validation`, `@bts-soft/common`, and `@bts-soft/upload` all support both REST and GraphQL out of the box.

**3. Do I need to install TypeORM, Sequelize, and Mongoose if I only use Prisma?**  
No. `@bts-soft/common` isolates TypeORM, Sequelize, and Mongoose behind optional peer dependencies and sub-path exports (`@bts-soft/common/typeorm`, `@bts-soft/common/sequelize`, `@bts-soft/common/mongoose`).

---

## About the Author

**Omar Sabry** is a Back-End Engineer specializing in scalable NestJS, Node.js, TypeScript, distributed systems, Redis, message queues (BullMQ), and clean architecture. He designed and maintains the `bts-soft` ecosystem to standardize production-grade backend infrastructure across teams and services.

- **Portfolio:** [https://omarsabry.vercel.app/](https://omarsabry.vercel.app/)
- **npm:** [npm | Profile](https://www.npmjs.com/~omarsabry)
- **GitHub:** [https://github.com/Omar-Sa6ry](https://github.com/Omar-Sa6ry)
- **LinkedIn:** [Omar Sabry | LinkedIn](https://www.linkedin.com/in/engomarsabry/)

Licensed under the [MIT License](https://opensource.org/licenses/MIT).
