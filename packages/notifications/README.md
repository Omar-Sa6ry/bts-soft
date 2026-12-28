# @bts-soft/notifications

[![npm version](https://img.shields.io/npm/v/@bts-soft/notifications?style=flat-square&color=CB3837&logo=npm)](https://www.npmjs.com/package/@bts-soft/notifications)
[![npm downloads](https://img.shields.io/npm/dm/@bts-soft/notifications?style=flat-square&color=CB3837&logo=npm)](https://www.npmjs.com/package/@bts-soft/notifications)
[![Node.js](https://img.shields.io/badge/Node.js-%3E%3D20.17.0-339933?style=flat-square&logo=node.js&logoColor=white)](https://nodejs.org)
[![NestJS](https://img.shields.io/badge/NestJS-%3E%3D11.0.0-E0234E?style=flat-square&logo=nestjs&logoColor=white)](https://nestjs.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=flat-square)](https://opensource.org/licenses/MIT)

An enterprise-grade, asynchronous multi-channel notification engine for NestJS powered by **BullMQ** and **Redis**. Orchestrates delivery across **13 communication channels** with provider failover, user preference filtering, timezone-aware quiet hours, bounded duplicate suppression, distributed circuit breakers, dead-letter queue (DLQ) replay, transactional outbox relay, delivery receipts (DLR), SSRF defense, W3C tracing, and Handlebars + `nestjs-i18n` templates.

---

## Table of Contents

- [Architectural Overview](#architectural-overview)
- [Supported Channels and Providers (All 13)](#supported-channels-and-providers-all-13)
- [Installation and Dependencies](#installation-and-dependencies)
- [Quick Start and Module Registration](#quick-start-and-module-registration)
- [Configuration Reference](#configuration-reference)
- [Public API, Enums, Tokens, and Defaults](#public-api-enums-tokens-and-defaults)
- [Core Operational Features](#core-operational-features)
- [Detailed Channel Documentation](#detailed-channel-documentation)
- [Testing and Building](#testing-and-building)
- [Repository and Links](#repository-and-links)
- [License](#license)
- [Author and Contact](#author-and-contact)

---

## Architectural Overview

<p align="center">
  <img src="https://raw.githubusercontent.com/Omar-Sa6ry/bts-soft/main/packages/notifications/assets/notifications-architecture.gif" alt="@bts-soft/notifications Architecture" width="100%" />
</p>

The engine splits execution into two stages:

```text
Client Application
       |
       v
+----------------------------------------------------------------------------+
|                         PRE-FLIGHT PIPELINE                                |
|                                                                            |
|  1. Expiration Check       -> Skip if message.expiresAt has elapsed        |
|  2. Deduplication Store    -> Redis atomic reservation (idempotencyKey)    |
|  3. User Preferences       -> Opt-out check (TRANSACTIONAL/SECURITY bypass)|
|  4. Rate Limiter           -> Per-recipient / per-channel quota guard      |
|  5. Scheduling / Quiet Hrs -> scheduledAt or quietHours delay (HIGH/CRIT   |
|                               priority bypasses quiet hours)               |
|  6. Audit Log              -> Persist PENDING / QUEUED via repository      |
+----------------------------------------------------------------------------+
       |
       v  BullMQ Queues: `send-notification` & `send-notification-{channel}`
+----------------------------------------------------------------------------+
|                       WORKER DISPATCH PIPELINE                             |
|                                                                            |
|  1. Worker Activation      -> Update status to PROCESSING                  |
|  2. Backlog Expiry Guard   -> Discard jobs past expiresAt as EXPIRED       |
|  3. Template Compilation   -> Handlebars (LruCache, cap 500) + i18n        |
|  4. Circuit Breaker        -> RedisCircuitBreakerStore (CLOSED/OPEN/HALF)  |
|  5. SSRF-Safe Agent        -> SsrfValidator + SafeAgentFactory             |
|  6. Channel Dispatch       -> Primary provider (+ fallback chain on 5xx)   |
|       |-- NotificationClientError -> Fail immediately (skip fallback)      |
|       |-- Retryable error         -> Backoff retry -> DeadLetterQueue      |
|  7. Observability          -> LoggingNotificationObserver + Metrics        |
+----------------------------------------------------------------------------+
```

---

## Supported Channels and Providers (All 13)

Each channel has a dedicated BullMQ queue (`send-notification-${ChannelType.X}`) processed by its specialized worker in `notification.processors.ts`, plus the primary `send-notification` queue (`NOTIFICATION_QUEUE_NAME`) handled by `NotificationProcessor`:

| # | `ChannelType` Enum Value | Channel Class | Processor Class | Built-in Providers / Actual Behavior |
| :---: | :--- | :--- | :--- | :--- |
| 1 | `EMAIL` (`"email"`) | `EmailChannel` | `EmailProcessor` | `NodemailerMailProvider` *(default)*, `SesMailProvider`, `TwilioMailProvider` *(SendGrid v3 REST API, logs `provider: "sendgrid"`)* with failover. |
| 2 | `SMS` (`"sms"`) | `SmsChannel` | `SmsProcessor` | `TwilioSmsProvider` *(default)*, `VonageSmsProvider`, `SmsMisrProvider` with E.164 normalization & failover. |
| 3 | `FIREBASE_FCM` (`"firebase_fcm"`) | `FirebaseChannel` | `FirebaseFcmProcessor` | `firebase-admin` token unicast (`recipientId` required; spreads `channelOptions`). |
| 4 | `WEB_PUSH` (`"web_push"`) | `WebPushChannel` | `WebPushProcessor` | Native Web Push (`web-push`, VAPID / RFC 8291 & 8292). |
| 5 | `ONESIGNAL` (`"onesignal"`) | `OneSignalChannel` | `OneSignalProcessor` | `@onesignal/node-onesignal` (`include_aliases`, `included_segments`, `include_subscription_ids`). |
| 6 | `WHATSAPP` (`"whatsapp"`) | `WhatsAppChannel` | `WhatsAppProcessor` | Twilio WhatsApp API (logs `provider: "whatsapp_twilio"`). |
| 7 | `TELEGRAM` (`"telegram"`) | `TelegramChannel` | `TelegramProcessor` | `node-telegram-bot-api` + `TelegramModule`, `TelegramService`, `TelegramController` (`GET`/`POST /telegram/webhook`). |
| 8 | `DISCORD` (`"discord"`) | `DiscordChannel` | `DiscordProcessor` | Discord Webhooks (currently posts `{ content: body }`; SSRF-protected). |
| 9 | `SLACK` (`"slack"`) | `SlackChannel` | `SlackProcessor` | Slack Web API (`chat.postMessage`) & Incoming Webhooks (`text` + `blocks`; SSRF-protected in webhook mode). |
| 10 | `TEAMS` (`"teams"`) | `TeamsChannel` | `TeamsProcessor` | Teams Incoming Webhooks (currently posts `{ text: body }`; SSRF-protected). |
| 11 | `MESSENGER` (`"facebook_messenger"`) | `FacebookMessengerChannel` | `FacebookMessengerProcessor` | Meta Graph Send API (`recipientId` = PSID; default `FB_GRAPH_API_VERSION = v18.0`). |
| 12 | `IN_APP` (`"in_app"`) | `InAppChannel` | `InAppProcessor` | `PusherInAppProvider` (`recipientId` = exact Pusher channel name, default event `"notification"`). |
| 13 | `WEBHOOK` (`"webhook"`) | `WebhookChannel` | `WebhookProcessor` | Outbound HTTP/HTTPS JSON envelope with HMAC SHA-256 `X-Webhook-Signature` (raw hex) & SSRF defense. |

---

## Installation and Dependencies

```bash
# npm
npm install @bts-soft/notifications @bts-soft/cache @nestjs/common @nestjs/core @nestjs/config --legacy-peer-deps

# pnpm
pnpm add @bts-soft/notifications @bts-soft/cache @nestjs/common @nestjs/core @nestjs/config
```

> **Note:** Pass `--legacy-peer-deps` with `npm` due to transitive `@nestjs/axios` / `@nestjs/bullmq` / `bullmq` peer-dependency ranges across NestJS 11 & 12 projects.

### Runtime Engines

| Engine | Minimum Version |
| :--- | :--- |
| Node.js | `>= 20.17.0` |
| npm | `>= 10.0.0` |

### Peer Dependencies (Install in Host App)

| Package | Version | Required |
| :--- | :--- | :--- |
| `@bts-soft/cache` | `>= 1.2.5` | **Yes** |
| `@nestjs/common` | `>= 11.0.0` | **Yes** |
| `@nestjs/core` | `>= 11.0.0` | **Yes** |
| `@nestjs/config` | `>= 4.0.0` | **Yes** |
| `@nestjs/graphql` | `>= 13.0.0` | Optional |

*(Note: `@nestjs/bullmq >=11.0.5` and `bullmq >=5.81.5` are direct `dependencies`, bundled automatically — you only need to register `BullModule.forRoot(...)` in your host app.)*

---

## Quick Start and Module Registration

`NotificationModule` is `@Global()`. Call `NotificationModule.register(options?)` (`Pick<DynamicModule, 'imports' | 'providers' | 'exports'>`) to override repositories, observers, rate limiters, deduplication stores, or retry policies:

```typescript
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { BullModule } from '@nestjs/bullmq';
import {
  NotificationModule,
  NOTIFICATION_LOG_REPOSITORY,
  NOTIFICATION_OUTBOX_REPOSITORY,
} from '@bts-soft/notifications';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    BullModule.forRoot({
      connection: {
        host: process.env.REDIS_HOST || '127.0.0.1',
        port: Number(process.env.REDIS_PORT) || 6379,
      },
    }),
    NotificationModule.register({
      providers: [
        // Implement abstract INotificationLogRepository (e.g. TypeORM / Prisma)
        {
          provide: NOTIFICATION_LOG_REPOSITORY,
          useClass: YourNotificationLogRepository,
        },
        // Optional durable transactional outbox repository
        {
          provide: NOTIFICATION_OUTBOX_REPOSITORY,
          useClass: YourNotificationOutboxRepository,
        },
      ],
      exports: [NOTIFICATION_LOG_REPOSITORY],
    }),
  ],
})
export class AppModule {}
```

*(Note: `InMemoryNotificationLogRepository` and `NotificationConfigService` are both exported from `@bts-soft/notifications`.)*

---

## Configuration Reference

`NotificationConfigService` reads the following 43 environment variables via `@nestjs/config` (plus 3 inline Firebase vars read directly from `process.env`):

```env
# Email (default EMAIL_PROVIDER = nodemailer; EMAIL_SENDER falls back to EMAIL_USER)
EMAIL_PROVIDER=nodemailer       # nodemailer | ses | sendgrid | twilio
EMAIL_HOST=smtp.example.com
EMAIL_PORT=587
EMAIL_SERVICE=                  # Optional: gmail | hotmail | etc. (Nodemailer)
EMAIL_USER=smtp_user
EMAIL_PASS=smtp_password
EMAIL_SENDER=noreply@example.com
SENDGRID_API_KEY=SG.xxxxxxxx    # SendGrid v3 REST API
AWS_SES_ACCESS_KEY_ID=AKIAxxxxxxxx
AWS_SES_SECRET_ACCESS_KEY=xxxxxxxx
AWS_SES_REGION=us-east-1

# SMS (default SMS_PROVIDER = twilio)
SMS_PROVIDER=twilio             # twilio | vonage | smsmisr
TWILIO_ACCOUNT_SID=ACxxxxxxxx
TWILIO_AUTH_TOKEN=xxxxxxxx
TWILIO_SMS_NUMBER=+1234567890
VONAGE_API_KEY=xxxxxxxx
VONAGE_API_SECRET=xxxxxxxx
VONAGE_SENDER=BTSNotify
SMSMISR_USERNAME=client_user
SMSMISR_PASSWORD=client_pass
SMSMISR_SENDER=Company
SMSMISR_ENVIRONMENT=1           # 1 = Live (default), 2 = Test

# WhatsApp
TWILIO_WHATSAPP_NUMBER=+14155238886

# Firebase FCM (Option 1: JSON file path, Option 2: all 3 inline process.env vars)
FIREBASE_SERVICE_ACCOUNT_PATH=/secrets/firebase-service-account.json
PROJECT_ID=                     # Inline Firebase project ID
CLIENT_EMAIL=                   # Inline Firebase client email
PRIVATE_KEY=                    # Inline Firebase private key

# OneSignal & Web Push
ONESIGNAL_APP_ID=xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx
ONESIGNAL_REST_API_KEY=xxxxxxxx
WEB_PUSH_PUBLIC_KEY=Bxxxxxxxx...
WEB_PUSH_PRIVATE_KEY=xxxxxxxx...
WEB_PUSH_SUBJECT=mailto:admin@example.com

# Chat & Bots
TELEGRAM_BOT_TOKEN=123456789:ABCdefGhIJKlmNoPQRsTUVwxyZ
DISCORD_WEBHOOK_URL=https://discord.com/api/webhooks/...
TEAMS_WEBHOOK_URL=https://outlook.office.com/webhook/...
SLACK_WEBHOOK_URL=https://hooks.slack.com/services/...
SLACK_BOT_TOKEN=xoxb-xxxxxxxx
SLACK_DEFAULT_CHANNEL=#general
FB_PAGE_ACCESS_TOKEN=EAAxxxxxxxx
FB_GRAPH_API_VERSION=v18.0      # Default: v18.0

# Webhook & In-App (default IN_APP_PROVIDER = pusher)
WEBHOOK_DEFAULT_SIGNING_SECRET=whsec_xxxxxxxx
IN_APP_PROVIDER=pusher
PUSHER_APP_ID=123456
PUSHER_KEY=xxxxxxxx
PUSHER_SECRET=xxxxxxxx
PUSHER_CLUSTER=eu
```

*(Redis host/port for BullMQ is configured in your host `BullModule.forRoot({ connection: { host, port } })`. Note: `REDIS_HOST`/`REDIS_PORT` are not read by `NotificationConfigService`, and `NOTIFICATION_RATE_LIMIT_WINDOW_MS`/`NOTIFICATION_RATE_LIMIT_MAX` are not read at runtime — configure rate limits via `NOTIFICATION_RATE_LIMITER_CONFIG`.)*

---

## Public API, Enums, Tokens, and Defaults

### Enums

| Enum | Exact Values |
| :--- | :--- |
| **`ChannelType`** (13) | `FIREBASE_FCM` (`"firebase_fcm"`), `MESSENGER` (`"facebook_messenger"`), `WHATSAPP` (`"whatsapp"`), `TELEGRAM` (`"telegram"`), `DISCORD` (`"discord"`), `TEAMS` (`"teams"`), `EMAIL` (`"email"`), `SMS` (`"sms"`), `SLACK` (`"slack"`), `WEBHOOK` (`"webhook"`), `ONESIGNAL` (`"onesignal"`), `WEB_PUSH` (`"web_push"`), `IN_APP` (`"in_app"`) |
| **`NotificationPriority`** | `CRITICAL = 1`, `HIGH = 2`, `NORMAL = 5`, `LOW = 10` |
| **`NotificationCategory`** | `TRANSACTIONAL` (`"transactional"`), `SECURITY` (`"security"`), `MARKETING` (`"marketing"`), `SYSTEM` (`"system"`), `COMMUNITY` (`"community"`) |
| **`NotificationStatus`** | `PENDING`, `QUEUED`, `PROCESSING`, `SENT`, `FAILED`, `RETRYING`, `EXPIRED`, `SKIPPED`, `DELIVERED`, `BOUNCED`, `OPENED` |
| **`NotificationSkipReason`** | `RATE_LIMITED`, `OPTED_OUT`, `DUPLICATE`, `EXPIRED` |
| **`CircuitState`** | `CLOSED`, `OPEN`, `HALF_OPEN` |

### DI Injection Tokens (`Symbol`) & Defaults

- **Symbols:** `NOTIFICATION_LOG_REPOSITORY`, `NOTIFICATION_OUTBOX_REPOSITORY`, `NOTIFICATION_RATE_LIMITER`, `NOTIFICATION_RATE_LIMITER_CONFIG`, `NOTIFICATION_DEDUP_STORE`, `USER_PREFERENCE_REPOSITORY`, `NOTIFICATION_OBSERVERS`, `NOTIFICATION_RETRY_CONFIG`
- **String Token (TemplateService):** `'TEMPLATE_CACHE_CAPACITY'` (default `500`)
- **`DEFAULT_RETRY_CONFIG`:** Default `{ attempts: 3, delay: 5000, backoffType: 'exponential', removeOnComplete: true, removeOnFail: false }`. Per-channel overrides: `EMAIL` (`5`, `10000`, `exponential`), `FIREBASE_FCM` (`5`, `3000`, `exponential`), `SMS` (`3`, `5000`, `fixed`), `WHATSAPP` (`3`, `5000`, `fixed`).
- **`DEFAULT_RATE_LIMITER_CONFIG`:** `{ windowMs: 60_000, maxRequests: 10 }`
- **`DEFAULT_DEDUP_TTL_MS`:** `86_400_000` (24 hours)
- **`DEFAULT_BULK_CONCURRENCY`:** `10`
- **`DEFAULT_NOTIFICATION_OUTBOX_MAX_ATTEMPTS`:** `8`

### `NotificationService` Methods

- `send(channel, message): Promise<void>`
- `sendWithResult(channel, message, options?: NotificationSendOptions): Promise<NotificationSendResult>`
- `sendBulk(requests, options?: NotificationBulkOptions): Promise<NotificationBulkResult[]>`
- `sendBatchFast(requests): Promise<NotificationBulkResult[]>`
- `listFailedJobs(channel, start = 0, end = 49): Promise<FailedNotificationJob[]>`
- `requeueFailedJob(channel, failedJobId): Promise<NotificationSendResult>`

### `NotificationMessage` Contract

- Core: `recipientId`, `body`, `title?`, `subject?`
- Email extras: `cc?`, `bcc?`, `replyTo?`, `attachments?` (`filename`, `content?`, `path?`, `contentType?`, `encoding?`, `disposition?`, `cid?`)
- Tracing: `traceparent?`, `tracestate?`, `correlationId?`
- Control & scheduling: `category?`, `priority?`, `idempotencyKey?`, `expiresAt?`, `scheduledAt?`, `quietHours?` (`start`, `end`, `timezone?`)
- Templating & channel-specific: `context?`, `lang?`, `channelOptions?`

### Additional Exported Services, Models & Errors

- **Errors:** `NotificationError`, `NotificationClientError`, `NotificationProviderError`, `NotificationExpiredError`, `NotificationDuplicateError`
- **Templates & Cache:** `TemplateService` (`render`, `renderFile`, `registerPartial`, `registerHelper`; built-in helpers: `formatDate`, `uppercase`, `lowercase`, `formatCurrency`, `ifEqual`), `LruCache` (`get`, `set`, `has`, `size`, `clear`; default capacity `500`), `II18nService`
- **Resilience:** `CircuitBreakerService` (`execute`, `recordSuccess`, `recordFailure`, `getStatus`, `isOpen`, `reset`; defaults: `failureThreshold=5`, `recoveryTimeoutMs=30000`, `halfOpenSuccessThreshold=2`), `RedisCircuitBreakerStore` (prefix `notif:cb:`, default TTL `120000` ms), `DeadLetterQueueService` (`listFailedJobs`, `getJobDiagnostics`, `replayJob`, `replayAll`, `purge`, `getStats`)
- **Outbox & Retention:** `NotificationOutboxRelay`, `INotificationOutboxRepository`, `NotificationLogRetentionService` (`pruneBefore(cutoff)`)
- **Deduplication, Preferences & Rate Limit:** `RedisDeduplicationStore`, `IDeduplicationStore`, `RedisUserPreferenceRepository`, `IUserPreferenceRepository`, `RedisRateLimiter`, `IRateLimiter`, `RateLimiterConfig`
- **Registry, Validation & Observers:** `ChannelRegistry`, `NotificationChannelFactory`, `PhoneValidationService` (`normalizePhoneNumber(phone, defaultCountry = 'EG')`), `INotificationObserver`, `LoggingNotificationObserver`, `NotificationMetricsObserver` (`snapshot()`, `reset()`), `recipientLogRef`
- **Security:** `SsrfValidator` (`validateUrl`, `assertPublicIp`), `SafeAgentFactory` (`createAgents`; defaults: `keepAlive: false`, `timeout: 10000`)
- **Telegram Module:** `TelegramModule`, `TelegramService`, `TelegramController`, `TelegramWebhookDto`, `TelegramMessageDto`, `TelegramChatDto`, `ITelegramUserRepository`, `TELEGRAM_USER_REPOSITORY`

---

## Core Operational Features

### 1. Multi-Tier Provider Failover

Failover chains are built as `[primaryProvider, ...candidates]` (deduplicated):
- **Email:** `candidates = ['ses', 'twilio', 'nodemailer']`. With the default `EMAIL_PROVIDER=nodemailer`, order is **`nodemailer -> ses -> twilio`**. With `EMAIL_PROVIDER=ses`, order is `ses -> twilio -> nodemailer`.
- **SMS:** `candidates = ['twilio', 'vonage', 'smsmisr']`. Default order is `twilio -> vonage -> smsmisr`.

Failover is skipped whenever an error is an instance of `NotificationClientError` (e.g. invalid recipient; SES `ThrottlingException` is excluded so failover still runs). Pass `channelOptions.disableFallback: true` to force a single provider.

### 2. Category Preferences & Opt-Out Scoping

Recipients may opt out of `MARKETING`, `SYSTEM`, and `COMMUNITY` categories. `TRANSACTIONAL` and `SECURITY` categories **always bypass opt-out checks** inside `RedisUserPreferenceRepository`.

### 3. Quiet Hours & Scheduling

`calculateDelay()` evaluates `message.scheduledAt` first, then recipient `quietHours` (timezone-aware via IANA `timezone`, e.g. `Africa/Cairo`). Quiet hours are bypassed when `message.priority` is **`NotificationPriority.HIGH` or `NotificationPriority.CRITICAL`** *(note: `calculateDelay()` checks priority only, not `message.category`)*.

### 4. Bounded Duplicate Suppression (Idempotency)

When `idempotencyKey` is set, `NotificationService` computes `sha256(JSON.stringify([channel, recipientId, idempotencyKey]))` and atomically reserves `notif:dedup:{hash}` in Redis for the configured TTL (`DEFAULT_DEDUP_TTL_MS = 24h`). Duplicate requests are marked `SKIPPED` with reason `DUPLICATE` (returning a newly generated `jobId`). **Note:** This provides bounded duplicate-request suppression, not guaranteed end-to-end exactly-once delivery by external providers.

### 5. SSRF Defense

`SsrfValidator` and `SafeAgentFactory` protect `WebhookChannel` and webhook modes of `DiscordChannel`, `TeamsChannel`, and `SlackChannel` (validating dynamic URLs via DNS resolution and checking every resolved IP at socket connection time). Blocks `localhost`, loopback (`127.0.0.0/8`, `::1`, `::`), RFC 1918 private ranges (`10/8`, `172.16/12`, `192.168/16`), link-local / cloud metadata (`169.254.0.0/16`, `fe80::/10`), IPv6 ULA (`fc00::/7`), CGNAT (`100.64.0.0/10`), and `0.0.0.0/8`.

### 6. Transactional Outbox Relay

`NotificationOutboxRelay.drainOnce(options?)` defaults: `{ batchSize: 50, leaseMs: 30_000, retryBaseDelayMs: 5_000, retryMaxDelayMs: 3_600_000 }`. Also provides `purgeCompletedBefore(cutoff)` and `requeueDeadLetter(id)`.

```typescript
await this.outboxRelay.drainOnce({
  batchSize: 100,
  leaseMs: 30_000,
  retryBaseDelayMs: 5_000,
  retryMaxDelayMs: 300_000,
});
```

### 7. Delivery Receipt (DLR) Processing

`NotificationDeliveryReceiptService.processReceipt(receipt): Promise<boolean>` accepts `{ provider, providerMessageId?, jobId?, status: 'delivered' | 'bounced' | 'failed' | 'opened', reason?, timestamp?, rawPayload? }` and returns `false` if no `INotificationLogRepository` is registered.

---

## Detailed Channel Documentation

- [Email Channel Documentation](https://github.com/Omar-Sa6ry/bts-soft/blob/main/packages/notifications/src/channels/mail/README.md)
- [SMS Channel Documentation](https://github.com/Omar-Sa6ry/bts-soft/blob/main/packages/notifications/src/channels/sms/README.md)
- [WhatsApp Channel Documentation](https://github.com/Omar-Sa6ry/bts-soft/blob/main/packages/notifications/src/channels/whatsapp/README.md)
- [Telegram Bot Channel Documentation](https://github.com/Omar-Sa6ry/bts-soft/blob/main/packages/notifications/src/channels/telegram/README.md)
- [Firebase Cloud Messaging Channel Documentation](https://github.com/Omar-Sa6ry/bts-soft/blob/main/packages/notifications/src/channels/firebase/README.md)
- [Native Web Push Channel Documentation](https://github.com/Omar-Sa6ry/bts-soft/blob/main/packages/notifications/src/channels/webpush/README.md)
- [OneSignal Channel Documentation](https://github.com/Omar-Sa6ry/bts-soft/blob/main/packages/notifications/src/channels/onesignal/README.md)
- [Discord Channel Documentation](https://github.com/Omar-Sa6ry/bts-soft/blob/main/packages/notifications/src/channels/discord/README.md)
- [Slack Channel Documentation](https://github.com/Omar-Sa6ry/bts-soft/blob/main/packages/notifications/src/channels/slack/README.md)
- [Microsoft Teams Channel Documentation](https://github.com/Omar-Sa6ry/bts-soft/blob/main/packages/notifications/src/channels/teams/README.md)
- [Facebook Messenger Channel Documentation](https://github.com/Omar-Sa6ry/bts-soft/blob/main/packages/notifications/src/channels/messenger/README.md)
- [In-App Pusher Channel Documentation](https://github.com/Omar-Sa6ry/bts-soft/blob/main/packages/notifications/src/channels/inapp/README.md)
- [Generic Webhook Channel Documentation](https://github.com/Omar-Sa6ry/bts-soft/blob/main/packages/notifications/src/channels/webhook/README.md)

---

## Testing and Building

```bash
# Build TypeScript output to dist/
npm run build

# Unit tests & coverage
npm run test
npm run test:watch
npm run test:cov

# End-to-End tests (Docker Compose Redis on port 6380)
npm run test:e2e

# E2E against a locally running Redis on port 6379
npm run test:e2e:local
```

---

## Repository and Links

- **npm Package:** [@bts-soft/notifications](https://www.npmjs.com/package/@bts-soft/notifications)
- **GitHub Source:** [packages/notifications](https://github.com/Omar-Sa6ry/bts-soft/tree/main/packages/notifications)
- **Monorepo Root:** [Omar-Sa6ry/bts-soft](https://github.com/Omar-Sa6ry/bts-soft)
- **Issues Tracker:** [bts-soft Issues](https://github.com/Omar-Sa6ry/bts-soft/issues)

---

## License

MIT ([LICENSE](https://opensource.org/licenses/MIT))

---

## Author and Contact

Built and maintained by **Omar Sabry** — Backend Software Engineer.

| Platform | Contact / Link |
| :--- | :--- |
| **NPM** | [https://www.npmjs.com/~omarsabry](https://www.npmjs.com/~omarsabry) |
| **GitHub** | [https://github.com/Omar-Sa6ry](https://github.com/Omar-Sa6ry) |
| **Portfolio** | [https://omarsabry.vercel.app/](https://omarsabry.vercel.app/) |
| **LinkedIn** | [https://www.linkedin.com/in/engomarsabry](https://www.linkedin.com/in/engomarsabry) |
| **Email** | [omarsabry.dev@gmail.com](mailto:omarsabry.dev@gmail.com) |
| **Phone** | `+201091854368` |
| **WhatsApp** | [https://wa.me/201091854368](https://wa.me/201091854368) |
