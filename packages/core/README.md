<p align="center">
  <img src="https://raw.githubusercontent.com/Omar-Sa6ry/bts-soft/main/packages/core/assets/core-architecture.png" alt="@bts-soft/core Architecture" width="100%" />
</p>

<h1 align="center">@bts-soft/core</h1>

<p align="center">
  <strong>Unified Enterprise NestJS Meta-Package</strong><br />
  One-step installation bundling <code>@bts-soft/notifications</code>, <code>@bts-soft/validation</code>, <code>@bts-soft/common</code>, and <code>@bts-soft/cache</code> at pinned, integration-tested versions for REST and GraphQL APIs.
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@bts-soft/core"><img src="https://img.shields.io/npm/v/@bts-soft/core?style=flat-square&color=CB3837&logo=npm&label=%40bts-soft%2Fcore" alt="npm @bts-soft/core" /></a>
  <a href="https://www.npmjs.com/package/@bts-soft/notifications"><img src="https://img.shields.io/npm/v/@bts-soft/notifications?style=flat-square&color=CB3837&logo=npm&label=%40bts-soft%2Fnotifications" alt="npm @bts-soft/notifications" /></a>
  <a href="https://www.npmjs.com/package/@bts-soft/validation"><img src="https://img.shields.io/npm/v/@bts-soft/validation?style=flat-square&color=CB3837&logo=npm&label=%40bts-soft%2Fvalidation" alt="npm @bts-soft/validation" /></a>
  <a href="https://www.npmjs.com/package/@bts-soft/common"><img src="https://img.shields.io/npm/v/@bts-soft/common?style=flat-square&color=CB3837&logo=npm&label=%40bts-soft%2Fcommon" alt="npm @bts-soft/common" /></a>
  <a href="https://www.npmjs.com/package/@bts-soft/cache"><img src="https://img.shields.io/npm/v/@bts-soft/cache?style=flat-square&color=CB3837&logo=npm&label=%40bts-soft%2Fcache" alt="npm @bts-soft/cache" /></a>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@bts-soft/core"><img src="https://img.shields.io/npm/dm/@bts-soft/core?style=flat-square&color=CB3837&logo=npm&label=downloads" alt="npm monthly downloads" /></a>
  <a href="https://www.npmjs.com/package/@bts-soft/core"><img src="https://img.shields.io/npm/dt/@bts-soft/core?style=flat-square&color=CB3837&logo=npm&label=total%20downloads" alt="npm total downloads" /></a>
  <a href="https://nodejs.org"><img src="https://img.shields.io/badge/Node.js-%3E%3D20.17.0-339933?style=flat-square&logo=node.js&logoColor=white" alt="Node.js" /></a>
  <a href="https://nestjs.com"><img src="https://img.shields.io/badge/NestJS-%3E%3D11.0.0%20%7C%2012-E0234E?style=flat-square&logo=nestjs&logoColor=white" alt="NestJS" /></a>
  <a href="https://www.typescriptlang.org"><img src="https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" /></a>
  <a href="https://github.com/Omar-Sa6ry/bts-soft/stargazers"><img src="https://img.shields.io/github/stars/Omar-Sa6ry/bts-soft?style=flat-square&color=yellow&logo=github" alt="GitHub Stars" /></a>
  <a href="https://github.com/Omar-Sa6ry/bts-soft/issues"><img src="https://img.shields.io/github/issues/Omar-Sa6ry/bts-soft?style=flat-square&color=1F6FEB&logo=github" alt="GitHub Issues" /></a>
  <a href="https://github.com/Omar-Sa6ry/bts-soft/commits/main"><img src="https://img.shields.io/github/last-commit/Omar-Sa6ry/bts-soft?style=flat-square&color=2EA44F&logo=github" alt="Last Commit" /></a>
  <a href="https://opensource.org/licenses/MIT"><img src="https://img.shields.io/badge/License-MIT-blue?style=flat-square" alt="License: MIT" /></a>
</p>

<p align="center">
  <strong>Author:</strong> Omar Sabry — Backend Software Engineer<br />
  <a href="https://www.npmjs.com/~omarsabry">NPM</a> ·
  <a href="https://github.com/Omar-Sa6ry">GitHub</a> ·
  <a href="https://omarsabry.vercel.app/">Portfolio</a> ·
  <a href="https://www.linkedin.com/in/engomarsabry">LinkedIn</a> ·
  <a href="mailto:omarsabry.dev@gmail.com">Email</a> ·
  <a href="https://wa.me/201091854368">WhatsApp</a> ·
  Phone: <code>+201091854368</code>
</p>

<p align="center">
  <strong>Project &amp; Docs Links:</strong>
  <a href="https://github.com/Omar-Sa6ry/bts-soft">Monorepo</a> ·
  <a href="https://github.com/Omar-Sa6ry/bts-soft/tree/main/packages/core">packages/core</a> ·
  <a href="https://github.com/Omar-Sa6ry/bts-soft/blob/main/README.md">Root README</a> ·
  <a href="https://github.com/Omar-Sa6ry/bts-soft/blob/main/ARCHITECTURE.md">Architecture</a> ·
  <a href="https://github.com/Omar-Sa6ry/bts-soft/blob/main/SYSTEM_DESIGN.md">System Design</a> ·
  <a href="https://github.com/Omar-Sa6ry/bts-soft/blob/main/SECURITY.md">Security</a> ·
  <a href="https://github.com/Omar-Sa6ry/bts-soft/blob/main/CONTRIBUTING.md">Contributing</a> ·
  <a href="https://github.com/Omar-Sa6ry/bts-soft/issues">Issues</a>
</p>

---

## Overview

**`@bts-soft/core`** (`v3.5.3`) is the recommended single-install entry point for the **BTS Software (`bts-soft`)** NestJS infrastructure ecosystem. Instead of manually installing, updating, and reconciling version compatibility across four separate backend infrastructure libraries, you install **`@bts-soft/core`** once and import every public module, decorator, interceptor, filter, service, enum, and type from a single unified barrel (`packages/core/src/index.ts`).

### Bundled Packages & Exact Pinned Versions (`packages/core/package.json`)

| # | Package | Pinned in `core` | Latest in Monorepo | npm | Source / Docs | Core Capability |
| :---: | :--- | :---: | :---: | :--- | :--- | :--- |
| 1 | **`@bts-soft/notifications`** | `2.2.4` | `2.2.4` | [npm](https://www.npmjs.com/package/@bts-soft/notifications) | [README](https://github.com/Omar-Sa6ry/bts-soft/blob/main/packages/notifications/README.md) · [Source](https://github.com/Omar-Sa6ry/bts-soft/tree/main/packages/notifications) | 13-channel BullMQ notification engine with circuit breakers, DLQ, DLR, outbox relay, deduplication, SSRF protection, and Handlebars/i18n templates. |
| 2 | **`@bts-soft/validation`** | `1.3.5` | `1.3.5` | [npm](https://www.npmjs.com/package/@bts-soft/validation) | [README](https://github.com/Omar-Sa6ry/bts-soft/blob/main/packages/validation/README.md) · [Source](https://github.com/Omar-Sa6ry/bts-soft/tree/main/packages/validation) | 15 composite REST/GraphQL DTO decorators, `LowerWords`/`CapitalizeWords`, internal `SQL_INJECTION_REGEX`, `NestValidationPipe` patch (`isPatched`), and a 5-algorithm rate limiter. |
| 3 | **`@bts-soft/common`** | `1.6.6` | `1.6.6` | [npm](https://www.npmjs.com/package/@bts-soft/common) | [README](https://github.com/Omar-Sa6ry/bts-soft/blob/main/packages/common/README.md) · [Source](https://github.com/Omar-Sa6ry/bts-soft/tree/main/packages/common) | ORM-agnostic bases, isolated ORM sub-paths, response/logging/SQLi interceptors, exception filters, resilience (`@Idempotent`, `@DistributedLock`), and `IdGenerator`. |
| 4 | **`@bts-soft/cache`** | `1.2.5` | `1.2.5` | [npm](https://www.npmjs.com/package/@bts-soft/cache) | [README](https://github.com/Omar-Sa6ry/bts-soft/blob/main/packages/cache/README.md) · [Source](https://github.com/Omar-Sa6ry/bts-soft/tree/main/packages/cache) | `RedisService` facade wrapping 15 specialized Redis services, dual-gen `@nestjs/cache-manager`/Keyv config, `RedisHealth`, and observability hooks. |

### Companion Projects (Not Bundled Inside `@bts-soft/core`)

| Project | Version | npm | GitHub | Why Separate? |
| :--- | :---: | :--- | :--- | :--- |
| **`@bts-soft/upload`** | `1.7.3` | [npm](https://www.npmjs.com/package/@bts-soft/upload) | [Source](https://github.com/Omar-Sa6ry/bts-soft/tree/main/packages/upload) | Standalone media/file/3D upload engine (Cloudinary + local + chunked + BullMQ) so services without uploads stay lightweight. |
| **`@bts-soft/create-starter`** | `1.9.6` | [npm](https://www.npmjs.com/package/@bts-soft/create-starter) | [nest-starter](https://github.com/Omar-Sa6ry/nest-starter) | Official CLI generator (`npm create @bts-soft/starter`) that scaffolds a production NestJS 12 GraphQL backend pre-wired with `@bts-soft/core`. |

---

## Table of Contents

1. [Installation, Requirements & Peer Dependencies](#installation-requirements--peer-dependencies)
2. [Entry Point & Symbol Disambiguation](#entry-point--symbol-disambiguation)
3. [Architecture & Request Lifecycle](#architecture--request-lifecycle)
   - [Package Dependency Graph](#package-dependency-graph)
   - [HTTP & GraphQL Request Pipeline](#http--graphql-request-pipeline)
   - [Notification Delivery & Resilience Pipeline](#notification-delivery--resilience-pipeline)
4. [Package 1: `@bts-soft/notifications` (`v2.2.4`)](#package-1-bts-softnotifications-v224)
   - [All 13 Channels & Providers](#all-13-channels--providers)
   - [Core Enums & Message Contract](#core-enums--message-contract)
   - [Reliability, Security, Templates & Observability](#reliability-security-templates--observability)
   - [DI Injection Tokens (`Symbol`)](#di-injection-tokens-symbol)
   - [Code Example](#code-example)
5. [Package 2: `@bts-soft/validation` (`v1.3.5`)](#package-2-bts-softvalidation-v135)
   - [All 15 Composite DTO Decorators](#all-15-composite-dto-decorators)
   - [`LowerWords`, `CapitalizeWords`, `SQL_INJECTION_REGEX` & `ValidationPipe` Patch](#lowerwords-capitalizewords-sql_injection_regex--validationpipe-patch)
   - [5-Algorithm Rate Limiter Engine](#5-algorithm-rate-limiter-engine)
   - [DTO & Rate-Limit Code Examples](#dto--rate-limit-code-examples)
6. [Package 3: `@bts-soft/common` (`v1.6.6`)](#package-3-bts-softcommon-v166)
   - [ORM-Agnostic Bases & Sub-Path Exports](#orm-agnostic-bases--sub-path-exports)
   - [Interceptors, Filters & `ResponseFormatter`](#interceptors-filters--responseformatter)
   - [Decorators, DTOs, Logging & Infrastructure Modules](#decorators-dtos-logging--infrastructure-modules)
   - [Distributed `IdGenerator` (4 Strategies)](#distributed-idgenerator-4-strategies)
   - [Resilience Module (`@Idempotent` & `@DistributedLock`)](#resilience-module-idempotent--distributedlock)
7. [Package 4: `@bts-soft/cache` (`v1.2.5`)](#package-4-bts-softcache-v125)
   - [Dual-Generation `@nestjs/cache-manager` Support](#dual-generation-nestjscache-manager-support)
   - [`RedisService` Facade — All 15 Specialized Services](#redisservice-facade--all-15-specialized-services)
   - [Health Checks & Observability Hooks](#health-checks--observability-hooks)
8. [Full Production Bootstrap & Module Example](#full-production-bootstrap--module-example)
9. [Security Model](#security-model)
10. [Complete Environment Variable Reference](#complete-environment-variable-reference)
11. [Building, Workspace Linking & Publishing](#building-workspace-linking--publishing)
12. [Related Links & Documentation](#related-links--documentation)
13. [Frequently Asked Questions](#frequently-asked-questions)
14. [Author, Contact & License](#author-contact--license)

---

## Installation, Requirements & Peer Dependencies

### Runtime Requirements

| Requirement | Minimum Version |
| :--- | :--- |
| **Node.js** | `>=20.17.0` |
| **npm** | `>=10.0.0` |
| **NestJS** | `@nestjs/common >=11.0.0`, `@nestjs/core >=11.0.0` *(tested up to NestJS `12.x`)* |
| **TypeScript** | `^5.9.3` (recommended) |

### Install

```bash
# npm
npm install @bts-soft/core @nestjs/common @nestjs/core --legacy-peer-deps

# pnpm
pnpm add @bts-soft/core @nestjs/common @nestjs/core

# yarn
yarn add @bts-soft/core @nestjs/common @nestjs/core
```

> **Note:** Pass `--legacy-peer-deps` with `npm` due to transitive NestJS / BullMQ peer-dependency ranges across NestJS 11 & 12 projects.

### Optional Companion Installs (Only If Used)

```bash
# GraphQL APIs
npm install @nestjs/graphql @nestjs/apollo

# Media / File / Chunked Uploads (standalone package)
npm install @bts-soft/upload --legacy-peer-deps

# ORM Adapters (when importing sub-paths from @bts-soft/common)
npm install typeorm                         # @bts-soft/common/typeorm
npm install sequelize-typescript            # @bts-soft/common/sequelize
npm install @nestjs/mongoose mongoose       # @bts-soft/common/mongoose

# Optional NestJS integrations
npm install @nestjs/cache-manager @nestjs/throttler nestjs-i18n
```

---

## Entry Point & Symbol Disambiguation

The entire public API of `@bts-soft/core` is defined in [`packages/core/src/index.ts`](https://github.com/Omar-Sa6ry/bts-soft/blob/main/packages/core/src/index.ts):

```typescript
// Notification Module
export * from "@bts-soft/notifications";

// Redis Module
export * from "@bts-soft/cache";

// Validation Decorators & Rate Limiter
export * from "@bts-soft/validation";

// Common Modules
export * from "@bts-soft/common";

// Disambiguate colliding RateLimiterConfig exports
export { RateLimiterConfig } from "@bts-soft/validation";
export type { RateLimiterConfig as NotificationRateLimiterConfig } from "@bts-soft/notifications";
```

Both **`@bts-soft/validation`** (HTTP/GraphQL request throttling) and **`@bts-soft/notifications`** (notification send-rate limiting) define a `RateLimiterConfig` type. `@bts-soft/core` resolves the collision cleanly:

```typescript
import {
  // HTTP / GraphQL Rate Limiter (@bts-soft/validation)
  RateLimiterConfig,
  RateLimiterAlgorithm,
  RateLimit,
  // Notification Engine Rate Limiter (@bts-soft/notifications)
  type NotificationRateLimiterConfig,
  NotificationModule,
  NotificationService,
} from '@bts-soft/core';
```

---

## Architecture & Request Lifecycle

### Package Dependency Graph

```text
Your NestJS Application (or @bts-soft/nest-starter)
  ├── @bts-soft/core (v3.5.3) — Unified Meta-Package
  │     ├── @bts-soft/notifications (v2.2.4) ──► @bts-soft/cache
  │     ├── @bts-soft/validation    (v1.3.5) ─ ─► @bts-soft/cache (optional RedisStore)
  │     ├── @bts-soft/common        (v1.6.6) ─ ─► @bts-soft/cache (optional ResilienceModule)
  │     └── @bts-soft/cache         (v1.2.5)
  └── @bts-soft/upload (v1.7.3, standalone) ──► @bts-soft/cache
```

### HTTP & GraphQL Request Pipeline

```text
Incoming Request (REST HTTP / GraphQL)
  │
  ├── [1] @RateLimit() / RateLimiter() Guard (@bts-soft/validation)
  │         • Runs before interceptors (NestJS lifecycle)
  │         • Executes chosen algorithm (Token Bucket, Leaking Bucket, Fixed Window,
  │           Sliding Window Log, or Sliding Window Counter) using InMemoryStore
  │         • For RedisStore, use createAlgorithm(config, new RedisStore(redisService))
  │         • Skips `query IntrospectionQuery` by default; fires onAllowed/onLimitReached
  │
  ├── [2] RequestLoggingInterceptor (@bts-soft/common)
  │         • Propagates x-correlation-id / x-request-id or generates UUID
  │         • Stores correlation ID in RequestContext (AsyncLocalStorage)
  │         • Logs target, status, and duration (ms) via CommonLoggerService
  │
  ├── [3] SqlInjectionInterceptor (@bts-soft/common)
  │         • Requires Reflector (DI or `app.get(Reflector)`)
  │         • Recursively scans REST body/query/params or GraphQL args (max depth 10)
  │         • Detects 5 SQLi attack classes; opt out per route/class with @SkipSqlCheck()
  │
  ├── [4] DTO Decorators + ValidationPipe Patch (@bts-soft/validation)
  │         • Applies LowerWords/CapitalizeWords + 15 composite class-validator decorators
  │         • Flattens BadRequestException messages via NestValidationPipe prototype patch
  │
  ├── [5] IdempotencyInterceptor / @DistributedLock (@bts-soft/common/resilience)
  │         • Guarantees safe retries & serialized critical sections across replicas
  │
  ├── [6] Controller / Resolver ──► Domain Service
  │         • Generates IDs via IdGenerator (ULID / UUID / Snowflake / CUID)
  │         • Caches, locks, counts & streams via RedisService (@bts-soft/cache)
  │         • Dispatches prioritized async alerts via NotificationService (@bts-soft/notifications)
  │
  └── [7] GeneralResponseInterceptor / RestExceptionFilter / errorHandling.filter
            • Wraps success & error payloads in a uniform ResponseFormatter envelope
```

### Notification Delivery & Resilience Pipeline

```text
NotificationService.send(channel, message)
  │
  ├── RedisDeduplicationStore       ──► Suppress duplicate enqueue via idempotencyKey + TTL
  ├── RedisUserPreferenceRepository ──► Enforce opt-out (bypassed for SECURITY/TRANSACTIONAL)
  ├── Quiet Hours / scheduledAt     ──► Delay job (bypassed for HIGH/CRITICAL priority only)
  ├── RedisRateLimiter              ──► Per-recipient / per-channel quota guard
  ├── BullMQ Queue                  ──► `send-notification` & `send-notification-{channel}` (13 queues)
  │                                     with NotificationPriority (1..10) & RetryPolicy
  ▼
NotificationProcessor / 13 Channel Processors
  │
  ├── Expiration Check              ──► Discard jobs past expiresAt as EXPIRED
  ├── TemplateService               ──► Handlebars + LruCache + nestjs-i18n (`lang`)
  ├── CircuitBreakerService         ──► RedisCircuitBreakerStore (CLOSED / OPEN / HALF_OPEN)
  ├── ChannelRegistry / Factory     ──► Dispatches to INotificationChannel (SSRF-validated)
  │     ├── Success                 ──► NotificationDeliveryReceiptService + Logging/Metrics Observers
  │     └── Failure                 ──► Backoff retry ──► DeadLetterQueueService (DLQ)
```

---

## Package 1: `@bts-soft/notifications` (`v2.2.4`)

[![npm](https://img.shields.io/npm/v/@bts-soft/notifications?style=flat-square&color=CB3837&logo=npm)](https://www.npmjs.com/package/@bts-soft/notifications)
[![Source](https://img.shields.io/badge/Source-packages%2Fnotifications-181717?style=flat-square&logo=github)](https://github.com/Omar-Sa6ry/bts-soft/tree/main/packages/notifications)
[![Package README](https://img.shields.io/badge/Docs-README-0969DA?style=flat-square&logo=readthedocs&logoColor=white)](https://github.com/Omar-Sa6ry/bts-soft/blob/main/packages/notifications/README.md)

Enterprise-grade, asynchronous multi-channel notification engine powered by **BullMQ** and **Redis**. Decouples API request latency from external provider outages with per-channel queues, circuit breakers, DLQ, delivery receipts, transactional outbox relay, deduplication, quiet hours, SSRF validation, W3C tracing, and localized Handlebars templates.

### All 13 Channels & Providers

| Category | `ChannelType` Enum Value | Channel Class | Built-in Providers / Integrations |
| :--- | :--- | :--- | :--- |
| **Email** | `ChannelType.EMAIL` (`"email"`) | `EmailChannel` | `NodemailerMailProvider` *(default)*, `SesMailProvider` (`@aws-sdk/client-ses`), `TwilioMailProvider` *(SendGrid v3 REST API)* |
| **SMS** | `ChannelType.SMS` (`"sms"`) | `SmsChannel` | `TwilioSmsProvider` *(default)*, `VonageSmsProvider`, `SmsMisrProvider` |
| **Push** | `ChannelType.FIREBASE_FCM` (`"firebase_fcm"`) | `FirebaseChannel` | Firebase Cloud Messaging (`firebase-admin`, token unicast) |
| **Push** | `ChannelType.ONESIGNAL` (`"onesignal"`) | `OneSignalChannel` | OneSignal (`@onesignal/node-onesignal`) |
| **Push** | `ChannelType.WEB_PUSH` (`"web_push"`) | `WebPushChannel` | Web Push VAPID (`web-push`) |
| **In-App** | `ChannelType.IN_APP` (`"in_app"`) | `InAppChannel` | `PusherInAppProvider` (`pusher`) |
| **Chat** | `ChannelType.TELEGRAM` (`"telegram"`) | `TelegramChannel` | `node-telegram-bot-api` + `TelegramModule`, `TelegramService`, `TelegramController`, `TelegramWebhookDto`, `ITelegramUserRepository` |
| **Chat** | `ChannelType.WHATSAPP` (`"whatsapp"`) | `WhatsAppChannel` | Twilio WhatsApp Business API |
| **Chat** | `ChannelType.DISCORD` (`"discord"`) | `DiscordChannel` | Discord Webhooks (posts `{ content: body }`; SSRF-protected) |
| **Chat** | `ChannelType.TEAMS` (`"teams"`) | `TeamsChannel` | Microsoft Teams Webhooks (posts `{ text: body }`; SSRF-protected) |
| **Chat** | `ChannelType.SLACK` (`"slack"`) | `SlackChannel` | Slack Webhooks & Web API (`text` + `blocks`; SSRF-protected in webhook mode) |
| **Chat** | `ChannelType.MESSENGER` (`"facebook_messenger"`) | `FacebookMessengerChannel` | Facebook Graph API (`FB_GRAPH_API_VERSION`, default `v18.0`) |
| **Webhook** | `ChannelType.WEBHOOK` (`"webhook"`) | `WebhookChannel` | Outbound HTTP/HTTPS webhooks with HMAC SHA-256 `X-Webhook-Signature` (raw hex) & SSRF protection |

### Core Enums & Message Contract

| Enum | Exact Values |
| :--- | :--- |
| **`NotificationPriority`** | `CRITICAL = 1` (OTP, security, payment confirmations), `HIGH = 2` (transactional/orders), `NORMAL = 5` (default), `LOW = 10` (newsletters, digests, batch) |
| **`NotificationCategory`** | `TRANSACTIONAL`, `SECURITY` *(bypass opt-out & quiet hours)*, `MARKETING`, `SYSTEM`, `COMMUNITY` |
| **`NotificationStatus`** | `PENDING`, `QUEUED`, `PROCESSING`, `SENT`, `FAILED`, `RETRYING`, `EXPIRED`, `SKIPPED`, `DELIVERED`, `BOUNCED`, `OPENED` |
| **`NotificationSkipReason`** | `RATE_LIMITED`, `OPTED_OUT`, `DUPLICATE`, `EXPIRED` |

**`NotificationMessage` Fields:**
- Core: `recipientId`, `body`, `title?`, `subject?`
- Email extras: `cc?`, `bcc?`, `replyTo?`, `attachments?` (`filename`, `content?`, `path?`, `contentType?`, `encoding?`, `disposition?`, `cid?`)
- Tracing: `traceparent?` (W3C), `tracestate?`, `correlationId?`
- Control & Routing: `category?`, `priority?`, `idempotencyKey?`, `expiresAt?`, `quietHours?` (`start`, `end`, `timezone?`)
- Templating & i18n: `context?` (Handlebars / i18n variables), `lang?` (BCP-47 tag, e.g. `'ar'`, `'en'`)

### Reliability, Security, Templates & Observability

- **Queueing & Processing:** `NotificationModule` (`@Global()`, supports `NotificationModule.register({ imports, providers, exports })`), `NotificationService` (`NOTIFICATION_QUEUE_NAME = "send-notification"`), `NotificationProcessor`, and 13 channel processors (`FirebaseFcmProcessor`, `FacebookMessengerProcessor`, `WhatsAppProcessor`, `TelegramProcessor`, `DiscordProcessor`, `TeamsProcessor`, `EmailProcessor`, `SmsProcessor`, `SlackProcessor`, `WebhookProcessor`, `OneSignalProcessor`, `WebPushProcessor`, `InAppProcessor`).
- **Circuit Breaker:** `CircuitBreakerService` + `ICircuitBreakerStore` + `RedisCircuitBreakerStore` (`CLOSED` / `OPEN` / `HALF_OPEN`).
- **DLQ & Delivery Receipts:** `DeadLetterQueueService` + `NotificationDeliveryReceiptService`.
- **Durable Outbox & Retention:** `NotificationOutboxRelay`, `INotificationOutboxRepository`, `NotificationLogRetentionService`.
- **Deduplication, Preferences & Rate Limit:** `RedisDeduplicationStore`, `RedisUserPreferenceRepository`, `RedisRateLimiter`.
- **Templates & i18n:** `TemplateService` (Handlebars + `LruCache` + `II18nService` / `nestjs-i18n`).
- **SSRF Security:** `SsrfValidator` + `SafeAgentFactory` (blocks `localhost`, `127.0.0.0/8`, `::1`, `::`, `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`, `169.254.0.0/16`, `fe80::/10`, `fc00::/7`, `100.64.0.0/10`, `0.0.0.0/8` after DNS resolution).
- **Phone & Config Validation:** `PhoneValidationService` (`libphonenumber-js`) + `NotificationConfigService` (`class-validator` on init).
- **Observers:** `INotificationObserver`, `LoggingNotificationObserver`, `NotificationMetricsObserver`, `recipientLogRef` (PII-safe log identifier).

### DI Injection Tokens (`Symbol`)

`NOTIFICATION_LOG_REPOSITORY` · `NOTIFICATION_OUTBOX_REPOSITORY` · `NOTIFICATION_RATE_LIMITER` · `NOTIFICATION_RATE_LIMITER_CONFIG` · `NOTIFICATION_DEDUP_STORE` · `USER_PREFERENCE_REPOSITORY` · `NOTIFICATION_OBSERVERS` · `NOTIFICATION_RETRY_CONFIG`

### Code Example

```typescript
import { Injectable } from '@nestjs/common';
import {
  NotificationService,
  ChannelType,
  NotificationCategory,
  NotificationPriority,
} from '@bts-soft/core';

@Injectable()
export class SecurityAlertsService {
  constructor(private readonly notifications: NotificationService) {}

  async sendVerificationEmail(email: string, code: string, eventId: string) {
    return this.notifications.send(ChannelType.EMAIL, {
      recipientId: email,
      subject: 'auth.verify.subject',
      body: 'auth.verify.body',
      lang: 'ar',
      context: { code },
      category: NotificationCategory.SECURITY, // Bypasses opt-out & quiet hours
      priority: NotificationPriority.CRITICAL, // BullMQ priority 1
      idempotencyKey: `verify:${eventId}`,     // Deduped in Redis within TTL
      expiresAt: new Date(Date.now() + 10 * 60_000),
    });
  }
}
```

---

## Package 2: `@bts-soft/validation` (`v1.3.5`)

[![npm](https://img.shields.io/npm/v/@bts-soft/validation?style=flat-square&color=CB3837&logo=npm)](https://www.npmjs.com/package/@bts-soft/validation)
[![Source](https://img.shields.io/badge/Source-packages%2Fvalidation-181717?style=flat-square&logo=github)](https://github.com/Omar-Sa6ry/bts-soft/tree/main/packages/validation)
[![Package README](https://img.shields.io/badge/Docs-README-0969DA?style=flat-square&logo=readthedocs&logoColor=white)](https://github.com/Omar-Sa6ry/bts-soft/blob/main/packages/validation/README.md)

Composite DTO validation decorators, `LowerWords`/`CapitalizeWords` string transforms, internal SQL injection regex signatures, a `NestValidationPipe` exception formatting patch, and a **5-algorithm rate-limiting engine** built for both **REST** and **GraphQL**.

### All 15 Composite DTO Decorators

Every decorator uses **positional parameters** (`isGraphql = true` by default — pass `false` to omit `@Field()` for REST; `optional` is a separate boolean defaulting to `true` on 14/15 decorators and `false` only on `@PasswordField`). See full signatures in [`@bts-soft/validation` README](https://github.com/Omar-Sa6ry/bts-soft/blob/main/packages/validation/README.md).

| Decorator | Exact Positional Signature & Defaults |
| :--- | :--- |
| `@IdField` *(in `IdValidate.decorator.ts`)* | `(id: string, length = 26, nullable = false, isGraphql = true, optional = true)` |
| `@TextField` | `(text: string, min = 1, max = 255, nullable = false, isGraphql = true, optional = true, checkSql = true)` |
| `@CapitalTextField` *(in `CapitalField.decorator.ts`)* | `(text: string, min = 1, max = 255, nullable = false, isGraphql = true, optional = true, checkSql = true)` |
| `@EmailField` | `(nullable = false, isGraphql = true, optional = true)` |
| `@PasswordField` | `(min = 8, max = 16, complexity = PasswordComplexity.ALPHANUMERIC, nullable = false, isGraphql = true, optional = false, checkSql = true)` |
| `@PhoneField` | `(format: CountryCode = 'EG', nullable = false, isGraphql = true, optional = true, checkSql = true)` |
| `@UrlField` | `(text = 'url', nullable = false, isGraphql = true, optional = true, checkSql = true)` |
| `@NationalIdField` | `(nullable = false, isGraphql = true, optional = true)` *(Egyptian 14-digit `^[23]\d{13}$`, no SQLi check)* |
| `@NameField` | `(text: string, min = 2, max = 100, nullable = false, isGraphql = true, optional = true, checkSql = true)` |
| `@DescriptionField` | `(text: string, min = 10, max = 2000, nullable = false, isGraphql = true, optional = true, checkSql = true)` |
| `@NumberField` | `(text: string, min?, max?, isInt = false, nullable = false, isGraphql = true, optional = true)` |
| `@DateField` | `(text: string, nullable = false, isGraphql = true, optional = true)` |
| `@BooleanField` | `(nullable = false, isGraphql = true, optional = true)` |
| `@UsernameField` | `(nullable = false, isGraphql = true, optional = true, checkSql = true)` |
| `@EnumField` | `(enumType: object, name: string, nullable = false, isGraphql = true, optional = true)` *(GraphQL `String`)* |

### `LowerWords`, `CapitalizeWords`, `SQL_INJECTION_REGEX` & `ValidationPipe` Patch

- **`LowerWords` / `CapitalizeWords`:** Exported word-transform helpers (used by `TextField`, `DescriptionField`, `CapitalTextField`, and `NameField`; no `.trim()`).
- **`SQL_INJECTION_REGEX`:** Internal regex guard used by 14 of 15 decorators (not re-exported from the barrel).
- **`pipe/validation.pipe.ts` (`isPatched`):** Patches `NestValidationPipe.prototype.createExceptionFactory` automatically on import so `BadRequestException` exposes a flattened comma-joined `exception.message` while preserving the response array (`isPatched` is unconditionally `true`).

### 5-Algorithm Rate Limiter Engine

Exports **`InMemoryStore`** (used by default inside `RateLimiter()` / `@RateLimit()` because `RateLimiterConfig` has no `store` property) and **`RedisStore(redisService?)`** (pass explicitly to `createAlgorithm(config, new RedisStore(redisService))` for distributed rate limiting), plus `createAlgorithm`, `RATE_LIMITER_KEY`, all 5 algorithm classes, `extractIp`, `skipIntrospection: true`, and callbacks (`onAllowed`, `onLimitReached`).

| Algorithm (`RateLimiterAlgorithm`) | Characteristics | Ideal Use Case |
| :--- | :--- | :--- |
| **`TOKEN_BUCKET`** | Fixed capacity replenished steadily (`limit / windowMs`); allows short bursts. | General public REST/GraphQL APIs |
| **`LEAKING_BUCKET`** | Numeric queue level drained at a constant outflow rate; smooths traffic spikes. | Payment / webhook / downstream-sensitive endpoints |
| **`FIXED_WINDOW_COUNTER`** | Simple counter resetting every window; lowest memory, possible boundary burst. | Telemetry & coarse rate caps |
| **`SLIDING_WINDOW_LOG`** | Exact timestamp log per key; zero boundary burst, higher memory usage. | Login, OTP, password reset, security-critical routes |
| **`SLIDING_WINDOW_COUNTER`** | Weighted blend of previous & current counters; near-exact accuracy, low memory. | High-throughput production APIs |

### DTO & Rate-Limit Code Examples

```typescript
// register.dto.ts — Works for both GraphQL (@InputType) and REST
import { InputType } from '@nestjs/graphql';
import {
  EmailField,
  PasswordField,
  PhoneField,
  NameField,
} from '@bts-soft/core';

@InputType()
export class RegisterDto {
  @NameField('Name', 2, 100, false, true, false)
  name: string;

  // nullable = false, isGraphql = true, optional = false
  @EmailField(false, true, false)
  email: string;

  @PasswordField()
  password: string;

  @PhoneField('EG', false, true, false)
  phone: string;
}
```

```typescript
// otp.controller.ts — Protect a sensitive route with SLIDING_WINDOW_LOG
import { Controller, Post } from '@nestjs/common';
import { RateLimit, RateLimiterAlgorithm } from '@bts-soft/core';

@Controller('otp')
export class OtpController {
  @RateLimit({
    algorithm: RateLimiterAlgorithm.SLIDING_WINDOW_LOG,
    limit: 5,
    windowMs: 60_000,
    message: 'Too many OTP requests. Please wait before retrying.',
    statusCode: 429,
    onLimitReached: (key, info) => {
      console.warn(`Blocked ${key} — retry in ${info.retryAfterSeconds}s`);
    },
  })
  @Post('send')
  sendOtp() {
    return { queued: true };
  }
}
```

---

## Package 3: `@bts-soft/common` (`v1.6.6`)

[![npm](https://img.shields.io/npm/v/@bts-soft/common?style=flat-square&color=CB3837&logo=npm)](https://www.npmjs.com/package/@bts-soft/common)
[![Source](https://img.shields.io/badge/Source-packages%2Fcommon-181717?style=flat-square&logo=github)](https://github.com/Omar-Sa6ry/bts-soft/tree/main/packages/common)
[![Package README](https://img.shields.io/badge/Docs-README-0969DA?style=flat-square&logo=readthedocs&logoColor=white)](https://github.com/Omar-Sa6ry/bts-soft/blob/main/packages/common/README.md)

The shared NestJS standard library for the entire ecosystem: ORM-agnostic base entities/responses, standardized REST/GraphQL envelopes, SQL injection protection, correlation-ID logging, distributed locking & idempotency, pagination DTOs, and multi-strategy ID generation.

### ORM-Agnostic Bases & Sub-Path Exports

Main barrel (`@bts-soft/core` / `@bts-soft/common`) exports `AgnosticEntity`, `AgnosticResponse`, `BaseEntity`, `BaseResponse`, and **`PrismaBase`**. Heavy ORM bases are isolated as sub-paths on `@bts-soft/common` so peer dependencies stay strictly optional:

| Import Path | Target | Notes |
| :--- | :--- | :--- |
| `@bts-soft/common/core` | `AgnosticEntity` | Zero-ORM base entity |
| `@bts-soft/common/prisma` | `PrismaBase`, `IPrismaEntity` | Also re-exported from `@bts-soft/core` |
| `@bts-soft/common/typeorm` | `TypeOrmBaseEntity` | Requires optional `typeorm` peer |
| `@bts-soft/common/sequelize` | `SequelizeBaseEntity` | Requires optional `sequelize-typescript` peer |
| `@bts-soft/common/mongoose` | `MongooseBaseEntity` | Requires optional `@nestjs/mongoose` peer |
| `@bts-soft/common/graphql` | `GraphqlBaseEntity` | GraphQL base type |
| `@bts-soft/common/interceptors` | `GeneralResponseInterceptor` | Response envelope interceptor |
| `@bts-soft/common/filters` | `RestExceptionFilter` | Global REST exception filter |
| `@bts-soft/common/resilience` | Resilience exports | `ResilienceModule`, `DistributedLockService`, `@DistributedLock`, `IdempotencyInterceptor`, `@Idempotent`, `IDEMPOTENT_METADATA`, `IdempotentOptions`, `DistributedLockOptions` |

### Interceptors, Filters & `ResponseFormatter`

| Component | Exact Behavior (from Source) |
| :--- | :--- |
| **`ResponseFormatter`** | Formats success into `{ success, statusCode, message, timeStamp, pagination, url, items, data }` and errors into `{ success: false, statusCode, message, timeStamp, error }`. |
| **`GeneralResponseInterceptor`** | Wraps REST responses in `ResponseFormatter.formatSuccess()`; leaves GraphQL payloads untouched and rethrows GraphQL errors. |
| **`RequestLoggingInterceptor`** | Extracts `x-correlation-id` / `x-request-id` (or creates a UUID), stores it in `RequestContext` (`AsyncLocalStorage`), and logs method/target, status, and duration using `CommonLoggerService`. |
| **`SqlInjectionInterceptor`** | Takes `Reflector` in its constructor. Scans REST (`body`, `query`, `params`) and GraphQL (`getArgs()`) recursively (depth limit `10`, skips strings `< 4` chars) against 5 SQLi attack classes: logic bypasses, `UNION SELECT`, stacked queries, time-delay attacks (`WAITFOR DELAY`, `DBMS_LOCK.SLEEP`, `pg_sleep`, `sleep()`), and `EXEC xp_cmdshell` / `sp_executesql`. Respects `@SkipSqlCheck()`. |
| **`setupInterceptors(app)`** | Helper in `main.interceptor.ts` registering `ClassSerializerInterceptor`, `SqlInjectionInterceptor`, and `GeneralResponseInterceptor` (in that order). |
| **`RestExceptionFilter`** | Global REST filter returning `ResponseFormatter.formatError(exception)` plus `statusCode` and `path: request.url`. |
| **`HttpExceptionFilter`** | GraphQL exception filter (`src/graphql/errorHandling.filter.ts`) for Apollo resolvers. |

### Decorators, DTOs, Logging & Infrastructure Modules

- **Decorators:** `@CurrentUser()`, `@Public()` (`IS_PUBLIC_KEY`), `@SkipSqlCheck()` (`SKIP_SQL_CHECK_KEY`)
- **DTOs:** `CurrentUserDto` (`id`, `email`, `roles: string[]`), `PaginationDto` (`page` min `1` default `1`, `limit` `1–100` default `10`), `PaginationInfo` (`totalPages`, `currentPage`, `totalItems`) — compatible with REST and GraphQL.
- **GraphQL:** `GraphqlModule`, `GraphqlBaseEntity`, `GraphqlBaseResponse`.
- **Logging:** `CommonLoggerService` (`LogLevel`), `RequestContext` (`RequestContextData`).
- **Infrastructure Modules:** `ConfigModule`, `ThrottlingModule`, `TranslationModule`, `ResilienceModule`.
- **Production Utilities:** `disableConsoleInProduction`, `displayAppBanner(appName, port)`.

### Distributed `IdGenerator` (4 Strategies)

From `packages/common/src/utils/id-generator.ts`:

| Strategy | Format | Key Details |
| :--- | :--- | :--- |
| **`'ulid'`** *(default)* | 128-bit sortable | Lexicographically sortable ULID |
| **`'uuid'`** | RFC 4122 v4 | `crypto.randomUUID()` |
| **`'snowflake'`** | 64-bit sortable integer string | Epoch `2024-01-01`, 41-bit ms timestamp, 10-bit worker ID (`0–1023`), 12-bit sequence (`0–4095`) |
| **`'cuid'`** | Collision-resistant sortable | Base36 timestamp + sequence counter + random entropy |

```typescript
import { IdGenerator } from '@bts-soft/core';

IdGenerator.setWorkerId(3);
IdGenerator.setDefaultStrategy('snowflake');

const id = IdGenerator.generate();       // Snowflake ID string
const traceId = IdGenerator.generate('ulid');
```

### Resilience Module (`@Idempotent` & `@DistributedLock`)

```typescript
import { Injectable } from '@nestjs/common';
import { DistributedLock, DistributedLockService, Idempotent } from '@bts-soft/core';

@Injectable()
export class PayoutService {
  constructor(readonly distributedLockService: DistributedLockService) {}

  @DistributedLock((payoutId: string) => `lock:payout:${payoutId}`, { ttlMs: 15_000 })
  async executePayout(payoutId: string) {
    // Runs mutually exclusively across all horizontal replicas
  }
}

// Protect mutating endpoints with IdempotencyInterceptor + @Idempotent({ ttl: 300 }) (seconds)
```

---

## Package 4: `@bts-soft/cache` (`v1.2.5`)

[![npm](https://img.shields.io/npm/v/@bts-soft/cache?style=flat-square&color=CB3837&logo=npm)](https://www.npmjs.com/package/@bts-soft/cache)
[![Source](https://img.shields.io/badge/Source-packages%2Fcache-181717?style=flat-square&logo=github)](https://github.com/Omar-Sa6ry/bts-soft/tree/main/packages/cache)
[![Package README](https://img.shields.io/badge/Docs-README-0969DA?style=flat-square&logo=readthedocs&logoColor=white)](https://github.com/Omar-Sa6ry/bts-soft/blob/main/packages/cache/README.md)

The Redis backbone powering `@bts-soft/core`, `@bts-soft/notifications`, optional Redis rate-limiting in `@bts-soft/validation`, distributed resilience in `@bts-soft/common`, and Socket.IO clustering in `nest-starter`.

### Dual-Generation `@nestjs/cache-manager` Support

`RedisConfigService` inspects the installed `@nestjs/cache-manager` major version automatically:
- **v2 (`cache-manager@v5`, Nest ≤10):** Configures legacy `store: cache-manager-ioredis` with TTL in **seconds** (`3600`).
- **v3+ (`cache-manager@v6/v7`, Nest 11/12):** Configures Keyv `stores: [createRedisKeyvStore(redisClient)]` *(internal helper, prefix `bts:cache:`)* with TTL in **milliseconds** (`3600 * 1000`), preventing silent fallback to an in-memory cache.

### `RedisService` Facade — All 15 Specialized Services

| Category | Backing Service | Methods |
| :--- | :--- | :--- |
| **Key-Value** | `CoreRedisService` | `set`, `setForever`, `update`, `get`, `getOrSet`, `del`, `mSet`, `setNX` |
| **Strings** | `StringRedisService` | `getSet`, `strlen`, `append`, `getRange`, `setRange`, `mGet` |
| **Numbers** | `NumberRedisService` | `incr`, `incrBy`, `incrByFloat`, `decr`, `decrBy` |
| **Utility & Lua** | `UtilityRedisService` | `exists`, `expire`, `ttl`, `pttl`, `persist`, `delByPattern`, `eval` |
| **Hashes** | `HashRedisService` | `hSet`, `hGet`, `hGetAll`, `hDel`, `hExists`, `hKeys`, `hVals`, `hLen`, `hIncrBy`, `hIncrByFloat`, `hSetNX` |
| **Sets** | `OperationRedisService` | `sAdd`, `sRem`, `sMembers`, `sIsMember`, `sCard`, `sPop`, `sMove`, `sDiff`, `sDiffStore`, `sInter`, `sInterStore`, `sUnion`, `sUnionStore` |
| **Sorted Sets** | `SortedORedisService` | `zAdd`, `zRange`, `zRangeByScore`, `zRevRange`, `zCard`, `zScore`, `zRank`, `zRevRank`, `zIncrBy`, `zRem`, `zRemRangeByRank`, `zRemRangeByScore`, `zCount`, `zUnionStore`, `zInterStore` |
| **Lists** | `ListORedisService` | `lPush`, `rPush`, `lPop`, `rPop`, `lRange`, `lLen`, `lIndex`, `lInsert`, `lRem`, `lTrim`, `rPopLPush`, `lSet`, `lPos` |
| **HyperLogLog** | `HyperLogLogRedisService` | `pfAdd`, `pfCount`, `pfMerge`, `pfDebug`, `pfClear` |
| **Geospatial** | `GeoRedisService` | `geoAdd`, `geoPos`, `geoDist` (`m`/`km`/`mi`/`ft`), `geoHash`, `geoRemove` |
| **Transactions** | `TransactionRedisService` | `multiExecute`, `watch`, `unwatch`, `withTransaction`, `discard`, `transactionGetSet` |
| **Pub/Sub** | `PubSubRedisService` | `publish`, `subscribe`, `pSubscribe`, `unsubscribe`, `pUnsubscribe`, `getSubscriptions`, `getChannels`, `getSubCount`, `createMessageHandler` |
| **Distributed Locks** | `LockRedisService` | `acquireLock`, `releaseLock`, `extendLock`, `isLocked`, `getLockValue`, `waitForLock` |
| **Streams** | `StreamRedisService` | `xAdd`, `xRead`, `xGroupCreate`, `xReadGroup`, `xAck`, `xLen` |
| **Bitmaps** | `BitmapRedisService` | `setBit`, `getBit`, `bitCount`, `bitOp` (`AND`/`OR`/`XOR`/`NOT`) |

### Health Checks & Observability Hooks

- **`RedisHealth`**: Pings Redis during `onModuleInit()` (logs and rethrows on failure so the host app handles startup errors) and exposes `check(): Promise<{ status: 'up' | 'down'; latencyMs: number; error?: string }>` for Kubernetes liveness/readiness probes.
- **`RedisObservabilityService`** (`REDIS_OBSERVABILITY_OPTIONS`): Tracks `hits`, `misses`, `sets`, `deletes`, `errors`, `totalCommands`, `totalLatencyMs`, `avgLatencyMs`, `hitRate` with hooks (`onCacheHit`, `onCacheMiss`, `onCacheSet`, `onCacheDelete`, `onCommandError`, `onSlowCommand`).

---

## Full Production Bootstrap & Module Example

```typescript
// src/main.ts
import { NestFactory, Reflector } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import {
  IdGenerator,
  CommonLoggerService,
  RestExceptionFilter,
  GeneralResponseInterceptor,
  SqlInjectionInterceptor,
  RequestLoggingInterceptor,
  isPatched, // Confirms @bts-soft/validation patched NestValidationPipe
} from '@bts-soft/core';
import { AppModule } from './app.module';

async function bootstrap() {
  IdGenerator.setDefaultStrategy('snowflake');

  const logger = new CommonLoggerService();
  const app = await NestFactory.create(AppModule, { logger });

  if (isPatched) {
    logger.log('ValidationPipe exception formatting patch active', 'Bootstrap');
  }

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );
  app.useGlobalFilters(new RestExceptionFilter());
  app.useGlobalInterceptors(
    new RequestLoggingInterceptor(),
    new SqlInjectionInterceptor(app.get(Reflector)),
    new GeneralResponseInterceptor(),
  );

  const port = Number(process.env.PORT ?? 3000);
  await app.listen(port);
  logger.log(`Server running on http://localhost:${port}`, 'Bootstrap');
}
bootstrap();
```

```typescript
// src/app.module.ts
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { BullModule } from '@nestjs/bullmq';
import {
  RedisModule,
  ResilienceModule,
  NotificationModule,
} from '@bts-soft/core';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    BullModule.forRoot({
      connection: {
        host: process.env.REDIS_HOST || 'localhost',
        port: Number(process.env.REDIS_PORT || 6379),
      },
    }),
    RedisModule,
    ResilienceModule,
    NotificationModule.register(),
  ],
})
export class AppModule {}
```

---

## Security Model

1. **DTO Validation & Normalization:** 15 composite decorators with `SQL_INJECTION_REGEX` checks and strict `ValidationPipe` enforcement.
2. **SQL Injection Screening:** `SqlInjectionInterceptor` inspects REST & GraphQL payloads recursively (max depth `10`) across 5 attack categories, with explicit opt-out via `@SkipSqlCheck()`.
3. **SSRF Protection:** `SsrfValidator` + `SafeAgentFactory` block loopback (`127.0.0.0/8`, `::1`, `::`), private RFC 1918, link-local/cloud metadata (`169.254.0.0/16`, `fe80::/10`), IPv6 ULA (`fc00::/7`), CGNAT (`100.64.0.0/10`), and `0.0.0.0/8` targets after DNS resolution.
4. **Rate Limiting:** 5 algorithms for REST/GraphQL (`@RateLimit()`) plus Redis-backed per-recipient/channel notification quotas (`RedisRateLimiter`).
5. **Distributed Safety:** `RedisDeduplicationStore`, `IdempotencyInterceptor`, and `DistributedLockService` prevent duplicate side effects and race conditions across replicas.
6. **Error Hygiene:** `ResponseFormatter` produces consistent, sanitized JSON error envelopes without leaking stack traces.

See [SECURITY.md](https://github.com/Omar-Sa6ry/bts-soft/blob/main/SECURITY.md) for reporting vulnerabilities.

---

## Complete Environment Variable Reference

| Subsystem | Variables |
| :--- | :--- |
| **Runtime (`common`)** | `NODE_ENV` (`development` / `test` / `staging` / `production`), `PORT` (default `3000`) |
| **Redis (`cache`)** | `REDIS_HOST` (`localhost`), `REDIS_PORT` (`6379`), `REDIS_PASSWORD`, `REDIS_DB` (`0`), `REDIS_TLS` / `REDISTLS` |
| **Email (`notifications`)** | `EMAIL_PROVIDER` (`nodemailer`), `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_SERVICE`, `EMAIL_USER`, `EMAIL_PASS`, `EMAIL_SENDER`, `SENDGRID_API_KEY`, `AWS_SES_ACCESS_KEY_ID`, `AWS_SES_SECRET_ACCESS_KEY`, `AWS_SES_REGION` |
| **SMS (`notifications`)** | `SMS_PROVIDER` (`twilio`), `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_SMS_NUMBER`, `SMSMISR_USERNAME`, `SMSMISR_PASSWORD`, `SMSMISR_SENDER`, `SMSMISR_ENVIRONMENT` (`1`), `VONAGE_API_KEY`, `VONAGE_API_SECRET`, `VONAGE_SENDER` |
| **WhatsApp (`notifications`)** | `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_WHATSAPP_NUMBER` |
| **Push (`notifications`)** | `FIREBASE_SERVICE_ACCOUNT_PATH` (or inline `PROJECT_ID`, `CLIENT_EMAIL`, `PRIVATE_KEY`), `ONESIGNAL_APP_ID`, `ONESIGNAL_REST_API_KEY`, `WEB_PUSH_PUBLIC_KEY`, `WEB_PUSH_PRIVATE_KEY`, `WEB_PUSH_SUBJECT` |
| **In-App (`notifications`)** | `IN_APP_PROVIDER` (`pusher`), `PUSHER_APP_ID`, `PUSHER_KEY`, `PUSHER_SECRET`, `PUSHER_CLUSTER` |
| **Chat (`notifications`)** | `TELEGRAM_BOT_TOKEN`, `DISCORD_WEBHOOK_URL`, `TEAMS_WEBHOOK_URL`, `SLACK_WEBHOOK_URL`, `SLACK_BOT_TOKEN`, `SLACK_DEFAULT_CHANNEL`, `FB_PAGE_ACCESS_TOKEN`, `FB_GRAPH_API_VERSION` (`v18.0`) |
| **Webhook (`notifications`)** | `WEBHOOK_DEFAULT_SIGNING_SECRET` |

---

## Building, Workspace Linking & Publishing

```bash
# Inside packages/core
npm run build

# From monorepo root (builds all leaf packages BEFORE @bts-soft/core)
pnpm install --no-frozen-lockfile --config.link-workspace-packages=true
pnpm run build:all

# Publishing checklist:
# Always publish leaf packages (cache, notifications, validation, common) FIRST,
# then publish @bts-soft/core LAST so pinned versions always exist on npm.
npm publish --access public
```

---

## Related Links & Documentation

| Resource | Local Path | External / GitHub URL |
| :--- | :--- | :--- |
| **Root Monorepo README** | [README.md](https://github.com/Omar-Sa6ry/bts-soft/blob/main/README.md) | [GitHub Repo](https://github.com/Omar-Sa6ry/bts-soft) |
| **Architecture Guide** | [ARCHITECTURE.md](https://github.com/Omar-Sa6ry/bts-soft/blob/main/ARCHITECTURE.md) | [View on GitHub](https://github.com/Omar-Sa6ry/bts-soft/blob/main/ARCHITECTURE.md) |
| **System Design** | [SYSTEM_DESIGN.md](https://github.com/Omar-Sa6ry/bts-soft/blob/main/SYSTEM_DESIGN.md) | [View on GitHub](https://github.com/Omar-Sa6ry/bts-soft/blob/main/SYSTEM_DESIGN.md) |
| **Contributing** | [CONTRIBUTING.md](https://github.com/Omar-Sa6ry/bts-soft/blob/main/CONTRIBUTING.md) | [View on GitHub](https://github.com/Omar-Sa6ry/bts-soft/blob/main/CONTRIBUTING.md) |
| **Security Policy** | [SECURITY.md](https://github.com/Omar-Sa6ry/bts-soft/blob/main/SECURITY.md) | [View on GitHub](https://github.com/Omar-Sa6ry/bts-soft/blob/main/SECURITY.md) |
| **Code of Conduct** | [CODE_OF_CONDUCT.md](https://github.com/Omar-Sa6ry/bts-soft/blob/main/CODE_OF_CONDUCT.md) | [View on GitHub](https://github.com/Omar-Sa6ry/bts-soft/blob/main/CODE_OF_CONDUCT.md) |
| **`@bts-soft/notifications`** | [README](https://github.com/Omar-Sa6ry/bts-soft/blob/main/packages/notifications/README.md) | [npm](https://www.npmjs.com/package/@bts-soft/notifications) · [GitHub](https://github.com/Omar-Sa6ry/bts-soft/tree/main/packages/notifications) |
| **`@bts-soft/validation`** | [README](https://github.com/Omar-Sa6ry/bts-soft/blob/main/packages/validation/README.md) | [npm](https://www.npmjs.com/package/@bts-soft/validation) · [GitHub](https://github.com/Omar-Sa6ry/bts-soft/tree/main/packages/validation) |
| **`@bts-soft/common`** | [README](https://github.com/Omar-Sa6ry/bts-soft/blob/main/packages/common/README.md) | [npm](https://www.npmjs.com/package/@bts-soft/common) · [GitHub](https://github.com/Omar-Sa6ry/bts-soft/tree/main/packages/common) |
| **`@bts-soft/cache`** | [README](https://github.com/Omar-Sa6ry/bts-soft/blob/main/packages/cache/README.md) | [npm](https://www.npmjs.com/package/@bts-soft/cache) · [GitHub](https://github.com/Omar-Sa6ry/bts-soft/tree/main/packages/cache) |
| **`@bts-soft/upload` (standalone)** | [README](https://github.com/Omar-Sa6ry/bts-soft/blob/main/packages/upload/README.md) | [npm](https://www.npmjs.com/package/@bts-soft/upload) · [GitHub](https://github.com/Omar-Sa6ry/bts-soft/tree/main/packages/upload) |
| **`@bts-soft/create-starter` CLI** | — | [npm](https://www.npmjs.com/package/@bts-soft/create-starter) · [nest-starter](https://github.com/Omar-Sa6ry/nest-starter) |
| **Issue Tracker** | — | [bts-soft Issues](https://github.com/Omar-Sa6ry/bts-soft/issues) |

---

## Frequently Asked Questions

**1. Why use `@bts-soft/core` instead of installing the 4 packages individually?**
It guarantees all four packages share verified, compatible versions in one install and gives you a single import path (`@bts-soft/core`).

**2. Is `@bts-soft/upload` included in `@bts-soft/core`?**
No. `@bts-soft/upload` (`v1.7.3`) is intentionally standalone — install it explicitly only in services that need file/media/chunked uploads.

**3. How do I import TypeORM, Sequelize, or Mongoose base entities?**
They are isolated behind sub-path exports on `@bts-soft/common` (`@bts-soft/common/typeorm`, `@bts-soft/common/sequelize`, `@bts-soft/common/mongoose`) so you never install unused ORMs. `PrismaBase` is re-exported directly from `@bts-soft/core`.

**4. Why does `SqlInjectionInterceptor` take `Reflector`?**
So it can check `@SkipSqlCheck()` metadata on handlers/controllers. Either pass `new SqlInjectionInterceptor(app.get(Reflector))` in `main.ts` or register it via `APP_INTERCEPTOR` inside a NestJS module where DI injects `Reflector` automatically.

**5. Why are there two `RateLimiterConfig` types?**
`@bts-soft/validation` configures HTTP/GraphQL request throttling (5 algorithms), while `@bts-soft/notifications` configures notification dispatch throttling. `@bts-soft/core` exports validation's as `RateLimiterConfig` and notifications' as `NotificationRateLimiterConfig`.

---

## Author, Contact & License

**Omar Sabry** — Backend Software Engineer specializing in scalable **NestJS**, **Node.js**, **TypeScript**, distributed systems, **Redis**, **BullMQ**, and clean architecture.

| Platform | Contact / Link |
| :--- | :--- |
| **NPM** | [https://www.npmjs.com/~omarsabry](https://www.npmjs.com/~omarsabry) |
| **GitHub** | [https://github.com/Omar-Sa6ry](https://github.com/Omar-Sa6ry) |
| **Portfolio** | [https://omarsabry.vercel.app/](https://omarsabry.vercel.app/) |
| **LinkedIn** | [https://www.linkedin.com/in/engomarsabry](https://www.linkedin.com/in/engomarsabry) |
| **Email** | [omarsabry.dev@gmail.com](mailto:omarsabry.dev@gmail.com) |
| **Phone** | `+201091854368` |
| **WhatsApp** | [https://wa.me/201091854368](https://wa.me/201091854368) |

Licensed under the **[MIT License](https://opensource.org/licenses/MIT)**.
