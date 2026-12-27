<p align="center">
  <img src="https://raw.githubusercontent.com/Omar-Sa6ry/bts-soft/main/assets/bts-soft-banner.gif" alt="BTS Software — Enterprise NestJS Infrastructure Toolkit" width="100%" />
</p>

<h1 align="center">BTS Software (<code>bts-soft</code>) — Enterprise NestJS Ecosystem</h1>

<p align="center">
  <strong>Modular, production-hardened NestJS infrastructure packages &amp; backend starter template</strong><br />
  Unified toolkit for REST &amp; GraphQL APIs, 13-channel BullMQ notifications, multi-algorithm rate limiting, ORM-agnostic bases, Redis abstractions, resumable media uploads, and real-time enterprise scaffolding.
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@bts-soft/core"><img src="https://img.shields.io/npm/v/@bts-soft/core?style=flat-square&color=CB3837&logo=npm&label=%40bts-soft%2Fcore" alt="npm @bts-soft/core" /></a>
  <a href="https://www.npmjs.com/package/@bts-soft/notifications"><img src="https://img.shields.io/npm/v/@bts-soft/notifications?style=flat-square&color=CB3837&logo=npm&label=%40bts-soft%2Fnotifications" alt="npm @bts-soft/notifications" /></a>
  <a href="https://www.npmjs.com/package/@bts-soft/validation"><img src="https://img.shields.io/npm/v/@bts-soft/validation?style=flat-square&color=CB3837&logo=npm&label=%40bts-soft%2Fvalidation" alt="npm @bts-soft/validation" /></a>
  <a href="https://www.npmjs.com/package/@bts-soft/common"><img src="https://img.shields.io/npm/v/@bts-soft/common?style=flat-square&color=CB3837&logo=npm&label=%40bts-soft%2Fcommon" alt="npm @bts-soft/common" /></a>
  <a href="https://www.npmjs.com/package/@bts-soft/upload"><img src="https://img.shields.io/npm/v/@bts-soft/upload?style=flat-square&color=CB3837&logo=npm&label=%40bts-soft%2Fupload" alt="npm @bts-soft/upload" /></a>
  <a href="https://www.npmjs.com/package/@bts-soft/cache"><img src="https://img.shields.io/npm/v/@bts-soft/cache?style=flat-square&color=CB3837&logo=npm&label=%40bts-soft%2Fcache" alt="npm @bts-soft/cache" /></a>
  <a href="https://www.npmjs.com/package/@bts-soft/create-starter"><img src="https://img.shields.io/npm/v/@bts-soft/create-starter?style=flat-square&color=1F6FEB&logo=npm&label=%40bts-soft%2Fcreate-starter" alt="npm @bts-soft/create-starter" /></a>
</p>

<p align="center">
  <a href="https://github.com/Omar-Sa6ry/bts-soft/actions"><img src="https://img.shields.io/github/actions/workflow/status/Omar-Sa6ry/bts-soft/ci.yml?branch=main&style=flat-square&logo=githubactions&logoColor=white&label=CI" alt="CI Status" /></a>
  <a href="https://nodejs.org"><img src="https://img.shields.io/badge/Node.js-%3E%3D20.17.0%20%28Starter%20%3E%3D22%29-339933?style=flat-square&logo=node.js&logoColor=white" alt="Node.js" /></a>
  <a href="https://nestjs.com"><img src="https://img.shields.io/badge/NestJS-11%20%7C%2012-E0234E?style=flat-square&logo=nestjs&logoColor=white" alt="NestJS" /></a>
  <a href="https://www.typescriptlang.org"><img src="https://img.shields.io/badge/TypeScript-5.9%20%7C%206.0-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" /></a>
  <a href="https://pnpm.io"><img src="https://img.shields.io/badge/pnpm-10.18.1-F69220?style=flat-square&logo=pnpm&logoColor=white" alt="pnpm" /></a>
  <a href="https://github.com/Omar-Sa6ry/bts-soft/stargazers"><img src="https://img.shields.io/github/stars/Omar-Sa6ry/bts-soft?style=flat-square&color=yellow&logo=github" alt="GitHub Stars" /></a>
  <a href="https://opensource.org/licenses/MIT"><img src="https://img.shields.io/badge/License-MIT%20%28Starter%3A%20Apache--2.0%29-blue?style=flat-square" alt="License" /></a>
</p>

<p align="center">
  <strong>Author:</strong> Omar Sabry — Backend Software Engineer<br />
  <strong>Connect:</strong>
  <a href="https://www.npmjs.com/~omarsabry">NPM</a> ·
  <a href="https://github.com/Omar-Sa6ry">GitHub</a> ·
  <a href="https://omarsabry.vercel.app/">Portfolio</a> ·
  <a href="https://www.linkedin.com/in/engomarsabry">LinkedIn</a> ·
  <a href="mailto:omarsabry.dev@gmail.com">Email</a> ·
  <a href="https://wa.me/201091854368">WhatsApp</a> ·
  Phone: <code>+201091854368</code>
</p>

<p align="center">
  <strong>Documentation:</strong>
  <a href="https://github.com/Omar-Sa6ry/bts-soft/blob/main/ARCHITECTURE.md">Architecture</a> ·
  <a href="https://github.com/Omar-Sa6ry/bts-soft/blob/main/SYSTEM_DESIGN.md">System Design</a> ·
  <a href="https://github.com/Omar-Sa6ry/bts-soft/blob/main/CONTRIBUTING.md">Contributing</a> ·
  <a href="https://github.com/Omar-Sa6ry/bts-soft/blob/main/SECURITY.md">Security</a> ·
  <a href="https://github.com/Omar-Sa6ry/bts-soft/blob/main/CODE_OF_CONDUCT.md">Code of Conduct</a> ·
  <a href="https://github.com/Omar-Sa6ry/nest-starter">Nest Starter Repo</a>
</p>

---

## Overview

**BTS Software (`bts-soft`)** is an enterprise-grade NestJS infrastructure ecosystem designed and maintained by **Omar Sabry**. Instead of rebuilding validation pipelines, Redis abstractions, distributed locks, rate limiters, multi-channel notification queues, file upload orchestration, and production Docker scaffolding for every project, `bts-soft` packages these concerns into cohesive, independently versioned, thoroughly tested libraries plus a turnkey NestJS 12 starter template.

The ecosystem consists of two tightly integrated repositories:

1. **[`Omar-Sa6ry/bts-soft`](https://github.com/Omar-Sa6ry/bts-soft)** (`v1.1.5`) — The **pnpm monorepo** hosting **6 published npm packages**:
   - **`@bts-soft/core`** — Unified meta-package bundling `notifications`, `cache`, `validation`, and `common` at pinned, integration-tested versions.
   - **`@bts-soft/notifications`** — Enterprise 13-channel BullMQ notification engine with circuit breakers, DLQ, DLR, outbox relay, deduplication, SSRF protection, and Handlebars/i18n templates.
   - **`@bts-soft/validation`** — 15 composite DTO validation decorators, `LowerWords`/`CapitalizeWords`, internal SQL injection regex, patched `ValidationPipe`, and a 5-algorithm rate-limiting engine for REST & GraphQL.
   - **`@bts-soft/common`** — Shared NestJS standard library: ORM-agnostic bases, isolated Prisma/TypeORM/Sequelize/Mongoose sub-paths, response/logging/SQL-injection interceptors, exception filters, distributed locks, idempotency, ULID/UUID/Snowflake/CUID ID generator, and infrastructure modules.
   - **`@bts-soft/upload`** — Standalone media & file upload orchestration for REST & GraphQL built on Strategy, Command, Factory, and Observer patterns with Cloudinary CDN, local filesystem, chunked resumable uploads, and BullMQ queues.
   - **`@bts-soft/cache`** — Comprehensive Redis facade unifying 15 specialized Redis services (Strings, Numbers, Hashes, Sets, Sorted Sets, Lists, HyperLogLog, Geo, Transactions, Pub/Sub, Distributed Locks, Streams, Bitmaps, Lua, Key-Value), dual-generation `@nestjs/cache-manager` support, health probes, and observability hooks.
2. **[`Omar-Sa6ry/nest-starter`](https://github.com/Omar-Sa6ry/nest-starter)** (`v1.0.0`) & **[`@bts-soft/create-starter`](https://www.npmjs.com/package/@bts-soft/create-starter)** (`v1.9.6`) — A **production-ready NestJS 12 starter template** and interactive CLI generator built directly on top of the `bts-soft` packages, featuring Apollo GraphQL code-first, TypeORM + PostgreSQL, Redis sessions, JWT rotation/blacklisting, RBAC, Google OAuth 2.0, S3/MinIO media uploads, Stripe/PayPal/Paymob/Fawry payments, Socket.IO WebSockets with Redis Cluster adapter, Prometheus + Alertmanager + Discord relay monitoring, and isolated Docker Compose stacks for `development`, `test`, `staging`, and `production`.

### Ecosystem Catalog (Updated Versions)

| # | Package | Version | License | npm Registry | GitHub Source / Docs | Bundled in `core`? | Primary Role |
| :---: | :--- | :---: | :---: | :--- | :--- | :---: | :--- |
| 1 | **`@bts-soft/core`** | `3.4.9` | MIT | [npm](https://www.npmjs.com/package/@bts-soft/core) | [README](https://github.com/Omar-Sa6ry/bts-soft/blob/main/packages/core/README.md) · [Source](https://github.com/Omar-Sa6ry/bts-soft/tree/main/packages/core) | Meta-package | One-step install bundling `notifications`, `cache`, `validation`, and `common` at pinned compatible versions. |
| 2 | **`@bts-soft/notifications`** | `2.2.1` | MIT | [npm](https://www.npmjs.com/package/@bts-soft/notifications) | [README](https://github.com/Omar-Sa6ry/bts-soft/blob/main/packages/notifications/README.md) · [Source](https://github.com/Omar-Sa6ry/bts-soft/tree/main/packages/notifications) | Yes | 13-channel BullMQ notification engine with circuit breaker, DLQ, DLR, outbox relay, dedup, SSRF guard, and i18n templates. |
| 3 | **`@bts-soft/validation`** | `1.3.5` | MIT | [npm](https://www.npmjs.com/package/@bts-soft/validation) | [README](https://github.com/Omar-Sa6ry/bts-soft/blob/main/packages/validation/README.md) · [Source](https://github.com/Omar-Sa6ry/bts-soft/tree/main/packages/validation) | Yes | 15 DTO decorators, `LowerWords`/`CapitalizeWords`, `ValidationPipe` patch, and 5-algorithm REST/GraphQL rate limiter. |
| 4 | **`@bts-soft/common`** | `1.6.6` | MIT | [npm](https://www.npmjs.com/package/@bts-soft/common) | [README](https://github.com/Omar-Sa6ry/bts-soft/blob/main/packages/common/README.md) · [Source](https://github.com/Omar-Sa6ry/bts-soft/tree/main/packages/common) | Yes | ORM-agnostic bases, sub-path ORM adapters, interceptors, filters, resilience (`@Idempotent`, `@DistributedLock`), logger, ID generator. |
| 5 | **`@bts-soft/upload`** | `1.7.3` | MIT | [npm](https://www.npmjs.com/package/@bts-soft/upload) | [README](https://github.com/Omar-Sa6ry/bts-soft/blob/main/packages/upload/README.md) · [Source](https://github.com/Omar-Sa6ry/bts-soft/tree/main/packages/upload) | Standalone | Cloudinary & local media/file/3D upload orchestration with chunking, BullMQ queue, webhooks, Strategy/Command/Observer patterns. |
| 6 | **`@bts-soft/cache`** | `1.2.5` | MIT | [npm](https://www.npmjs.com/package/@bts-soft/cache) | [README](https://github.com/Omar-Sa6ry/bts-soft/blob/main/packages/cache/README.md) · [Source](https://github.com/Omar-Sa6ry/bts-soft/tree/main/packages/cache) | Yes | `RedisService` facade wrapping 15 Redis services, dual-gen `CacheManager`/Keyv config, health check, and observability hooks. |
| 7 | **`@bts-soft/create-starter`** | `1.9.6` | Apache-2.0 | [npm](https://www.npmjs.com/package/@bts-soft/create-starter) | [Repo](https://github.com/Omar-Sa6ry/nest-starter) · [CLI](https://github.com/Omar-Sa6ry/nest-starter/tree/main/create-starter) | Companion CLI | Zero-config CLI scaffolder that provisions a customized NestJS 12 app from `Omar-Sa6ry/nest-starter`. |
| — | **`@bts-soft/nest-starter`** | `1.0.0` | Apache-2.0 | Template | [GitHub](https://github.com/Omar-Sa6ry/nest-starter) | Companion App | Full production NestJS 12 blueprint integrating `bts-soft` packages with Auth, User, Media, Notification, Payment, and Realtime modules. |

> **Why choose `bts-soft`?**
> - **Source-verified modular boundaries:** Heavy ORM peer dependencies (`typeorm`, `sequelize-typescript`, `mongoose`) and optional frameworks (`@nestjs/graphql`, `@nestjs/throttler`, `nestjs-i18n`) are isolated so you only install what your service actually uses.
> - **NestJS 11 & 12 ready:** Tested across modern NestJS setups, including dual-generation `@nestjs/cache-manager` support (legacy `store`/seconds and modern Keyv `stores`/milliseconds).
> - **Defense-in-depth by default:** SQL injection screening, SSRF validation with DNS resolution checks, distributed rate limiting, idempotency, distributed locking, circuit breakers, and strict MIME/size file checks.

---

## Table of Contents

1. [Monorepo Structure & Workspace Management](#monorepo-structure--workspace-management)
2. [System Design & Architecture](#system-design--architecture)
   - [Ecosystem Dependency Graph](#ecosystem-dependency-graph)
   - [HTTP & GraphQL Request Lifecycle](#http--graphql-request-lifecycle)
   - [Notification Delivery & Resilience Pipeline](#notification-delivery--resilience-pipeline)
   - [Media Upload Architecture](#media-upload-architecture)
   - [Core Architectural Principles](#core-architectural-principles)
3. [Package 1: `@bts-soft/core` (`v3.4.9`)](#package-1-bts-softcore-v349)
4. [Package 2: `@bts-soft/notifications` (`v2.2.1`)](#package-2-bts-softnotifications-v221)
5. [Package 3: `@bts-soft/validation` (`v1.3.5`)](#package-3-bts-softvalidation-v135)
6. [Package 4: `@bts-soft/common` (`v1.6.6`)](#package-4-bts-softcommon-v166)
7. [Package 5: `@bts-soft/upload` (`v1.7.3`)](#package-5-bts-softupload-v173)
8. [Package 6: `@bts-soft/cache` (`v1.2.5`)](#package-6-bts-softcache-v125)
9. [Starter Template: `@bts-soft/create-starter` (`v1.9.6`) & `nest-starter` (`v1.0.0`)](#starter-template-bts-softcreate-starter-v196--nest-starter-v100)
10. [End-to-End Production Integration Example](#end-to-end-production-integration-example)
11. [Security Model](#security-model)
12. [Environment Variable Reference](#environment-variable-reference)
13. [Development, Building, Testing & CI/CD](#development-building-testing--cicd)
14. [Project Documentation & Links](#project-documentation--links)
15. [Frequently Asked Questions](#frequently-asked-questions)
16. [Author, Contact & License](#author-contact--license)

---

## Monorepo Structure & Workspace Management

This repository is managed with **pnpm workspaces** (`pnpm@10.18.1`), Node.js `>=20.17.0`, npm `>=10.0.0`, and TypeScript `^5.9.3` across packages.

```text
bts-soft/
├── .github/
│   ├── ISSUE_TEMPLATE/                # Bug report & feature request templates
│   └── workflows/
│       ├── ci.yml                     # Automated install, ordered build & Vitest unit suites
│       └── publish.yml                # Automated npm publish workflow
├── assets/
│   └── bts-soft-banner.gif            # Repository hero banner
├── packages/
│   ├── core/                          # @bts-soft/core (v3.4.9) — Unified meta-package
│   │   ├── src/index.ts               # Re-exports notifications, cache, validation, common
│   │   ├── package.json
│   │   └── README.md
│   ├── notifications/                 # @bts-soft/notifications (v2.2.1) — 13-channel BullMQ engine
│   │   ├── src/
│   │   │   ├── channels/              # discord, firebase, inapp, mail, messenger, onesignal,
│   │   │   │                          # slack, sms, teams, telegram, webhook, webpush, whatsapp
│   │   │   ├── core/                  # config, constants, deduplication, dlq, dlr, enums,
│   │   │   │                          # errors, factories, interfaces, models, observer, outbox,
│   │   │   │                          # preferences, rate-limiter, registry, repositories,
│   │   │   │                          # resilience, retention, security, templates, validation
│   │   │   ├── notification.module.ts
│   │   │   ├── notification.processor.ts
│   │   │   ├── notification.processors.ts
│   │   │   ├── notification.service.ts
│   │   │   └── index.ts
│   │   ├── docker-compose.e2e.yml
│   │   └── package.json
│   ├── validation/                    # @bts-soft/validation (v1.3.5) — DTOs, pipe & rate limiter
│   │   ├── src/
│   │   │   ├── decorators/            # 15 composite DTO validation decorators
│   │   │   ├── pipe/                  # NestValidationPipe exception factory patch
│   │   │   ├── rate-limiter/          # 5 algorithms, Redis/InMemory stores, guard & decorator
│   │   │   ├── regex/                 # SQL_INJECTION_REGEX patterns
│   │   │   ├── utility/               # LowerWords & CapitalizeWords helpers
│   │   │   └── index.ts
│   │   └── package.json
│   ├── common/                        # @bts-soft/common (v1.6.6) — Shared NestJS standard library
│   │   ├── src/
│   │   │   ├── bases/                 # BaseEntity, BaseResponse
│   │   │   ├── config/                # ConfigModule
│   │   │   ├── core/bases/            # AgnosticEntity, AgnosticResponse
│   │   │   ├── decorators/            # @CurrentUser, @Public, @SkipSqlCheck
│   │   │   ├── dtos/                  # CurrentUserDto, pagination DTOs
│   │   │   ├── filters/               # RestExceptionFilter
│   │   │   ├── graphql/               # GraphqlModule, GraphqlBaseEntity/Response, HttpExceptionFilter
│   │   │   ├── interceptors/          # ResponseFormatter, General, SqlInjection, Logging, setupInterceptors
│   │   │   ├── logger/                # CommonLoggerService, RequestContext
│   │   │   ├── orm/                   # prisma, typeorm, sequelize, mongoose sub-paths
│   │   │   ├── production/            # disableConsoleInProduction, displayAppBanner
│   │   │   ├── resilience/            # @Idempotent, @DistributedLock, lock service & interceptor
│   │   │   ├── throttler/             # ThrottlingModule
│   │   │   ├── translation/           # TranslationModule
│   │   │   ├── utils/                 # IdGenerator (ULID, UUID, Snowflake, CUID)
│   │   │   └── index.ts
│   │   ├── docker-compose.test.yml
│   │   └── package.json
│   ├── upload/                        # @bts-soft/upload (v1.7.3) — Standalone media upload engine
│   │   ├── src/upload/
│   │   │   ├── commands/              # UploadCommand, DeleteCommand
│   │   │   ├── config/                # cloudinary.ts, config.schema.ts
│   │   │   ├── controllers/           # UploadWebhookController, UploadNotificationController
│   │   │   ├── dtos/                  # Image, Video, Audio, File, Model3D, UploadResult, Job DTO
│   │   │   ├── enums/                 # UploadType
│   │   │   ├── factories/             # UploadServiceFactory
│   │   │   ├── graphql/               # main.graphql.ts
│   │   │   ├── interfaces/            # Strategy, Observer, Command, JobStore, ChunkStorage
│   │   │   ├── observer/              # LoggingObserver
│   │   │   ├── processors/            # BullMQ UploadProcessor
│   │   │   ├── services/              # CDN, chunked, validator, input, local-chunk, limiter, job, queue
│   │   │   ├── strategies/            # Cloudinary & Local upload/delete strategies
│   │   │   ├── utils/                 # cloudinary.utils, hash.utils, upload.constants
│   │   │   ├── upload.module.ts
│   │   │   └── upload.service.ts
│   │   └── package.json
│   └── cache/                         # @bts-soft/cache (v1.2.5) — Redis abstraction & facade
│       ├── src/redis/
│       │   ├── config/                # RedisConfigService, createRedisKeyvStore
│       │   ├── constant/              # ListConstant, tokens
│       │   ├── factory/               # createRedisClient factory
│       │   ├── fascade/               # RedisService (delegating to 15 services)
│       │   ├── health/                # RedisHealth (startup PING + check())
│       │   ├── interface/             # IRedisInterface
│       │   ├── observability/         # RedisObservabilityService & hooks
│       │   ├── provider/              # redisService.provider.ts
│       │   ├── services/              # 15 specialized Redis data-structure services
│       │   └── redis.module.ts
│       ├── docker-compose.e2e.yml
│       └── package.json
├── scripts/
│   └── run-tests.mjs                  # Unified unit & e2e test runner with error pinpoint reporting
├── Makefile                           # Cross-platform GNU Make targets (Windows/macOS/Linux)
├── Taskfile.yml                       # go-task v3 targets mirroring Makefile
├── ARCHITECTURE.md
├── SYSTEM_DESIGN.md
├── CONTRIBUTING.md
├── SECURITY.md
├── CODE_OF_CONDUCT.md
├── package.json                       # Root workspace scripts (build:all, start, test:*)
├── pnpm-workspace.yaml
├── tsconfig.base.json
├── license                            # MIT License
└── README.md
```

### Root Workspace Commands

```bash
# Install all workspace dependencies (linking local packages even before npm publish)
pnpm install --no-frozen-lockfile --config.link-workspace-packages=true

# Build cache first, then the remaining leaf packages, then @bts-soft/core (exact script from package.json)
pnpm run build:all
# Under the hood:
# pnpm --filter @bts-soft/cache build && pnpm --filter @bts-soft/common --filter @bts-soft/validation --filter @bts-soft/notifications --filter @bts-soft/upload -r build && pnpm --filter @bts-soft/core build

# Run unified unit & e2e test runner across all packages (see Makefile / Taskfile.yml below)
pnpm test:all
pnpm test:unit
pnpm test:e2e
pnpm test:e2e:local

# Alias
pnpm start
```

---

## System Design & Architecture

### Ecosystem Dependency Graph

```text
@bts-soft/nest-starter (v1.0.0) via @bts-soft/create-starter (v1.9.6)
  ├── @bts-soft/core (v3.4.9) — Meta-Package
  │     ├── @bts-soft/notifications (v2.2.1) ──► @bts-soft/cache
  │     ├── @bts-soft/validation    (v1.3.5) ─ ─► @bts-soft/cache (optional RedisStore)
  │     ├── @bts-soft/common        (v1.6.6) ─ ─► @bts-soft/cache (optional ResilienceModule)
  │     └── @bts-soft/cache         (v1.2.5)
  └── @bts-soft/upload (v1.7.3, standalone) ──► @bts-soft/cache
```

### HTTP & GraphQL Request Lifecycle

Every incoming REST or GraphQL request traverses a predictable defense-in-depth pipeline composed from `bts-soft` packages:

```text
Incoming Request (HTTP / GraphQL)
  │
  ├── [1] RateLimiter Guard / @RateLimit() (@bts-soft/validation)
  │         • Guards execute before interceptors in NestJS
  │         • Runs chosen algorithm (Token Bucket, Leaking Bucket, Fixed Window,
  │           Sliding Window Log, or Sliding Window Counter) using InMemoryStore
  │         • Skips `query IntrospectionQuery` by default; fires onAllowed/onLimitReached
  │
  ├── [2] RequestLoggingInterceptor (@bts-soft/common)
  │         • Establishes RequestContext with correlation ID
  │         • Measures total latency & emits structured logs via CommonLoggerService
  │
  ├── [3] SqlInjectionInterceptor (@bts-soft/common)
  │         • Scans body, query, and route params (or GraphQL args) for 5 SQLi classes
  │         • Explicitly bypassed per-handler/class with @SkipSqlCheck()
  │
  ├── [4] ValidationPipe Patch & DTO Decorators (@bts-soft/validation)
  │         • Applies LowerWords/CapitalizeWords + 15 composite class-validator decorators
  │         • Flattens BadRequestException messages cleanly for REST/GraphQL clients
  │
  ├── [5] IdempotencyInterceptor / @DistributedLock (@bts-soft/common/resilience)
  │         • Prevents duplicate mutations and serializes critical sections via Redis
  │
  ├── [6] Controller / Resolver ──► Domain Service
  │         • Entities inherit AgnosticEntity / PrismaBase / TypeORM / Sequelize / Mongoose
  │         • Caches hot keys & locks via RedisService (@bts-soft/cache)
  │         • Enqueues async alerts via NotificationService (@bts-soft/notifications)
  │         • Handles images, video, audio, files & 3D models via UploadService (@bts-soft/upload)
  │
  └── [7] GeneralResponseInterceptor / RestExceptionFilter / errorHandling.filter (@bts-soft/common)
            • Formats every response or exception into a uniform ResponseFormatter envelope
```

### Notification Delivery & Resilience Pipeline

```text
NotificationService.send(channel, message)
  │
  ├── [1] RedisDeduplicationStore      ──► Suppress duplicate enqueue via idempotencyKey + TTL
  ├── [2] RedisUserPreferenceRepository ─► Check opt-out (bypassed for TRANSACTIONAL / SECURITY)
  ├── [3] Quiet Hours / scheduledAt     ─► Delay job (bypassed for HIGH / CRITICAL priority only)
  ├── [4] RedisRateLimiter              ─► Enforce per-recipient / per-channel quotas
  ├── [5] BullMQ Queue                  ─► send-notification & per-channel send-notification-{channel}
  │         (Optional durable Outbox)       with NotificationPriority (CRITICAL=1 .. LOW=10) & RetryPolicy
  ▼
NotificationProcessor / Channel-Specific Processors (13 processors)
  │
  ├── [6] Expiration Guard              ─► Discard jobs past expiresAt as NotificationStatus.EXPIRED
  ├── [7] TemplateService               ─► Handlebars + LruCache + nestjs-i18n interpolation
  ├── [8] CircuitBreakerService         ─► RedisCircuitBreakerStore (CLOSED / OPEN / HALF_OPEN)
  ├── [9] ChannelRegistry / Factory     ─► Dispatches to INotificationChannel (with SsrfValidator & SafeAgentFactory)
  │         ├── Success                ──► NotificationDeliveryReceiptService + Observers (Logging + Metrics)
  │         └── Failure                ──► Exponential backoff retry ──► DeadLetterQueueService (DLQ)
```

### Media Upload Architecture

```text
Upload Request (REST Multipart / GraphQL Upload)
  │
  ├── FileValidatorService             ──► Validates MIME type, extension, size & image dimensions
  ├── InputProcessorService            ──► Normalizes Image, Video, Audio, File & Model3D DTOs
  ├── RateLimiterService               ──► Token-bucket upload quota check
  │
  └── UploadCommand / DeleteCommand (Command Pattern)
        ├── UploadServiceFactory       ──► Selects Strategy Pattern implementation:
        │     • CloudinaryUploadStrategy / CloudinaryDeleteStrategy (CDN)
        │     • LocalUploadStrategy / LocalDeleteStrategy (Filesystem)
        ├── ChunkedUploadService       ──► Resumable multi-part uploads via LocalChunkStorage
        ├── UploadQueueService         ──► BullMQ `upload-queue` ──► UploadProcessor
        └── LoggingObserver            ──► IUploadObserver lifecycle events + Webhook/Notification controllers
```

### Core Architectural Principles

1. **Transport Agnosticism (REST + GraphQL):** Decorators, rate limiters, interceptors, exception filters, response formatters, and uploads work seamlessly across Express/REST and Apollo/GraphQL.
2. **ORM Agnosticism:** `@bts-soft/common` exposes ORM-agnostic bases alongside isolated sub-path exports for Prisma, TypeORM, Sequelize, and Mongoose so projects never pull unused peer dependencies.
3. **Resilience by Default:** Built-in circuit breakers, retries, dead-letter queues, delivery receipts, transactional outbox relay, distributed locks, idempotency interceptors, and Redis-backed deduplication.
4. **Security Hardening:** Defense against SQL injection, SSRF (private/loopback/link-local/CGNAT IP blocking with DNS lookup verification), unbounded request bursts, and unsafe file uploads.
5. **Observability First:** W3C distributed tracing (`traceparent`, `tracestate`, `correlationId`), `RequestContext`, `LoggerService`, `RedisObservabilityService`, `NotificationMetricsObserver`, and `LoggingObserver`.

---

## Package 1: `@bts-soft/core` (`v3.4.9`)

[![npm](https://img.shields.io/npm/v/@bts-soft/core?style=flat-square&color=CB3837&logo=npm)](https://www.npmjs.com/package/@bts-soft/core)
[![Source](https://img.shields.io/badge/Source-packages%2Fcore-181717?style=flat-square&logo=github)](https://github.com/Omar-Sa6ry/bts-soft/tree/main/packages/core)
[![Package README](https://img.shields.io/badge/Docs-README-0969DA?style=flat-square&logo=readthedocs&logoColor=white)](https://github.com/Omar-Sa6ry/bts-soft/blob/main/packages/core/README.md)

**`@bts-soft/core`** is the recommended single-entry meta-package for NestJS applications adopting the BTS Software stack. It bundles and re-exports every public symbol from `@bts-soft/notifications`, `@bts-soft/cache`, `@bts-soft/validation`, and `@bts-soft/common` at **exact, integration-tested pinned versions**.

> Note: `@bts-soft/upload` is intentionally **standalone** and not bundled in `@bts-soft/core` so services that don't handle media avoid pulling Cloudinary/BullMQ upload dependencies.

### Pinned Dependency Matrix (`packages/core/package.json`)

| Dependency | Pinned Version | Notes |
| :--- | :---: | :--- |
| `@bts-soft/notifications` | `2.2.1` | Full 13-channel BullMQ notification engine |
| `@bts-soft/cache` | `1.2.5` | Redis facade, CacheManager/Keyv config, health, observability |
| `@bts-soft/validation` | `1.3.5` | 15 DTO decorators, `WordsTransform`, `ValidationPipe` patch, 5-algorithm rate limiter |
| `@bts-soft/common` | `1.6.6` | Bases, PrismaBase, GraphQL, interceptors, filters, resilience, logger, ID generator |

**Peer Dependencies:** `@nestjs/common >=11.0.0`, `@nestjs/core >=11.0.0`.

### Installation

```bash
# npm
npm install @bts-soft/core @nestjs/common @nestjs/core --legacy-peer-deps

# pnpm
pnpm add @bts-soft/core @nestjs/common @nestjs/core
```

> **Note:** Pass `--legacy-peer-deps` with `npm` due to transitive NestJS / BullMQ peer-dependency ranges across NestJS 11 & 12 projects.

### Exact Re-Exports & Symbol Disambiguation

From `packages/core/src/index.ts`:

```typescript
// Notification Module
export * from "@bts-soft/notifications";

// Redis Module
export * from "@bts-soft/cache";

// Validation Decorators & Rate Limiter
export * from "@bts-soft/validation";

// Common Modules
export * from "@bts-soft/common";

// Disambiguated RateLimiterConfig exports
export { RateLimiterConfig } from "@bts-soft/validation";
export type { RateLimiterConfig as NotificationRateLimiterConfig } from "@bts-soft/notifications";
```

Both `@bts-soft/validation` (HTTP/GraphQL request throttling) and `@bts-soft/notifications` (notification send-rate limiting) define a `RateLimiterConfig` type. Import them cleanly from `@bts-soft/core`:

```typescript
import {
  // From @bts-soft/validation
  RateLimiterConfig,
  RateLimiterAlgorithm,
  RateLimit,
  // From @bts-soft/notifications
  type NotificationRateLimiterConfig,
  NotificationModule,
  NotificationService,
  // From @bts-soft/cache
  RedisModule,
  RedisService,
  // From @bts-soft/common
  IdGenerator,
  GeneralResponseInterceptor,
  RestExceptionFilter,
  ResilienceModule,
} from '@bts-soft/core';
```

**Package Links:** [npm `@bts-soft/core`](https://www.npmjs.com/package/@bts-soft/core) · [GitHub Source](https://github.com/Omar-Sa6ry/bts-soft/tree/main/packages/core) · [Detailed Package README](https://github.com/Omar-Sa6ry/bts-soft/blob/main/packages/core/README.md)

---

## Package 2: `@bts-soft/notifications` (`v2.2.1`)

[![npm](https://img.shields.io/npm/v/@bts-soft/notifications?style=flat-square&color=CB3837&logo=npm)](https://www.npmjs.com/package/@bts-soft/notifications)
[![Source](https://img.shields.io/badge/Source-packages%2Fnotifications-181717?style=flat-square&logo=github)](https://github.com/Omar-Sa6ry/bts-soft/tree/main/packages/notifications)
[![Package README](https://img.shields.io/badge/Docs-README-0969DA?style=flat-square&logo=readthedocs&logoColor=white)](https://github.com/Omar-Sa6ry/bts-soft/blob/main/packages/notifications/README.md)

**`@bts-soft/notifications`** is an enterprise-grade, asynchronous multi-channel notification engine powered by **BullMQ** and **Redis**. It supports **13 delivery channels**, pluggable Email/SMS/In-App providers, W3C distributed tracing, transactional outbox relay, dead-letter queues, delivery receipts, circuit breakers, quiet hours, user opt-in/opt-out preferences, deduplication, SSRF protection, and Handlebars + `nestjs-i18n` templates.

### Installation

```bash
npm install @bts-soft/notifications @bts-soft/cache @nestjs/common @nestjs/core @nestjs/config --legacy-peer-deps
# Optional for GraphQL integrations:
npm install @nestjs/graphql
```

### All 13 Supported Channels & Providers

| Category | `ChannelType` Enum | Channel Class | Built-in Providers / Underlying SDK |
| :--- | :--- | :--- | :--- |
| **Email** | `ChannelType.EMAIL` (`"email"`) | `EmailChannel` | `NodemailerMailProvider` *(default)*, `SesMailProvider` (`@aws-sdk/client-ses`), `TwilioMailProvider` *(SendGrid v3 REST API)* |
| **SMS** | `ChannelType.SMS` (`"sms"`) | `SmsChannel` | `TwilioSmsProvider` *(default)*, `VonageSmsProvider`, `SmsMisrProvider` |
| **Push** | `ChannelType.FIREBASE_FCM` (`"firebase_fcm"`) | `FirebaseChannel` | Firebase Cloud Messaging (`firebase-admin`, token unicast) |
| **Push** | `ChannelType.ONESIGNAL` (`"onesignal"`) | `OneSignalChannel` | OneSignal REST API (`@onesignal/node-onesignal`) |
| **Push** | `ChannelType.WEB_PUSH` (`"web_push"`) | `WebPushChannel` | Web Push VAPID (`web-push`) |
| **In-App** | `ChannelType.IN_APP` (`"in_app"`) | `InAppChannel` | `PusherInAppProvider` (`pusher`) |
| **Chat** | `ChannelType.TELEGRAM` (`"telegram"`) | `TelegramChannel` | `node-telegram-bot-api` + full `TelegramModule`, `TelegramService`, `TelegramController` |
| **Chat** | `ChannelType.WHATSAPP` (`"whatsapp"`) | `WhatsAppChannel` | Twilio WhatsApp Business API |
| **Chat** | `ChannelType.DISCORD` (`"discord"`) | `DiscordChannel` | Discord Webhooks (posts `{ content: body }`; SSRF-protected) |
| **Chat** | `ChannelType.TEAMS` (`"teams"`) | `TeamsChannel` | Microsoft Teams Webhooks (posts `{ text: body }`; SSRF-protected) |
| **Chat** | `ChannelType.SLACK` (`"slack"`) | `SlackChannel` | Slack Webhooks & Bot API (`text` + `blocks`; SSRF-protected in webhook mode) |
| **Chat** | `ChannelType.MESSENGER` (`"facebook_messenger"`) | `FacebookMessengerChannel` | Facebook Graph API (`FB_GRAPH_API_VERSION`, default `v18.0`) |
| **Webhook** | `ChannelType.WEBHOOK` (`"webhook"`) | `WebhookChannel` | Outbound HTTP/HTTPS webhooks with HMAC SHA-256 `X-Webhook-Signature` (raw hex) & SSRF protection |

Each channel has its own dedicated BullMQ queue (`send-notification-{channel}`) plus the primary `send-notification` queue (`NOTIFICATION_QUEUE_NAME`), processed by `NotificationProcessor` and the 13 specialized processors in `notification.processors.ts`.

### Core Enums

| Enum | Values |
| :--- | :--- |
| **`NotificationPriority`** | `CRITICAL = 1` (OTP, security, payments), `HIGH = 2` (orders, transactional), `NORMAL = 5` (default), `LOW = 10` (digests, batch) |
| **`NotificationCategory`** | `TRANSACTIONAL`, `SECURITY` *(both bypass opt-out & quiet hours)*, `MARKETING`, `SYSTEM`, `COMMUNITY` |
| **`NotificationStatus`** | `PENDING`, `QUEUED`, `PROCESSING`, `SENT`, `FAILED`, `RETRYING`, `EXPIRED`, `SKIPPED`, `DELIVERED`, `BOUNCED`, `OPENED` |
| **`NotificationSkipReason`** | `RATE_LIMITED`, `OPTED_OUT`, `DUPLICATE`, `EXPIRED` |

### Reliability, Security, Templates & Observability Components

| Subsystem | Exported Classes / Interfaces | What It Does |
| :--- | :--- | :--- |
| **Circuit Breaker** | `CircuitBreakerService`, `ICircuitBreakerStore`, `RedisCircuitBreakerStore` | Tracks provider failures across distributed workers in Redis (`CLOSED` / `OPEN` / `HALF_OPEN`) to stop cascading outages. |
| **DLQ & DLR** | `DeadLetterQueueService`, `NotificationDeliveryReceiptService` | Captures exhausted jobs for inspection/replay (DLQ) and processes upstream delivery/bounce/open receipts (DLR). |
| **Durable Outbox & Retention** | `NotificationOutboxRelay`, `INotificationOutboxRepository`, `NotificationLogRetentionService` | Implements the transactional outbox pattern for reliable publishing and automated retention cleanup of old logs. |
| **Deduplication** | `IDeduplicationStore`, `RedisDeduplicationStore` | Prevents duplicate enqueues within a configurable TTL using `idempotencyKey` scoped by channel & recipient. |
| **User Preferences** | `IUserPreferenceRepository`, `RedisUserPreferenceRepository` | Manages per-user opt-in/opt-out and quiet hours (IANA timezone aware via `QuietHoursConfig`). |
| **Rate Limiting** | `IRateLimiter`, `RateLimiterConfig`, `RedisRateLimiter` | Enforces per-recipient / per-channel send quotas in Redis. |
| **Templates & i18n** | `TemplateService`, `LruCache`, `II18nService` | Compiles Handlebars templates cached in an LRU cache (default cap `500`) and interpolates `nestjs-i18n` translations using `lang`. |
| **SSRF Security** | `SsrfValidator`, `SafeAgentFactory` | Blocks `localhost`, loopback (`127.0.0.0/8`, `::1`, `::`), RFC 1918 private ranges (`10/8`, `172.16/12`, `192.168/16`), link-local/cloud metadata (`169.254.0.0/16`, `fe80::/10`), IPv6 ULA (`fc00::/7`), CGNAT (`100.64.0.0/10`), and `0.0.0.0/8` after DNS resolution. |
| **Validation** | `PhoneValidationService`, `NotificationConfigService` | Normalizes international phone numbers via `libphonenumber-js` (default `'EG'`) and validates env config on module init. |
| **Observers** | `INotificationObserver`, `LoggingNotificationObserver`, `NotificationMetricsObserver`, `recipientLogRef` | Emits structured lifecycle logs (with PII-safe recipient references) and in-memory/exportable metrics hooks. |

### Dependency Injection Tokens (`Symbol`)

- `NOTIFICATION_LOG_REPOSITORY` — Plug in a persistent DB log repository (e.g., TypeORM/Prisma)
- `NOTIFICATION_OUTBOX_REPOSITORY` — Plug in a transactional outbox repository
- `NOTIFICATION_RATE_LIMITER` / `NOTIFICATION_RATE_LIMITER_CONFIG`
- `NOTIFICATION_DEDUP_STORE`
- `USER_PREFERENCE_REPOSITORY`
- `NOTIFICATION_OBSERVERS`
- `NOTIFICATION_RETRY_CONFIG`

### Usage Example

```typescript
// app.module.ts — Register durable adapters inside the global NotificationModule scope
import { Module } from '@nestjs/common';
import {
  NotificationModule,
  NOTIFICATION_LOG_REPOSITORY,
  NOTIFICATION_OUTBOX_REPOSITORY,
} from '@bts-soft/notifications';

@Module({
  imports: [
    NotificationModule.register({
      providers: [
        { provide: NOTIFICATION_LOG_REPOSITORY, useClass: PrismaNotificationLogRepo },
        { provide: NOTIFICATION_OUTBOX_REPOSITORY, useClass: PrismaOutboxRepo },
      ],
    }),
  ],
})
export class AppModule {}
```

```typescript
// auth.service.ts — Dispatch a prioritized, idempotent, traced, localized notification
import { Injectable } from '@nestjs/common';
import {
  NotificationService,
  ChannelType,
  NotificationCategory,
  NotificationPriority,
} from '@bts-soft/notifications';

@Injectable()
export class AuthAlertsService {
  constructor(private readonly notifications: NotificationService) {}

  async sendOtp(userEmail: string, otp: string, eventId: string, correlationId: string) {
    const result = await this.notifications.send(ChannelType.EMAIL, {
      recipientId: userEmail,
      subject: 'auth.otp.subject',
      body: 'auth.otp.body',
      lang: 'ar',
      context: { otp, expiresInMinutes: 5 },
      category: NotificationCategory.SECURITY,   // Bypasses opt-out & quiet hours
      priority: NotificationPriority.CRITICAL,   // BullMQ priority 1
      idempotencyKey: `otp:${eventId}`,          // Prevents duplicate sends within TTL
      correlationId,
      expiresAt: new Date(Date.now() + 5 * 60_000),
      attachments: [
        // Optional email attachments (filename, content/path, contentType, disposition, cid)
      ],
    });
    // result: { accepted: true, status: 'queued', jobId } | { accepted: false, status: 'skipped', reason, jobId }
    return result;
  }
}
```

**Package Links:** [npm `@bts-soft/notifications`](https://www.npmjs.com/package/@bts-soft/notifications) · [GitHub Source](https://github.com/Omar-Sa6ry/bts-soft/tree/main/packages/notifications) · [Detailed Package README](https://github.com/Omar-Sa6ry/bts-soft/blob/main/packages/notifications/README.md) · [Channel Docs](https://github.com/Omar-Sa6ry/bts-soft/tree/main/packages/notifications/src/channels)

---

## Package 3: `@bts-soft/validation` (`v1.3.5`)

[![npm](https://img.shields.io/npm/v/@bts-soft/validation?style=flat-square&color=CB3837&logo=npm)](https://www.npmjs.com/package/@bts-soft/validation)
[![Source](https://img.shields.io/badge/Source-packages%2Fvalidation-181717?style=flat-square&logo=github)](https://github.com/Omar-Sa6ry/bts-soft/tree/main/packages/validation)
[![Package README](https://img.shields.io/badge/Docs-README-0969DA?style=flat-square&logo=readthedocs&logoColor=white)](https://github.com/Omar-Sa6ry/bts-soft/blob/main/packages/validation/README.md)

**`@bts-soft/validation`** delivers composite DTO validation decorators, string normalization, SQL injection regex signatures, a clean `NestValidationPipe` exception formatter patch, and a **5-algorithm distributed rate limiter** compatible with both **REST** and **GraphQL**.

### Installation

```bash
npm install @bts-soft/validation @nestjs/common @nestjs/core @nestjs/graphql --legacy-peer-deps
# Optional for distributed Redis-backed rate limiting:
npm install @bts-soft/cache
```

### All 15 Composite DTO Validation Decorators

All 15 decorators use **positional parameters** (`isGraphql = true` by default; `optional = true` on 14/15 decorators and `false` only on `@PasswordField`).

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

### Additional Utilities & `ValidationPipe` Patch

- **`LowerWords` / `CapitalizeWords`:** Exported word-transform helpers (no `.trim()`).
- **`SQL_INJECTION_REGEX`** (`src/regex/SQL_INJECTION_REGEX.ts`): Used internally by 14 of 15 decorators (not re-exported from the barrel).
- **`pipe/validation.pipe.ts` (`isPatched`):** Patches `NestValidationPipe.prototype.createExceptionFactory` so `BadRequestException` exposes a flattened comma-joined `exception.message` string alongside the structured response array (`isPatched` is unconditionally `true`).

### 5-Algorithm Rate Limiter Engine (REST & GraphQL)

Exports **`InMemoryStore`** (used by default inside `RateLimiter()` / `@RateLimit()`) and **`RedisStore(redisService?)`** (pass explicitly to `createAlgorithm(config, new RedisStore(redisService))`), `extractIp`, observability hooks (`onAllowed`, `onLimitReached`), and automatic skipping of `query IntrospectionQuery` (`skipIntrospection: true` by default).

| Algorithm (`RateLimiterAlgorithm`) | How It Works | Strengths | Trade-offs | Best For |
| :--- | :--- | :--- | :--- | :--- |
| **`TOKEN_BUCKET`** | Fixed capacity bucket refilled steadily (`limit / windowMs`); each request consumes 1 token. | Allows controlled short bursts; memory-efficient. | Burst tuning requires care. | Public APIs, general endpoints |
| **`LEAKING_BUCKET`** | Numeric queue level drained at a constant outflow rate; overflow rejected immediately. | Smooth, constant downstream traffic rate. | Not ideal for bursty interactive users. | Payment gateways, downstream webhooks |
| **`FIXED_WINDOW_COUNTER`** | Counter per fixed time window resetting at boundary. | Simplest & lowest memory footprint. | Susceptible to 2x boundary bursts. | Low-risk telemetry / coarse limits |
| **`SLIDING_WINDOW_LOG`** | Tracks exact timestamps of requests inside the rolling window. | Highest accuracy; eliminates boundary bursts. | Higher memory usage under heavy load. | Auth, OTP, password reset, sensitive routes |
| **`SLIDING_WINDOW_COUNTER`** | Weighted blend of previous & current window counters. | Near-exact sliding accuracy with minimal memory. | Slight approximation near spikes. | High-traffic production APIs |

```typescript
import { Controller, Get } from '@nestjs/common';
import { RateLimit, RateLimiterAlgorithm } from '@bts-soft/validation';

@Controller('auth')
export class AuthController {
  @RateLimit({
    algorithm: RateLimiterAlgorithm.SLIDING_WINDOW_LOG,
    limit: 5,
    windowMs: 60_000,
    message: 'Too many OTP attempts. Please retry shortly.',
    statusCode: 429,
    skipIntrospection: true,
    onLimitReached: (key, info) => {
      console.warn(`Rate limit hit for ${key}, retry after ${info.retryAfterSeconds}s`);
    },
  })
  @Get('otp')
  requestOtp() {
    return { sent: true };
  }
}
```

**`RateLimiterResult` Contract:** `{ allowed, limit, remaining, retryAfterSeconds, resetAtSeconds }`.

**Package Links:** [npm `@bts-soft/validation`](https://www.npmjs.com/package/@bts-soft/validation) · [GitHub Source](https://github.com/Omar-Sa6ry/bts-soft/tree/main/packages/validation) · [Detailed Package README](https://github.com/Omar-Sa6ry/bts-soft/blob/main/packages/validation/README.md) · [Rate Limiter Guide](https://github.com/Omar-Sa6ry/bts-soft/blob/main/packages/validation/src/rate-limiter/README.md)

---

## Package 4: `@bts-soft/common` (`v1.6.6`)

[![npm](https://img.shields.io/npm/v/@bts-soft/common?style=flat-square&color=CB3837&logo=npm)](https://www.npmjs.com/package/@bts-soft/common)
[![Source](https://img.shields.io/badge/Source-packages%2Fcommon-181717?style=flat-square&logo=github)](https://github.com/Omar-Sa6ry/bts-soft/tree/main/packages/common)
[![Package README](https://img.shields.io/badge/Docs-README-0969DA?style=flat-square&logo=readthedocs&logoColor=white)](https://github.com/Omar-Sa6ry/bts-soft/blob/main/packages/common/README.md)

**`@bts-soft/common`** is the standard library shared across all BTS Soft NestJS applications. It provides ORM-agnostic base entities/responses, isolated ORM sub-path exports, standardized REST/GraphQL envelopes, SQL injection defense, distributed locking & idempotency, structured request-context logging, and multi-strategy distributed ID generation.

### Installation

```bash
npm install @bts-soft/common @nestjs/common @nestjs/core
# Install only the optional peers you actually use:
npm install @nestjs/graphql @nestjs/apollo       # GraphQL support
npm install typeorm                               # for @bts-soft/common/typeorm
npm install sequelize-typescript                  # for @bts-soft/common/sequelize
npm install @nestjs/mongoose mongoose             # for @bts-soft/common/mongoose
npm install @nestjs/throttler nestjs-i18n         # for ThrottlingModule / TranslationModule
npm install @bts-soft/cache                       # for ResilienceModule (Redis locks/idempotency)
```

### Sub-Path Exports Table (`packages/common/package.json`)

| Import Path | Target | Notes |
| :--- | :--- | :--- |
| `@bts-soft/common` | `./dist/index.js` | Main entry (includes `PrismaBase`, GraphQL, filters, interceptors, resilience, logger, utils) |
| `@bts-soft/common/core` | `AgnosticEntity` | Zero-ORM base entity |
| `@bts-soft/common/prisma` | `PrismaBase`, `IPrismaEntity` | Prisma adapter |
| `@bts-soft/common/typeorm` | `TypeOrmBaseEntity` | Isolated to keep `typeorm` optional |
| `@bts-soft/common/sequelize` | `SequelizeBaseEntity` | Isolated to keep `sequelize-typescript` optional |
| `@bts-soft/common/mongoose` | `MongooseBaseEntity` | Isolated to keep `mongoose` optional |
| `@bts-soft/common/graphql` | `GraphqlBaseEntity` | GraphQL object base |
| `@bts-soft/common/interceptors` | `GeneralResponseInterceptor` | Response envelope interceptor |
| `@bts-soft/common/filters` | `RestExceptionFilter` | Global REST exception filter |
| `@bts-soft/common/resilience` | Resilience exports | `ResilienceModule`, `DistributedLockService`, `@DistributedLock`, `IdempotencyInterceptor`, `@Idempotent`, `IDEMPOTENT_METADATA`, `IdempotentOptions`, `DistributedLockOptions` |

### Interceptors, Filters & Standardized Envelope

| Component | Kind | Purpose |
| :--- | :--- | :--- |
| `ResponseFormatter` | Utility | Produces consistent `{ success, statusCode, message, timeStamp, pagination, url, items, data }` / error envelopes. |
| `GeneralResponseInterceptor` | Interceptor | Wraps controller outputs with `ResponseFormatter.formatSuccess()`. |
| `SqlInjectionInterceptor` | Interceptor | Scans body, query, and params for SQL injection signatures; respects `@SkipSqlCheck()`. |
| `RequestLoggingInterceptor` | Interceptor | Initializes `RequestContext` and logs HTTP method, route, correlation ID, and latency. |
| `setupInterceptors(app)` | Helper | Registers `ClassSerializerInterceptor`, `SqlInjectionInterceptor`, and `GeneralResponseInterceptor`. |
| `RestExceptionFilter` | Filter | Formats errors into JSON `ResponseFormatter.formatError()` envelopes plus `path`. |
| `HttpExceptionFilter` | Filter | Apollo/GraphQL exception filter (`src/graphql/errorHandling.filter.ts`). |

### Decorators, DTOs, Modules & Logging

- **Decorators:** `@CurrentUser()`, `@Public()` (`IS_PUBLIC_KEY`), `@SkipSqlCheck()` (`SKIP_SQL_CHECK_KEY`)
- **DTOs:** `CurrentUserDto` (`id`, `email`, `roles: string[]`), `PaginationDto` (`page`, `limit`), `PaginationInfo` (`totalPages`, `currentPage`, `totalItems`)
- **GraphQL:** `GraphqlModule`, `GraphqlBaseEntity`, `GraphqlBaseResponse`
- **Infrastructure Modules:** `ConfigModule`, `ThrottlingModule`, `TranslationModule`, `ResilienceModule`
- **Logging:** `CommonLoggerService` (`LogLevel`), `RequestContext` (`RequestContextData`)
- **Utilities:** `disableConsoleInProduction`, `displayAppBanner(appName, port)`, **`IdGenerator`**

### Distributed ID Generator (`IdGenerator`)

Supports 4 pluggable ID strategies out of the box (`packages/common/src/utils/id-generator.ts`):

| Strategy | Format | Details |
| :--- | :--- | :--- |
| `'ulid'` *(default)* | 128-bit sortable string | Lexicographically sortable ULID |
| `'uuid'` | RFC 4122 v4 UUID | `crypto.randomUUID()` |
| `'snowflake'` | 64-bit sortable integer string | Custom epoch `2024-01-01`, 41-bit ms timestamp, 10-bit worker ID (`0–1023`), 12-bit sequence (`0–4095`) |
| `'cuid'` | Collision-resistant sortable string | Timestamp + sequence + random entropy |

```typescript
import { IdGenerator } from '@bts-soft/common';

IdGenerator.setWorkerId(7);
IdGenerator.setDefaultStrategy('snowflake');

const orderId = IdGenerator.generate();        // Uses default ('snowflake')
const requestId = IdGenerator.generate('ulid'); // Per-call override
```

### Resilience Module (`@Idempotent` & `@DistributedLock`)

```typescript
import { Injectable } from '@nestjs/common';
import { DistributedLock, DistributedLockService, Idempotent } from '@bts-soft/common';

@Injectable()
export class BillingService {
  constructor(readonly distributedLockService: DistributedLockService) {}

  @DistributedLock((orderId: string) => `lock:charge:${orderId}`, { ttlMs: 15_000 })
  async chargeOrder(orderId: string) {
    // Executes atomically across all service replicas via Redis lock
  }
}

// Controller route protected by IdempotencyInterceptor:
// @Idempotent({ ttl: 300 }) (TTL in seconds)
```

**Package Links:** [npm `@bts-soft/common`](https://www.npmjs.com/package/@bts-soft/common) · [GitHub Source](https://github.com/Omar-Sa6ry/bts-soft/tree/main/packages/common) · [Detailed Package README](https://github.com/Omar-Sa6ry/bts-soft/blob/main/packages/common/README.md)

---

## Package 5: `@bts-soft/upload` (`v1.7.3`)

[![npm](https://img.shields.io/npm/v/@bts-soft/upload?style=flat-square&color=CB3837&logo=npm)](https://www.npmjs.com/package/@bts-soft/upload)
[![Source](https://img.shields.io/badge/Source-packages%2Fupload-181717?style=flat-square&logo=github)](https://github.com/Omar-Sa6ry/bts-soft/tree/main/packages/upload)
[![Package README](https://img.shields.io/badge/Docs-README-0969DA?style=flat-square&logo=readthedocs&logoColor=white)](https://github.com/Omar-Sa6ry/bts-soft/blob/main/packages/upload/README.md)

**`@bts-soft/upload`** is a standalone media & file upload orchestration package for **NestJS + REST + GraphQL**. Built on **Strategy**, **Command**, **Factory**, and **Observer** design patterns, it handles images, videos, audio, documents, and 3D models with Cloudinary CDN or local filesystem storage, chunked resumable uploads, BullMQ background processing, webhook/notification controllers, validation, and rate limiting.

> **Standalone Package:** `@bts-soft/upload` is NOT bundled inside `@bts-soft/core` — install it explicitly in services that require media/file upload workflows.

### Installation

```bash
npm install @bts-soft/upload @nestjs/common @nestjs/core @nestjs/config --legacy-peer-deps
# Optional for GraphQL file uploads:
npm install @nestjs/graphql
```

### Supported Media Types (`UploadType`)

`UploadType.IMAGE` (`'image'`) · `UploadType.VIDEO` (`'video'`) · `UploadType.AUDIO` (`'audio'`) · `UploadType.FILE` (`'file'`) · `UploadType.MODEL3D` (`'model3d'`)

### Design Patterns & Architecture Map

| Pattern | Exported Symbols | Responsibility |
| :--- | :--- | :--- |
| **Strategy** | `CloudinaryUploadStrategy`, `CloudinaryDeleteStrategy`, `LocalUploadStrategy`, `LocalDeleteStrategy`, `IUploadStrategy`, `IDeleteStrategy` | Swaps seamlessly between Cloudinary CDN and local disk storage based on `UPLOAD_PROVIDER`. |
| **Command** | `UploadCommand`, `DeleteCommand`, `IUploadCommand` | Encapsulates upload and delete actions as executable, testable command objects. |
| **Factory** | `UploadServiceFactory` | Creates and validates Cloudinary SDK instances from `ConfigService`. |
| **Observer** | `LoggingObserver`, `IUploadObserver` | Broadcasts upload lifecycle events to loggers, metrics collectors, or webhooks. |

### Services, Controllers, Queue & DTOs

- **Core Module:** `UploadModule` (registers BullMQ `upload-queue`, controllers, providers, and exports `UploadService`, `CdnService`, `UploadJobService`, `ChunkedUploadService`, `UploadQueueService`, `'IChunkStorage'`, `RateLimiterService`).
- **Services:**
  - `UploadService` — Main entry orchestrating validation, strategies, commands, observers, and jobs.
  - `CdnService` — CDN URL generation & delivery helpers.
  - `ChunkedUploadService` + `LocalChunkStorage` (`IChunkStorage`) — Resumable chunked uploads for large assets.
  - `FileValidatorService` — Enforces MIME types, extensions, max sizes, and `DEFAULT_IMAGE_MAX_DIMENSIONS`.
  - `InputProcessorService` — Normalizes REST multipart and GraphQL upload streams.
  - `UploadJobService` (`IJobStore`) — Tracks asynchronous upload job statuses.
  - `UploadQueueService` + `UploadProcessor` — Background upload processing with `@nestjs/bullmq`.
  - `RateLimiterService` — Token-bucket quota enforcement (`consume(key)` returns `boolean`; `UPLOAD_RATE_LIMIT_CAPACITY`, `UPLOAD_RATE_LIMIT_REFILL_RATE`).
- **Controllers:** `UploadWebhookController` (`POST /upload/webhooks/cloudinary`), `UploadNotificationController` (`GET /upload/jobs/:jobId/stream` SSE).
- **Config Validation:** `validateConfig` (`config.schema.ts`) runs inside the `UploadService` constructor (enforces `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` when `UPLOAD_PROVIDER=cloudinary`).
- **DTOs & GraphQL:** `CreateImageDto`, `CreateVideoDto`, `CreateAudioDto`, `CreateFileDto`, `CreateModel3dDto`, `UploadResult`, `UploadJob`, `setupGraphqlUpload`.

**Package Links:** [npm `@bts-soft/upload`](https://www.npmjs.com/package/@bts-soft/upload) · [GitHub Source](https://github.com/Omar-Sa6ry/bts-soft/tree/main/packages/upload) · [Detailed Package README](https://github.com/Omar-Sa6ry/bts-soft/blob/main/packages/upload/README.md)

---

## Package 6: `@bts-soft/cache` (`v1.2.5`)

[![npm](https://img.shields.io/npm/v/@bts-soft/cache?style=flat-square&color=CB3837&logo=npm)](https://www.npmjs.com/package/@bts-soft/cache)
[![Source](https://img.shields.io/badge/Source-packages%2Fcache-181717?style=flat-square&logo=github)](https://github.com/Omar-Sa6ry/bts-soft/tree/main/packages/cache)
[![Package README](https://img.shields.io/badge/Docs-README-0969DA?style=flat-square&logo=readthedocs&logoColor=white)](https://github.com/Omar-Sa6ry/bts-soft/blob/main/packages/cache/README.md)

**`@bts-soft/cache`** is the Redis foundation underlying the entire `bts-soft` ecosystem (`core`, `notifications`, `upload`, optional peers of `validation` and `common`, and `nest-starter`). It exposes a single clean facade — **`RedisService`** — backed by **15 specialized Redis services**, plus dual-generation `@nestjs/cache-manager` configuration, health checks, and observability hooks.

### Installation

```bash
npm install @bts-soft/cache @nestjs/common @nestjs/core
# Optional if integrating NestJS CacheModule:
npm install @nestjs/cache-manager
```

### Dual-Generation `@nestjs/cache-manager` Support

`RedisConfigService` (`src/redis/config/redisConfig.service.ts`) automatically detects the installed `@nestjs/cache-manager` major version and configures the correct store and TTL unit:
- **Legacy (`v2` / `cache-manager@v5`):** Uses `cache-manager-ioredis` (`store` path) with TTL in **seconds** (`3600`).
- **Modern (`v3+` / NestJS 11 & 12 / `cache-manager@v6/v7`):** Uses internal `createRedisKeyvStore(redisClient)` (`stores` Keyv path, prefix `bts:cache:`) with TTL in **milliseconds** (`3600 * 1000`), preventing silent fallback to in-memory caching.

### `RedisService` Facade — All 15 Specialized Services

| Group | Backing Service | Key Methods |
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

### Health & Observability

- **`RedisHealth`**: Verifies Redis via `PING` on module init (logs and rethrows on failure so the host app handles startup errors) and provides `check(): Promise<{ status: 'up' | 'down'; latencyMs: number; error?: string }>` for Kubernetes liveness/readiness probes.
- **`RedisObservabilityService`** (`REDIS_OBSERVABILITY_OPTIONS`): Tracks `hits`, `misses`, `sets`, `deletes`, `errors`, `totalCommands`, `totalLatencyMs`, `avgLatencyMs`, `hitRate`, with lifecycle hooks (`onCacheHit`, `onCacheMiss`, `onCacheSet`, `onCacheDelete`, `onCommandError`, `onSlowCommand`) and slow-command threshold logging.

```typescript
import { Injectable } from '@nestjs/common';
import { RedisService } from '@bts-soft/cache';

@Injectable()
export class SessionAndAnalyticsService {
  constructor(private readonly redis: RedisService) {}

  async getOrLoadProfile(userId: string, loader: () => Promise<{ name: string }>) {
    return this.redis.getOrSet(`profile:${userId}`, loader, 300);
  }

  async trackUniqueVisitor(day: string, visitorId: string) {
    await this.redis.pfAdd(`uv:${day}`, visitorId);
    return this.redis.pfCount(`uv:${day}`);
  }

  async runCriticalSection(resource: string, fn: () => Promise<void>) {
    const ownerToken = crypto.randomUUID();
    const acquired = await this.redis.acquireLock(`lock:${resource}`, ownerToken, 10_000);
    if (acquired !== 'OK') return;
    try {
      await fn();
    } finally {
      await this.redis.releaseLock(`lock:${resource}`, ownerToken);
    }
  }
}
```

**Package Links:** [npm `@bts-soft/cache`](https://www.npmjs.com/package/@bts-soft/cache) · [GitHub Source](https://github.com/Omar-Sa6ry/bts-soft/tree/main/packages/cache) · [Detailed Package README](https://github.com/Omar-Sa6ry/bts-soft/blob/main/packages/cache/README.md)

---

## Starter Template: `@bts-soft/create-starter` (`v1.9.6`) & `nest-starter` (`v1.0.0`)

<p>
  <a href="https://www.npmjs.com/package/@bts-soft/create-starter"><img src="https://img.shields.io/npm/v/@bts-soft/create-starter?style=flat-square&color=1F6FEB&logo=npm&label=%40bts-soft%2Fcreate-starter" alt="npm @bts-soft/create-starter" /></a>
  <a href="https://github.com/Omar-Sa6ry/nest-starter"><img src="https://img.shields.io/badge/GitHub-Omar--Sa6ry%2Fnest--starter-181717?style=flat-square&logo=github" alt="nest-starter repo" /></a>
  <img src="https://img.shields.io/badge/Node.js-%3E%3D22.0.0-339933?style=flat-square&logo=node.js&logoColor=white" alt="Node >=22" />
  <img src="https://img.shields.io/badge/NestJS-12.5-E0234E?style=flat-square&logo=nestjs&logoColor=white" alt="NestJS 12" />
  <img src="https://img.shields.io/badge/TypeScript-6.0%20ESM-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript 6" />
  <img src="https://img.shields.io/badge/License-Apache--2.0-blue?style=flat-square" alt="Apache-2.0" />
</p>

To see the entire `bts-soft` ecosystem running together in a real, battle-tested production backend — or to launch a new service in seconds — use **`@bts-soft/create-starter`**, the official CLI generator for **[`Omar-Sa6ry/nest-starter`](https://github.com/Omar-Sa6ry/nest-starter)**.

- **npm CLI Package:** [https://www.npmjs.com/package/@bts-soft/create-starter](https://www.npmjs.com/package/@bts-soft/create-starter)
- **GitHub Template Repository:** [https://github.com/Omar-Sa6ry/nest-starter](https://github.com/Omar-Sa6ry/nest-starter)
- **License:** Apache-2.0

### One-Command Project Scaffolding

```bash
# Recommended: npm create (interactive prompt for project name)
npm create @bts-soft/starter

# Or pass the project name directly
npm create @bts-soft/starter my-enterprise-api

# Equivalent npx command
npx @bts-soft/create-starter my-enterprise-api
```

#### What `create-starter` Automates (`create-starter/bin/create.js`)

1. Clones `Omar-Sa6ry/nest-starter` (`main` branch, fallback `master`) using `degit`.
2. Removes internal scaffolding-only directories from the generated backend project.
3. Recursively renames all project, database, Docker container/volume, Alertmanager, Prometheus, and service identifiers across `.ts`, `.js`, `.json`, `.yml`, `.env.*`, `.conf`, `.tmpl`, `.sh`, `.gql`, `.graphql`, and `Makefile`.
4. Runs `npm run update` (best-effort) to bring minor dependencies up to date.
5. Installs dependencies via `make install`, automatically falling back to `npm install --legacy-peer-deps` on systems without `make`.
6. Prints ready-to-run next steps for `make`, `task`, and `npm`.

### How `nest-starter` Uses `bts-soft` Packages

- Imports `@bts-soft/core` (`v^3.3.2`), `@bts-soft/common` (`v^1.6.0`), `@bts-soft/cache` (`v^1.2.0`), `@bts-soft/validation` (`v^1.3.0`), and `@bts-soft/notifications` (`v^2.1.8`).
- Configures global **Snowflake IDs** at startup in `src/main.ts` via `IdGenerator.setDefaultStrategy('snowflake')`.
- Reuses `RedisModule` inside `CommonModule` (`src/common/common.module.ts`) for sessions, caching, and throttling.
- Reuses `createRedisClient` from `@bts-soft/cache` to power the Socket.IO **Redis Cluster adapter** (`RealtimeModule`).
- Bridges `@bts-soft/notifications` with durable **TypeORM** log and outbox repositories inside `src/modules/notification/`.

### Starter Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Runtime & Language** | Node.js `>=22.0.0`, TypeScript `^6.0.3`, Pure ESM (`"type": "module"`), IPv4-first DNS order |
| **Framework & API** | NestJS `^12.5.0`, Apollo Server `^5.5.2`, GraphQL `^17.1.0` (code-first), Express 5, `/api/*` alias middleware |
| **Database & Cache** | TypeORM `^1.1.3` + PostgreSQL (`pg`), Redis (sessions, cache, locks, Socket.IO adapter), BullMQ `^6.7.6` |
| **Auth & Security** | JWT with refresh-token rotation & Redis blacklisting, RBAC (`RoleGuard`), Google OAuth 2.0 (`passport-google-oauth20`), `bcrypt` |
| **Storage & Media** | AWS SDK S3 (`@aws-sdk/client-s3`, presigned URLs) & MinIO object storage, SSE progress streaming |
| **Payments** | Strategy pattern supporting **Stripe**, **PayPal**, **Paymob**, and **Fawry** |
| **Realtime** | Socket.IO `^4.8.4` + `@socket.io/redis-adapter`, WS Auth/Rate-Limit/RBAC guards, heartbeat & metrics |
| **Observability** | `StructuredLogger` (trace IDs), Prometheus (`prom-client` `/metrics`), `@nestjs/terminus` (`/health`, `/health/ready`), Alertmanager + Go `discord-relay` |
| **i18n, Quality & Testing** | `nestjs-i18n` (`en`/`ar`), Vitest `^5.1.0` (unit + E2E), `oxlint` `^1.93.0`, Prettier `^3.10.1` |

### All 6 Production Feature Modules in `nest-starter`

| Module | Key Files & Capabilities |
| :--- | :--- |
| **`auth`** | Command pattern (`register`, `login`, `logout`, `refresh-token`, `forget-password`, `reset-password`), Google OAuth 2.0 (`OAuthController`, `OAuthService`, `GoogleStrategy`), Redis & Notification adapters, domain events, `en`/`ar` i18n. |
| **`user`** | `UserEntity`, `DbUserService`, `UserService`, `UserResolver`, `IUserStats`, repository token pattern, `en`/`ar` i18n. |
| **`media`** | `S3StorageService` (S3/MinIO presigned URLs & multipart), `MediaQuotaService`, `MediaValidationService`, `MediaSseService` (Server-Sent Events), `MediaWorkerService`, BullMQ `MediaQueueProcessor`, entities (`Media`, `MediaJob`, `MediaVersion`, `UploadSession`), REST & GraphQL APIs, `en`/`ar` i18n. |
| **`notification`** | Durable TypeORM log (`TypeOrmNotificationLogRepository`) & outbox (`TypeOrmNotificationOutboxRepository`) adapters integrated with `@bts-soft/notifications`, domain listeners (`media`, `payment`, `notification`), message factory, `en`/`ar` i18n. |
| **`payment`** | Strategy pattern (`PaymentStrategyFactory`): **Stripe** (`StripeStrategy`), **PayPal** (`PaypalStrategy`), **Paymob** (`PaymobStrategy`), **Fawry** (`FawryStrategy`), `PaymentTransaction` entity, `PaymentWebhookController`, `PaymentResolver`, domain events, `en`/`ar` i18n. |
| **`realtime`** | Socket.IO `RealtimeGateway`, `createRealtimeClusterAdapter`, `WsAuthGuard`, `WsRateLimitGuard`, `@WsRbac`, `WsExceptionFilter`, `WsResponseInterceptor`, `ConnectionService`, `HeartbeatService`, `RealtimeMetricsService`, `InMemoryConnectionStore` & `RedisConnectionStore`, `en`/`ar` i18n. |

### Common Infrastructure & Platform Services

- **`ApiAliasMiddleware`**: Accepts `/api/*` as an alias for canonical routes (`/api/health` -> `/health`, `/api/metrics` -> `/metrics`, `/api/graphql` -> `/graphql`).
- **`AutomationModule`**: Terminus health probes (`/health` liveness + `/health/ready` PostgreSQL & Redis readiness).
- **`MetricsModule`**: `MetricsInterceptor` + `MetricsController` exposing Prometheus metrics at `/metrics`.
- **`LoggingModule`**: `StructuredLogger` + request trace context middleware.
- **GraphQL Layer**: `formatGraphQLError` flattens all errors into `{ message, success, statusCode, timestamp }` with no stack traces, locations, or internal extensions leaked.
- **Multi-Environment Docker Compose Stacks** (`infrastructure/docker/`):
  - `development/` — App + PostgreSQL + Redis + MinIO + MinIO init
  - `test/` — Isolated stack for E2E suites (`app`, `auth`, `media`, `notification`, `oauth`, `payment`, `realtime`, `user`)
  - `staging/` — Nginx + App + PostgreSQL + Redis + Prometheus + Alertmanager + Discord Relay
  - `production/` — Hardened Nginx + App + PostgreSQL + Redis stack
- **API Documentation (`api-docs/`)**: `auth.graphql`, `media.graphql`, `notification.graphql`, `payment.graphql`, `realtime.md`, `rest.md`, `system.graphql`, `user.graphql`.

### Starter Quick Commands (`Makefile` & `npm`)

```bash
cd my-enterprise-api

# Start backing services only (PostgreSQL, Redis, MinIO)
make dev-deps

# Run NestJS in watch mode (default PORT: 3003)
make dev               # or: npm run start:dev
# GraphQL: http://localhost:3003/graphql
# Health:  http://localhost:3003/health  |  /health/ready
# Metrics: http://localhost:3003/metrics

# Full Docker Compose stacks
make docker-dev-up     # Development stack
make docker-staging-up # Staging stack (includes Nginx & monitoring)
make docker-prod-up    # Production stack

# Quality & Testing
make check             # lint (oxlint) + typecheck + unit tests (vitest)
make check-all         # lint + typecheck + coverage + E2E tests
make test-e2e          # Brings up Docker test stack, runs E2E, tears down
```

**Starter Links:** [npm `@bts-soft/create-starter`](https://www.npmjs.com/package/@bts-soft/create-starter) · [GitHub `Omar-Sa6ry/nest-starter`](https://github.com/Omar-Sa6ry/nest-starter) · [Issues](https://github.com/Omar-Sa6ry/nest-starter/issues)

---

## End-to-End Production Integration Example

Below is a realistic bootstrap combining **`@bts-soft/core`** (`v3.4.9`) and standalone **`@bts-soft/upload`** (`v1.7.3`) using exact exported symbols from the source:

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
  isPatched, // Confirms @bts-soft/validation patched NestValidationPipe exception messages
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
  logger.log(`Application listening on http://localhost:${port}`, 'Bootstrap');
}
bootstrap();
```

```typescript
// src/app.module.ts
import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import { ConfigModule } from '@nestjs/config';
import {
  RedisModule,
  NotificationModule,
  ResilienceModule,
} from '@bts-soft/core';
import { UploadModule } from '@bts-soft/upload';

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
    UploadModule,
  ],
})
export class AppModule {}
```

---

## Security Model

1. **Input Validation & Sanitization:** Composite `class-validator` decorators (`@bts-soft/validation`), `LowerWords`/`CapitalizeWords`, and strict `ValidationPipe` (`whitelist`, `forbidNonWhitelisted`, `transform`) with flattened error messages.
2. **SQL Injection Defense:** `SqlInjectionInterceptor` (`@bts-soft/common`) inspects body, query, and params (or GraphQL args) against 5 attack classes. Opt out explicitly only where needed using `@SkipSqlCheck()`.
3. **SSRF Prevention:** `SsrfValidator` + `SafeAgentFactory` (`@bts-soft/notifications`) enforce HTTP/HTTPS protocols, resolve DNS records, and reject `localhost`, loopback (`127.0.0.0/8`, `::1`, `::`), RFC 1918 private networks (`10/8`, `172.16/12`, `192.168/16`), cloud metadata/link-local (`169.254.0.0/16`, `fe80::/10`), IPv6 ULA (`fc00::/7`), CGNAT (`100.64.0.0/10`), and broadcast (`0.0.0.0/8`).
4. **Multi-Layer Rate Limiting:** 5-algorithm HTTP/GraphQL rate limiting (`@bts-soft/validation`), per-recipient/channel notification throttling (`RedisRateLimiter`), and token-bucket upload throttling (`RateLimiterService`).
5. **File Upload Verification:** `FileValidatorService` validates extensions, file sizes, and max image dimensions before writing to local storage or Cloudinary CDN.
6. **Production Error Hygiene:** Standardized `ResponseFormatter` envelopes and `nest-starter`'s `formatGraphQLError` prevent leaking internal stack traces, file paths, or GraphQL metadata.
7. **Auth & Session Security (`nest-starter`):** Short-lived JWTs, refresh-token rotation with Redis blacklisting, `bcrypt` hashing, RBAC guards, and Google OAuth 2.0.

See [SECURITY.md](https://github.com/Omar-Sa6ry/bts-soft/blob/main/SECURITY.md) for vulnerability reporting guidelines.

---

## Environment Variable Reference

### Redis & Cache (`@bts-soft/cache` / shared)

| Variable | Default | Description |
| :--- | :---: | :--- |
| `REDIS_HOST` | `localhost` | Redis server hostname |
| `REDIS_PORT` | `6379` | Redis server port |
| `REDIS_PASSWORD` | — | Redis authentication password |
| `REDIS_DB` | `0` | Redis logical database index |
| `REDIS_TLS` | `false` | Enable TLS (`true` to enable; `REDISTLS` alias also supported) |

### Notifications (`@bts-soft/notifications` — validated by `NotificationConfigService`)

| Channel / Provider | Environment Variables |
| :--- | :--- |
| **Email** | `EMAIL_PROVIDER` (`nodemailer`), `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_SERVICE`, `EMAIL_USER`, `EMAIL_PASS`, `EMAIL_SENDER`, `SENDGRID_API_KEY`, `AWS_SES_ACCESS_KEY_ID`, `AWS_SES_SECRET_ACCESS_KEY`, `AWS_SES_REGION` |
| **SMS** | `SMS_PROVIDER` (`twilio`), `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_SMS_NUMBER`, `SMSMISR_USERNAME`, `SMSMISR_PASSWORD`, `SMSMISR_SENDER`, `SMSMISR_ENVIRONMENT` (`1`), `VONAGE_API_KEY`, `VONAGE_API_SECRET`, `VONAGE_SENDER` |
| **WhatsApp** | `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_WHATSAPP_NUMBER` |
| **Push** | `FIREBASE_SERVICE_ACCOUNT_PATH` (or inline `PROJECT_ID`, `CLIENT_EMAIL`, `PRIVATE_KEY`), `ONESIGNAL_APP_ID`, `ONESIGNAL_REST_API_KEY`, `WEB_PUSH_PUBLIC_KEY`, `WEB_PUSH_PRIVATE_KEY`, `WEB_PUSH_SUBJECT` |
| **In-App** | `IN_APP_PROVIDER` (`pusher`), `PUSHER_APP_ID`, `PUSHER_KEY`, `PUSHER_SECRET`, `PUSHER_CLUSTER` |
| **Chat** | `TELEGRAM_BOT_TOKEN`, `DISCORD_WEBHOOK_URL`, `TEAMS_WEBHOOK_URL`, `SLACK_WEBHOOK_URL`, `SLACK_BOT_TOKEN`, `SLACK_DEFAULT_CHANNEL`, `FB_PAGE_ACCESS_TOKEN`, `FB_GRAPH_API_VERSION` (default `v18.0`) |
| **Webhooks** | `WEBHOOK_DEFAULT_SIGNING_SECRET` |

### Uploads (`@bts-soft/upload` — validated by `config.schema.ts`)

| Variable | Default | Description |
| :--- | :---: | :--- |
| `UPLOAD_PROVIDER` | `cloudinary` | Storage strategy (`cloudinary` or local) |
| `CLOUDINARY_CLOUD_NAME` | — | Required when `UPLOAD_PROVIDER=cloudinary` |
| `CLOUDINARY_API_KEY` | — | Required when `UPLOAD_PROVIDER=cloudinary` |
| `CLOUDINARY_API_SECRET` | — | Required when `UPLOAD_PROVIDER=cloudinary` |
| `UPLOAD_LOCAL_PATH` | `uploads` | Filesystem directory for local storage strategy |
| `UPLOAD_MAX_IMAGE_SIZE` / `VIDEO` / `AUDIO` / `FILE` / `MODEL_3D` | `5/100/50/10/100 MB` | Per-media max size limits |
| `UPLOAD_RATE_LIMIT_CAPACITY` | `10` | Token bucket capacity for uploads |
| `UPLOAD_RATE_LIMIT_REFILL_RATE` | `2` | Token bucket refill rate |

### Runtime (`@bts-soft/common`)

| Variable | Default | Description |
| :--- | :---: | :--- |
| `NODE_ENV` | `development` | Runtime mode (`development`, `test`, `staging`, `production`) |
| `PORT` | `3000` *(Starter: `3003`)* | HTTP/GraphQL listen port |

---

## Development, Building, Testing & CI/CD

### Monorepo Commands

```bash
# 1. Install dependencies (links workspace packages locally)
pnpm install --no-frozen-lockfile --config.link-workspace-packages=true

# 2. Build all packages (leaf packages first, then @bts-soft/core)
pnpm run build:all

# 3. Run unit tests (Vitest)
pnpm --filter @bts-soft/validation test
pnpm --filter @bts-soft/cache test
pnpm --filter @bts-soft/notifications test
pnpm --filter @bts-soft/upload test
pnpm --filter @bts-soft/common exec vitest run src

# 4. Run coverage
pnpm --filter @bts-soft/notifications test:cov
pnpm --filter @bts-soft/validation test:cov
pnpm --filter @bts-soft/cache test:cov
pnpm --filter @bts-soft/upload test:cov

# 5. Run E2E tests (Docker Compose backed where applicable)
pnpm --filter @bts-soft/cache test:e2e
pnpm --filter @bts-soft/notifications test:e2e
pnpm --filter @bts-soft/common test:e2e
```

### Unified Test Runner ([`scripts/run-tests.mjs`](https://github.com/Omar-Sa6ry/bts-soft/blob/main/scripts/run-tests.mjs))

A zero-dependency Node.js runner that discovers every package under `packages/*`, executes **unit** and **E2E** suites without stopping at the first failure, and prints a summary table plus pinpointed error details (package, suite type, failed test name, `file:line:col` location, and error message).

```bash
# Run all unit + E2E suites across all packages
pnpm test:all
# or: node scripts/run-tests.mjs --type=all

# Run unit tests only / E2E tests only (Docker) / local E2E (uses test:e2e:local where defined)
pnpm test:unit
pnpm test:e2e
pnpm test:e2e:local

# Filter specific packages (short folder name or full scoped name)
node scripts/run-tests.mjs --pkg=cache,validation --type=unit
node scripts/run-tests.mjs upload

# Useful flags
node scripts/run-tests.mjs --type=all --report=test-report.json  # Save structured JSON report
node scripts/run-tests.mjs --dry-run                             # Preview plan without executing
node scripts/run-tests.mjs --verbose                             # Stream raw output live
node scripts/run-tests.mjs --fail-fast                           # Stop on first failed suite
node scripts/run-tests.mjs --help                                # Show all options
```

---

### `Makefile` & `Taskfile.yml` (All Workspace Commands)

The repository root provides full command parity between **[`Makefile`](https://github.com/Omar-Sa6ry/bts-soft/blob/main/Makefile)** (cross-platform GNU Make — works on Windows `cmd.exe`, macOS, and Linux) and **[`Taskfile.yml`](https://github.com/Omar-Sa6ry/bts-soft/blob/main/Taskfile.yml)** ([`go-task`](https://taskfile.dev/) v3).

> **Naming convention:** `Makefile` targets use hyphens (`make test-unit`), while `Taskfile.yml` tasks use colons (`task test:unit`).

To install `go-task` (optional — `make` works standalone):

```bash
# Windows (winget)
winget install Task.Task

# macOS (Homebrew)
brew install go-task
```

#### Quick Command Comparison

| Category | `Makefile` | `Taskfile.yml` | Description |
| :--- | :--- | :--- | :--- |
| **Help & Info** | `make help` / `make info` | `task --list` / `task info` | Show available commands & tool versions (`node`, `npm`, `pnpm`, `docker`, `git`) |
| **Packages & Versions** | `make packages` / `make versions` | `task packages` / `task versions` | List all workspace packages and versions (root + `packages/*`) |
| **Install & Setup** | `make install` / `make install-ci` / `make install-frozen` / `make setup` | `task install` / `task install:ci` / `task install:frozen` / `task setup` | Install deps (standard, CI-linked, frozen lockfile, or install + build) |
| **Update Deps** | `make update-deps` / `make update-upload` | `task update:deps` / `task update:upload` | Update workspace deps or run `ncu` minor update in `@bts-soft/upload` |
| **Build** | `make build` / `make rebuild` / `make build-<pkg>` / `make build-pkg PKG=<name>` | `task build` / `task rebuild` / `task build:<pkg>` / `task build:pkg PKG=<name>` | Build all in dependency order, rebuild cleanly, or build a single package |
| **Typecheck** | `make typecheck` | `task typecheck` | Run `tsc --noEmit -p tsconfig.json` across all packages |
| **Tests (All)** | `make test` / `make test-unit` / `make test-unit-ci` / `make test-e2e` / `make test-e2e-local` | `task test` / `task test:unit` / `task test:unit:ci` / `task test:e2e` / `task test:e2e:local` | Run tests via unified runner (or Docker-free `test-unit-ci` matching CI) |
| **Tests (Reports & Plan)** | `make test-report` / `make test-unit-report` / `make test-e2e-report` / `make test-dry-run` | `task test:report` / `task test:unit:report` / `task test:e2e:report` / `task test:dry-run` | Save JSON reports (`REPORT=test-report.json`) or preview execution plan |
| **Tests (Single Pkg)** | `make test-pkg PKG=cache TYPE=unit` / `make test-pkg-local PKG=cache` | `task test:pkg PKG=cache TYPE=unit` / `task test:pkg:local PKG=cache` | Run targeted package tests (`TYPE=all\|unit\|e2e`) |
| **Tests (Per-Package)** | `make test-<pkg>[-e2e\|-e2e-local\|-watch\|-cov\|-all\|-unit-ci]` | `task test:<pkg>[:e2e\|:e2e:local\|:watch\|:cov\|:all\|:unit:ci]` | Run Vitest unit, E2E, watch, or coverage scripts directly per package |
| **Docker Services** | `make docker-up` / `make docker-down` / `make docker-ps` | `task docker:up` / `task docker:down` / `task docker:ps` | Manage test/E2E containers (`cache`, `common`, `notifications`) |
| **Docker Per-Stack** | `make docker-<stack>-up\|down\|logs` | `task docker:<stack>:up\|down\|logs` | Control `cache`, `common`, or `notifications` compose stacks individually |
| **Clean** | `make clean` / `make clean-coverage` / `make clean-reports` / `make clean-pkg PKG=<name>` / `make clean-all` / `make clean-node-modules` | `task clean` / `task clean:coverage` / `task clean:reports` / `task clean:pkg PKG=<name>` / `task clean:all` / `task clean:node-modules` | Remove build artifacts (`dist`, `tsconfig.tsbuildinfo`), coverage, reports, or `node_modules` |
| **CI & Checks** | `make ci` / `make check` / `make verify` | `task ci` / `task check` / `task verify` | Run full CI (`install-ci` + `build` + `test-unit-ci`), `typecheck` + unit tests, or `build` + unit tests |
| **Publish & Audit** | `make publish-dry-run PKG=<name>` / `make publish-all-dry-run` / `make publish-pkg PKG=<name>` / `make publish-all` / `make publish-root` / `make outdated` / `make audit` | `task publish:dry-run PKG=<name>` / `task publish:all:dry-run` / `task publish:pkg PKG=<name>` / `task publish:all` / `task publish:root` / `task outdated` / `task audit` | Dry-run or publish (automatically skips already-published versions), check outdated deps, audit |
| **Git Helpers** | `make git-status` / `make git-log` / `make git-diff` | `task git:status` / `task git:log` / `task git:diff` | Quick git status, last 15 commits, and diff stats |

> **Docker port note:** Both `packages/cache/docker-compose.e2e.yml` and `packages/notifications/docker-compose.e2e.yml` bind host port `6380` for `redis-e2e`. Therefore `make docker-up` / `task docker:up` starts `common` (PostgreSQL on `5435`, MongoDB on `27018`) together with a single shared Redis E2E instance on `6380` to avoid port conflicts.

> **Custom binary paths:** Both files accept variable overrides such as `PNPM`, `NPM`, `NODE`, `DOCKER_COMPOSE`, `GIT`, `PKG`, `TYPE`, and `REPORT` (e.g., `make info PNPM=C:/path/to/pnpm.cmd`).

---

### CI Pipeline ([`.github/workflows/ci.yml`](https://github.com/Omar-Sa6ry/bts-soft/blob/main/.github/workflows/ci.yml))

On every push or pull request to `main`, GitHub Actions:
1. Checks out the repository and sets up **pnpm** + **Node.js 20**.
2. Runs `pnpm install --no-frozen-lockfile --config.link-workspace-packages=true`.
3. Executes `pnpm run build:all` (builds `cache` first, then `common`, `validation`, `notifications`, `upload`, then `@bts-soft/core`).
4. Runs Vitest unit test suites for `@bts-soft/common`, `@bts-soft/validation`, `@bts-soft/cache`, `@bts-soft/notifications`, and `@bts-soft/upload`.

### Recommended Publishing Order

When publishing manually to npm, always publish leaf packages **before** `@bts-soft/core`:
1. `@bts-soft/cache`
2. `@bts-soft/common`, `@bts-soft/validation`, `@bts-soft/notifications`, `@bts-soft/upload`
3. `@bts-soft/core` *(last, since it pins exact versions of the four bundled packages)*

---

## Project Documentation & Links

### Local & GitHub Documentation

| Document | Local File | GitHub URL |
| :--- | :--- | :--- |
| **Architecture Guide** | `ARCHITECTURE.md` | [View on GitHub](https://github.com/Omar-Sa6ry/bts-soft/blob/main/ARCHITECTURE.md) |
| **System Design** | `SYSTEM_DESIGN.md` | [View on GitHub](https://github.com/Omar-Sa6ry/bts-soft/blob/main/SYSTEM_DESIGN.md) |
| **Contributing Guide** | `CONTRIBUTING.md` | [View on GitHub](https://github.com/Omar-Sa6ry/bts-soft/blob/main/CONTRIBUTING.md) |
| **Security Policy** | `SECURITY.md` | [View on GitHub](https://github.com/Omar-Sa6ry/bts-soft/blob/main/SECURITY.md) |
| **Code of Conduct** | `CODE_OF_CONDUCT.md` | [View on GitHub](https://github.com/Omar-Sa6ry/bts-soft/blob/main/CODE_OF_CONDUCT.md) |
| **Issues & Bug Reports** | — | [bts-soft Issues](https://github.com/Omar-Sa6ry/bts-soft/issues) |
| **GitHub Actions (CI)** | `.github/workflows/ci.yml` | [View Workflows](https://github.com/Omar-Sa6ry/bts-soft/actions) |

### Package & Starter Links

| Project | npm | GitHub | README |
| :--- | :--- | :--- | :--- |
| **`@bts-soft/core`** | [npmjs.com/package/@bts-soft/core](https://www.npmjs.com/package/@bts-soft/core) | [packages/core](https://github.com/Omar-Sa6ry/bts-soft/tree/main/packages/core) | [README](https://github.com/Omar-Sa6ry/bts-soft/blob/main/packages/core/README.md) |
| **`@bts-soft/notifications`** | [npmjs.com/package/@bts-soft/notifications](https://www.npmjs.com/package/@bts-soft/notifications) | [packages/notifications](https://github.com/Omar-Sa6ry/bts-soft/tree/main/packages/notifications) | [README](https://github.com/Omar-Sa6ry/bts-soft/blob/main/packages/notifications/README.md) |
| **`@bts-soft/validation`** | [npmjs.com/package/@bts-soft/validation](https://www.npmjs.com/package/@bts-soft/validation) | [packages/validation](https://github.com/Omar-Sa6ry/bts-soft/tree/main/packages/validation) | [README](https://github.com/Omar-Sa6ry/bts-soft/blob/main/packages/validation/README.md) |
| **`@bts-soft/common`** | [npmjs.com/package/@bts-soft/common](https://www.npmjs.com/package/@bts-soft/common) | [packages/common](https://github.com/Omar-Sa6ry/bts-soft/tree/main/packages/common) | [README](https://github.com/Omar-Sa6ry/bts-soft/blob/main/packages/common/README.md) |
| **`@bts-soft/upload`** | [npmjs.com/package/@bts-soft/upload](https://www.npmjs.com/package/@bts-soft/upload) | [packages/upload](https://github.com/Omar-Sa6ry/bts-soft/tree/main/packages/upload) | [README](https://github.com/Omar-Sa6ry/bts-soft/blob/main/packages/upload/README.md) |
| **`@bts-soft/cache`** | [npmjs.com/package/@bts-soft/cache](https://www.npmjs.com/package/@bts-soft/cache) | [packages/cache](https://github.com/Omar-Sa6ry/bts-soft/tree/main/packages/cache) | [README](https://github.com/Omar-Sa6ry/bts-soft/blob/main/packages/cache/README.md) |
| **`@bts-soft/create-starter`** | [npmjs.com/package/@bts-soft/create-starter](https://www.npmjs.com/package/@bts-soft/create-starter) | [Omar-Sa6ry/nest-starter](https://github.com/Omar-Sa6ry/nest-starter) | [CLI README](https://github.com/Omar-Sa6ry/nest-starter/blob/main/create-starter/README.md) |

---

## Frequently Asked Questions

**1. Should I install `@bts-soft/core` or individual packages?**
Install **`@bts-soft/core`** when you want the complete infrastructure suite (`notifications`, `cache`, `validation`, `common`) with pinned, integration-tested versions. Install individual packages for smaller single-purpose services, and install **`@bts-soft/upload`** separately whenever you need media/chunked uploads.

**2. Is `@bts-soft/upload` included inside `@bts-soft/core`?**
No. `@bts-soft/upload` is a standalone package so apps that do not process media uploads avoid bundling Cloudinary and upload queue dependencies.

**3. Does this ecosystem support both REST and GraphQL?**
Yes. `@bts-soft/validation`, `@bts-soft/common`, and `@bts-soft/upload` support REST (Express) and GraphQL (Apollo) seamlessly. `nest-starter` ships with Apollo GraphQL code-first plus REST controllers for webhooks, OAuth callbacks, health checks, and Prometheus metrics.

**4. Do I need to install TypeORM, Sequelize, and Mongoose if I only use Prisma?**
No. `@bts-soft/common` exports `PrismaBase` directly while isolating TypeORM, Sequelize, and Mongoose behind optional peer dependencies and dedicated sub-path exports (`@bts-soft/common/typeorm`, `@bts-soft/common/sequelize`, `@bts-soft/common/mongoose`).

**5. Why are there two `RateLimiterConfig` types in `@bts-soft/core`?**
`@bts-soft/validation` defines `RateLimiterConfig` for HTTP/GraphQL request throttling (5 algorithms), while `@bts-soft/notifications` defines its own for notification dispatch throttling. `@bts-soft/core` exports the validation one as `RateLimiterConfig` and aliases the notification one as `NotificationRateLimiterConfig`.

**6. How does `nest-starter` differ from the `bts-soft` monorepo?**
`bts-soft` provides the **reusable npm infrastructure libraries**, while `nest-starter` (scaffolded via `npm create @bts-soft/starter`) is a **complete NestJS 12 backend template** that consumes those libraries and adds Auth, Users, S3/MinIO Media, Payments (Stripe/PayPal/Paymob/Fawry), Socket.IO Realtime, Prometheus/Alertmanager, and multi-environment Docker Compose stacks.

**7. Which Node.js version is required?**
- **`bts-soft` monorepo packages:** Node.js `>=20.17.0`, npm `>=10.0.0`.
- **`@bts-soft/create-starter` / `nest-starter`:** Node.js `>=22.0.0`, npm `>=10.0.0`.

---

## Author, Contact & License

<p align="left">
  <strong>Omar Sabry</strong> — Backend Software Engineer specializing in scalable <strong>NestJS</strong>, <strong>Node.js</strong>, <strong>TypeScript</strong>, distributed systems, <strong>Redis</strong>, <strong>BullMQ</strong> message queues, clean architecture, and cloud-ready production infrastructure.
</p>

| Platform | Contact / Link |
| :--- | :--- |
| **NPM** | [https://www.npmjs.com/~omarsabry](https://www.npmjs.com/~omarsabry) |
| **GitHub** | [https://github.com/Omar-Sa6ry](https://github.com/Omar-Sa6ry) |
| **Portfolio** | [https://omarsabry.vercel.app/](https://omarsabry.vercel.app/) |
| **LinkedIn** | [https://www.linkedin.com/in/engomarsabry](https://www.linkedin.com/in/engomarsabry) |
| **Email** | [omarsabry.dev@gmail.com](mailto:omarsabry.dev@gmail.com) |
| **Phone** | `+201091854368` |
| **WhatsApp** | [https://wa.me/201091854368](https://wa.me/201091854368) |

### License

- **`bts-soft` monorepo & all 6 packages** (`core`, `notifications`, `validation`, `common`, `upload`, `cache`): Licensed under the **[MIT License](https://opensource.org/licenses/MIT)** ([`license`](https://github.com/Omar-Sa6ry/bts-soft/blob/main/license)).
- **`@bts-soft/create-starter` & `nest-starter`**: Licensed under the **[Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0)**.

---

<p align="center">
  Made with ❤️ by <a href="https://omarsabry.vercel.app/">Omar Sabry</a> · <a href="https://github.com/Omar-Sa6ry/bts-soft">Star <code>bts-soft</code> on GitHub</a> · <a href="https://github.com/Omar-Sa6ry/nest-starter">Explore <code>nest-starter</code></a>
</p>
