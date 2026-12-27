# @bts-soft/validation

[![npm version](https://img.shields.io/npm/v/@bts-soft/validation?style=flat-square&color=CB3837&logo=npm)](https://www.npmjs.com/package/@bts-soft/validation)
[![npm downloads](https://img.shields.io/npm/dm/@bts-soft/validation?style=flat-square&color=CB3837&logo=npm)](https://www.npmjs.com/package/@bts-soft/validation)
[![Node.js](https://img.shields.io/badge/Node.js-%3E%3D20.17.0-339933?style=flat-square&logo=node.js&logoColor=white)](https://nodejs.org)
[![NestJS](https://img.shields.io/badge/NestJS-%3E%3D10.0.0-E0234E?style=flat-square&logo=nestjs&logoColor=white)](https://nestjs.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=flat-square)](https://opensource.org/licenses/MIT)

A NestJS validation, transformation, SQL-injection checking, `ValidationPipe` enhancement, and 5-algorithm rate-limiting toolkit for REST and GraphQL APIs.

---

## Table of Contents

- [Architectural Overview](#architectural-overview)
- [Features](#features)
- [Installation and Dependencies](#installation-and-dependencies)
- [Quick Start](#quick-start)
- [DTO Validation Decorators (All 15)](#dto-validation-decorators-all-15)
  - [Helper Exports Inside Decorator Files](#helper-exports-inside-decorator-files)
- [Rate Limiter](#rate-limiter)
  - [Supported Algorithms](#supported-algorithms)
  - [Using `RateLimiter` and `@RateLimit`](#using-ratelimiter-and-ratelimit)
  - [Configuration Options and Result Contract](#configuration-options-and-result-contract)
  - [Observability Hooks](#observability-hooks)
  - [Stores (`InMemoryStore` and `RedisStore`)](#stores-inmemorystore-and-redisstore)
  - [Response Headers and IP Extraction](#response-headers-and-ip-extraction)
- [ValidationPipe Enhancement](#validationpipe-enhancement)
- [Utility Functions and Internal Regex](#utility-functions-and-internal-regex)
- [Testing and Building](#testing-and-building)
- [Repository and Links](#repository-and-links)
- [License](#license)
- [Author and Contact](#author-and-contact)

---

## Architectural Overview

<p align="center">
  <img src="https://raw.githubusercontent.com/Omar-Sa6ry/bts-soft/main/packages/validation/assets/validation-architecture.png" alt="@bts-soft/validation Architecture" width="100%" />
</p>

---

## Features

- **15 Composite DTO Decorators:** Combine `class-validator`, `class-transformer`, and `@nestjs/graphql` `@Field()` metadata in single positional decorators (`isGraphql = true` by default).
- **SQL Injection Pattern Screening:** Applied on 14 of 15 decorators (excluded on `NationalIdField`) using the internal `SQL_INJECTION_REGEX` (disable per-field with `checkSql = false` where supported).
- **5-Algorithm Rate Limiter:** `RateLimiter(config)` guard factory and `@RateLimit(config)` decorator for REST and GraphQL with `onAllowed` / `onLimitReached` hooks.
- **Pluggable Rate-Limiter Stores:** Ships `InMemoryStore`, `RedisStore` (accepts an explicit `@bts-soft/cache` `RedisService`), `IRateLimiterStore`, and `createAlgorithm(config, store?)`.
- **Enhanced `ValidationPipe`:** Patches `NestValidationPipe.prototype.createExceptionFactory` on import so `exception.message` is a comma-separated string while preserving `message: string[]` in the HTTP response body.

---

## Installation and Dependencies

```bash
# npm
npm install @bts-soft/validation --legacy-peer-deps

# pnpm
pnpm add @bts-soft/validation

# yarn
yarn add @bts-soft/validation
```

### Runtime Engines

| Engine | Minimum Version |
| :--- | :--- |
| Node.js | `>= 20.17.0` |
| npm | `>= 10.0.0` |

### Peer Dependencies

| Package | Version | Required |
| :--- | :--- | :--- |
| `@nestjs/common` | `>= 10.0.0` | Yes |
| `@nestjs/core` | `>= 10.0.0` | Yes |
| `@nestjs/graphql` | `>= 12.0.0` | Optional in `peerDependenciesMeta`, **but** the 15 decorator modules have top-level imports of `@nestjs/graphql`, so install it if you import from `@bts-soft/validation` (only `rate-limiter.guard.ts` lazy-loads it). |
| `@bts-soft/cache` | `>= 1.2.5` | Optional (type/runtime dependency only when using `RedisStore`) |

### Direct Dependencies (Bundled Automatically)

`class-transformer >=0.5.1` · `class-validator >=0.14.1` · `libphonenumber-js >=1.10.0` · `reflect-metadata >=0.2.0` · `rxjs >=7.8.1`

---

## Quick Start

Enable the global `ValidationPipe` with `transform: true` so `class-transformer` decorators run on incoming payloads:

```typescript
import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { isPatched } from '@bts-soft/validation'; // Applies ValidationPipe patch on import
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  if (isPatched) {
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        transform: true,
      }),
    );
  }
  await app.listen(3000);
}
bootstrap();
```

### REST DTO Example (`isGraphql = false`)

```typescript
import {
  NameField,
  EmailField,
  PasswordField,
  PasswordComplexity,
  PhoneField,
} from '@bts-soft/validation';

export class RegisterUserDto {
  // (text, min=2, max=100, nullable=false, isGraphql=false, optional=false)
  @NameField('Full Name', 3, 60, false, false, false)
  fullName: string;

  // (nullable=false, isGraphql=false, optional=false)
  @EmailField(false, false, false)
  email: string;

  // (min=8, max=16, complexity, nullable=false, isGraphql=false, optional=false)
  @PasswordField(8, 32, PasswordComplexity.COMPREHENSIVE, false, false, false)
  password: string;

  // (format='EG', nullable=true, isGraphql=false, optional=true)
  @PhoneField('EG', true, false, true)
  phone?: string;
}
```

### GraphQL `@InputType()` Example (`isGraphql = true`, default)

```typescript
import { InputType } from '@nestjs/graphql';
import { TextField, NumberField, BooleanField } from '@bts-soft/validation';

@InputType()
export class CreateProductInput {
  // (text, min=1, max=255, nullable=false, isGraphql=true, optional=false)
  @TextField('Title', 3, 100, false, true, false)
  title: string;

  // (text, min?, max?, isInt=false, nullable=false, isGraphql=true, optional=false)
  @NumberField('Price', 0.01, undefined, false, false, true, false)
  price: number;

  // (nullable=true, isGraphql=true, optional=true)
  @BooleanField(true, true, true)
  isActive?: boolean;
}
```

---

## DTO Validation Decorators (All 15)

> **Important Parameter Convention:** All 15 decorators use **positional parameters** (no options object).
> - `nullable` only controls GraphQL `@Field(..., { nullable })`.
> - `optional` is a **separate** boolean controlling `@IsOptional()` — it defaults to **`true`** on 14 decorators, and **`false`** only on `PasswordField`.
> - `isGraphql` defaults to **`true`** on all 15 decorators (pass `false` to omit `@Field()` for REST-only DTOs).
> - None of the decorators call `.trim()`.

| # | Decorator (File) | Exact Positional Signature & Defaults | Rules & Transforms |
| :---: | :--- | :--- | :--- |
| 1 | **`@IdField`** (`IdValidate.decorator.ts`) | `(id: string, length = 26, nullable = false, isGraphql = true, optional = true)` | `IsString`, `Length(length, length)`, SQLi check (always on). No transform. |
| 2 | **`@TextField`** (`TextField.decorator.ts`) | `(text: string, min = 1, max = 255, nullable = false, isGraphql = true, optional = true, checkSql = true)` | `IsString`, `/^[A-Za-z0-9\s.,\u0600-\u06FF-]+$/`, `Length(min, max)`, optional SQLi, `LowerWords`. |
| 3 | **`@CapitalTextField`** (`CapitalField.decorator.ts`) | `(text: string, min = 1, max = 255, nullable = false, isGraphql = true, optional = true, checkSql = true)` | `IsString`, `/^[A-Za-z\s\u0600-\u06FF]+$/`, `Length(min, max)`, optional SQLi, `CapitalizeWords`. |
| 4 | **`@NameField`** (`NameField.decorator.ts`) | `(text: string, min = 2, max = 100, nullable = false, isGraphql = true, optional = true, checkSql = true)` | `IsString`, `/^[A-Za-z\s\u0600-\u06FF]+$/`, `Length(min, max)`, optional SQLi, `CapitalizeWords`. |
| 5 | **`@DescriptionField`** (`DescriptionField.decorator.ts`) | `(text: string, min = 10, max = 2000, nullable = false, isGraphql = true, optional = true, checkSql = true)` | `IsString`, `/^[A-Za-z0-9\s.,!?( )\-_\n\r\u0600-\u06FF]+$/`, `Length(min, max)`, optional SQLi, `LowerWords`. |
| 6 | **`@UsernameField`** (`UsernameField.decorator.ts`) | `(nullable = false, isGraphql = true, optional = true, checkSql = true)` | `IsString`, `Length(3, 30)`, `/^[A-Za-z][A-Za-z0-9_]*$/` (no dots), optional SQLi. No transform. |
| 7 | **`@EmailField`** (`EmailField.decorator.ts`) | `(nullable = false, isGraphql = true, optional = true)` | `IsEmail({})`, SQLi check (always on), lowercases via `Transform` (no trim). |
| 8 | **`@PasswordField`** (`PasswordField.decorator.ts`) | `(min = 8, max = 16, complexity = PasswordComplexity.ALPHANUMERIC, nullable = false, isGraphql = true, optional = false, checkSql = true)` | `IsString`, `Length(min, max)`, `password(complexity)`, optional SQLi. **Only decorator defaulting `optional = false`.** |
| 9 | **`@PhoneField`** (`PhoneField.decorator.ts`) | `(format: CountryCode = 'EG', nullable = false, isGraphql = true, optional = true, checkSql = true)` | Strips `/[^\d+]/g` (strings only), optional SQLi, `IsPhoneNumber(format)`. |
| 10 | **`@UrlField`** (`UrlField.decorator.ts`) | `(text = 'url', nullable = false, isGraphql = true, optional = true, checkSql = true)` | `IsUrl({})`, optional SQLi, lowercases via `Transform` (no trim). |
| 11 | **`@NationalIdField`** (`NationalIdField.decorator.ts`) | `(nullable = false, isGraphql = true, optional = true)` | Strips `/\D/g` (strings only), `/^\d{14}$/`, `/^[23]\d{13}$/` (Egyptian 14-digit ID), `Length(14, 14)`. **No SQLi check.** |
| 12 | **`@NumberField`** (`NumberField.decorator.ts`) | `(text: string, min?, max?, isInt = false, nullable = false, isGraphql = true, optional = true)` | GraphQL `Int`/`Float`, `IsNumber({})`, optional `IsInt`, `Min`, `Max`. No `@Type(() => Number)`. |
| 13 | **`@DateField`** (`DateField.decorator.ts`) | `(text: string, nullable = false, isGraphql = true, optional = true)` | GraphQL `Date`, `@Type(() => Date)`, `IsDate()`. |
| 14 | **`@BooleanField`** (`BooleanField.decorator.ts`) | `(nullable = false, isGraphql = true, optional = true)` | GraphQL `Boolean`, `IsBoolean()`. No transform/coercion. |
| 15 | **`@EnumField`** (`EnumField.decorator.ts`) | `(enumType: object, name: string, nullable = false, isGraphql = true, optional = true)` | GraphQL **`String`** with `description: "Enum: ${name}"` (does **not** call `registerEnumType`), `IsEnum(enumType)`. |

### Helper Exports Inside Decorator Files

- **`PasswordComplexity` enum:**
  - `ALPHANUMERIC = 'alphanumeric'` — `/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/`
  - `SYMBOLIC = 'symbolic'` — `/(?=.*[a-z])(?=.*[A-Z])(?=.*[\W_])/`
  - `COMPREHENSIVE = 'comprehensive'` — `/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_])/`
- **`password(complexity = PasswordComplexity.ALPHANUMERIC, message?)`** — Returns `Matches(...)` validator.
- **`ValidatePhoneNumber()`** — `Transform` stripping `/[^\d+]/g` on strings.
- **`ValidateNationalId()`** — `Transform` stripping `/\D/g` on strings.

---

## Rate Limiter

Detailed guide: [Rate Limiter Documentation](https://github.com/Omar-Sa6ry/bts-soft/blob/main/packages/validation/src/rate-limiter/README.md).

### Supported Algorithms

| `RateLimiterAlgorithm` Value | Exported Algorithm Class | Best For |
| :--- | :--- | :--- |
| `TOKEN_BUCKET` | `TokenBucketAlgorithm` | Allowing controlled bursts while enforcing an average rate |
| `LEAKING_BUCKET` | `LeakingBucketAlgorithm` | Smoothing traffic into a steady outflow rate |
| `FIXED_WINDOW_COUNTER` | `FixedWindowCounterAlgorithm` | Simple, low-memory per-window counter |
| `SLIDING_WINDOW_LOG` | `SlidingWindowLogAlgorithm` | Highest accuracy without boundary bursts |
| `SLIDING_WINDOW_COUNTER` | `SlidingWindowCounterAlgorithm` | Weighted approximation with low memory overhead |

Also exported: `createAlgorithm(config, store?)`, `IRateLimiterAlgorithm`, `RATE_LIMITER_KEY` (`'RATE_LIMITER_CONFIG'`).

### Using `RateLimiter` and `@RateLimit`

```typescript
import { Controller, Get, Post, UseGuards } from '@nestjs/common';
import { RateLimiter, RateLimit, RateLimiterAlgorithm } from '@bts-soft/validation';

@Controller('api')
export class ApiController {
  @Get('orders')
  @UseGuards(
    RateLimiter({
      algorithm: RateLimiterAlgorithm.TOKEN_BUCKET,
      limit: 10,
      windowMs: 60_000,
    }),
  )
  findAll() {
    return [];
  }

  @Post('login')
  @RateLimit({
    algorithm: RateLimiterAlgorithm.SLIDING_WINDOW_COUNTER,
    limit: 5,
    windowMs: 60_000,
    message: 'Too many login attempts. Please try again later.',
  })
  login() {
    return { status: 'ok' };
  }
}
```

### Configuration Options and Result Contract

`RateLimiterConfig`:

| Property | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `algorithm` | `RateLimiterAlgorithm` | Required | Rate-limiting algorithm |
| `limit` | `number` | Required | Maximum requests per window (or capacity) |
| `windowMs` | `number` | Required | Window duration in milliseconds |
| `keyExtractor` | `(req: any) => string` | `extractIp(req)` | Derives client identifier. **If it returns a falsy value, the guard logs a warning and allows the request (fail-open) without headers.** |
| `message` | `string` | `'Too many requests, please try again later.'` | Error message when blocked |
| `statusCode` | `number` | `429` | HTTP status code returned on limit exceeded |
| `skipIntrospection` | `boolean` | `true` | Skips GraphQL queries starting with `'query IntrospectionQuery'` (does not skip anonymous `{ __schema ... }` queries) |
| `onLimitReached` | `(key: string, info: RateLimiterResult) => void \| Promise<void>` | `undefined` | Invoked when rejected (errors caught & warned) |
| `onAllowed` | `(key: string, info: RateLimiterResult) => void \| Promise<void>` | `undefined` | Invoked when allowed (errors caught & warned) |

> **Note:** `RateLimiterConfig` does **not** have a `store` property. The guard created by `RateLimiter(config)` / `@RateLimit(config)` always calls `createAlgorithm(config)` with `InMemoryStore`.

`RateLimiterResult`: `{ allowed: boolean; limit: number; remaining: number; retryAfterSeconds: number; resetAtSeconds: number }`.

### Observability Hooks

```typescript
import { Logger } from '@nestjs/common';
import { RateLimiter, RateLimiterAlgorithm } from '@bts-soft/validation';

const logger = new Logger('RateLimiter');

@UseGuards(
  RateLimiter({
    algorithm: RateLimiterAlgorithm.FIXED_WINDOW_COUNTER,
    limit: 100,
    windowMs: 60_000,
    onAllowed: (key, info) => {
      // Forward to metrics backend
    },
    onLimitReached: (key, info) => {
      logger.warn(`Blocked ${key}, retryAfter=${info.retryAfterSeconds}s`);
    },
  }),
)
```

### Stores (`InMemoryStore` and `RedisStore`)

- **`InMemoryStore(cleanupIntervalMs = 60_000)`:** Process-local store exposing `.size` and `.destroy()`. Used automatically by `RateLimiter()` / `@RateLimit()`.
- **`RedisStore(redisService?: RedisService)`:** Distributed store accepting an explicit `@bts-soft/cache` `RedisService` instance. Does **not** auto-detect `REDIS_HOST` or resolve from NestJS DI. Falls back to `InMemoryStore` if `redisService` is omitted or throws (exposes `.isUsingFallback` and `.destroy()`). Note: `set()` defaults TTL to `3600` seconds; `clear()` clears only the in-memory fallback.
- **`IRateLimiterStore`:** `{ get<T>(key), set<T>(key, value, ttlSeconds?), delete(key), clear(), destroy?() }`.

To use `RedisStore` or a custom `IRateLimiterStore`, pass it directly to `createAlgorithm(config, store)` or an algorithm constructor:

```typescript
import {
  createAlgorithm,
  RateLimiterAlgorithm,
  RedisStore,
} from '@bts-soft/validation';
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
const result = await limiter.consume(`user:${userId}`);
```

### Response Headers and IP Extraction

When `res.setHeader` is available, the guard writes:
- `X-RateLimit-Limit` — Configured maximum requests per window
- `X-RateLimit-Remaining` — Remaining requests in the current window
- `X-RateLimit-Reset` — Unix timestamp (seconds) when the window resets
- `Retry-After` — Seconds to wait before retrying (set whenever `!result.allowed && result.retryAfterSeconds > 0`)

`extractIp(req)` checks, in order: leftmost comma-separated entry of `x-forwarded-for`, `x-real-ip`, `req.ip`, `req.socket.remoteAddress`, `req.connection.remoteAddress`, and finally `'unknown'`.

---

## ValidationPipe Enhancement

Importing `@bts-soft/validation` patches `NestValidationPipe.prototype.createExceptionFactory` so that when `BadRequestException` contains an array `response.message`:
- The HTTP response body retains `message: string[]` (standard NestJS behavior).
- `exception.message` is redefined as `response.message.join(', ')` for cleaner logs and GraphQL error formatting.
- Exported constant `isPatched` is unconditionally `true`.

---

## Utility Functions and Internal Regex

- `LowerWords(value: string): string` — Converts string input to lowercase (no trimming; returns non-strings unchanged).
- `CapitalizeWords(value: string): string` — Capitalizes the first letter of each word (no trimming; returns non-strings unchanged).
- `SQL_INJECTION_REGEX` (`src/regex/SQL_INJECTION_REGEX.ts`) — Used **internally** by 14 of the 15 decorators; **not** exported from `@bts-soft/validation`'s barrel (`src/index.ts`).

---

## Testing and Building

```bash
# Build TypeScript output to dist/
npm run build

# Unit tests
npm test
npm run test:watch
npm run test:cov

# End-to-End tests
npm run test:e2e
```

---

## Repository and Links

- **npm Package:** [@bts-soft/validation](https://www.npmjs.com/package/@bts-soft/validation)
- **GitHub Source:** [packages/validation](https://github.com/Omar-Sa6ry/bts-soft/tree/main/packages/validation)
- **Rate Limiter Guide:** [src/rate-limiter/README.md](https://github.com/Omar-Sa6ry/bts-soft/blob/main/packages/validation/src/rate-limiter/README.md)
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
