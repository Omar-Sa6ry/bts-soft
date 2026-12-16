# @bts-soft/common

[![npm version](https://img.shields.io/npm/v/@bts-soft/common.svg)](https://www.npmjs.com/package/@bts-soft/common)
[![npm downloads](https://img.shields.io/npm/dm/@bts-soft/common.svg)](https://www.npmjs.com/package/@bts-soft/common)
[![License: MIT](https://img.shields.io/npm/l/@bts-soft/common.svg)](https://opensource.org/licenses/MIT)
[![NestJS](https://img.shields.io/badge/NestJS-%3E%3D10.0.0-E0234E.svg)](https://nestjs.com/)
[![Node.js](https://img.shields.io/badge/Node.js-%3E%3D20.17.0-339933.svg)](https://nodejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6.svg)](https://www.typescriptlang.org/)

Production-grade foundational standard library for NestJS enterprise services within the BTS Soft ecosystem. This package provides a unified, modular, and tree-shakeable set of utilities, including multi-ORM base entities, standardized REST and GraphQL response envelopes, exception filters, WAF-style SQL injection inspection, distributed rate limiting, idempotency and distributed locking, structured JSON logging with AsyncLocalStorage correlation IDs, internationalization, and configurable ID generation.

---

## Table of Contents

- [Architectural Overview](#architectural-overview)
- [Installation](#installation)
- [Sub-Path Exports](#sub-path-exports)
- [Core and Agnostic Bases](#core-and-agnostic-bases)
- [ORM Adapters](#orm-adapters)
  - [TypeORM](#typeorm)
  - [Sequelize](#sequelize)
  - [Mongoose](#mongoose)
  - [Prisma](#prisma)
- [GraphQL Support](#graphql-support)
  - [GraphQL Module](#graphql-module)
  - [GraphQL Base Entity and Response](#graphql-base-entity-and-response)
  - [GraphQL Exception Filter](#graphql-exception-filter)
- [Interceptors and Response Formatting](#interceptors-and-response-formatting)
  - [setupInterceptors](#setupinterceptors)
  - [GeneralResponseInterceptor and ResponseFormatter](#generalresponseinterceptor-and-responseformatter)
  - [SqlInjectionInterceptor](#sqlinjectioninterceptor)
  - [RequestLoggingInterceptor](#requestlogginginterceptor)
- [Exception Filters](#exception-filters)
  - [RestExceptionFilter](#restexceptionfilter)
- [Decorators](#decorators)
  - [CurrentUser](#currentuser)
  - [Public](#public)
  - [SkipSqlCheck](#skipsqlcheck)
- [DTOs](#dtos)
  - [PaginationDto](#paginationdto)
  - [CurrentUserDto](#currentuserdto)
- [Logging and Request Context](#logging-and-request-context)
  - [CommonLoggerService](#commonloggerservice)
  - [RequestContext](#requestcontext)
- [Resilience Module](#resilience-module)
  - [DistributedLockService](#distributedlockservice)
  - [IdempotencyInterceptor and Idempotent Decorator](#idempotencyinterceptor-and-idempotent-decorator)
- [Infrastructure Modules](#infrastructure-modules)
  - [CommonConfigModule](#commonconfigmodule)
  - [ThrottlingModule](#throttlingmodule)
  - [TranslationModule](#translationmodule)
- [Utilities](#utilities)
  - [IdGenerator](#idgenerator)
  - [displayConsoles](#displayconsoles)
- [Testing](#testing)
- [License](#license)

---

## Architectural Overview

`@bts-soft/common` is designed around a layered request lifecycle that separates transport concerns (REST and GraphQL), cross-cutting security and resilience, and persistence adapters.

```mermaid
graph TD
    Client[Client Request] --> RL[RequestLoggingInterceptor]
    RL --> TG[CommonThrottlerGuard]
    TG --> SQ[SqlInjectionInterceptor]
    SQ --> Idem[IdempotencyInterceptor]
    Idem --> Auth[Guards and Authentication]
    Auth --> Handler[Controller or GraphQL Resolver]
    Handler --> RF[GeneralResponseInterceptor / ResponseFormatter]
    RF --> ClientResponse[Formatted JSON or GraphQL Payload]

    Handler -. Exception .-> EF[RestExceptionFilter / HttpExceptionFilter]
    EF --> ClientError[Normalized Standard Error Envelope]
```

### Request Lifecycle Sequence

```mermaid
sequenceDiagram
    autonumber
    participant C as Client
    participant RL as RequestLoggingInterceptor
    participant G as CommonThrottlerGuard
    participant I as SqlInjectionInterceptor
    participant Id as IdempotencyInterceptor
    participant H as Handler
    participant F as ResponseFormatter / ExceptionFilter

    C->>RL: Incoming HTTP / GraphQL Request
    RL->>G: Attach Correlation ID via RequestContext
    alt Rate limit exceeded
        G-->>C: 429 Too Many Requests
    else Rate limit within threshold
        G->>I: Pass Request Context
    end

    alt Malicious SQL pattern detected
        I-->>C: 400 Bad Request
    else Payload valid
        I->>Id: Evaluate Idempotency Key Header
    end

    alt Idempotent response cached
        Id-->>C: Return Cached Response Immediately
    else New request
        Id->>H: Execute Target Handler
    end

    alt Operation Succeeded
        H->>F: Return Controller Response
        F-->>C: 200 OK (Unified API Envelope)
    else Operation Threw Exception
        H->>F: Catch Exception
        F-->>C: Standard Error Envelope
    end
```

---

## Installation

Install the core package along with its required runtime dependencies:

```bash
npm install @bts-soft/common
```

Or with pnpm:

```bash
pnpm add @bts-soft/common
```

### Peer Dependencies

All NestJS and ORM peer dependencies are marked as **optional** in `package.json`, meaning you only need to install the ones your service actually uses:

| Package | Minimum Version | Purpose |
| :--- | :--- | :--- |
| `@nestjs/common` | `>=10.0.0` | Core NestJS decorators and lifecycle |
| `@nestjs/core` | `>=10.0.0` | NestJS DI container and application bootstrap |
| `@nestjs/config` | `>=3.0.0` | Environment configuration (`CommonConfigModule`) |
| `@nestjs/graphql` | `>=12.0.0` | GraphQL integration (`GraphqlModule`, base types) |
| `@nestjs/apollo` | `>=12.0.0` | Apollo driver for GraphQL |
| `@nestjs/throttler` | `>=5.0.0` | Rate limiting (`ThrottlingModule`) |
| `@nestjs/mongoose` | `>=10.0.0` | Mongoose schema base (`@bts-soft/common/mongoose`) |
| `nestjs-i18n` | `>=10.0.0` | Internationalization (`TranslationModule`) |
| `typeorm` | `>=0.3.0` | TypeORM base entity (`@bts-soft/common/typeorm`) |
| `sequelize-typescript` | `>=2.0.0` | Sequelize base model (`@bts-soft/common/sequelize`) |
| `@bts-soft/cache` | `>=1.1.8` | Redis-backed distributed locking and idempotency |

---

## Sub-Path Exports

To avoid forcing consumers to install unused ORM drivers or optional modules, `@bts-soft/common` exposes dedicated sub-path entry points:

| Import Path | Description |
| :--- | :--- |
| `@bts-soft/common` | Main entry point (core bases, interceptors, filters, decorators, DTOs, logger, modules, utils) |
| `@bts-soft/common/core` | `AgnosticEntity` |
| `@bts-soft/common/typeorm` | `TypeOrmBaseEntity` |
| `@bts-soft/common/sequelize` | `SequelizeBaseEntity` |
| `@bts-soft/common/mongoose` | `MongooseBaseEntity` |
| `@bts-soft/common/prisma` | `PrismaBase` |
| `@bts-soft/common/graphql` | `GraphqlBaseEntity` |
| `@bts-soft/common/interceptors` | `GeneralResponseInterceptor` |
| `@bts-soft/common/filters` | `RestExceptionFilter` |
| `@bts-soft/common/resilience` | `ResilienceModule`, `DistributedLockService`, `IdempotencyInterceptor`, `Idempotent` |

---

## Core and Agnostic Bases

### AgnosticEntity

Located in `src/core/bases/AgnosticEntity.ts`. A framework- and ORM-agnostic base class providing standard audit fields:

- `id: string`
- `createdAt: Date`
- `updatedAt: Date`
- `deletedAt?: Date | null`

### AgnosticResponse and BaseResponse

Located in `src/core/bases/AgnosticResponse.ts` and `src/bases/BaseResponse.ts`. Standardized response envelope classes:

- `success: boolean` (default `true`)
- `message: string`
- `statusCode: number` (default `200`)
- `timeStamp: string`

### BaseEntity

Located in `src/bases/BaseEntity.ts`. Standard base entity class for general domain models.

---

## ORM Adapters

ORM-specific base entities are isolated into sub-paths so that importing `@bts-soft/common` does not require installing TypeORM, Sequelize, or Mongoose.

### TypeORM

```typescript
import { Entity, Column } from 'typeorm';
import { TypeOrmBaseEntity } from '@bts-soft/common/typeorm';

@Entity('users')
export class UserEntity extends TypeOrmBaseEntity {
  @Column()
  email: string;
}
```

`TypeOrmBaseEntity` provides:
- Primary key `id` (auto-generated ULID/UUID/NanoID via `IdGenerator`)
- `createdAt`, `updatedAt`, and `deletedAt` columns
- Lifecycle hooks (`@BeforeInsert`, `@AfterInsert`, `@AfterUpdate`, `@AfterRemove`) with debug logging

### Sequelize

```typescript
import { Table, Column } from 'sequelize-typescript';
import { SequelizeBaseEntity } from '@bts-soft/common/sequelize';

@Table({ tableName: 'users' })
export class UserModel extends SequelizeBaseEntity<UserModel> {
  @Column
  email: string;
}
```

### Mongoose

```typescript
import { Schema, Prop } from '@nestjs/mongoose';
import { MongooseBaseEntity } from '@bts-soft/common/mongoose';

@Schema({ timestamps: true })
export class UserDocument extends MongooseBaseEntity {
  @Prop({ required: true })
  email: string;
}
```

### Prisma

```typescript
import { PrismaBase } from '@bts-soft/common/prisma';
```

Also exported from the main `@bts-soft/common` entry point since it requires no mandatory runtime peer dependency.

---

## GraphQL Support

### GraphQL Module

`GraphqlModule` configures `@nestjs/graphql` with `@nestjs/apollo`, automatic schema generation, context forwarding (`req`, `res`), and standardized error formatting.

```typescript
import { Module } from '@nestjs/common';
import { GraphqlModule } from '@bts-soft/common';

@Module({
  imports: [GraphqlModule.forRoot()],
})
export class AppModule {}
```

### GraphQL Base Entity and Response

- `GraphqlBaseEntity`: `@ObjectType()` base class with `id`, `createdAt`, and `updatedAt` GraphQL fields.
- `GraphqlBaseResponse`: `@ObjectType()` base response with `success`, `message`, `statusCode`, `timeStamp`, and `pagination`.

### GraphQL Exception Filter

`HttpExceptionFilter` (in `src/graphql/errorHandling.filter.ts`) catches GraphQL exceptions, logs them, and formats them into a consistent GraphQL error structure.

---

## Interceptors and Response Formatting

### setupInterceptors

Helper function to register global interceptors on a NestJS application instance:

```typescript
import { NestFactory } from '@nestjs/core';
import { setupInterceptors } from '@bts-soft/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  setupInterceptors(app);
  await app.listen(3000);
}
```

### GeneralResponseInterceptor and ResponseFormatter

Wraps controller return values into a uniform API response envelope:

```json
{
  "success": true,
  "statusCode": 200,
  "message": "Success",
  "data": {},
  "timeStamp": "2026-12-07T00:00:00.000Z"
}
```

`ResponseFormatter` handles both single objects, arrays, and paginated responses.

### SqlInjectionInterceptor

Inspects incoming HTTP and GraphQL request payloads (`body`, `query`, `params`) for common SQL injection patterns and throws `BadRequestException` when suspicious input is detected. Can be bypassed per-handler or per-controller using `@SkipSqlCheck()`.

### RequestLoggingInterceptor

Located in `src/interceptors/request-logging.interceptor.ts`. A lightweight interceptor that:
1. Reads `x-correlation-id` or `x-request-id` from incoming HTTP headers, or generates a UUID v4.
2. Sets `x-correlation-id` on the HTTP response header.
3. Executes the request inside `RequestContext.run({ correlationId }, ...)` so all downstream logs automatically include the correlation ID.
4. Logs the request method, URL/target, status code, and execution latency in milliseconds.

---

## Exception Filters

### RestExceptionFilter

Located in `src/filters/rest-exception.filter.ts`. Catches all HTTP and unhandled exceptions in REST endpoints and returns a normalized error envelope:

```json
{
  "success": false,
  "statusCode": 500,
  "message": "Internal server error",
  "timeStamp": "2026-12-07T00:00:00.000Z",
  "path": "/api/example"
}
```

---

## Decorators

### CurrentUser

Parameter decorator that extracts the authenticated user from either HTTP (`request.user`) or GraphQL (`GqlExecutionContext`) execution contexts:

```typescript
@Get('profile')
getProfile(@CurrentUser() user: CurrentUserDto) {
  return user;
}
```

### Public

Marks a route or GraphQL resolver as public, allowing authentication guards to bypass token verification:

```typescript
@Public()
@Get('health')
healthCheck() {
  return { status: 'ok' };
}
```

### SkipSqlCheck

Bypasses `SqlInjectionInterceptor` on specific routes or controllers when raw text/query payloads are expected:

```typescript
@SkipSqlCheck()
@Post('webhook')
handleWebhook(@Body() payload: unknown) {
  return payload;
}
```

---

## DTOs

### PaginationDto

Standardized pagination query DTO with `class-validator` and `class-transformer` decorators:

- `page?: number` (default `1`, min `1`)
- `limit?: number` (default `10`, min `1`, max `100`)
- `sortBy?: string`
- `sortOrder?: 'ASC' | 'DESC'`

### CurrentUserDto

Typed DTO representing the authenticated user payload (`id`, `email`, `role`, etc.).

---

## Logging and Request Context

### RequestContext

Located in `src/logger/request-context.ts`. A zero-dependency `AsyncLocalStorage` wrapper (`node:async_hooks`) for propagating request-scoped metadata across async boundaries:

```typescript
import { RequestContext } from '@bts-soft/common';

RequestContext.run({ correlationId: 'req-123' }, () => {
  const id = RequestContext.getCorrelationId(); // 'req-123'
});
```

### CommonLoggerService

Located in `src/logger/logger.service.ts`. Standardized transient logger service supporting:
- Automatic `correlationId` injection from `RequestContext`.
- **Structured JSON Logging** when `NODE_ENV === 'production'`, outputting `timestamp`, `level`, `context`, `correlationId`, `message`, `trace`, and `meta`.
- Standard NestJS `Logger` formatting in development and test environments.

```typescript
import { CommonLoggerService } from '@bts-soft/common';

const logger = new CommonLoggerService();
logger.setContext('UserService');
logger.log('User created', undefined, { userId: '01J...' });
```

---

## Resilience Module

Exported via `@bts-soft/common/resilience` (and re-exported from `@bts-soft/common`).

```typescript
import { Module } from '@nestjs/common';
import { ResilienceModule } from '@bts-soft/common/resilience';

@Module({
  imports: [ResilienceModule.forRoot()],
})
export class AppModule {}
```

### DistributedLockService

Provides distributed locking backed by `@bts-soft/cache` (Redis) with automatic in-memory fallback when Redis is unavailable.

### IdempotencyInterceptor and Idempotent Decorator

Prevents duplicate processing of mutating requests by caching responses keyed by `x-idempotency-key`:

```typescript
@Post('orders')
@UseInterceptors(IdempotencyInterceptor)
@Idempotent({ ttl: 60 })
createOrder(@Body() dto: CreateOrderDto) {
  return this.ordersService.create(dto);
}
```

---

## Infrastructure Modules

### CommonConfigModule

Wraps `@nestjs/config` (`ConfigModule.forRoot({ isGlobal: true })`) with standardized environment loading.

### ThrottlingModule

Wraps `@nestjs/throttler` with `CommonThrottlerGuard` supporting both HTTP and GraphQL execution contexts.

### TranslationModule

Wraps `nestjs-i18n` with `AcceptLanguageResolver`, `QueryResolver`, and `HeaderResolver`, configured with a default fallback language and customizable locales path.

---

## Utilities

### IdGenerator

Located in `src/utils/id-generator.ts`. Configurable ID generator supporting:
- `ulid` (default, lexicographically sortable)
- `uuid` (Node.js `crypto.randomUUID()`)
- `nanoid`

### displayConsoles

Located in `src/production/displayConsoles.ts`. Prints a standardized startup banner with the application name and URL.

---

## Testing

The package includes both unit tests (under `src/**/*.spec.ts`) and end-to-end tests (under `test/e2e/`).

```bash
# Run unit tests
npm run test

# Run unit tests with coverage
npm run test:cov

# Run end-to-end tests (starts Postgres and MongoDB via Docker Compose)
npm run test:e2e

# Run all tests
npm run test:all

# Build TypeScript output
npm run build
```

---

## License

MIT
