# @bts-soft/validation

[![npm version](https://img.shields.io/npm/v/@bts-soft/validation.svg)](https://www.npmjs.com/package/@bts-soft/validation)
[![npm downloads](https://img.shields.io/npm/dm/@bts-soft/validation.svg)](https://www.npmjs.com/package/@bts-soft/validation)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./license)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue.svg)](https://www.typescriptlang.org/)
[![NestJS](https://img.shields.io/badge/NestJS-10%2B-E0234E.svg)](https://nestjs.com/)

A comprehensive NestJS validation, transformation, security, and rate-limiting toolkit for building resilient REST and GraphQL APIs.

---

## Table of Contents

- [Features](#features)
- [Installation](#installation)
- [Peer Dependencies](#peer-dependencies)
- [Quick Start](#quick-start)
  - [REST DTO Example](#rest-dto-example)
  - [GraphQL InputType Example](#graphql-inputtype-example)
- [DTO Validation Decorators](#dto-validation-decorators)
  - [IdValidate](#idvalidate)
  - [TextField](#textfield)
  - [CapitalField](#capitalfield)
  - [NameField](#namefield)
  - [DescriptionField](#descriptionfield)
  - [UsernameField](#usernamefield)
  - [EmailField](#emailfield)
  - [PasswordField](#passwordfield)
  - [PhoneField](#phonefield)
  - [UrlField](#urlfield)
  - [NationalIdField](#nationalidfield)
  - [NumberField](#numberfield)
  - [DateField](#datefield)
  - [BooleanField](#booleanfield)
  - [EnumField](#enumfield)
- [Rate Limiter](#rate-limiter)
  - [Supported Algorithms](#supported-algorithms)
  - [Using the Guard and Decorator](#using-the-guard-and-decorator)
  - [Configuration Options](#configuration-options)
  - [Observability Hooks (Logging and Metrics)](#observability-hooks-logging-and-metrics)
  - [Stores (In-Memory and Redis)](#stores-in-memory-and-redis)
  - [Response Headers](#response-headers)
  - [IP Extraction](#ip-extraction)
- [ValidationPipe Enhancement](#validationpipe-enhancement)
- [Utility Functions](#utility-functions)
- [Testing and Building](#testing-and-building)
- [License](#license)

---

## Features

- **15 Composable DTO Decorators**: Combine `class-validator`, `class-transformer`, and `@nestjs/graphql` (`@Field`) into single, declarative property decorators.
- **Dual REST and GraphQL Support**: Works seamlessly with standard NestJS REST controllers and GraphQL `@InputType()` classes.
- **Built-in Sanitization and Transformation**: Automatic whitespace trimming, lowercasing, title-casing, and type coercion.
- **SQL Injection Protection**: Integrated regex-based SQL injection detection on string-based fields.
- **Configurable Rate Limiter**: NestJS Guard (`RateLimiter`) and decorator (`@RateLimit`) supporting 5 industry-standard rate-limiting algorithms.
- **Pluggable Storage Backends**: Ships with `InMemoryRateLimiterStore` and `RedisRateLimiterStore` (via `@bts-soft/cache`), plus an `IRateLimiterStore` interface for custom backends.
- **Observability Hooks**: Lightweight `onLimitReached` and `onAllowed` callbacks for integrating custom logging and metrics without coupling to a specific observability SDK.
- **Enhanced ValidationPipe**: Automatically formats `BadRequestException` validation error arrays into a readable comma-separated `exception.message` string while preserving the array in the HTTP response body.

---

## Installation

```bash
npm install @bts-soft/validation
```

or with pnpm:

```bash
pnpm add @bts-soft/validation
```

---

## Peer Dependencies

Make sure the required peer dependencies are installed in your host NestJS project:

| Package | Version | Required |
| :--- | :--- | :--- |
| `@nestjs/common` | `>=10.0.0` | Yes |
| `@nestjs/core` | `>=10.0.0` | Yes |
| `@nestjs/graphql` | `>=12.0.0` | Required for GraphQL `@InputType()` decorators; optional for pure REST rate limiting |
| `@bts-soft/cache` | `>=1.2.0` | Optional (only required when using `RedisRateLimiterStore`) |

---

## Quick Start

Enable the global `ValidationPipe` in `main.ts` with `transform: true` so `class-transformer` decorators execute on incoming payloads:

```typescript
import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';
import '@bts-soft/validation';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
    }),
  );
  await app.listen(3000);
}
bootstrap();
```

### REST DTO Example

```typescript
import {
  EmailField,
  PasswordField,
  PasswordComplexity,
  NameField,
  PhoneField,
} from '@bts-soft/validation';

export class RegisterUserDto {
  @NameField('Full Name', { min: 3, max: 60 })
  fullName: string;

  @EmailField()
  email: string;

  @PasswordField('Password', { complexity: PasswordComplexity.STRONG })
  password: string;

  @PhoneField('Phone', { country: 'EG', nullable: true })
  phone?: string;
}
```

### GraphQL InputType Example

All DTO decorators automatically register `@Field()` metadata for `@nestjs/graphql`:

```typescript
import { InputType } from '@nestjs/graphql';
import { TextField, NumberField, BooleanField } from '@bts-soft/validation';

@InputType()
export class CreateProductInput {
  @TextField('Title', { min: 3, max: 100 })
  title: string;

  @NumberField('Price', { min: 0.01, isInt: false })
  price: number;

  @BooleanField('Active', { nullable: true })
  isActive?: boolean;
}
```

---

## DTO Validation Decorators

All decorators accept an optional `nullable` flag (`boolean`, default `false`). When `nullable: true`, the field is marked `@IsOptional()` and `{ nullable: true }` in GraphQL.

### IdValidate

Validates a string identifier (UUID or CUID/custom ID) with SQL injection protection.

```typescript
IdValidate(fieldName?: string, options?: { nullable?: boolean })
```

### TextField

Validates a trimmed, lowercased string with length bounds and SQL injection protection.

```typescript
TextField(
  fieldName?: string,
  options?: { min?: number; max?: number; nullable?: boolean },
)
```

### CapitalField

Validates a string and capitalizes the first letter of each word (using `CapitalizeWords`), with length bounds and SQL injection protection.

```typescript
CapitalField(
  fieldName?: string,
  options?: { min?: number; max?: number; nullable?: boolean },
)
```

### NameField

Validates human/entity names with trimming, capitalization, length bounds, and SQL injection protection.

```typescript
NameField(
  fieldName?: string,
  options?: { min?: number; max?: number; nullable?: boolean },
)
```

### DescriptionField

Validates longer text descriptions with configurable length bounds and SQL injection protection.

```typescript
DescriptionField(
  fieldName?: string,
  options?: { min?: number; max?: number; nullable?: boolean },
)
```

### UsernameField

Validates usernames (alphanumeric/underscore/dot patterns, length bounds, trimmed, lowercased, SQL injection safe).

```typescript
UsernameField(
  fieldName?: string,
  options?: { min?: number; max?: number; nullable?: boolean },
)
```

### EmailField

Validates email format, trims whitespace, normalizes to lowercase, and checks against SQL injection.

```typescript
EmailField(fieldName?: string, options?: { nullable?: boolean })
```

### PasswordField

Validates password strength based on `PasswordComplexity` presets:

- `PasswordComplexity.LOW`: Minimum length requirements.
- `PasswordComplexity.MEDIUM`: Mixed case and numbers.
- `PasswordComplexity.STRONG`: Uppercase, lowercase, numbers, and special characters.

```typescript
PasswordField(
  fieldName?: string,
  options?: { complexity?: PasswordComplexity; nullable?: boolean },
)
```

### PhoneField

Validates international or country-specific phone numbers using `libphonenumber-js`.

```typescript
PhoneField(
  fieldName?: string,
  options?: { country?: CountryCode; nullable?: boolean },
)
```

### UrlField

Validates HTTP/HTTPS URLs with optional protocol enforcement and SQL injection protection.

```typescript
UrlField(fieldName?: string, options?: { nullable?: boolean })
```

### NationalIdField

Validates national identification numbers (e.g., 14-digit Egyptian National ID format) with SQL injection protection.

```typescript
NationalIdField(fieldName?: string, options?: { nullable?: boolean })
```

### NumberField

Validates numeric values (integer or floating-point) with optional `min` and `max` bounds and GraphQL `Int`/`Float` mapping.

```typescript
NumberField(
  fieldName?: string,
  options?: { min?: number; max?: number; isInt?: boolean; nullable?: boolean },
)
```

### DateField

Validates and transforms date inputs into `Date` instances.

```typescript
DateField(fieldName?: string, options?: { nullable?: boolean })
```

### BooleanField

Validates and transforms boolean values.

```typescript
BooleanField(fieldName?: string, options?: { nullable?: boolean })
```

### EnumField

Validates enum values and registers the enum with `@nestjs/graphql`.

```typescript
EnumField<T extends object>(
  enumType: T,
  fieldName?: string,
  options?: { nullable?: boolean },
)
```

---

## Rate Limiter

The rate limiter module provides a NestJS `CanActivate` guard factory (`RateLimiter`) and a convenience decorator (`@RateLimit`). It works with both REST and GraphQL execution contexts.

### Supported Algorithms

| Enum Value | Algorithm | Best For |
| :--- | :--- | :--- |
| `RateLimiterAlgorithm.TOKEN_BUCKET` | Token Bucket | Allowing controlled bursts while enforcing an average rate |
| `RateLimiterAlgorithm.LEAKING_BUCKET` | Leaking Bucket | Smoothing traffic into a constant outflow rate |
| `RateLimiterAlgorithm.FIXED_WINDOW_COUNTER` | Fixed Window Counter | Simple, memory-efficient per-window counting |
| `RateLimiterAlgorithm.SLIDING_WINDOW_LOG` | Sliding Window Log | High accuracy without boundary-burst issues |
| `RateLimiterAlgorithm.SLIDING_WINDOW_COUNTER` | Sliding Window Counter | Accurate sliding approximation with low memory overhead |

### Using the Guard and Decorator

With `@UseGuards(RateLimiter(...))`:

```typescript
import { Controller, Get, UseGuards } from '@nestjs/common';
import { RateLimiter, RateLimiterAlgorithm } from '@bts-soft/validation';

@Controller('orders')
export class OrdersController {
  @Get()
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
}
```

Or using the `@RateLimit()` decorator:

```typescript
import { Controller, Post } from '@nestjs/common';
import { RateLimit, RateLimiterAlgorithm } from '@bts-soft/validation';

@Controller('auth')
export class AuthController {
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

### Configuration Options

`RateLimiterConfig`:

| Property | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `algorithm` | `RateLimiterAlgorithm` | Required | Rate-limiting algorithm to use |
| `limit` | `number` | Required | Maximum requests per window (or bucket/queue capacity) |
| `windowMs` | `number` | Required | Window duration in milliseconds |
| `keyExtractor` | `(req: any) => string` | `extractIp(req)` | Custom function to identify the client (e.g., user ID, API key) |
| `message` | `string` | `'Too many requests, please try again later.'` | Error message returned on limit exceeded |
| `statusCode` | `number` | `429` | HTTP status code returned on limit exceeded |
| `skipIntrospection` | `boolean` | `true` | Skips GraphQL `IntrospectionQuery` requests |
| `onLimitReached` | `(key: string, info: RateLimiterResult) => void \| Promise<void>` | `undefined` | Optional hook invoked when a request is rejected |
| `onAllowed` | `(key: string, info: RateLimiterResult) => void \| Promise<void>` | `undefined` | Optional hook invoked when a request is allowed |

### Observability Hooks (Logging and Metrics)

Instead of bundling a heavy logging or metrics SDK, `RateLimiterConfig` provides optional `onLimitReached` and `onAllowed` hooks. Any errors thrown inside these hooks are caught and logged as warnings so they never disrupt request processing.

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
      // Forward to your metrics client (e.g., Prometheus, StatsD, OpenTelemetry)
      metrics.increment('rate_limit.allowed', { key });
    },
    onLimitReached: (key, info) => {
      logger.warn(`Rate limit exceeded for key=${key}, retryAfter=${info.retryAfterSeconds}s`);
      metrics.increment('rate_limit.blocked', { key });
    },
  }),
)
```

### Stores (In-Memory and Redis)

- `InMemoryRateLimiterStore`: Default zero-dependency store suitable for single-instance deployments and testing.
- `RedisRateLimiterStore`: Distributed store backed by `@bts-soft/cache` for multi-instance / clustered deployments.
- `IRateLimiterStore`: Interface you can implement to plug in any custom storage backend.

### Response Headers

Every response processed by `RateLimiterGuard` includes standard rate-limit headers:

- `X-RateLimit-Limit`: Configured maximum requests per window.
- `X-RateLimit-Remaining`: Remaining requests in the current window.
- `X-RateLimit-Reset`: Unix timestamp (in seconds) when the window resets.
- `Retry-After`: Seconds to wait before retrying (included when `429` is returned).

### IP Extraction

`extractIp(req)` extracts the client IP from `x-forwarded-for`, `x-real-ip`, `req.ip`, or `req.socket.remoteAddress`, handling proxy headers cleanly.

---

## ValidationPipe Enhancement

Importing `@bts-soft/validation` patches `NestValidationPipe.prototype.createExceptionFactory` so that when `BadRequestException` is thrown with an array of validation messages:

- The HTTP response body retains `message: string[]` (standard NestJS behavior).
- `exception.message` is formatted as a comma-separated string (`response.message.join(', ')`) for cleaner error logging and GraphQL error formatting.

---

## Utility Functions

- `LowerWords(value: string): string` — Converts a string to lowercase.
- `CapitalizeWords(value: string): string` — Capitalizes the first letter of every word in a string.

---

## Testing and Building

Run unit tests:

```bash
npm test
```

Run end-to-end (E2E) tests:

```bash
npm run test:e2e
```

Run test coverage:

```bash
npm run test:cov
```

Build TypeScript output to `dist/`:

```bash
npm run build
```

---

## License

MIT

---

## Author and Contact

Built and maintained by **Omar Sabry** (Back-End Engineer).

- **Portfolio:** [https://omarsabry.vercel.app/](https://omarsabry.vercel.app/)
- **npm:** [npm | Profile](https://www.npmjs.com/~omarsabry)
- **GitHub:** [https://github.com/Omar-Sa6ry](https://github.com/Omar-Sa6ry)
- **LinkedIn:** [Omar Sabry | LinkedIn](https://www.linkedin.com/in/engomarsabry)
- **Email:** [omarsabry.dev@gmail.com](mailto:omarsabry.dev@gmail.com)
- **Phone:** `+201091854368`
- **WhatsApp:** [https://wa.me/201091854368](https://wa.me/201091854368)

