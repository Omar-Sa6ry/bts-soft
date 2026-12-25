# @bts-soft/cache

[![npm version](https://img.shields.io/npm/v/@bts-soft/cache?style=flat-square&color=CB3837&logo=npm)](https://www.npmjs.com/package/@bts-soft/cache)
[![npm downloads](https://img.shields.io/npm/dm/@bts-soft/cache?style=flat-square&color=CB3837&logo=npm)](https://www.npmjs.com/package/@bts-soft/cache)
[![Node.js](https://img.shields.io/badge/Node.js-%3E%3D20.17.0-339933?style=flat-square&logo=node.js&logoColor=white)](https://nodejs.org)
[![NestJS](https://img.shields.io/badge/NestJS-%3E%3D10.0.0-E0234E?style=flat-square&logo=nestjs&logoColor=white)](https://nestjs.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=flat-square)](https://opensource.org/licenses/MIT)

A production-ready NestJS Redis cache and utility module providing a unified `RedisService` facade over 15 specialized Redis services (119 methods), dual-generation `@nestjs/cache-manager` support (v2 legacy and v3+ Keyv), startup & on-demand health checks, and observability hooks.

---

## Architectural Overview

<p align="center">
  <img src="https://raw.githubusercontent.com/Omar-Sa6ry/bts-soft/main/packages/cache/assets/cache-architecture.png" alt="@bts-soft/cache Architecture" width="100%" />
</p>

---

## Table of Contents

- [Architectural Overview](#architectural-overview)
- [Features](#features)
- [Requirements and Compatibility](#requirements-and-compatibility)
- [Installation](#installation)
- [Quick Start](#quick-start)
  - [Default Registration (Environment Variables)](#default-registration-environment-variables)
  - [Synchronous Registration (`forRoot`)](#synchronous-registration-forroot)
  - [Asynchronous Registration (`forRootAsync`)](#asynchronous-registration-forrootasync)
- [Environment Variables](#environment-variables)
- [Architecture and Exported Symbols](#architecture-and-exported-symbols)
- [Using `RedisConfigService` with `CacheModule`](#using-redisconfigservice-with-cachemodule)
- [Observability and Metrics](#observability-and-metrics)
- [Health Checks](#health-checks)
- [API Reference (`RedisService` — All 119 Methods)](#api-reference-redisservice--all-119-methods)
  - [Core Key-Value Operations](#core-key-value-operations)
  - [String Operations](#string-operations)
  - [Number Operations](#number-operations)
  - [Utility and Lua Scripting Operations](#utility-and-lua-scripting-operations)
  - [Hash Operations](#hash-operations)
  - [Set Operations](#set-operations)
  - [Sorted Set Operations](#sorted-set-operations)
  - [List Operations](#list-operations)
  - [HyperLogLog Operations](#hyperloglog-operations)
  - [Geospatial Operations](#geospatial-operations)
  - [Transaction Operations](#transaction-operations)
  - [Pub/Sub Messaging](#pubsub-messaging)
  - [Distributed Locking](#distributed-locking)
  - [Stream Operations](#stream-operations)
  - [Bitmap Operations](#bitmap-operations)
- [Testing and Building](#testing-and-building)
- [Repository and Links](#repository-and-links)
- [License](#license)
- [Author and Contact](#author-and-contact)

---

## Features

- **15 Specialized Redis Services (119 Facade Methods):** Key-Value, Strings, Numbers, Utility/Lua, Hashes, Sets, Sorted Sets, Lists, HyperLogLog, Geospatial, Transactions, Pub/Sub, Distributed Locks, Streams, and Bitmaps — all accessed through `RedisService`.
- **Automatic JSON Serialization:** Key-Value and select collection methods serialize objects on write and deserialize JSON on read.
- **Dual-Generation `@nestjs/cache-manager` Support:** `RedisConfigService` auto-detects `@nestjs/cache-manager` v2 (`cache-manager@v5`, seconds) vs v3+ (`cache-manager@v6/v7`, Keyv `stores`, milliseconds).
- **Flexible Registration:** `RedisModule` (env defaults), `RedisModule.forRoot(options?)`, and `RedisModule.forRootAsync(options)`.
- **Observability:** `RedisObservabilityService` tracks hits, misses, sets, deletes, errors, command counts, average latency, hit rate, slow-command warnings, and lifecycle hooks.
- **Health Checks:** `RedisHealth` verifies connectivity during `onModuleInit()` and exposes `check()` for liveness/readiness probes.

---

## Requirements and Compatibility

### Runtime Engines

| Engine | Minimum Version |
| :--- | :--- |
| Node.js | `>= 20.17.0` |
| npm | `>= 10.0.0` |

### Peer Dependencies (Install in Host App)

| Package | Version | Required |
| :--- | :--- | :--- |
| `@nestjs/common` | `>= 10.0.0` | Yes (tested on 10, 11, 12+) |
| `@nestjs/core` | `>= 10.0.0` | Yes (tested on 10, 11, 12+) |
| `@nestjs/cache-manager` | `>= 2.0.0` | Optional (needed when using `CacheModule` / `RedisConfigService`) |

### Direct Dependencies (Bundled Automatically)

| Package | Version |
| :--- | :--- |
| `redis` | `>= 4.7.1` |
| `cache-manager` | `>= 5.0.0` |
| `cache-manager-ioredis` | `>= 2.1.0` |

---

## Installation

```bash
# npm
npm install @bts-soft/cache

# pnpm
pnpm add @bts-soft/cache

# yarn
yarn add @bts-soft/cache
```

---

## Quick Start

> **Important:** `RedisModule` is **not** decorated with `@Global()`. Import it in every feature module that injects `RedisService`, `"REDIS_CLIENT"`, `"IRedisService"`, `RedisHealth`, `RedisObservabilityService`, or `RedisConfigService` (or re-export it from a `@Global()` shared module in your app).

### Default Registration (Environment Variables)

```typescript
import { Module } from '@nestjs/common';
import { RedisModule } from '@bts-soft/cache';

@Module({
  imports: [RedisModule],
})
export class AppModule {}
```

### Synchronous Registration (`forRoot`)

`RedisModule.forRoot(options: RedisModuleOptions = {})` registers `REDIS_OBSERVABILITY_OPTIONS` only when `options.observability` is provided:

```typescript
import { Module } from '@nestjs/common';
import { RedisModule } from '@bts-soft/cache';

@Module({
  imports: [
    RedisModule.forRoot({
      host: 'localhost',
      port: 6379,
      password: 'secret',
      db: 0,
      tls: false,
      connectTimeout: 5000,
      maxRetries: 5,
      observability: {
        enableLogging: true,
        slowCommandThresholdMs: 100,
      },
    }),
  ],
})
export class AppModule {}
```

### Asynchronous Registration (`forRootAsync`)

`RedisModule.forRootAsync(options: RedisModuleAsyncOptions)` supports `{ imports?, useFactory, inject? }` (`useClass` and `useExisting` are not implemented).

> **Important:** Always coerce `ConfigService.get()` string values explicitly! A raw string `'false'` from `process.env` is **truthy** in JavaScript and would accidentally enable TLS when passed as `tls`.

```typescript
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { RedisModule } from '@bts-soft/cache';

@Module({
  imports: [
    ConfigModule.forRoot(),
    RedisModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        host: config.get<string>('REDIS_HOST', 'localhost'),
        port: Number(config.get<string>('REDIS_PORT', '6379')),
        password: config.get<string>('REDIS_PASSWORD'),
        db: Number(config.get<string>('REDIS_DB', '0')),
        tls:
          config.get<string>('REDIS_TLS') === 'true' ||
          config.get<string>('REDISTLS') === 'true',
        observability: {
          enableLogging: true,
          slowCommandThresholdMs: 100,
        },
      }),
    }),
  ],
})
export class AppModule {}
```

---

## Environment Variables

Used by `createRedisClient()` and `RedisConfigService` when options are omitted:

| Variable | Description | Default |
| :--- | :--- | :--- |
| `REDIS_HOST` | Redis server hostname | `'localhost'` |
| `REDIS_PORT` | Redis server port | `6379` |
| `REDIS_PASSWORD` | Redis authentication password | `undefined` |
| `REDIS_DB` | Redis logical database index | `0` |
| `REDIS_TLS` | Enable TLS (only exact string `'true'` enables TLS) | `false` |
| `REDISTLS` | Alias for `REDIS_TLS` (checked if `REDIS_TLS` is not `'true'`) | `false` |

### Programmatic Connection Options & Retry Defaults (`createRedisClient`)

| Option | Type | Default | Behavior |
| :--- | :--- | :--- | :--- |
| `connectTimeout` | `number` | `5000` | Socket connection timeout in milliseconds. |
| `maxRetries` | `number` | `5` | Reconnect strategy uses `Math.min(retries * 100, 3000)` ms; stops with `Error('Could not connect to Redis')` when `retries > maxRetries`. |
| `tls` | `boolean` | Env check | `createRedisClient` passes a **boolean** (strict cert validation). By contrast, `RedisConfigService` passes `{ rejectUnauthorized: false }` when TLS is enabled. |

---

## Architecture and Exported Symbols

### `RedisModule` Exports

| Provider / Token | Description |
| :--- | :--- |
| `"REDIS_CLIENT"` | Singleton `RedisClientType` (`node-redis` v4+) created via `createRedisClient()`. |
| `RedisService` | Main facade implementing `IRedisInterface`, delegating to 15 internal services. |
| `RedisServiceProvider` (`"IRedisService"`) | `useExisting: RedisService` alias bound to the string DI token `"IRedisService"`. |
| `RedisConfigService` | `CacheOptionsFactory` for `@nestjs/cache-manager` `CacheModule.registerAsync`. |
| `RedisObservabilityService` | In-memory metrics collector, slow-command logger, error logger, and hook dispatcher. |
| `RedisHealth` | Lifecycle ping verifier (`OnModuleInit`, `OnModuleDestroy`) and `check()` probe. |

> **Internal Providers (Not Exported):**
> - The internal `"CACHE_MANAGER"` shim (which implements `get`, `set`, and `del` only — backed by `REDIS_CLIENT` and instrumented with `RedisObservabilityService`) is **provided internally** to `CoreRedisService` and is **not** exported by `RedisModule`.
> - The 15 specialized service classes under `src/redis/services/` and the `createRedisKeyvStore` helper (`CACHE_KEY_PREFIX = "bts:cache:"`) are **internal** and not re-exported from `@bts-soft/cache`. Always consume Redis operations through `RedisService`.

### Public Package Barrel Exports (`@bts-soft/cache`)

- **Module & Options:** `RedisModule`, `RedisModuleOptions`, `RedisModuleAsyncOptions`
- **Facade & Interface:** `RedisService`, `RedisServiceProvider`, `IRedisInterface`
- **Client Factory:** `createRedisClient`, `RedisClientModuleOptions`
- **Cache Config:** `RedisConfigService`
- **Health:** `RedisHealth`, `RedisHealthStatus`
- **Observability:** `RedisObservabilityService`, `REDIS_OBSERVABILITY_OPTIONS`, `RedisObservabilityOptions`, `RedisObservabilityHooks`, `RedisMetricsSnapshot`
- **Constants:** `ListConstant` (`'BEFORE' | 'AFTER'`), `SCORE` (`'SCORE'`)

---

## Using `RedisConfigService` with `CacheModule`

Pass `RedisConfigService` to `@nestjs/cache-manager` `CacheModule.registerAsync`:

```typescript
import { Module } from '@nestjs/common';
import { CacheModule } from '@nestjs/cache-manager';
import { RedisModule, RedisConfigService } from '@bts-soft/cache';

@Module({
  imports: [
    RedisModule,
    CacheModule.registerAsync({
      imports: [RedisModule],
      useExisting: RedisConfigService,
    }),
  ],
})
export class AppModule {}
```

### Dual-Generation Behavior (`@nestjs/cache-manager`)

`RedisConfigService` inspects the installed `@nestjs/cache-manager/package.json` major version (defaulting to modern mode if detection fails):

- **Legacy (`v2` / `cache-manager@v5`):** Sets `ttl: 3600` (**seconds**) and uses `store: cache-manager-ioredis`.
- **Modern (`v3+` / NestJS 11 & 12 / `cache-manager@v6/v7`):** Sets `ttl: 3600 * 1000` (**milliseconds**) and attaches `stores: [createRedisKeyvStore(redisClient)]` when `REDIS_CLIENT` is available.
  - All `CacheModule` keys are isolated under the prefix `CACHE_KEY_PREFIX = "bts:cache:"`.
  - `clear()` scans and deletes only `bts:cache:*` keys in batches of 500 (never calls `FLUSHDB`).
  - `disconnect()` is intentionally omitted so the shared `REDIS_CLIENT` stays connected.
  - If `REDIS_CLIENT` is not injected, a one-time warning is logged and `options.stores` is left unset (falling back to in-memory cache on modern `cache-manager`).
- Always configures `isGlobal: true`, `family: 4`, and `retryStrategy` (up to 10 retries, backoff `Math.min(times * 100, 5000)` ms).

---

## Observability and Metrics

Inject `RedisObservabilityService` to read or reset metrics, or configure it via `RedisModule.forRoot({ observability })` / `RedisModule.forRootAsync(...)` (string DI token: `REDIS_OBSERVABILITY_OPTIONS = "REDIS_OBSERVABILITY_OPTIONS"`).

> **Scope Note:** Automatic tracking runs inside the internal `"CACHE_MANAGER"` shim (`get`, `set`, `del`). `CoreRedisService.set`, `update`, `get`, `getOrSet`, and `del` go through this shim. `CoreRedisService.setForever`, `mSet`, `setNX`, and the other 14 specialized services talk to `REDIS_CLIENT` directly and bypass automatic observability tracking unless you call `recordHit`/`recordMiss`/`recordSet`/`recordDelete`/`recordError` yourself.

### Metrics Snapshot

```typescript
import { Controller, Get } from '@nestjs/common';
import { RedisObservabilityService, RedisMetricsSnapshot } from '@bts-soft/cache';

@Controller('metrics')
export class MetricsController {
  constructor(private readonly observability: RedisObservabilityService) {}

  @Get('redis')
  getRedisMetrics(): RedisMetricsSnapshot {
    return this.observability.getMetrics();
  }
}
```

| Field | Type | Notes |
| :--- | :--- | :--- |
| `hits` | `number` | Total cache hits |
| `misses` | `number` | Total cache misses |
| `sets` | `number` | Total cache set operations |
| `deletes` | `number` | Total cache delete operations |
| `errors` | `number` | Total failed operations |
| `totalCommands` | `number` | Total tracked operations |
| `totalLatencyMs` | `number` | Cumulative latency in ms |
| `avgLatencyMs` | `number` | Rounded to 2 decimal places (`0` when `totalCommands === 0`) |
| `hitRate` | `number` | `hits / (hits + misses)` rounded to 4 decimal places (`0` when no reads) |

### Methods on `RedisObservabilityService`

- `getMetrics(): RedisMetricsSnapshot`
- `resetMetrics(): void`
- `recordHit(key: string, durationMs: number): void`
- `recordMiss(key: string, durationMs: number): void`
- `recordSet(key: string, durationMs: number): void`
- `recordDelete(key: string, durationMs: number): void`
- `recordError(operation: string, error: unknown, durationMs: number): void` *(increments `errors`, `totalCommands`, `totalLatencyMs` and logs the error; does not trigger `onSlowCommand`)*

### Options and Hooks

Defaults: `enableLogging = true`, `slowCommandThresholdMs = 100` (slow command check triggers when `durationMs >= slowCommandThresholdMs`).

```typescript
RedisModule.forRoot({
  observability: {
    enableLogging: true,
    slowCommandThresholdMs: 50,
    hooks: {
      onCacheHit: (key, durationMs) => {},
      onCacheMiss: (key, durationMs) => {},
      onCacheSet: (key, durationMs) => {},
      onCacheDelete: (key, durationMs) => {},
      onCommandError: (operation, error, durationMs) => {},
      onSlowCommand: (operation, durationMs, key) => {},
    },
  },
});
```

---

## Health Checks

`RedisHealth` implements `OnModuleInit` and `OnModuleDestroy`:
- **`onModuleInit()`:** Executes `PING`. If the startup `PING` fails, logs the error and **rethrows** so the host application decides how to handle startup failure (no hard `process.exit(1)`).
- **`onModuleDestroy()`:** Calls `await redisClient.disconnect()` if the client is open.
- **`check()`:** On-demand probe returning `{ status: 'up' | 'down', latencyMs: number, error?: string }`.

```typescript
import { Controller, Get } from '@nestjs/common';
import { RedisHealth, RedisHealthStatus } from '@bts-soft/cache';

@Controller('health')
export class HealthController {
  constructor(private readonly redisHealth: RedisHealth) {}

  @Get('redis')
  async checkRedis(): Promise<RedisHealthStatus> {
    return this.redisHealth.check();
  }
}
```

---

## API Reference (`RedisService` — All 119 Methods)

```typescript
import { Injectable } from '@nestjs/common';
import { RedisService } from '@bts-soft/cache';

@Injectable()
export class ExampleService {
  constructor(private readonly redis: RedisService) {}
}
```

### Core Key-Value Operations

- `set<T>(key: string, value: T, ttl = 3600): Promise<void>` — Store a value with TTL in seconds (default `3600`).
- `setForever<T>(key: string, value: T): Promise<void>` — Store a value without expiration.
- `update<T>(key: string, value: T, ttl = 3600): Promise<void>` — Update a key's value and TTL.
- `get<T>(key: string): Promise<T | null>` — Retrieve and deserialize a cached value.
- `getOrSet<T>(key: string, factoryFn: () => Promise<T>, ttlSeconds = 3600): Promise<T>` — Cache-aside helper.
- `del(key: string): Promise<void>` — Delete a key (deletes via cache shim and `REDIS_CLIENT`).
- `mSet<T = unknown>(data: Record<string, T>): Promise<void>` — Set multiple key-value pairs (no TTL parameter).
- `setNX<T>(key: string, value: T, ttlSeconds?: number): Promise<boolean>` — Set only if the key does not exist.

### String Operations

- `getSet<T>(key: string, value: T): Promise<string | null>`
- `strlen(key: string): Promise<number>` *(lowercase `l`)*
- `append(key: string, value: string): Promise<number>`
- `getRange(key: string, start: number, end: number): Promise<string>`
- `setRange(key: string, offset: number, value: string): Promise<number>`
- `mGet(keys: string[]): Promise<(string | null)[]>` *(returns raw strings, not JSON-parsed)*

### Number Operations

- `incr(key: string): Promise<number>`
- `incrBy(key: string, increment: number): Promise<number>`
- `incrByFloat(key: string, increment: number): Promise<string>`
- `decr(key: string): Promise<number>`
- `decrBy(key: string, decrement: number): Promise<number>`

### Utility and Lua Scripting Operations

- `exists(key: string): Promise<number>`
- `expire(key: string, seconds: number): Promise<boolean>`
- `ttl(key: string): Promise<number>`
- `pttl(key: string): Promise<number>` *(all lowercase)*
- `persist(key: string): Promise<boolean>`
- `delByPattern(pattern: string): Promise<number>`
- `eval<T>(script: string, keys: string[], args: string[]): Promise<T>`

### Hash Operations

- `hSet<T>(key: string, field: string, value: T): Promise<number>`
- `hGet<T>(key: string, field: string): Promise<T | null>`
- `hGetAll<T>(key: string): Promise<Record<string, T>>`
- `hDel(key: string, field: string): Promise<number>` *(single field)*
- `hExists(key: string, field: string): Promise<boolean>`
- `hKeys(key: string): Promise<string[]>`
- `hVals<T>(key: string): Promise<T[]>`
- `hLen(key: string): Promise<number>`
- `hIncrBy(key: string, field: string, increment: number): Promise<number>`
- `hIncrByFloat(key: string, field: string, increment: number): Promise<number>`
- `hSetNX<T>(key: string, field: string, value: T): Promise<boolean>`

### Set Operations

- `sAdd(key: string, ...members: string[]): Promise<number>` *(variadic)*
- `sRem(key: string, ...members: string[]): Promise<number>` *(variadic)*
- `sMembers(key: string): Promise<string[]>`
- `sIsMember(key: string, member: string): Promise<boolean>`
- `sCard(key: string): Promise<number>`
- `sPop(key: string, count?: number): Promise<string[]>`
- `sMove(source: string, destination: string, member: string): Promise<boolean>`
- `sDiff(...keys: string[]): Promise<string[]>` *(variadic)*
- `sDiffStore(destination: string, ...keys: string[]): Promise<number>` *(variadic)*
- `sInter(...keys: string[]): Promise<string[]>` *(variadic)*
- `sInterStore(destination: string, ...keys: string[]): Promise<number>` *(variadic)*
- `sUnion(...keys: string[]): Promise<string[]>` *(variadic)*
- `sUnionStore(destination: string, ...keys: string[]): Promise<number>` *(variadic)*

### Sorted Set Operations

- `zAdd(key: string, score: number, member: string): Promise<number>`
- `zRange(key: string, start: number, stop: number, withScores = false): Promise<string[]>`
- `zRangeByScore(key: string, min: number | string, max: number | string, withScores = false): Promise<string[]>`
- `zRevRange(key: string, start: number, stop: number, withScores = false): Promise<string[]>`
- `zCard(key: string): Promise<number>`
- `zScore(key: string, member: string): Promise<number | null>`
- `zRank(key: string, member: string): Promise<number | null>`
- `zRevRank(key: string, member: string): Promise<number | null>`
- `zIncrBy(key: string, increment: number, member: string): Promise<string>`
- `zRem(key: string, member: string): Promise<number>` *(single member)*
- `zRemRangeByRank(key: string, start: number, stop: number): Promise<number>`
- `zRemRangeByScore(key: string, min: number | string, max: number | string): Promise<number>`
- `zCount(key: string, min: number | string, max: number | string): Promise<number>`
- `zUnionStore(destKey: string, sourceKeys: string[]): Promise<number>`
- `zInterStore(destKey: string, sourceKeys: string[]): Promise<number>`

### List Operations

- `lPush(key: string, ...values: unknown[]): Promise<number>` *(variadic)*
- `rPush(key: string, ...values: unknown[]): Promise<number>` *(variadic)*
- `lPop<T>(key: string): Promise<T | null>`
- `rPop<T>(key: string): Promise<T | null>`
- `lRange<T>(key: string, start: number, stop: number): Promise<T[]>`
- `lLen(key: string): Promise<number>`
- `lIndex<T>(key: string, index: number): Promise<T | null>`
- `lInsert<T, U>(key: string, pivot: T, value: U, position: ListConstant): Promise<number>`
- `lRem(key: string, count: number, value: unknown): Promise<number>`
- `lTrim(key: string, start: number, stop: number): Promise<string>`
- `rPopLPush<T>(source: string, destination: string): Promise<T | null>`
- `lSet<T>(key: string, index: number, value: T): Promise<string>`
- `lPos<T>(key: string, value: T, options?: { RANK?: number; COUNT?: number; MAXLEN?: number }): Promise<number | number[] | null>`

### HyperLogLog Operations

- `pfAdd(key: string, ...elements: string[]): Promise<number>` *(variadic)*
- `pfCount(...keys: string[]): Promise<number>` *(variadic)*
- `pfMerge(destKey: string, ...sourceKeys: string[]): Promise<string>` *(variadic)*
- `pfDebug(key: string): Promise<unknown>`
- `pfClear(key: string): Promise<number>`

### Geospatial Operations

- `geoAdd(key: string, longitude: number, latitude: number, member: string): Promise<number>`
- `geoPos(key: string, member: string): Promise<{ longitude: string; latitude: string } | null>` *(single member)*
- `geoDist(key: string, member1: string, member2: string, unit: 'm' | 'km' | 'mi' | 'ft' = 'km'): Promise<number | null>`
- `geoHash(key: string, member: string): Promise<string | null>`
- `geoRemove(key: string, member: string): Promise<number>`

### Transaction Operations

- `multiExecute(commands: ...): Promise<unknown[]>`
- `watch(keys: string[]): Promise<void>`
- `unwatch(): Promise<void>`
- `withTransaction(keysToWatch: string[], transactionFn: (multi: any) => Promise<void> | void, maxRetries = 3): Promise<unknown[]>`
- `discard(): Promise<void>`
- `transactionGetSet<T>(key: string, value: T): Promise<T | null>`

### Pub/Sub Messaging

- `publish<T>(channel: string, message: T): Promise<number>`
- `subscribe(channel: string, callback: (message: string, channel: string) => void): Promise<void>` *(attempts JSON parsing before invoking callback)*
- `pSubscribe(pattern: string, callback: (message: string, channel: string) => void): Promise<void>` *(attempts JSON parsing before invoking callback)*
- `unsubscribe(channel: string): Promise<void>`
- `pUnsubscribe(pattern: string): Promise<void>`
- `getSubscriptions(): Promise<void>` *(forwards Redis `sendCommand` result)*
- `getChannels(pattern?: string): Promise<void>` *(forwards Redis `sendCommand` result)*
- `getSubCount(...channels: string[]): Promise<void>` *(forwards Redis `sendCommand` result)*
- `createMessageHandler<T>(handler: (data: T, channel: string) => void): (message: string, channel: string) => void`

### Distributed Locking

> **Important:** Pass your **own unique token** (e.g. `randomUUID()`) as the 2nd argument (`value`), because `acquireLock` returns Redis's `'OK'` (or `null`), **not** the generated owner token. Passing the same `ownerToken` to `releaseLock` ensures safe release.

- `acquireLock(lockKey: string, value = Date.now().toString(), ttlMs = 10000): Promise<string | null>` *(returns `'OK'` or `null`)*
- `releaseLock(lockKey: string, value: string): Promise<number>`
- `extendLock(lockKey: string, value: string, ttlMs = 10000): Promise<number>`
- `isLocked(lockKey: string): Promise<boolean>`
- `getLockValue(lockKey: string): Promise<string | null>`
- `waitForLock(lockKey: string, value = Date.now().toString(), ttlMs = 10000, retryIntervalMs = 100, timeoutMs = 5000): Promise<boolean>`

```typescript
import { randomUUID } from 'crypto';

const ownerToken = randomUUID();
const acquired = await this.redis.acquireLock(`lock:${resource}`, ownerToken, 10_000);
if (acquired === 'OK') {
  try {
    // Critical section
  } finally {
    await this.redis.releaseLock(`lock:${resource}`, ownerToken);
  }
}
```

### Stream Operations

- `xAdd<T>(stream: string, message: Record<string, T>, id = '*'): Promise<string>` *(note: `message` is 2nd arg, `id` is 3rd)*
- `xRead<T>(streams: { key: string; id: string }[], count?: number, blockMs?: number): Promise<unknown>`
- `xGroupCreate(stream: string, groupName: string, startId = '$', makeStream = true): Promise<string>`
- `xReadGroup<T>(groupName: string, consumerName: string, streams: { key: string; id: string }[], count?: number, blockMs?: number): Promise<unknown>`
- `xAck(stream: string, groupName: string, ...ids: string[]): Promise<number>` *(variadic)*
- `xLen(stream: string): Promise<number>`

### Bitmap Operations

- `setBit(key: string, offset: number, value: 0 | 1): Promise<number>`
- `getBit(key: string, offset: number): Promise<number>`
- `bitCount(key: string, start?: number, end?: number): Promise<number>` *(passes range only when both `start` and `end` are defined)*
- `bitOp(operation: 'AND' | 'OR' | 'XOR' | 'NOT', destKey: string, ...srcKeys: string[]): Promise<number>` *(variadic)*

---

## Testing and Building

```bash
# Build TypeScript output to dist/
npm run build

# Clean dist/
npm run clean

# Unit tests (Vitest + ioredis-mock — no running Redis required)
npm test
npm run test:watch
npm run test:cov

# End-to-End tests (Docker Compose redis:7-alpine on port 6380)
npm run test:e2e

# E2E against a local Redis running on localhost:6380 (DB index 9 by default)
npm run test:e2e:local
```

---

## Repository and Links

- **npm Package:** [@bts-soft/cache](https://www.npmjs.com/package/@bts-soft/cache)
- **GitHub Source:** [packages/cache](https://github.com/Omar-Sa6ry/bts-soft/tree/main/packages/cache)
- **Monorepo Root:** [Omar-Sa6ry/bts-soft](https://github.com/Omar-Sa6ry/bts-soft)
- **Issues Tracker:** [bts-soft Issues](https://github.com/Omar-Sa6ry/bts-soft/issues)

---

## License

MIT — Omar Sabry ([LICENSE](https://opensource.org/licenses/MIT))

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
