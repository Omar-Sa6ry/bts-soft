# @bts-soft/core

[![npm version](https://img.shields.io/npm/v/@bts-soft/core?style=flat-square&color=CB3837&logo=npm)](https://www.npmjs.com/package/@bts-soft/core)
[![npm downloads](https://img.shields.io/npm/dm/@bts-soft/core?style=flat-square&color=CB3837&logo=npm)](https://www.npmjs.com/package/@bts-soft/core)
[![Node.js](https://img.shields.io/badge/Node.js-%3E%3D20.17.0-339933?style=flat-square&logo=node.js&logoColor=white)](https://nodejs.org)
[![NestJS](https://img.shields.io/badge/NestJS-%3E%3D11.0.0-E0234E?style=flat-square&logo=nestjs&logoColor=white)](https://nestjs.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=flat-square)](https://opensource.org/licenses/MIT)

**Author:** Omar Sabry â€” Backend Software Engineer  
**Connect:** [Portfolio](https://omarsabry.vercel.app/) | [npm | Profile](https://www.npmjs.com/~omarsabry) | [GitHub](https://github.com/Omar-Sa6ry) | [Omar Sabry | LinkedIn](https://www.linkedin.com/in/engomarsabry/)

---

## Overview

`@bts-soft/core` (`v3.4.4`) is the unified meta-package for the BTS Soft NestJS infrastructure ecosystem. It consolidates four core, production-tested packages into a single installation and a single import entry point, eliminating version drift, peer-dependency conflicts, and repetitive boilerplate across microservices and monorepos.

Installing `@bts-soft/core` gives you immediate, typed access to:

| Package                                                                          | Version | Purpose                                                                                                                                                     |
| :------------------------------------------------------------------------------- | :------ | :---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [@bts-soft/validation](https://www.npmjs.com/package/@bts-soft/validation)       | `1.3.3` | Composite DTO validation decorators, custom `ValidationPipe`, word transformations, and configurable rate limiting for REST and GraphQL.                    |
| [@bts-soft/cache](https://www.npmjs.com/package/@bts-soft/cache)                 | `1.2.3` | NestJS Redis abstraction layer with `RedisService` facade, `CacheManager` integration, health checks, and observability.                                    |
| [@bts-soft/notifications](https://www.npmjs.com/package/@bts-soft/notifications) | `2.2.0` | Multi-channel notification engine powered by BullMQ, supporting 13 channels, circuit breakers, DLQ, outbox relay, deduplication, and i18n templates.        |
| [@bts-soft/common](https://www.npmjs.com/package/@bts-soft/common)               | `1.6.3` | Shared NestJS utilities: ORM-agnostic base entities, REST/GraphQL response formatters, SQL injection protection, logging, throttling, i18n, and resilience. |

> **Note:** `@bts-soft/upload` is maintained as a standalone package and is intentionally excluded from `@bts-soft/core` so applications that do not require media/chunked upload pipelines remain lightweight.

---

## Table of Contents

1. [Why a Meta-Package](#why-a-meta-package)
2. [Installation and Requirements](#installation-and-requirements)
3. [System Design and Architecture](#system-design-and-architecture)
   - [High-Level Architecture](#high-level-architecture)
   - [Request Lifecycle Flow](#request-lifecycle-flow)
   - [Notification Delivery Pipeline](#notification-delivery-pipeline)
   - [Core Design Principles](#core-design-principles)
   - [Symbol Disambiguation](#symbol-disambiguation)
4. [Package 1: @bts-soft/notifications](#package-1-bts-softnotifications)
   - [Supported Channels and Providers](#supported-channels-and-providers)
   - [Module Setup and Queue Processing](#module-setup-and-queue-processing)
   - [Channel Registry and Factory](#channel-registry-and-factory)
   - [Templating and Internationalization](#templating-and-internationalization)
   - [Circuit Breaker and Fault Tolerance](#circuit-breaker-and-fault-tolerance)
   - [Dead-Letter Queue and Delivery Receipts](#dead-letter-queue-and-delivery-receipts)
   - [Transactional Outbox and Log Retention](#transactional-outbox-and-log-retention)
   - [Deduplication, Rate Limiting, and User Preferences](#deduplication-rate-limiting-and-user-preferences)
   - [Telegram Bot Integration](#telegram-bot-integration)
   - [SSRF Protection](#ssrf-protection)
   - [Lifecycle Observers](#lifecycle-observers)
5. [Package 2: @bts-soft/cache](#package-2-bts-softcache)
   - [Module Registration](#module-registration)
   - [RedisService Facade](#redisservice-facade)
   - [Configuration and Client Factory](#configuration-and-client-factory)
   - [Health Checks](#health-checks)
   - [Observability and Metrics](#observability-and-metrics)
6. [Package 3: @bts-soft/validation](#package-3-bts-softvalidation)
   - [Custom ValidationPipe](#custom-validationpipe)
   - [Composite DTO Validation Decorators](#composite-dto-validation-decorators)
   - [String & Word Transformations](#string--word-transformations)
   - [Rate Limiter Guard](#rate-limiter-guard)
   - [REST and GraphQL DTO Examples](#rest-and-graphql-dto-examples)
7. [Package 4: @bts-soft/common](#package-4-bts-softcommon)
   - [Agnostic Bases and ORM Adapters](#agnostic-bases-and-orm-adapters)
   - [Interceptors](#interceptors)
   - [Exception Filters](#exception-filters)
   - [Decorators and DTOs](#decorators-and-dtos)
   - [GraphQL Support](#graphql-support)
   - [Infrastructure Modules](#infrastructure-modules)
   - [Logging and Request Context](#logging-and-request-context)
   - [Utilities](#utilities)
8. [End-to-End Production Example](#end-to-end-production-example)
9. [Security Model](#security-model)
10. [Environment Variable Reference](#environment-variable-reference)
11. [Frequently Asked Questions](#frequently-asked-questions)
12. [Author and Links](#author-and-links)

---

## Why a Meta-Package

In a multi-service NestJS architecture, every backend service typically requires the same foundational building blocks:

- Standardized DTO validation and rate limiting
- Distributed caching and health checks
- Asynchronous multi-channel notifications
- Unified response envelopes, exception filters, SQL injection guards, and ORM base entities

Without a unified meta-package, teams end up manually aligning versions across multiple repositories, discovering peer-dependency conflicts at runtime, and duplicating boilerplate setup code. `@bts-soft/core` solves this by:

1. **Pinning Compatible Versions:** All four sub-packages are pinned at versions that are built and tested together.
2. **Single Entry Point:** Every public symbol from `@bts-soft/validation`, `@bts-soft/cache`, `@bts-soft/notifications`, and `@bts-soft/common` is re-exported from `@bts-soft/core`.
3. **Symbol Disambiguation:** Where sub-packages share type names (such as `RateLimiterConfig`), `@bts-soft/core` explicitly disambiguates them at the top level.
4. **Simplified Dependency Audits:** Consuming one meta-package simplifies SBOM generation, security scanning, and CI/CD caching.

---

## Installation and Requirements

### Minimum Runtime Requirements

| Requirement                               | Version      |
| :---------------------------------------- | :----------- |
| Node.js                                   | `>= 20.17.0` |
| npm                                       | `>= 10.0.0`  |
| NestJS (`@nestjs/common`, `@nestjs/core`) | `>= 11.0.0`  |

### Install

```bash
npm install @bts-soft/core
```

Ensure the required NestJS peer dependencies are installed in your host application:

```bash
npm install @nestjs/common @nestjs/core
```

### Quickstart

```typescript
import { Module } from "@nestjs/common";
import {
  ConfigModule,
  RedisModule,
  ThrottlingModule,
  GraphqlModule,
  NotificationModule,
  TranslationModule,
} from "@bts-soft/core";

@Module({
  imports: [
    ConfigModule,
    RedisModule,
    ThrottlingModule,
    TranslationModule,
    GraphqlModule.forRoot({ autoSchemaFile: true }),
    NotificationModule,
  ],
})
export class AppModule {}
```

---

## System Design and Architecture

`@bts-soft/core` is designed around a layered, modular architecture that separates transport concerns (REST and GraphQL), cross-cutting infrastructure (logging, caching, security, rate limiting), and domain execution (notifications, persistence).

### High-Level Architecture

```text
+-----------------------------------------------------------------------+
|                         Host NestJS Application                       |
+-----------------------------------------------------------------------+
                                    |
                                    v
+-----------------------------------------------------------------------+
|                           @bts-soft/core                              |
|  Unified Re-Export Layer + Symbol Disambiguation                      |
+-----------------------------------------------------------------------+
       |                    |                    |                |
       v                    v                    v                v
+--------------+    +---------------+    +---------------+    +---------+
| @bts-soft/   |    | @bts-soft/    |    | @bts-soft/    |    | @bts-   |
| common       |    | validation    |    | cache         |    | soft/   |
|              |    |               |    |               |    | notif.  |
| - Filters    |    | - DTO         |    | - RedisModule |    | - BullMQ|
| - Intercep.  |    |   Decorators  |    | - RedisService|    | - 13    |
| - ORM Bases  |    | - Custom Pipe |    | - HealthCheck |    |   Chan. |
| - GraphQL    |    | - RateLimiter |    | - Observabil. |    | - CB/DLQ|
| - Logger/i18n|    |   Guard       |    | - CacheMgr    |    | - Outbox|
+--------------+    +---------------+    +---------------+    +---------+
       |                    |                    |                |
       +--------------------+--------------------+----------------+
                                    |
                                    v
+-----------------------------------------------------------------------+
|                   External Infrastructure Layer                       |
|   Redis (Cache / Rate Limit / BullMQ / Circuit Breaker / Dedup)       |
|   Databases (Prisma / TypeORM / Sequelize / Mongoose)                 |
|   Providers (SES, Nodemailer, Twilio, Firebase, Telegram, Slack, etc.)|
+-----------------------------------------------------------------------+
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
  |      - Reads/writes via ORM Base (PrismaBase / TypeORM / etc.)
  |      - Caches hot data via RedisService (@bts-soft/cache)
  |      - Dispatches async events via NotificationService (@bts-soft/notifications)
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

### Core Design Principles

1. **Transport Agnosticism (REST + GraphQL):**
   Validation decorators, rate limiters, exception filters, and response formatters are built to operate seamlessly across both Express/REST controllers and Apollo/GraphQL resolvers.
2. **ORM Agnosticism:**
   `@bts-soft/common` provides `AgnosticEntity` and `AgnosticResponse` alongside dedicated adapters for Prisma, TypeORM, Sequelize, and Mongoose. Heavy ORM peer dependencies are isolated behind sub-path exports so you only load what you use.
3. **Resilience by Default:**
   Critical pathsâ€”especially external notification deliveryâ€”are protected by circuit breakers, exponential-backoff retries, dead-letter queues (DLQ), transactional outbox relays, and Redis-backed deduplication.
4. **Observability First:**
   Structured request-context logging (`LoggerService`, `RequestContext`), Redis observability hooks (`RedisObservabilityService`), and notification lifecycle observers (`LoggingNotificationObserver`, `NotificationMetricsObserver`) are built in.

### Symbol Disambiguation

Both `@bts-soft/validation` and `@bts-soft/notifications` define a `RateLimiterConfig` type. `@bts-soft/core` resolves this cleanly:

```typescript
import {
  RateLimiterConfig, // From @bts-soft/validation
  NotificationRateLimiterConfig, // Type alias for RateLimiterConfig from @bts-soft/notifications
} from "@bts-soft/core";
```

---

## Package 1: @bts-soft/notifications

`@bts-soft/notifications` (`v2.2.0`) is an enterprise-grade, multi-channel notification engine built on BullMQ, supporting synchronous and queued asynchronous delivery, templates, i18n, and full fault tolerance.

### Supported Channels and Providers

`@bts-soft/notifications` supports **13 channels** out of the box:

| Category    | Channel            | Supported Providers / Integrations                                                                     |
| :---------- | :----------------- | :----------------------------------------------------------------------------------------------------- |
| **Email**   | `MailChannel`      | `NodemailerProvider` (SMTP), `SesMailProvider` (`@aws-sdk/client-ses`), `TwilioMailProvider`           |
| **SMS**     | `SmsChannel`       | `TwilioSmsProvider`, `VonageSmsProvider`, `SmsMisrProvider`                                            |
| **Push**    | `FirebaseChannel`  | Firebase Cloud Messaging (`firebase-admin`)                                                            |
| **Push**    | `OneSignalChannel` | OneSignal (`@onesignal/node-onesignal`)                                                                |
| **Push**    | `WebPushChannel`   | Web Push VAPID (`web-push`)                                                                            |
| **In-App**  | `InAppChannel`     | `PusherInAppProvider` (`pusher`)                                                                       |
| **Chat**    | `TelegramChannel`  | Telegram Bot API (`node-telegram-bot-api`) + `TelegramModule`, `TelegramService`, `TelegramController` |
| **Chat**    | `WhatsAppChannel`  | WhatsApp Business API                                                                                  |
| **Chat**    | `DiscordChannel`   | Discord Webhooks / Bot                                                                                 |
| **Chat**    | `TeamsChannel`     | Microsoft Teams Webhooks                                                                               |
| **Chat**    | `SlackChannel`     | Slack Webhooks / API                                                                                   |
| **Chat**    | `MessengerChannel` | Facebook Messenger                                                                                     |
| **Webhook** | `WebhookChannel`   | Custom HTTP Webhooks with SSRF protection                                                              |

### Module Setup and Queue Processing

`NotificationModule` wires up `NotificationService`, `NotificationProcessor`, and `NotificationProcessors` with `@nestjs/bullmq` and `bullmq`:

```typescript
import { Injectable } from "@nestjs/common";
import {
  NotificationService,
  ChannelType,
  NotificationPriority,
} from "@bts-soft/core";

@Injectable()
export class OrderNotificationService {
  constructor(private readonly notifications: NotificationService) {}

  async sendOrderConfirmation(email: string, orderId: string, total: number) {
    return this.notifications.send({
      channel: ChannelType.EMAIL,
      recipient: email,
      subject: `Order #${orderId} Confirmed`,
      template: "order-confirmation",
      context: { orderId, total },
      priority: NotificationPriority.HIGH,
    });
  }
}
```

### Channel Registry and Factory

- **`ChannelRegistry`**: Central registry mapping `ChannelType` enums to active `INotificationChannel` instances.
- **`NotificationChannelFactory`**: Instantiates and configures channels dynamically based on environment/module configuration.

### Templating and Internationalization

- **`TemplateService`**: Compiles Handlebars templates (`handlebars`) and caches compiled templates in an internal `LRUCache` for high-throughput rendering.
- **`II18nService` / `nestjs-i18n`**: Resolves localized subjects and body content based on recipient locale.

### Circuit Breaker and Fault Tolerance

`CircuitBreakerService` backed by `RedisCircuitBreakerStore` (`ICircuitBreakerStore`) protects external providers from cascading failures:

- **CLOSED:** Requests flow normally. Failures are counted.
- **OPEN:** Once the failure threshold is reached, requests fail fast without calling the external provider.
- **HALF_OPEN:** After a cooldown window, a limited number of probe requests test whether the provider has recovered.

### Dead-Letter Queue and Delivery Receipts

- **`DeadLetterQueueService` (DLQ):** Captures notifications that exhaust all `RetryPolicy` attempts, preserving payload, error metadata, and timestamps for inspection or replay.
- **`NotificationDeliveryReceiptService` (DLR):** Tracks provider delivery confirmations and status transitions (`NotificationStatus`).

### Transactional Outbox and Log Retention

- **`NotificationOutboxRelay` & `NotificationOutboxRepository`:** Implements the transactional outbox pattern so notifications are never lost if a database transaction commits but Redis/BullMQ is momentarily unreachable.
- **`NotificationLogRetentionService`:** Periodically prunes or archives historical `NotificationLog` records according to retention policies.

### Deduplication, Rate Limiting, and User Preferences

- **`RedisDeduplicationStore` (`IDeduplicationStore`):** Prevents duplicate notifications (e.g., double-click or retry storms) within a configurable TTL window.
- **`RedisRateLimiter` (`IRateLimiter`, `NotificationRateLimiterConfig`):** Throttles outbound notifications per recipient or channel.
- **`RedisUserPreferenceRepository` (`IUserPreferenceRepository`):** Checks user opt-in/opt-out preferences per `NotificationCategory` and `ChannelType`, recording `NotificationSkipReason` when skipped.

### Telegram Bot Integration

For applications using Telegram, `@bts-soft/notifications` (re-exported via `@bts-soft/core`) includes:

- `TelegramModule`
- `TelegramService`
- `TelegramController` (webhook endpoint)
- `TelegramWebhookDto`
- `ITelegramUserRepository`

### SSRF Protection

Outbound webhook notifications (`WebhookChannel`) are guarded by:

- **`ssrf-validator`**: Validates target URLs against private, loopback, and link-local IP ranges.
- **`safe-agent`**: Enforces safe HTTP/HTTPS agent resolution to prevent DNS rebinding and Server-Side Request Forgery.

### Lifecycle Observers

- **`LoggingNotificationObserver`**: Logs dispatch attempts, successes, skips, and failures.
- **`NotificationMetricsObserver`**: Collects counters and latency metrics for monitoring dashboards.

---

## Package 2: @bts-soft/cache

`@bts-soft/cache` (`v1.2.3`) is a NestJS Redis abstraction layer built on top of `redis`, `cache-manager`, and `cache-manager-ioredis`.

### Module Registration

Register `RedisModule` in your root `AppModule` to make `RedisService`, `RedisHealthIndicator`, and `RedisObservabilityService` available across your application:

```typescript
import { Module } from "@nestjs/common";
import { RedisModule } from "@bts-soft/core";

@Module({
  imports: [RedisModule],
})
export class AppModule {}
```

### RedisService Facade

`RedisService` provides a clean, high-level API for:

- **Key-Value Operations:** `get`, `set` (with TTL), `del`, `exists`, `expire`.
- **JSON Serialization:** Storing and retrieving structured objects safely.
- **Pattern Invalidation:** Deleting or scanning keys matching a prefix/pattern (e.g., `user:profile:*`).
- **Atomic Counters:** Increment/decrement operations for rate limiting and quotas.

```typescript
import { Injectable } from "@nestjs/common";
import { RedisService } from "@bts-soft/core";

@Injectable()
export class UserCacheService {
  constructor(private readonly redis: RedisService) {}

  async cacheUserProfile(userId: string, profile: Record<string, unknown>) {
    await this.redis.set(
      `user:profile:${userId}`,
      JSON.stringify(profile),
      3600,
    );
  }

  async getUserProfile(userId: string) {
    const data = await this.redis.get(`user:profile:${userId}`);
    return data ? JSON.parse(data) : null;
  }

  async invalidateUserProfile(userId: string) {
    await this.redis.del(`user:profile:${userId}`);
  }
}
```

### Configuration and Client Factory

- **`RedisConfigService`**: Reads Redis connection settings (`REDIS_HOST`, `REDIS_PORT`, `REDIS_PASSWORD`, etc.) with sensible defaults.
- **`RedisClientFactory`**: Manages underlying Redis client instantiation and connection pooling.
- **`RedisServiceProvider`**: Exposes the configured Redis client to NestJS dependency injection.

### Health Checks

`RedisHealthIndicator` (`redis.health`) integrates with NestJS health check endpoints to verify Redis connectivity and latency for Kubernetes liveness/readiness probes.

### Observability and Metrics

`RedisObservabilityService` and its interfaces (`redisObservability.interface`) emit metrics and lifecycle events for cache hits, misses, errors, and command latency.

---

## Package 3: @bts-soft/validation

`@bts-soft/validation` (`v1.3.3`) provides a complete toolkit for DTO validation, data transformation, custom `ValidationPipe` error formatting, and configurable rate limiting.

### Custom ValidationPipe

Use the exported custom `ValidationPipe` to enforce strict DTO validation, strip unknown properties (`whitelist: true`), transform payloads to DTO class instances (`transform: true`), and return consistent, structured validation errors across REST and GraphQL:

```typescript
import { NestFactory } from "@nestjs/core";
import { ValidationPipe } from "@bts-soft/core";
import { AppModule } from "./app.module";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe());
  await app.listen(3000);
}
bootstrap();
```

### Composite DTO Validation Decorators

Instead of stacking 5â€“10 `class-validator` and `class-transformer` decorators on every DTO property, `@bts-soft/validation` provides 15 composite decorators that bundle validation, transformation, and optionality:

| Decorator          | Purpose                                                             | Typical Use Case                                 |
| :----------------- | :------------------------------------------------------------------ | :----------------------------------------------- |
| `IdValidate`       | Validates entity/resource identifiers (UUID, ULID, or numeric IDs). | Route params, foreign keys (`userId`, `orderId`) |
| `TextField`        | General-purpose text validation with length and trimming rules.     | Titles, short labels, notes                      |
| `CapitalField`     | Validates and transforms text to capitalized format.                | Codes, categories, proper nouns                  |
| `EmailField`       | Validates email format and normalizes casing/whitespace.            | User registration, login, contact forms          |
| `PasswordField`    | Enforces strong password complexity rules.                          | Auth DTOs, password reset                        |
| `PhoneField`       | Validates international phone numbers using `libphonenumber-js`.    | User profiles, SMS recipients                    |
| `UrlField`         | Validates well-formed HTTP/HTTPS URLs.                              | Webhooks, avatars, external links                |
| `NationalIdField`  | Validates national identification number formats.                   | KYC, identity verification                       |
| `NameField`        | Validates person/entity names with safe character rules.            | `firstName`, `lastName`, `companyName`           |
| `DescriptionField` | Validates longer descriptive text blocks.                           | Product descriptions, bios                       |
| `NumberField`      | Validates numeric values, ranges, and type coercion.                | Prices, quantities, ages                         |
| `DateField`        | Validates and transforms date inputs.                               | Birthdates, scheduling, filters                  |
| `BooleanField`     | Validates and transforms boolean inputs.                            | Flags (`isActive`, `acceptTerms`)                |
| `UsernameField`    | Validates usernames (allowed characters, length).                   | Account handles                                  |
| `EnumField`        | Validates values against a TypeScript enum.                         | Roles, statuses, types                           |

### String & Word Transformations

`WordsTransform` provides string normalization (trimming, collapsing whitespace, and casing) directly via `class-transformer` during DTO deserialization.

### Rate Limiter Guard

The `rate-limiter` module provides a configurable guard and `RateLimiterConfig` with observability hooks and optional Redis backing via `@bts-soft/cache` for distributed rate limiting across multiple instances.

### REST and GraphQL DTO Examples

```typescript
import {
  IdValidate,
  EmailField,
  PasswordField,
  PhoneField,
  NameField,
  UsernameField,
  DescriptionField,
  NumberField,
  DateField,
  BooleanField,
  UrlField,
  EnumField,
  WordsTransform,
} from "@bts-soft/core";

enum AccountRole {
  ADMIN = "ADMIN",
  CUSTOMER = "CUSTOMER",
}

export class CreateAccountDto {
  @NameField()
  @WordsTransform()
  fullName: string;

  @UsernameField()
  username: string;

  @EmailField()
  email: string;

  @PasswordField()
  password: string;

  @PhoneField()
  phone: string;

  @UrlField()
  websiteUrl: string;

  @DescriptionField()
  bio: string;

  @NumberField()
  age: number;

  @DateField()
  birthDate: Date;

  @BooleanField()
  acceptTerms: boolean;

  @EnumField(AccountRole)
  role: AccountRole;
}

export class AccountParamsDto {
  @IdValidate()
  id: string;
}
```

---

## Package 4: @bts-soft/common

`@bts-soft/common` (`v1.6.3`) is the standard library for BTS Soft NestJS applications, providing base entities, ORM adapters, GraphQL support, security interceptors, exception filters, and infrastructure modules.

### Agnostic Bases and ORM Adapters

- **Agnostic Bases:** `AgnosticEntity`, `AgnosticResponse`, `BaseEntity`, `BaseResponse`.
- **Prisma:** `PrismaBase` is exported directly from `@bts-soft/core` (and `@bts-soft/common`).
- **Sub-Path ORM Exports:** To avoid forcing unused ORM peer dependencies (TypeORM, Sequelize, Mongoose) on every service, import them from `@bts-soft/common` sub-paths:
  - `@bts-soft/common/typeorm`
  - `@bts-soft/common/sequelize`
  - `@bts-soft/common/mongoose`
  - `@bts-soft/common/prisma`

### Interceptors

| Interceptor                  | Purpose                                                                                     |
| :--------------------------- | :------------------------------------------------------------------------------------------ |
| `GeneralResponseInterceptor` | Wraps controller return values in a standardized `ResponseFormatter` envelope.              |
| `SqlInjectionInterceptor`    | Inspects incoming request body, query, and params for SQL injection patterns.               |
| `RequestLoggingInterceptor`  | Logs incoming requests, HTTP methods, paths, and execution duration using `RequestContext`. |
| `MainInterceptor`            | Composite interceptor combining core request/response handling.                             |

### Exception Filters

- **`RestExceptionFilter`**: Global REST exception filter that catches `HttpException` and unexpected errors, formatting them into a consistent JSON error envelope.
- **`errorHandling.filter`**: GraphQL-specific exception filter for Apollo/GraphQL resolvers.

### Decorators and DTOs

- **`@CurrentUser()`**: Extracts the authenticated user from the REST or GraphQL execution context.
- **`@Public()`**: Marks a route or resolver as publicly accessible, bypassing authentication guards.
- **`@SkipSqlCheck()`**: Explicitly bypasses `SqlInjectionInterceptor` on routes that legitimately accept raw SQL or code snippets.
- **DTOs:** `CurrentUserDto` and standardized pagination DTOs (`dtos/pagination`).

### GraphQL Support

- **`GraphqlModule`**: Pre-configured `@nestjs/graphql` + `@nestjs/apollo` wrapper.
- **`GraphqlBaseEntity` & `GraphqlBaseResponse`**: Standard GraphQL object types for entities and paginated/wrapped responses.

### Infrastructure Modules

- **`ConfigModule`**: Centralized environment configuration module.
- **`ThrottlingModule`**: Pre-configured `@nestjs/throttler` module for global API rate limiting.
- **`TranslationModule`**: `nestjs-i18n` integration for multi-language error messages and responses.
- **`resilience`**: Shared resilience primitives.

### Logging and Request Context

- **`LoggerService`**: Structured logger integrated with NestJS `LoggerService` interface.
- **`RequestContext`**: AsyncLocalStorage-backed context propagating correlation IDs and user metadata across async boundaries.

### Utilities

- **`id-generator`**: ULID-based, lexicographically sortable unique ID generator (`ulid`).
- **`displayConsoles`**: Formatted startup console banners for production/development environments.

---

## End-to-End Production Example

Below is a complete example showing how `main.ts` and a feature controller combine all four packages from `@bts-soft/core`:

```typescript
// main.ts
import { NestFactory } from "@nestjs/core";
import {
  ValidationPipe,
  RestExceptionFilter,
  GeneralResponseInterceptor,
  SqlInjectionInterceptor,
  RequestLoggingInterceptor,
  LoggerService,
} from "@bts-soft/core";
import { AppModule } from "./app.module";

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

```typescript
// users.controller.ts
import { Body, Controller, Post } from "@nestjs/common";
import {
  Public,
  RedisService,
  NotificationService,
  ChannelType,
  NotificationPriority,
} from "@bts-soft/core";
import { CreateAccountDto } from "./dto/create-account.dto";

@Controller("users")
export class UsersController {
  constructor(
    private readonly redis: RedisService,
    private readonly notifications: NotificationService,
  ) {}

  @Public()
  @Post("register")
  async register(@Body() dto: CreateAccountDto) {
    // 1. Cache pending registration state in Redis
    await this.redis.set(`user:pending:${dto.email}`, JSON.stringify(dto), 900);

    // 2. Dispatch welcome notification asynchronously via BullMQ
    await this.notifications.send({
      channel: ChannelType.EMAIL,
      recipient: dto.email,
      subject: "Welcome to BTS Soft",
      template: "welcome",
      context: { name: dto.fullName },
      priority: NotificationPriority.HIGH,
    });

    return { email: dto.email, status: "registered" };
  }
}
```

---

## Security Model

`@bts-soft/core` enforces defense-in-depth across the stack:

1. **Input Validation:** Strict `class-validator` rules and `ValidationPipe` whitelist/forbidNonWhitelisted enforcement.
2. **SQL Injection Screening:** `SqlInjectionInterceptor` inspects incoming REST/GraphQL inputs, with explicit opt-out via `@SkipSqlCheck()` for legitimate raw-text endpoints.
3. **SSRF Prevention:** `ssrf-validator` and `safe-agent` block private/loopback/link-local IP ranges on outbound webhook notifications.
4. **Rate Limiting:** Configurable per-route and per-notification-channel rate limiting backed by Redis.

---

## Environment Variable Reference

Commonly used environment variables across the bundled modules:

| Variable                  | Package                             | Description                                                |
| :------------------------ | :---------------------------------- | :--------------------------------------------------------- |
| `REDIS_HOST`              | `@bts-soft/cache` / `notifications` | Redis server hostname (default: `localhost`).              |
| `REDIS_PORT`              | `@bts-soft/cache` / `notifications` | Redis server port (default: `6379`).                       |
| `REDIS_PASSWORD`          | `@bts-soft/cache` / `notifications` | Redis authentication password (optional).                  |
| `MAIL_HOST`               | `@bts-soft/notifications`           | SMTP server host for Nodemailer.                           |
| `MAIL_PORT`               | `@bts-soft/notifications`           | SMTP server port.                                          |
| `MAIL_USER` / `MAIL_PASS` | `@bts-soft/notifications`           | SMTP credentials.                                          |
| `TWILIO_ACCOUNT_SID`      | `@bts-soft/notifications`           | Twilio Account SID for SMS/Mail.                           |
| `TWILIO_AUTH_TOKEN`       | `@bts-soft/notifications`           | Twilio Auth Token.                                         |
| `TELEGRAM_BOT_TOKEN`      | `@bts-soft/notifications`           | Telegram Bot API token.                                    |
| `FIREBASE_PROJECT_ID`     | `@bts-soft/notifications`           | Firebase project ID for FCM push notifications.            |
| `NODE_ENV`                | `@bts-soft/common`                  | Runtime environment (`development`, `production`, `test`). |

---

## Frequently Asked Questions

**1. Why is `@bts-soft/upload` not included in `@bts-soft/core`?**  
File upload orchestration (chunked uploads, media processing, CDN adapters) has heavy optional dependencies that many microservices do not need. Install `@bts-soft/upload` separately when needed.

**2. Can I use `@bts-soft/core` with GraphQL instead of REST?**  
Yes. `@bts-soft/validation` decorators, `ValidationPipe`, `RateLimiterGuard`, and `@bts-soft/common` (`GraphqlModule`, `GraphqlBaseEntity`, `GraphqlBaseResponse`, `errorHandling.filter`) are all built for both REST and GraphQL.

**3. Do I need to install TypeORM, Sequelize, and Mongoose if I only use Prisma?**  
No. `@bts-soft/common` isolates TypeORM, Sequelize, and Mongoose behind optional peer dependencies and sub-path exports (`@bts-soft/common/typeorm`, `@bts-soft/common/sequelize`, `@bts-soft/common/mongoose`).

---

## Author and Links

Built and maintained by **Omar Sabry** (Backend Software Engineer).

- **Portfolio:** [https://omarsabry.vercel.app/](https://omarsabry.vercel.app/)
- **npm:** [npm | Profile](https://www.npmjs.com/~omarsabry)
- **GitHub:** [https://github.com/Omar-Sa6ry](https://github.com/Omar-Sa6ry)
- **LinkedIn:** [Omar Sabry | LinkedIn](https://www.linkedin.com/in/engomarsabry)
- **Email:** [omarsabry.dev@gmail.com](mailto:omarsabry.dev@gmail.com)
- **Phone:** `+201091854368`
- **WhatsApp:** [https://wa.me/201091854368](https://wa.me/201091854368)

Licensed under the [MIT License](https://opensource.org/licenses/MIT).
