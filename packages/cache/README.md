# @bts-soft/cache

[![npm version](https://img.shields.io/npm/v/@bts-soft/cache.svg)](https://www.npmjs.com/package/@bts-soft/cache)
[![npm downloads](https://img.shields.io/npm/dm/@bts-soft/cache.svg)](https://www.npmjs.com/package/@bts-soft/cache)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue.svg)](https://www.typescriptlang.org/)

A comprehensive, production-ready NestJS Redis cache and utility module providing full coverage of Redis data structures, distributed locking, transactions, Pub/Sub messaging, streams, bitmaps, geospatial indexing, HyperLogLog, health checks, and built-in observability.

Designed for both legacy and modern NestJS applications (`@nestjs/common >= 10.0.0`, including NestJS 10, 11, and 12+), `@bts-soft/cache` provides a unified `RedisService` facade, a `CACHE_MANAGER` shim backed by `node-redis` v4+, and flexible module registration via `RedisModule`, `RedisModule.forRoot()`, and `RedisModule.forRootAsync()`.

---

## Table of Contents

- [Features](#features)
- [Requirements and Compatibility](#requirements-and-compatibility)
- [Installation](#installation)
- [Quick Start](#quick-start)
  - [Default Registration (Environment Variables)](#default-registration-environment-variables)
  - [Synchronous Registration (`forRoot`)](#synchronous-registration-forroot)
  - [Asynchronous Registration (`forRootAsync`)](#asynchronous-registration-forrootasync)
- [Environment Variables](#environment-variables)
- [Architecture Overview](#architecture-overview)
- [Using `CACHE_MANAGER`](#using-cache_manager)
- [Using `RedisConfigService` with `CacheModule`](#using-redisconfigservice-with-cachemodule)
- [Observability and Metrics](#observability-and-metrics)
  - [Metrics Snapshot](#metrics-snapshot)
  - [Observability Hooks and Slow Command Logging](#observability-hooks-and-slow-command-logging)
- [Health Checks](#health-checks)
- [API Reference](#api-reference)
  - [Core Key-Value Operations](#core-key-value-operations)
  - [String Operations](#string-operations)
  - [Number Operations](#number-operations)
  - [Hash Operations](#hash-operations)
  - [List Operations](#list-operations)
  - [Set Operations](#set-operations)
  - [Sorted Set Operations](#sorted-set-operations)
  - [Geospatial Operations](#geospatial-operations)
  - [HyperLogLog Operations](#hyperloglog-operations)
  - [Bitmap Operations](#bitmap-operations)
  - [Stream Operations](#stream-operations)
  - [Transactions and Lua Scripting](#transactions-and-lua-scripting)
  - [Pub/Sub Messaging](#pubsub-messaging)
  - [Distributed Locking](#distributed-locking)
  - [Utility Operations](#utility-operations)
- [Testing](#testing)
- [License](#license)

---

## Features

- **Complete Redis Data Type Support**: Strings, Numbers, Hashes, Lists, Sets, Sorted Sets, Geospatial, HyperLogLog, Bitmaps, and Streams.
- **Enterprise Patterns**: Distributed locking (`LockRedisService` with `acquireLock`, `releaseLock`, `waitForLock`, `extendLock`), Redis Transactions (`MULTI`/`EXEC`), Lua scripting, and Pub/Sub messaging.
- **Automatic JSON Serialization**: Transparently serializes objects on write and deserializes JSON on read.
- **Flexible Configuration**: Supports zero-config environment variable setup as well as `RedisModule.forRoot()` and `RedisModule.forRootAsync()`.
- **NestJS 10 / 11 / 12+ Compatible**: Includes a `CACHE_MANAGER` shim backed by `REDIS_CLIENT` (`node-redis` v4+) and `RedisConfigService` for `@nestjs/cache-manager`.
- **Built-in Observability**: `RedisObservabilityService` tracks cache hits, misses, sets, deletes, errors, command counts, average latency, hit rate, slow command warnings, and custom hooks.
- **Health Checks**: `RedisHealth` verifies connectivity on module initialization and exposes `check()` for readiness/liveness probes.

---

## Requirements and Compatibility

| Dependency | Supported Versions |
| --- | --- |
| Node.js | `>= 20.17.0` |
| `@nestjs/common` | `>= 10.0.0` (10, 11, 12+) |
| `@nestjs/core` | `>= 10.0.0` (10, 11, 12+) |
| `@nestjs/cache-manager` | `>= 2.0.0` (optional peer dependency) |
| `redis` | `>= 4.7.1` |
| `cache-manager` | `>= 5.0.0` |

---

## Installation

Using npm:

```bash
npm install @bts-soft/cache
```

Using pnpm:

```bash
pnpm add @bts-soft/cache
```

Using yarn:

```bash
yarn add @bts-soft/cache
```

---

## Quick Start

### Default Registration (Environment Variables)

Import `RedisModule` directly into your application module. It will automatically read connection settings from environment variables.

```typescript
import { Module } from '@nestjs/common';
import { RedisModule } from '@bts-soft/cache';

@Module({
  imports: [RedisModule],
})
export class AppModule {}
```

### Synchronous Registration (`forRoot`)

Use `RedisModule.forRoot()` to pass connection and observability options programmatically:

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

Use `RedisModule.forRootAsync()` when loading configuration asynchronously (for example, via `@nestjs/config`):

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
        port: config.get<number>('REDIS_PORT', 6379),
        password: config.get<string>('REDIS_PASSWORD'),
        db: config.get<number>('REDIS_DB', 0),
        tls: config.get<boolean>('REDIS_TLS', false),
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

When using `RedisModule` without `forRoot` / `forRootAsync`, or when omitting fields in options, the following environment variables are used as fallbacks:

| Variable | Description | Default |
| --- | --- | --- |
| `REDIS_HOST` | Redis server hostname | `localhost` |
| `REDIS_PORT` | Redis server port | `6379` |
| `REDIS_PASSWORD` | Redis authentication password | `undefined` |
| `REDIS_DB` | Redis database index | `0` |
| `REDIS_TLS` | Enable TLS (`true` or `false`) | `false` |

---

## Architecture Overview

`RedisModule` provides and exports the following core components:

- **`REDIS_CLIENT`**: Singleton `RedisClientType` instance from `node-redis` created via `createRedisClient`.
- **`RedisService`**: Main facade implementing `IRedisInterface`, delegating to 15 specialized Redis services.
- **`RedisServiceProvider`**: Factory-based provider for `IRedisInterface`.
- **`CACHE_MANAGER`**: Minimal `cache-manager` v5-compatible shim backed by `REDIS_CLIENT` and instrumented with `RedisObservabilityService`.
- **`RedisConfigService`**: `CacheOptionsFactory` for `@nestjs/cache-manager` `CacheModule.registerAsync`.
- **`RedisObservabilityService`**: In-memory metrics collector, slow-command logger, error logger, and hook dispatcher.
- **`RedisHealth`**: Lifecycle health verifier (`OnModuleInit`, `OnModuleDestroy`) and on-demand `check()` probe.

---

## Using `CACHE_MANAGER`

`RedisModule` exports a `CACHE_MANAGER` provider compatible with NestJS caching patterns:

```typescript
import { Inject, Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {
  constructor(@Inject('CACHE_MANAGER') private readonly cacheManager: any) {}

  async getUser(id: string) {
    const cached = await this.cacheManager.get(`user:${id}`);
    if (cached) return cached;

    const user = { id, name: 'Alice' };
    await this.cacheManager.set(`user:${id}`, user, 60); // TTL in seconds
    return user;
  }

  async invalidateUser(id: string) {
    await this.cacheManager.del(`user:${id}`);
  }
}
```

Every `get`, `set`, and `del` call through `CACHE_MANAGER` is automatically recorded in `RedisObservabilityService`.

---

## Using `RedisConfigService` with `CacheModule`

If you use `@nestjs/cache-manager` directly with `CacheModule.registerAsync`, you can pass `RedisConfigService`:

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

---

## Observability and Metrics

`RedisObservabilityService` is exported by `RedisModule` and can be injected into any service or controller.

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

`RedisMetricsSnapshot` contains:

| Field | Type | Description |
| --- | --- | --- |
| `hits` | `number` | Total cache hits |
| `misses` | `number` | Total cache misses |
| `sets` | `number` | Total cache set operations |
| `deletes` | `number` | Total cache delete operations |
| `errors` | `number` | Total failed operations |
| `totalCommands` | `number` | Total tracked operations |
| `totalLatencyMs` | `number` | Cumulative latency in milliseconds |
| `avgLatencyMs` | `number` | Average operation latency in milliseconds |
| `hitRate` | `number` | Ratio of `hits / (hits + misses)` between `0` and `1` |

You can reset counters at any time using `observability.resetMetrics()`.

### Observability Hooks and Slow Command Logging

You can attach custom hooks (for Prometheus, OpenTelemetry, Datadog, etc.) and configure slow command thresholds:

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

`RedisHealth` automatically runs `PING` during `onModuleInit()` using NestJS `Logger`. You can also inject `RedisHealth` to perform on-demand readiness/liveness checks:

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

`check()` returns:

```typescript
{
  status: 'up' | 'down',
  latencyMs: number,
  error?: string
}
```

---

## API Reference

Inject `RedisService` to access all Redis operations through a single facade:

```typescript
import { Injectable } from '@nestjs/common';
import { RedisService } from '@bts-soft/cache';

@Injectable()
export class ExampleService {
  constructor(private readonly redis: RedisService) {}
}
```

### Core Key-Value Operations

- `set(key, value, ttl?)`: Store a string or JSON-serializable value with optional TTL (seconds).
- `get<T>(key)`: Retrieve and automatically parse JSON values.
- `del(key)`: Delete a key.
- `flushAll()`: Clear all keys in the Redis instance.
- `mSet(entries, ttl?)`: Set multiple key-value pairs.
- `mGet<T>(keys)`: Retrieve multiple keys at once.

### String Operations

- `setString(key, value, ttl?)`
- `getString(key)`
- `append(key, value)`
- `getRange(key, start, end)`
- `setRange(key, offset, value)`
- `strLen(key)`

### Number Operations

- `incr(key)` / `incrBy(key, increment)` / `incrByFloat(key, increment)`
- `decr(key)` / `decrBy(key, decrement)`

### Hash Operations

- `hSet(key, field, value)` / `hGet<T>(key, field)`
- `hMSet(key, data)` / `hMGet<T>(key, fields)`
- `hGetAll<T>(key)`
- `hDel(key, fields)`
- `hExists(key, field)`
- `hKeys(key)` / `hVals<T>(key)` / `hLen(key)`
- `hIncrBy(key, field, increment)`

### List Operations

- `lPush(key, values)` / `rPush(key, values)`
- `lPop<T>(key)` / `rPop<T>(key)`
- `lRange<T>(key, start, stop)`
- `lLen(key)` / `lTrim(key, start, stop)`
- `lRem(key, count, value)`
- `rPopLPush<T>(source, destination)`

### Set Operations

- `sAdd(key, members)` / `sRem(key, members)`
- `sMembers<T>(key)` / `sIsMember(key, member)`
- `sCard(key)` / `sPop<T>(key, count?)`
- `sInter<T>(keys)` / `sUnion<T>(keys)` / `sDiff<T>(keys)`

### Sorted Set Operations

- `zAdd(key, score, member)` / `zRem(key, members)`
- `zRange<T>(key, start, stop)` / `zRevRange<T>(key, start, stop)`
- `zRangeByScore<T>(key, min, max)`
- `zScore(key, member)` / `zRank(key, member)` / `zRevRank(key, member)`
- `zCard(key)` / `zIncrBy(key, increment, member)`

### Geospatial Operations

- `geoAdd(key, longitude, latitude, member)`
- `geoPos(key, members)`
- `geoDist(key, member1, member2, unit?)`
- `geoSearch(key, from, by, options?)`

### HyperLogLog Operations

- `pfAdd(key, elements)`
- `pfCount(keys)`
- `pfMerge(destination, sources)`

### Bitmap Operations

- `setBit(key, offset, value)` / `getBit(key, offset)`
- `bitCount(key, start?, end?)`
- `bitOp(operation, destKey, keys)`
- `bitPos(key, bit, start?, end?)`

### Stream Operations

- `xAdd(key, id, message)`
- `xRead(streams, options?)`
- `xRange(key, start, end, count?)`
- `xLen(key)`
- `xDel(key, ids)`
- `xGroupCreate(key, group, id, mkStream?)`
- `xReadGroup(group, consumer, streams, options?)`
- `xAck(key, group, ids)`

### Transactions and Lua Scripting

- `multi(commands)`
- `eval(script, keys, args)`

### Pub/Sub Messaging

- `publish(channel, message)`
- `subscribe(channel, callback)`
- `unsubscribe(channel)`

### Distributed Locking

- `acquireLock(key, ttlMs, value?)`
- `releaseLock(key, value)`
- `extendLock(key, value, ttlMs)`
- `waitForLock(key, ttlMs, maxRetries?, retryDelayMs?)`

### Utility Operations

- `exists(key)`
- `expire(key, seconds)` / `pExpire(key, milliseconds)`
- `ttl(key)` / `pTtl(key)`
- `persist(key)`
- `rename(oldKey, newKey)`
- `type(key)`
- `scan(pattern?, count?)`

---

## Testing

### Unit Tests

Unit tests use Vitest and `ioredis-mock` and do not require a running Redis server:

```bash
npm test
```

Run with coverage:

```bash
npm run test:cov
```

### End-to-End (E2E) Tests

E2E tests run against a real Redis container via Docker Compose:

```bash
npm run test:e2e
```

If you already have a local Redis instance running on the configured E2E port:

```bash
npm run test:e2e:local
```

---

## License

MIT - Omar Sabry
