# Rate Limiter — `@bts-soft/validation`

This document covers the rate-limiter module inside `@bts-soft/validation`: all 5 algorithms, the NestJS guard/decorator, direct store usage (`InMemoryStore` and `RedisStore`), observability hooks, headers, and GraphQL support.

---

## Table of Contents

1. [Overview](#overview)
2. [How It Works](#how-it-works)
3. [Storage Backends](#storage-backends)
4. [Algorithms](#algorithms)
   - [Token Bucket](#1-token-bucket)
   - [Leaking Bucket](#2-leaking-bucket)
   - [Fixed Window Counter](#3-fixed-window-counter)
   - [Sliding Window Log](#4-sliding-window-log)
   - [Sliding Window Counter](#5-sliding-window-counter)
5. [Quick Start](#quick-start)
6. [Usage Patterns](#usage-patterns)
7. [Configuration Reference](#configuration-reference)
8. [Observability Hooks](#observability-hooks)
9. [Response Headers](#response-headers)
10. [Custom Key Extractor](#custom-key-extractor)
11. [GraphQL Support](#graphql-support)
12. [Choosing an Algorithm](#choosing-an-algorithm)

---

## Overview

The rate limiter implements the five classic algorithms described in *System Design Interview* (Alex Xu). It ships:
- **`RateLimiter(config)`** — NestJS Guard factory returning a `mixin(RateLimiterGuard)` class.
- **`@RateLimit(config)`** — Convenience decorator combining `@UseGuards(RateLimiter(config))` and `@SetMetadata(RATE_LIMITER_KEY, config)`.
- **`createAlgorithm(config, store?)`** — Factory for direct programmatic consumption with custom or distributed stores.
- All 5 algorithm classes, `InMemoryStore`, `RedisStore`, `IRateLimiterStore`, `IRateLimiterAlgorithm`, `RateLimiterResult`, `RATE_LIMITER_KEY`, and `extractIp`.

Works seamlessly on both REST and GraphQL endpoints and sets standard `X-RateLimit-*` response headers.

---

## How It Works

```text
Incoming request (HTTP / GraphQL)
      |
      v
  RateLimiter(config) Guard
      |
      +-- GraphQL introspection? (query starts with 'query IntrospectionQuery')
      |     +-- skipIntrospection !== false --> allow
      |
      +-- extract client key (keyExtractor(req) or extractIp(req))
      |     +-- falsy key --> log warning & allow (fail-open, no headers)
      |
      +-- call algorithm.consume(key)
            |
            +-- allowed --> write X-RateLimit-* headers --> invoke onAllowed?() --> pass through
            |
            +-- denied  --> write headers (+ Retry-After if > 0) --> invoke onLimitReached?() --> throw HttpException(statusCode)
```

Multiple guards with different configs can coexist on the same controller or application. All 5 algorithms store state with TTL `Math.ceil(windowMs / 1_000) * 2`.

---

## Storage Backends

| Backend | Class | Notes |
| :--- | :--- | :--- |
| **In-Memory** | `InMemoryStore(cleanupIntervalMs = 60_000)` | Process-local, zero-dependency. **Used by default inside `RateLimiter(config)` / `@RateLimit(config)`** because `RateLimiterConfig` has no `store` property. |
| **Redis** | `RedisStore(redisService?: RedisService)` | Accepts an explicit `@bts-soft/cache` `RedisService` instance. Does **not** auto-detect `REDIS_HOST` or resolve from NestJS DI. Falls back to `InMemoryStore` if omitted or on Redis errors (`isUsingFallback`). `set()` defaults TTL to `3600s`; `clear()` clears only the fallback map. |
| **Custom** | `IRateLimiterStore` | Implement `get<T>(key)`, `set<T>(key, value, ttlSeconds?)`, `delete(key)`, `clear()`, and optional `destroy?()`. |

To use `RedisStore` or a custom store, instantiate an algorithm via `createAlgorithm(config, store)` (or directly via `new TokenBucketAlgorithm(limit, windowMs, store)`, etc.):

```typescript
import { createAlgorithm, RateLimiterAlgorithm, RedisStore } from '@bts-soft/validation';
import { RedisService } from '@bts-soft/cache';

const store = new RedisStore(redisService);
const limiter = createAlgorithm(
  {
    algorithm: RateLimiterAlgorithm.SLIDING_WINDOW_COUNTER,
    limit: 60,
    windowMs: 60_000,
  },
  store,
);

const result = await limiter.consume(`client:${clientId}`);
```

---

## Algorithms

### 1. Token Bucket

```text
     +-------------------+
     |  [T] [T] [T] [T]  |  capacity = 4 tokens
     +-------------------+
            |
     request consumes 1 token
            |
     bucket refills at rate = capacity / windowMs
```

Each client owns a bucket holding up to `limit` tokens. Requests consume 1 token; tokens refill steadily at `limit / windowMs`.

- Allows controlled short bursts up to capacity.
- Smooths long-term average rate.

```typescript
RateLimiter({
  algorithm: RateLimiterAlgorithm.TOKEN_BUCKET,
  limit: 10,
  windowMs: 60_000,
});
```

---

### 2. Leaking Bucket

```text
     Queue level (capacity = 4)
     +--+--+--+--+
     |  |  |  |  |  <-- incoming requests add 1
     +--+--+--+--+
            |
     leaks at constant rate (limit / windowMs)
            |
     full -> reject immediately
```

Models a numeric `queueSize` drained at a constant leak rate (`limit / windowMs`). When full, new requests are rejected immediately.

```typescript
RateLimiter({
  algorithm: RateLimiterAlgorithm.LEAKING_BUCKET,
  limit: 5,
  windowMs: 10_000,
});
```

---

### 3. Fixed Window Counter

```text
     |---- window 1 ----|---- window 2 ----|
     t=0               t=60s             t=120s

     window 1: [req][req][req] -> count=3
     window 2: [req]           -> count resets to 1
```

Simplest and lowest memory footprint, though susceptible to up to 2x boundary bursts.

```typescript
RateLimiter({
  algorithm: RateLimiterAlgorithm.FIXED_WINDOW_COUNTER,
  limit: 100,
  windowMs: 60_000,
});
```

---

### 4. Sliding Window Log

```text
     windowMs = 10s, maxRequests = 3

     Log: [t=1] [t=4] [t=8]
     New request at t=11:
       Filter timestamps > (11 - 10 = 1) -> [t=4] [t=8]
       Count < 3 -> allow -> append t=11 -> [t=4] [t=8] [t=11]
```

Filters out expired timestamps (`ts > cutoff`) and appends the current timestamp. Eliminates boundary bursts with higher memory usage.

```typescript
RateLimiter({
  algorithm: RateLimiterAlgorithm.SLIDING_WINDOW_LOG,
  limit: 50,
  windowMs: 60_000,
});
```

---

### 5. Sliding Window Counter

```text
     windowMs = 10s, maxRequests = 10

     Previous window: 8 requests
     Current window started 4s ago (40% elapsed)
     Current window: 3 requests so far

     Estimate = 8 * (1 - 0.4) + 3 = 7.8 -> allow
```

Keeps two counters per client and blends them with a weighted formula for near-exact accuracy at minimal memory cost.

```typescript
RateLimiter({
  algorithm: RateLimiterAlgorithm.SLIDING_WINDOW_COUNTER,
  limit: 1000,
  windowMs: 60_000,
});
```

---

## Quick Start

```typescript
import { RateLimiter, RateLimit, RateLimiterAlgorithm } from '@bts-soft/validation';
import { UseGuards, Controller, Get } from '@nestjs/common';

@Controller('api')
export class ApiController {
  @Get('data')
  @UseGuards(
    RateLimiter({
      algorithm: RateLimiterAlgorithm.TOKEN_BUCKET,
      limit: 10,
      windowMs: 60_000,
    }),
  )
  getData() {
    return { data: 'ok' };
  }

  @RateLimit({
    algorithm: RateLimiterAlgorithm.SLIDING_WINDOW_LOG,
    limit: 5,
    windowMs: 30_000,
  })
  @Get('sensitive')
  getSensitiveData() {
    return { data: 'ok' };
  }
}
```

---

## Usage Patterns

### Pattern 1 — `@UseGuards(RateLimiter(config))`

Explicit guard syntax on a method or controller class.

### Pattern 2 — `@RateLimit(config)`

Convenience decorator wrapping `@UseGuards(RateLimiter(config))` and `@SetMetadata(RATE_LIMITER_KEY, config)`.

### Pattern 3 — Layered Controller + Route Guards

In NestJS, both class-level and method-level guards execute sequentially:

```typescript
@RateLimit({ algorithm: RateLimiterAlgorithm.FIXED_WINDOW_COUNTER, limit: 1000, windowMs: 60_000 })
@Controller('api')
export class ApiController {
  @RateLimit({ algorithm: RateLimiterAlgorithm.TOKEN_BUCKET, limit: 5, windowMs: 1_000 })
  @Get('burst-sensitive')
  burstSensitive() {}

  @Get('normal')
  normal() {}
}
```

---

## Configuration Reference

| Property | Type | Required | Default | Description |
| :--- | :--- | :---: | :--- | :--- |
| `algorithm` | `RateLimiterAlgorithm` | Yes | — | Algorithm to enforce |
| `limit` | `number` | Yes | — | Max requests per window (or bucket capacity) |
| `windowMs` | `number` | Yes | — | Window duration in milliseconds |
| `keyExtractor` | `(req: any) => string` | No | `extractIp(req)` | Custom key resolver (falsy return fails open with warning) |
| `message` | `string` | No | `'Too many requests, please try again later.'` | Error message returned when blocked |
| `statusCode` | `number` | No | `429` | HTTP status code returned when blocked |
| `skipIntrospection` | `boolean` | No | `true` | Skips GraphQL queries starting with `'query IntrospectionQuery'` |
| `onAllowed` | `(key: string, info: RateLimiterResult) => void \| Promise<void>` | No | `undefined` | Optional callback fired on allowed requests |
| `onLimitReached` | `(key: string, info: RateLimiterResult) => void \| Promise<void>` | No | `undefined` | Optional callback fired on rejected requests |

`RateLimiterResult`: `{ allowed, limit, remaining, retryAfterSeconds, resetAtSeconds }`.

---

## Observability Hooks

Errors thrown inside `onAllowed` or `onLimitReached` are caught and logged as warnings so they never disrupt request handling:

```typescript
@RateLimit({
  algorithm: RateLimiterAlgorithm.SLIDING_WINDOW_COUNTER,
  limit: 100,
  windowMs: 60_000,
  onAllowed: (key, info) => {
    metrics.increment('rate_limit.allowed', { key });
  },
  onLimitReached: (key, info) => {
    logger.warn(`Blocked ${key} — retry after ${info.retryAfterSeconds}s`);
    metrics.increment('rate_limit.blocked', { key });
  },
})
```

---

## Response Headers

Set whenever `res.setHeader` is available:

| Header | Description |
| :--- | :--- |
| `X-RateLimit-Limit` | Configured maximum requests per window |
| `X-RateLimit-Remaining` | Remaining requests in the current window |
| `X-RateLimit-Reset` | Unix timestamp (seconds) when the window resets |
| `Retry-After` | Seconds until retry; set when `!result.allowed && result.retryAfterSeconds > 0` |

---

## Custom Key Extractor

Default `extractIp(req)` checks: leftmost comma-separated entry in `x-forwarded-for`, `x-real-ip`, `req.ip`, `req.socket.remoteAddress`, `req.connection.remoteAddress`, then `'unknown'`.

```typescript
@RateLimit({
  algorithm: RateLimiterAlgorithm.SLIDING_WINDOW_LOG,
  limit: 100,
  windowMs: 60_000,
  keyExtractor: (req) => req.user?.id ?? req.headers['x-api-key'] ?? req.ip,
})
```

If `keyExtractor` returns a falsy value (`''`, `null`, `undefined`), the guard logs a warning and allows the request without setting headers.

---

## GraphQL Support

The guard lazily loads `@nestjs/graphql` when `context.getType<string>() === 'graphql'` and reads `ctx.req ?? ctx.request` and `ctx.res ?? ctx.response`:

```typescript
@Resolver(() => User)
export class UserResolver {
  @RateLimit({ algorithm: RateLimiterAlgorithm.TOKEN_BUCKET, limit: 10, windowMs: 60_000 })
  @Query(() => [User])
  users() {
    return this.userService.findAll();
  }
}
```

GraphQL queries whose trimmed body query starts with `'query IntrospectionQuery'` are skipped by default (`skipIntrospection: true`). Anonymous `{ __schema ... }` queries are **not** matched by that check.

---

## Choosing an Algorithm

| Situation | Recommended Algorithm |
| :--- | :--- |
| Allow bursts, control long-term average | Token Bucket |
| Smooth, constant outflow rate | Leaking Bucket |
| Simple counter, minimal overhead | Fixed Window Counter |
| Zero boundary bursts, memory acceptable | Sliding Window Log |
| Near-zero boundary bursts, minimal memory | Sliding Window Counter |

---

Back to [`@bts-soft/validation` README](https://github.com/Omar-Sa6ry/bts-soft/blob/main/packages/validation/README.md) · [npm](https://www.npmjs.com/package/@bts-soft/validation) · [Omar Sabry](https://omarsabry.vercel.app/)
