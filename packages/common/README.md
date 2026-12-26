# @bts-soft/common

[![npm version](https://img.shields.io/npm/v/@bts-soft/common?style=flat-square&color=CB3837&logo=npm)](https://www.npmjs.com/package/@bts-soft/common)
[![npm downloads](https://img.shields.io/npm/dm/@bts-soft/common?style=flat-square&color=CB3837&logo=npm)](https://www.npmjs.com/package/@bts-soft/common)
[![Node.js](https://img.shields.io/badge/Node.js-%3E%3D20.17.0-339933?style=flat-square&logo=node.js&logoColor=white)](https://nodejs.org)
[![NestJS](https://img.shields.io/badge/NestJS-%3E%3D10.0.0-E0234E?style=flat-square&logo=nestjs&logoColor=white)](https://nestjs.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=flat-square)](https://opensource.org/licenses/MIT)

Production-grade foundational standard library for NestJS enterprise services in the BTS Soft ecosystem. Provides ORM-agnostic and isolated ORM base entities, standardized REST and GraphQL envelopes, exception filters, SQL injection screening, distributed locking and idempotency, structured JSON logging with `AsyncLocalStorage` correlation IDs, i18n, throttling, and 4-strategy ID generation.

---

## Table of Contents

- [Architectural Overview](#architectural-overview)
- [Installation and Dependencies](#installation-and-dependencies)
- [Sub-Path Exports](#sub-path-exports)
- [Core and Agnostic Bases](#core-and-agnostic-bases)
- [ORM Adapters](#orm-adapters)
  - [TypeORM](#typeorm)
  - [Sequelize](#sequelize)
  - [Mongoose](#mongoose)
  - [Prisma](#prisma)
- [GraphQL Support](#graphql-support)
- [Interceptors and Response Formatting](#interceptors-and-response-formatting)
- [Exception Filters](#exception-filters)
- [Decorators](#decorators)
- [DTOs](#dtos)
- [Logging and Request Context](#logging-and-request-context)
- [Resilience Module](#resilience-module)
- [Infrastructure Modules](#infrastructure-modules)
- [Utilities](#utilities)
- [Testing and Building](#testing-and-building)
- [Repository and Links](#repository-and-links)
- [License](#license)
- [Author and Contact](#author-and-contact)

---

## Architectural Overview

<p align="center">
  <img src="https://raw.githubusercontent.com/Omar-Sa6ry/bts-soft/main/packages/common/assets/common-architecture.png" alt="@bts-soft/common Architecture" width="100%" />
</p>

In NestJS, **guards execute before interceptors**. Requests traverse `@bts-soft/common` in the following pipeline:

```text
Incoming Request (HTTP REST / GraphQL)
  |
  v
[1] CommonThrottlerGuard (Guard — HTTP & GraphQL)
  |   +-- Exceeded? --> 429 Too Many Requests
  v
[2] RequestLoggingInterceptor (optional — register explicitly)
  |   +-- Reads x-correlation-id / x-request-id (or generates UUID v4)
  |   +-- Sets x-correlation-id response header & opens RequestContext
  v
[3] ClassSerializerInterceptor (registered by setupInterceptors)
  v
[4] SqlInjectionInterceptor (registered by setupInterceptors)
  |   +-- Scans REST body/query/params or GraphQL args (unless @SkipSqlCheck())
  |   +-- Match? --> 400 Bad Request
  v
[5] IdempotencyInterceptor (route-level with @Idempotent)
  |   +-- Cached response? --> Returns immediately
  v
[6] Controller / GraphQL Resolver
  |
  +-- Success --> GeneralResponseInterceptor / ResponseFormatter
  |                 --> Uniform JSON Envelope (REST; GraphQL untouched)
  +-- Error   --> RestExceptionFilter (REST) / HttpExceptionFilter (GraphQL)
                    --> Normalized Error Envelope
```

---

## Installation and Dependencies

```bash
# npm
npm install @bts-soft/common

# pnpm
pnpm add @bts-soft/common

# yarn
yarn add @bts-soft/common
```

### Runtime Engines

| Engine | Minimum Version |
| :--- | :--- |
| Node.js | `>= 20.17.0` |
| npm | `>= 10.0.0` |

### Peer Dependencies

Every peer dependency in `package.json` is declared **optional** (`peerDependenciesMeta`), so install only what your service uses:

| Package | Minimum Version | Purpose |
| :--- | :--- | :--- |
| `@nestjs/common` | `>= 10.0.0` | Core NestJS decorators and lifecycle |
| `@nestjs/core` | `>= 10.0.0` | NestJS DI container and bootstrap |
| `@nestjs/config` | `>= 3.0.0` | Environment loading (`ConfigModule`) |
| `@nestjs/graphql` | `>= 12.0.0` | GraphQL integration (`GraphqlModule`, base types) |
| `@nestjs/apollo` | `>= 12.0.0` | Apollo driver for GraphQL |
| `@nestjs/throttler` | `>= 5.0.0` | Rate limiting (`ThrottlingModule`) |
| `@nestjs/mongoose` | `>= 10.0.0` | Mongoose schema base (`@bts-soft/common/mongoose`) |
| `nestjs-i18n` | `>= 10.0.0` | Internationalization (`TranslationModule`) |
| `typeorm` | `>= 0.3.0` | TypeORM base entity (`@bts-soft/common/typeorm`) |
| `sequelize-typescript` | `>= 2.0.0` | Sequelize base model (`@bts-soft/common/sequelize`) |
| `@bts-soft/cache` | `>= 1.2.5` | Redis-backed distributed locking and idempotency |

### Direct Dependencies (Bundled Automatically)

`class-transformer >=0.5.1` · `class-validator >=0.14.0` · `graphql >=16.0.0` · `graphql-upload-minimal >=1.6.0` · `reflect-metadata >=0.1.13` · `rxjs >=7.0.0` · `ulid >=2.3.0`

---

## Sub-Path Exports

Defined in `packages/common/package.json` (`exports` and `typesVersions`):

| Import Path | Exported Symbols |
| :--- | :--- |
| `@bts-soft/common` | Main entry point (bases, `PrismaBase`, `IPrismaEntity`, GraphQL, interceptors, filters, decorators, DTOs, logger, modules, resilience, utils) |
| `@bts-soft/common/core` | `AgnosticEntity` |
| `@bts-soft/common/typeorm` | `TypeOrmBaseEntity` |
| `@bts-soft/common/sequelize` | `SequelizeBaseEntity` |
| `@bts-soft/common/mongoose` | `MongooseBaseEntity` |
| `@bts-soft/common/prisma` | `PrismaBase`, `IPrismaEntity` |
| `@bts-soft/common/graphql` | `GraphqlBaseEntity` only |
| `@bts-soft/common/interceptors` | `GeneralResponseInterceptor` only |
| `@bts-soft/common/filters` | `RestExceptionFilter` |
| `@bts-soft/common/resilience` | `ResilienceModule`, `DistributedLockService`, `DistributedLock`, `IdempotencyInterceptor`, `Idempotent`, `IDEMPOTENT_METADATA`, `IdempotentOptions`, `DistributedLockOptions` |
| `@bts-soft/common/package.json` | Package metadata |

---

## Core and Agnostic Bases

### `AgnosticEntity` (`src/core/bases/AgnosticEntity.ts`)

Abstract framework- and ORM-agnostic base class:
- `id: string = IdGenerator.generate()`
- `createdAt: Date = new Date()`
- `updatedAt: Date = new Date()`
- `protected generateId(strategy?: IdStrategy): string`
- `protected get entityName(): string`

### `AgnosticResponse` (`src/core/bases/AgnosticResponse.ts`)

All fields are optional:
- `message?: string` *(no default — `undefined`)*
- `success?: boolean = true`
- `timeStamp?: string = new Date().toISOString()`
- `statusCode?: number = 200`

### `BaseEntity` (`src/bases/BaseEntity.ts`)

Abstract class with `@Expose()` on `id`, `createdAt`, `updatedAt` (initialized like `AgnosticEntity`), plus `protected generateId(strategy?: IdStrategy): string` and `protected get entityName(): string`.

### `BaseResponse` (`src/bases/BaseResponse.ts`)

Decorated with `class-validator` (`@IsOptional`, `@IsString`/`@IsBoolean`/`@IsInt`) and `@Expose()`:
- `message?: string = 'Operation executed successfully'`
- `success?: boolean = true`
- `timeStamp?: string = new Date().toISOString()`
- `statusCode?: number = 200`

---

## ORM Adapters

Heavy ORM base entities are isolated into sub-paths so unused ORMs are never pulled in.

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

Extends TypeORM `BaseEntity` and provides:
- `@PrimaryColumn({ type: 'varchar', length: 36 }) id: string = IdGenerator.generate()` (`ulid`, `uuid`, `snowflake`, or `cuid`)
- `@CreateDateColumn({ type: 'timestamp' }) createdAt: Date = new Date()`
- `@UpdateDateColumn({ type: 'timestamp' }) updatedAt: Date = new Date()`
- Lifecycle hooks: `@AfterInsert() logInsert()`, `@AfterUpdate() logUpdate()`, `@BeforeRemove() logRemove()`
- Protected helpers: `generateId(strategy?: IdStrategy): string`, `entityName: string`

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

Signature: `abstract class SequelizeBaseEntity<T extends object = any, K extends object = any> extends Model<T, K>` with `@Table({ timestamps: true })`, `@PrimaryKey` `id` (`DataType.STRING(36)`, default `() => IdGenerator.generate()`), `@CreatedAt createdAt: Date`, `@UpdatedAt updatedAt: Date`, and `protected generateId(strategy?: IdStrategy): string`.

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

Provides `@Prop({ type: String, default: () => IdGenerator.generate() }) _id: string = IdGenerator.generate()` (primary key is **`_id`**), `@Prop() createdAt: Date`, `@Prop() updatedAt: Date`, and `protected generateId(strategy?: IdStrategy): string`.

### Prisma

```typescript
import { PrismaBase, IPrismaEntity } from '@bts-soft/common/prisma';
// Also exported directly from @bts-soft/common
```

- `abstract class PrismaBase` with `static generateId(strategy?: IdStrategy): string`, `id: string = IdGenerator.generate()`, `createdAt: Date = new Date()`, `updatedAt: Date = new Date()`.
- `interface IPrismaEntity { id: string; createdAt: Date; updatedAt: Date }`.

---

## GraphQL Support

### `GraphqlModule`

Configures `@nestjs/graphql` with Apollo (`ApolloDriver` or `ApolloFederationDriver`), registers `Upload: GraphQLUpload`, registers `APP_FILTER -> HttpExceptionFilter`, strips `stacktrace`/`locations`/`path` in `formatError`, and exports `GraphQLModule`.

```typescript
import { Module } from '@nestjs/common';
import { GraphqlModule } from '@bts-soft/common';

@Module({
  imports: [
    GraphqlModule.forRoot({
      path: '/graphql',
      playground: true,
      debug: false,
    }),
  ],
})
export class AppModule {}
```

**`GraphqlModuleOptions` & Defaults:**

| Option | Type | Default |
| :--- | :--- | :--- |
| `path` | `string` | `'/graphql'` |
| `autoSchemaFile` | `string \| boolean` | `join(process.cwd(), 'src/schema.gql')` |
| `playground` | `boolean` | `true` |
| `debug` | `boolean` | `false` |
| `installSubscriptionHandlers` | `boolean` | `true` |
| `csrfPrevention` | `boolean` | `false` |
| `federation` | `boolean` | `false` (`true` selects `ApolloFederationDriver`) |
| `driver` | `any` | Overrides driver selection |
| `webSocket` | `{ enabled?: boolean; path?: string; keepAlive?: number }` | `graphql-ws` enabled unless `false`; `subscriptions-transport-ws` `path` defaults to `path` (`'/graphql'`), `keepAlive: 10000` |

**Context object:** `{ req, res, request, user, language }` (`language` defaults to `'en'`; falls back to `connection?.context` for subscriptions).

### `GraphqlBaseEntity` and `GraphqlBaseResponse`

- `GraphqlBaseEntity`: `@ObjectType({ isAbstract: true })` extending `AgnosticEntity` with `id` (`ID`), `createdAt`, `updatedAt`.
- `GraphqlBaseResponse`: `@ObjectType({ isAbstract: true })` extending `AgnosticResponse` with nullable `message = 'Operation executed successfully'`, `success = true`, `timeStamp`, `statusCode = 200` (`Int`).

### `HttpExceptionFilter` (`src/graphql/errorHandling.filter.ts`)

`@Catch()` implementing `GqlExceptionFilter`. Returns a `GraphQLError` whose `extensions` contain `response`, `success: false`, `statusCode`, `timeStamp` (`YYYY-MM-DD`), `code` (`exception.extensions?.code || (statusCode === 400 ? 'BAD_REQUEST' : 'INTERNAL_SERVER_ERROR')`), with `stacktrace`, `error`, `locations`, and `path` set to `undefined`.

---

## Interceptors and Response Formatting

### `setupInterceptors(app: INestApplication)`

Registers the following global interceptors in order (using `new Reflector()`):
1. `ClassSerializerInterceptor`
2. `SqlInjectionInterceptor`
3. `GeneralResponseInterceptor`

*(Does **not** register `RequestLoggingInterceptor` or `IdempotencyInterceptor` — register those explicitly when needed.)*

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

### `GeneralResponseInterceptor` and `ResponseFormatter`

- Leaves GraphQL contexts untouched (and rethrows raw GraphQL errors).
- For REST responses, wraps return values via `ResponseFormatter.formatSuccess(data)`:

```json
{
  "success": true,
  "statusCode": 200,
  "message": "Request successful",
  "timeStamp": "2026-12-25T12:00:00.000Z",
  "pagination": null,
  "url": null,
  "items": [],
  "data": {}
}
```

*(If `data` is already a non-array object with both `success` and `statusCode` keys, its `statusCode`, `message`, and `data` are preserved; `items` resolves from `data?.items` or `data?.data?.items` or `[]`.)*

`ResponseFormatter.formatError(error)` produces:

```json
{
  "success": false,
  "statusCode": 500,
  "message": "An unexpected error occurred",
  "timeStamp": "2026-12-25T12:00:00.000Z",
  "error": "Unknown error"
}
```

### `SqlInjectionInterceptor`

Takes `Reflector` in its constructor (`new SqlInjectionInterceptor(reflector)`). Recursively scans HTTP `{ ...body, ...query, ...params }` or GraphQL `getArgs()` (max recursion depth `10`, skips strings shorter than `4` characters) for 5 attack classes:
1. Logic bypasses (e.g. `' OR 1=1`)
2. `UNION [ALL] SELECT`
3. Stacked SQL queries (`DROP`, `DELETE`, `UPDATE`, `INSERT`, `TRUNCATE`, `ALTER`, `CREATE`, `GRANT`, `REVOKE`)
4. Time-delay attacks (`WAITFOR DELAY`, `DBMS_LOCK.SLEEP`, `pg_sleep`, `sleep(N)`)
5. System command execution (`EXEC[UTE] xp_cmdshell` / `sp_executesql`)

Throws `BadRequestException('Invalid inputs: Suspicious patterns detected.')`. Bypass per-route or per-class with `@SkipSqlCheck()`.

### `RequestLoggingInterceptor`

1. For HTTP: reads `x-correlation-id` / `x-request-id` (or generates UUID v4), sets `x-correlation-id` on the response, opens `RequestContext.run({ correlationId }, ...)`, and logs method, URL, status, and `{ durationMs, status }` via `CommonLoggerService` (context `'HTTP'`).
2. For non-HTTP (`graphql`, `rpc`, `ws`): generates a fresh UUID and logs `${type.toUpperCase()} ${ClassName}.${HandlerName}` with status `'OK'` or error status/`500`.

---

## Exception Filters

### `RestExceptionFilter`

Catches exceptions on REST endpoints, calls `ResponseFormatter.formatError(exception)`, and appends `path: request.url`:

```json
{
  "success": false,
  "statusCode": 500,
  "message": "An unexpected error occurred",
  "timeStamp": "2026-12-25T12:00:00.000Z",
  "error": "Unknown error",
  "path": "/api/example"
}
```

---

## Decorators

- **`@CurrentUser()`:** Parameter decorator returning `request.user` (HTTP) or `ctx.req?.user || ctx.user` (GraphQL), or `null` if absent. (The `data` argument is ignored.)
- **`@Public()`:** Sets metadata `IS_PUBLIC_KEY = 'isPublic'` to `true`.
- **`@SkipSqlCheck()`:** Sets metadata `SKIP_SQL_CHECK_KEY = 'skipSqlCheck'` to `true` to bypass `SqlInjectionInterceptor`.

---

## DTOs

- **`PaginationDto`** (`@InputType`):
  - `page: number = 1` (`@IsOptional`, `@Type(() => Number)`, `@IsInt`, `@Min(1)`)
  - `limit: number = 10` (`@IsOptional`, `@Type(() => Number)`, `@IsInt`, `@Min(1)`, `@Max(100)`)
- **`PaginationInfo`** (`@ObjectType`):
  - `totalPages: number` (`Int`)
  - `currentPage: number` (`Int`)
  - `totalItems: number` (`Int`)
- **`CurrentUserDto`** (`@ObjectType`):
  - `id: string` (`ID`)
  - `email: string` (`String`)
  - `roles: string[]` (`[String]`)

---

## Logging and Request Context

### `RequestContext`

Zero-dependency `AsyncLocalStorage` wrapper (`node:async_hooks`) with `RequestContextData { correlationId: string; [key: string]: unknown }`:
- `RequestContext.run<T>(data, fn): T`
- `RequestContext.getStore(): RequestContextData | undefined`
- `RequestContext.getCorrelationId(): string | undefined`

### `CommonLoggerService`

`@Injectable({ scope: Scope.TRANSIENT })` with default context `'BTS-Soft'` and exported `LogLevel = 'log' | 'error' | 'warn' | 'debug' | 'verbose'`:
- Methods: `setContext(context)`, `log(message, context?, meta?)`, `error(message, trace?, context?, meta?)`, `warn(message, context?, meta?)`, `debug(message, context?, meta?)`, `verbose(message, context?, meta?)`.
- In `NODE_ENV === 'production'`: emits structured JSON (`timestamp`, `level`, `context`, `message`, plus optional `correlationId`, `trace`, `meta`).
- Outside production: delegates to NestJS `Logger` (`meta` is omitted in non-production formatting).

---

## Resilience Module

Exported via `@bts-soft/common/resilience` and the main barrel. `ResilienceModule` is `@Global()` (use directly or via `ResilienceModule.forRoot()`, which takes no options) and exports `DistributedLockService` and `IdempotencyInterceptor`.

Both services optionally inject a Redis client via the string DI token **`"RedisService"`** (from `@bts-soft/cache`).

### `DistributedLockService` and `@DistributedLock`

- `executeWithLock<T>(lockKey: string, fn: () => Promise<T>, options?: Omit<DistributedLockOptions, 'lockKey'>): Promise<T>`
  - Defaults: `ttlMs = 10000`, `timeoutMs = 5000`, `retryIntervalMs = 100`.
  - If `"RedisService"` is **not** injected, uses an in-memory lock map.
  - If `"RedisService"` **is** injected and throws at runtime, retries until `timeoutMs` and throws `Failed to acquire distributed lock for key: ${lockKey}` (no in-memory fallback on Redis errors).
- `@DistributedLock(lockKey, options?)` — Method decorator expecting `this.distributedLockService` on the class instance (if absent, runs the method unlocked).

### `IdempotencyInterceptor` and `@Idempotent`

- Metadata token: `IDEMPOTENT_METADATA = 'IDEMPOTENT_METADATA'`.
- `@Idempotent(options?: IdempotentOptions)` where `IdempotentOptions = { ttl?: number; headerName?: string; keyResolver?: (req: any) => string }` (`ttl` in **seconds**, default `60`; `headerName` default `'x-idempotency-key'`).
- Key resolution order: `options.keyResolver(req)` -> `req.headers[headerName]` -> `req.body.idempotencyKey`. If no key is found, skips caching/locking.
- Throws `ConflictException` if a request with the same key is currently in flight (`idempotency:lock:${key}`). Caches responses under `idempotency:${key}` (falls back to in-memory cache if Redis is absent or throws).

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

- **`ConfigModule`** (`src/config/config.module.ts`): Wraps `@nestjs/config` with `isGlobal: true`, `cache: true`, and `envFilePath: \`.env.${process.env.NODE_ENV || 'development'}\``.
- **`ThrottlingModule`** (`src/throttler/throttling.module.ts`): `ThrottlingModule.forRoot(options?: ThrottlerModuleOptions)` (not `@Global()`). Default limits: `short` (`ttl: 1000, limit: 3`), `medium` (`ttl: 10000, limit: 20`), `long` (`ttl: 60000, limit: 100`). Registers `CommonThrottlerGuard` (HTTP & GraphQL) as `APP_GUARD` and exports `Throttler`.
- **`TranslationModule`** (`src/translation/translation.module.ts`): `@Global()` `TranslationModule.forRoot(options?: TranslationModuleOptions)` wrapping `nestjs-i18n` with `HeaderResolver(['x-lang'])` and `AcceptLanguageResolver()` (no `QueryResolver`). Options: `fallbackLanguage = 'en'`, `localesPath` (probes common locations), `watch = true`.

---

## Utilities

### `IdGenerator` (`src/utils/id-generator.ts`)

`IdStrategy = 'ulid' | 'uuid' | 'snowflake' | 'cuid'`:
- `ulid` *(default)* — Lexicographically sortable ULID.
- `uuid` — RFC 4122 v4 (`crypto.randomUUID()`).
- `snowflake` — 64-bit stringified `BigInt`: epoch `2024-01-01T00:00:00.000Z` (`1704067200000`), 41-bit ms timestamp, 10-bit worker ID (`0–1023`, default `1`), 12-bit sequence (`0–4095`).
- `cuid` — `c` + base36 timestamp + sequence mod 1000 + random entropy.

Methods: `IdGenerator.setDefaultStrategy(strategy)`, `IdGenerator.setWorkerId(workerId)`, `IdGenerator.generate(strategy?)`.

### Console Utilities (`src/production/displayConsoles.ts`)

- `disableConsoleInProduction(): void` — Replaces `console.log`, `error`, `warn`, `info`, and `debug` with no-ops when `NODE_ENV === 'production'`.
- `displayAppBanner(appName: string, port: number | string): void` — Prints `[BTS-SOFT] <appName> is running on: http://localhost:<port>`.

---

## Testing and Building

> **Note:** `npm test`, `npm run test:cov`, `npm run test:e2e`, and `npm run test:all` all spin up and tear down `docker-compose.test.yml` (PostgreSQL on port `5435`, MongoDB on port `27018`). Use `npx vitest run src` or `npm run test:watch` to run unit tests without Docker.

```bash
# Build TypeScript output
npm run build

# Unit tests without Docker
npx vitest run src
npm run test:watch

# Full scripts (manage Docker Compose automatically)
npm run test
npm run test:cov
npm run test:e2e
npm run test:all
```

---

## Repository and Links

- **npm Package:** [@bts-soft/common](https://www.npmjs.com/package/@bts-soft/common)
- **GitHub Source:** [packages/common](https://github.com/Omar-Sa6ry/bts-soft/tree/main/packages/common)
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
