# @bts-soft/upload

[![npm version](https://img.shields.io/npm/v/@bts-soft/upload?style=flat-square&color=CB3837&logo=npm)](https://www.npmjs.com/package/@bts-soft/upload)
[![npm downloads](https://img.shields.io/npm/dm/@bts-soft/upload?style=flat-square&color=CB3837&logo=npm)](https://www.npmjs.com/package/@bts-soft/upload)
[![Node.js](https://img.shields.io/badge/Node.js-%3E%3D20.17.0-339933?style=flat-square&logo=node.js&logoColor=white)](https://nodejs.org)
[![NestJS](https://img.shields.io/badge/NestJS-%3E%3D11.0.0-E0234E?style=flat-square&logo=nestjs&logoColor=white)](https://nestjs.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=flat-square)](https://opensource.org/licenses/MIT)

Standalone enterprise media orchestration, resumable chunked uploading, and CDN URL transformation toolkit for NestJS (REST & GraphQL). Built with **Strategy**, **Command**, **Observer**, **Factory**, and **Facade** design patterns.

---

## Table of Contents

- [Architectural Highlights](#architectural-highlights)
- [System Architecture](#system-architecture)
- [Installation and Dependencies](#installation-and-dependencies)
- [Environment Configuration](#environment-configuration)
- [Module Registration](#module-registration)
- [REST API Usage (`UploadService`)](#rest-api-usage-uploadservice)
- [GraphQL Upload Integration](#graphql-upload-integration)
- [Resumable Chunked Uploads](#resumable-chunked-uploads)
- [Real-Time Progress Streaming (SSE)](#real-time-progress-streaming-sse)
- [Cloudinary Webhooks](#cloudinary-webhooks)
- [CDN Service](#cdn-service)
- [Rate Limiting, Jobs, Observers, Commands, Strategies and DTOs](#rate-limiting-jobs-observers-commands-strategies-and-dtos)
- [Supported File Formats and Limits](#supported-file-formats-and-limits)
- [Testing and Building](#testing-and-building)
- [Repository and Links](#repository-and-links)
- [License](#license)
- [Author and Contact](#author-and-contact)

---

## Architectural Highlights

- **Multi-Provider Strategy:** Switch between Cloudinary (`UploadProvider.CLOUDINARY`) and local disk (`UploadProvider.LOCAL`) via `UPLOAD_PROVIDER`.
- **Resumable Chunked Uploads:** Saves `.part` files in `LocalChunkStorage`, tracks uploaded chunk indices via `getUploadedChunks()`, and merges chunks on final upload (**synchronous by default**; pass `options: { async: true }` to offload provider upload to BullMQ `upload-queue`).
- **Token-Bucket Chunk Rate Limiter:** `RateLimiterService.consume(key)` enforces quotas via Redis (`@bts-soft/cache`) with in-memory fallback.
- **Protocol Neutral:** Supports REST (`multer` / streams / buffers) and GraphQL (`graphql-upload-minimal`, `setupGraphqlUpload`).
- **Real-Time SSE & Webhooks:** Ships `UploadNotificationController` (`GET /upload/jobs/:jobId/stream`) and `UploadWebhookController` (`POST /upload/webhooks/cloudinary`).

---

## System Architecture

<p align="center">
  <img src="https://raw.githubusercontent.com/Omar-Sa6ry/bts-soft/main/packages/upload/assets/upload-architecture.png" alt="@bts-soft/upload Architecture" width="100%" />
</p>

```text
Single-File Upload (REST / GraphQL)
  Client --> InputProcessorService --> FileValidatorService --> UploadService
    --> UploadCommand / DeleteCommand --> UploadServiceFactory / Strategy
         |-- UploadProvider.CLOUDINARY: CloudinaryUploadStrategy / CloudinaryDeleteStrategy
         +-- UploadProvider.LOCAL:      LocalUploadStrategy / LocalDeleteStrategy

Resumable Chunked Upload (Consumer Controller -> ChunkedUploadService)
  Client --> RateLimiterService.consume(key) [false -> 429 Too Many Requests]
    --> LocalChunkStorage (save .part chunks)
    --> On last chunk: merge chunks inside ChunkedUploadService
         |-- async: false (default) --> Upload immediately via active strategy
         +-- async: true            --> UploadQueueService ('upload-queue' / 'assemble-and-upload')
                                          --> UploadProcessor streams mergedPath to provider
    --> UploadJobService notifies IUploadObserver & UploadNotificationController (SSE)
```

---

## Installation and Dependencies

```bash
# npm
npm install @bts-soft/upload @nestjs/common @nestjs/core @nestjs/config --legacy-peer-deps

# pnpm
pnpm add @bts-soft/upload @nestjs/common @nestjs/core @nestjs/config
```

> **Note:** Pass `--legacy-peer-deps` with `npm` due to transitive `@nestjs/bullmq` / `bullmq` peer-dependency ranges across NestJS 11 & 12 projects.

### Runtime Engines

| Engine | Minimum Version |
| :--- | :--- |
| Node.js | `>= 20.17.0` |
| npm | `>= 10.0.0` |

### Peer Dependencies (Install in Host App)

| Package | Version | Required |
| :--- | :--- | :--- |
| `@nestjs/common` | `>= 11.0.0` | Yes |
| `@nestjs/core` | `>= 11.0.0` | Yes |
| `@nestjs/config` | `>= 4.0.0` | Yes |
| `@nestjs/graphql` | `>= 13.0.0` | Optional (for GraphQL uploads) |

### Direct Dependencies (Bundled Automatically)

`@bts-soft/cache ^1.2.5` · `@nestjs/bullmq >=11.0.0` · `bullmq >=5.0.0` · `cloudinary ^2.11.0` · `class-transformer >=0.5.1` · `class-validator >=0.14.0` · `graphql-upload-minimal >=1.6.0` · `reflect-metadata >=0.2.0` · `rxjs >=7.8.0`

---

## Environment Configuration

```env
# Storage Provider: "cloudinary" (default) or "local"
UPLOAD_PROVIDER=cloudinary

# Local directory (used for local provider & temporary chunk storage)
UPLOAD_LOCAL_PATH=uploads

# Cloudinary credentials (required when UPLOAD_PROVIDER=cloudinary)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Maximum File Sizes in Bytes (defaults live in DEFAULT_LIMITS)
UPLOAD_MAX_IMAGE_SIZE=5242880       # 5 MB
UPLOAD_MAX_VIDEO_SIZE=104857600     # 100 MB
UPLOAD_MAX_AUDIO_SIZE=52428800      # 50 MB
UPLOAD_MAX_FILE_SIZE=10485760       # 10 MB
UPLOAD_MAX_MODEL_3D_SIZE=104857600  # 100 MB

# Chunked Upload Rate Limiter (Token Bucket)
UPLOAD_RATE_LIMIT_CAPACITY=10
UPLOAD_RATE_LIMIT_REFILL_RATE=2
```

### Configuration Validation (`validateConfig` / `UploadConfigDto`)

- Validation runs automatically inside the **`UploadService` constructor** (reading `configService['internalConfig']` or `process.env`) with `enableImplicitConversion: true`.
- When `UPLOAD_PROVIDER === 'cloudinary'`, `validateConfig()` requires `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET`.
- `UPLOAD_MAX_MODEL_3D_SIZE` is read by `FileValidatorService` (default `100 MB`), though it is not currently declared on `UploadConfigDto`.

---

## Module Registration

`UploadModule` calls `BullModule.registerQueue({ name: 'upload-queue' })`, so your host application **must** configure `BullModule.forRoot(...)`.

```typescript
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { BullModule } from '@nestjs/bullmq';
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
    UploadModule,
  ],
})
export class AppModule {}
```

> **Note on Redis (`@bts-soft/cache`):** `RedisModule` is **not** `@Global()` and `UploadModule` does not import it. To share Redis with `UploadModule`'s `@Optional() RedisService` consumers (`RateLimiterService`, `UploadJobService`, `ChunkedUploadService`), re-export `RedisModule` from a `@Global()` module in your host app (configured via `RedisModule.forRoot({ host, port })` or `RedisModule.forRootAsync(...)`).

**`UploadModule` Exports:** `UploadService`, `CdnService`, `UploadJobService`, `ChunkedUploadService`, `UploadQueueService`, `'IChunkStorage'` (`LocalChunkStorage`), `RateLimiterService`. *(Controllers: `UploadWebhookController`, `UploadNotificationController` — no chunked-upload REST controller is bundled; expose your own routes as shown below.)*

---

## REST API Usage (`UploadService`)

### `*Core` Methods vs High-Level Methods

- **`*Core` methods** accept `{ stream: Readable | (() => Readable), filename: string, size?: number }` (streams only — **not** raw `Buffer`s):
  - `uploadImageCore(fileData, dirUpload = 'avatars'): Promise<UploadResult>`
  - `uploadVideoCore(fileData, dirUpload = 'videos'): Promise<UploadResult>`
  - `uploadAudioCore(fileData, dirUpload = 'audios'): Promise<UploadResult>`
  - `uploadFileCore(fileData, dirUpload = 'files'): Promise<UploadResult>`
  - `uploadModel3dCore(fileData, dirUpload = 'models'): Promise<UploadResult>`
- **High-level methods** pass input through `InputProcessorService.processInput()` (accepts `Buffer`, base64 string, Multer file, `FileUpload`, `Promise`, or DTO):
  - `upload(input, dirUpload?, type = UploadType.IMAGE): Promise<UploadResult>`
  - `uploadImage(input, dirUpload = 'avatars'): Promise<UploadResult>`
  - `uploadVideo(input, dirUpload = 'videos'): Promise<UploadResult>`
  - `uploadAudio(input, dirUpload = 'audios'): Promise<UploadResult>`
  - `uploadFile(input, dirUpload = 'files'): Promise<UploadResult>`
  - `uploadModel3d(input, dirUpload = 'models'): Promise<UploadResult>`
- **Delete methods** (all return **`Promise<void>`**):
  - `deleteImage(url)`, `deleteVideo(url)`, `deleteAudio(url)`, `deleteFile(url)`, `deleteModel3d(url)`
- **Observers:** `addObserver(observer: IUploadObserver): void`

```typescript
import {
  Controller,
  Post,
  Delete,
  Body,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { UploadService, UploadResult } from '@bts-soft/upload';
import { Readable } from 'stream';

@Controller('media')
export class MediaController {
  constructor(private readonly uploadService: UploadService) {}

  @Post('image')
  @UseInterceptors(FileInterceptor('file'))
  async uploadImage(@UploadedFile() file: Express.Multer.File): Promise<UploadResult> {
    return this.uploadService.uploadImageCore({
      stream: Readable.from(file.buffer),
      filename: file.originalname,
      size: file.size,
    });
  }

  @Post('video')
  @UseInterceptors(FileInterceptor('file'))
  async uploadVideo(@UploadedFile() file: Express.Multer.File): Promise<UploadResult> {
    return this.uploadService.uploadVideoCore({
      stream: Readable.from(file.buffer),
      filename: file.originalname,
      size: file.size,
    });
  }

  @Post('document')
  @UseInterceptors(FileInterceptor('file'))
  async uploadDocument(@UploadedFile() file: Express.Multer.File): Promise<UploadResult> {
    return this.uploadService.uploadFileCore({
      stream: Readable.from(file.buffer),
      filename: file.originalname,
      size: file.size,
    });
  }

  @Delete()
  async deleteMedia(@Body('url') url: string): Promise<void> {
    await this.uploadService.deleteImage(url);
  }
}
```

---

## GraphQL Upload Integration

### 1. Bootstrap Middleware (`setupGraphqlUpload`)

Call `setupGraphqlUpload(app, maxFileSize = 1_000_000, maxFiles = 2)` **after** `NestFactory.create(AppModule)` and **before** `app.listen()`:

```typescript
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { setupGraphqlUpload } from '@bts-soft/upload';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  setupGraphqlUpload(app, 10_000_000, 5); // 10 MB per file, up to 5 files
  await app.listen(3000);
}
bootstrap();
```

### 2. GraphQL Resolver

```typescript
import { Resolver, Mutation, Args } from '@nestjs/graphql';
import {
  UploadService,
  CreateImageDto,
  CreateVideoDto,
  UploadResult,
} from '@bts-soft/upload';

@Resolver()
export class MediaResolver {
  constructor(private readonly uploadService: UploadService) {}

  @Mutation(() => UploadResult)
  async uploadImage(@Args('input') input: CreateImageDto): Promise<UploadResult> {
    return this.uploadService.uploadImage(input);
  }

  @Mutation(() => UploadResult)
  async uploadVideo(@Args('input') input: CreateVideoDto): Promise<UploadResult> {
    return this.uploadService.uploadVideo(input);
  }

  @Mutation(() => Boolean)
  async deleteAsset(@Args('url') url: string): Promise<boolean> {
    await this.uploadService.deleteImage(url);
    return true;
  }
}
```

---

## Resumable Chunked Uploads

`ChunkedUploadService` signatures:

- **`initiateUpload(filename, size, type, fileHash?, userId?): Promise<{ jobId: string; status: string; url?: string }>`**
  - Returns `{ jobId, status: 'pending' }` normally, or `{ jobId, status: 'done', url }` on dedup cache hit (key: `upload_dedup:${userId ? 'user:' + userId : 'global'}:${fileHash}`, 7-day TTL in Redis or in-memory map fallback).
- **`uploadChunk(jobId, chunkIndex, totalChunks, chunkBuffer, fileHash?, userId?, options?: { async?: boolean; ip?: string }): Promise<{ progress: number; completed: boolean; url?: string }>`**
  - Rate-limit key precedence: `user:${userId}` -> `ip:${options.ip}` -> `job:${jobId}`. Throws `429` if exhausted, `404` if job not found, `400` on merge/upload error.
  - Intermediate chunk: `{ progress, completed: false }`.
  - Final chunk (merges chunks inside `uploadChunk()`):
    - `options.async` falsy (**default**): uploads synchronously and returns `{ progress: 100, completed: true, url }`.
    - `options.async: true`: enqueues `'assemble-and-upload'` on BullMQ `'upload-queue'` (`attempts: 3`, exponential backoff `5000ms`) and returns `{ progress: 90, completed: false }`.
- **`getUploadedChunks(jobId): Promise<number[]>`** — Returns sorted uploaded chunk indices so clients can resume after drops.

```typescript
@Post('chunk/initiate')
initiate(
  @Body() body: { filename: string; size: number; type: UploadType; fileHash?: string; userId?: string },
) {
  return this.chunkedUploadService.initiateUpload(
    body.filename,
    body.size,
    body.type,
    body.fileHash,
    body.userId,
  );
}

@Post('chunk/upload')
@UseInterceptors(FileInterceptor('file'))
uploadChunk(
  @Body() body: { jobId: string; chunkIndex: string; totalChunks: string; fileHash?: string; userId?: string; async?: string },
  @UploadedFile() file: Express.Multer.File,
) {
  return this.chunkedUploadService.uploadChunk(
    body.jobId,
    parseInt(body.chunkIndex, 10),
    parseInt(body.totalChunks, 10),
    file.buffer,
    body.fileHash,
    body.userId,
    { async: body.async === 'true' },
  );
}

@Get('chunk/uploaded/:jobId')
getUploadedChunks(@Param('jobId') jobId: string): Promise<number[]> {
  return this.chunkedUploadService.getUploadedChunks(jobId);
}
```

> **Note:** `UploadProcessor` sets `resultPayload.type` from `options.resource_type` (`'image' | 'video' | 'file'`), so async `'audio'` maps to `'video'` and `'model3d'` maps to `'file'`.

---

## Real-Time Progress Streaming (SSE)

`UploadNotificationController` exposes **`GET /upload/jobs/:jobId/stream`** backed by an in-memory RxJS `Subject` (single-instance, no replay):

- `progress` event: `{ type: 'progress', progress: number }`
- `failed` event: `{ type: 'failed', error: string }`
- `created` / `completed` events: `{ ...event.data, type: event.type, ...(typeof event.data.type === 'string' ? { uploadType: event.data.type } : {}) }` — `type` is always preserved as `'created'` / `'completed'`, and any original media type is exposed as `uploadType`.

```javascript
const eventSource = new EventSource(`/upload/jobs/${jobId}/stream`);

eventSource.onmessage = (event) => {
  const payload = JSON.parse(event.data);
  if (payload.type === 'progress') {
    console.log(`Progress: ${payload.progress}%`);
  } else if (payload.type === 'failed') {
    console.error('Failed:', payload.error);
    eventSource.close();
  } else if (payload.type === 'completed') {
    console.log('Completed! URL:', payload.url, 'UploadType:', payload.uploadType);
    eventSource.close();
  }
};
```

---

## Cloudinary Webhooks

`UploadWebhookController` exposes **`POST /upload/webhooks/cloudinary`** (returns HTTP `200`).
- Extracts `jobId` from `body.context?.custom?.jobId`, falling back to matching `/(job_[a-z0-9_]+)/i` in `public_id`.
- Processes `notification_type === 'eager'` or `'upload'`.
- Always responds HTTP `200` with `{ received: true }` (or `{ received: true, error }`).
- **Signature Verification:** When `CLOUDINARY_API_SECRET` is configured (and always required in `NODE_ENV=production`), validates `X-Cld-Signature` and `X-Cld-Timestamp` (SHA-1 over `rawBody + timestamp + apiSecret`, checked with `crypto.timingSafeEqual` within a 2-hour window) and throws `401 Unauthorized` on missing, expired, or invalid signatures. (Enable NestJS `rawBody: true` in `NestFactory.create` for exact raw-body verification.)

---

## CDN Service

`CdnService` transforms Cloudinary URLs (returns URLs unchanged if they do not contain `'cloudinary.com'`):

- **`transformImageUrl(url, { width?, height?, quality = 'auto', format = 'auto', crop = 'limit' }?): string`**
- **`transformVideoUrl(url, { quality = 'auto', format = 'auto', streamingProfile? }?): string`** *(always applies `vc_auto`; does not take `width`/`height`)*
- **`generateHlsUrl(url, { streamingProfile = 'hd' }?): string`** *(forces `format: 'm3u8'`)*
- **`getResponsiveImageSet(url, { aspectRatio?, crop = 'fill' }?): Record<string, string>`** *(keys `'360w'`, `'720w'`, `'1080w'`, `'1920w'`)*

```typescript
const thumb = this.cdnService.transformImageUrl(url, {
  width: 400,
  height: 400,
  crop: 'fill',
  quality: 'auto',
  format: 'webp',
});
const hls = this.cdnService.generateHlsUrl(videoUrl, { streamingProfile: 'hd' });
const srcset = this.cdnService.getResponsiveImageSet(url);
```

---

## Rate Limiting, Jobs, Observers, Commands, Strategies and DTOs

- **`RateLimiterService`:** Token-bucket limiter configured via `UPLOAD_RATE_LIMIT_CAPACITY` (default `10`) and `UPLOAD_RATE_LIMIT_REFILL_RATE` (default `2`/sec). Stores state in Redis hash `upload_rate_limit:${key}` (1h TTL) or in-memory fallback `Map`. **`consume(key): Promise<boolean>` returns `false` when exhausted** — `ChunkedUploadService.uploadChunk()` is what throws HTTP `429`.
- **`UploadJobService`:** `addObserver`, `createJob(filename, size, type, customJobId?)`, `getJob(jobId)`, `updateJobProgress(jobId, progress)`, `completeJob(jobId, result)`, `failJob(jobId, error)`. Uses `RedisService` (`upload_job:${jobId}`, 1h TTL) or in-memory store (1h TTL).
- **`IUploadObserver`:** Required: `onUploadSuccess(result)`, `onUploadError(error)`, `onDeleteSuccess(result)`, `onDeleteError(error)`. Optional job hooks: `onJobCreated?(job)`, `onJobProgress?(jobId, progress)`, `onJobCompleted?(jobId, result)`, `onJobFailed?(jobId, error)`. (`LoggingObserver` implements the 4 required hooks.)
- **Commands:** `IUploadCommand`, `UploadCommand` (+ `UploadImageCommand`, `UploadVideoCommand`, `UploadAudioCommand`, `UploadFileCommand`, `UploadModel3dCommand`), `DeleteCommand` (+ `DeleteImageCommand`, `DeleteVideoCommand`, `DeleteAudioCommand`, `DeleteFileCommand`, `DeleteModel3dCommand`).
- **Strategies & Factory:** `IUploadStrategy`, `IDeleteStrategy`, `RawUploadResult`, `CloudinaryUploadStrategy`, `CloudinaryDeleteStrategy`, `LocalUploadStrategy`, `LocalDeleteStrategy`, `UploadServiceFactory.create(configService)`, `CloudinaryInstance.getInstance(configService)`.
- **DTOs:** `CreateImageDto`, `CreateVideoDto`, `CreateAudioDto`, `CreateFileDto`, `CreateModel3dDto`, `UploadResult`, `UploadJob` (`UploadJobStatus = 'pending' | 'uploading' | 'processing' | 'done' | 'failed'`).
- **Internal Helpers (not exported from `src/index.ts`):** `extractPublicId` (`utils/cloudinary.utils.ts`), `computeBufferHash` / `computeStreamHash` (`utils/hash.utils.ts`), and `IUploadResult.interface.ts`.

---

## Supported File Formats and Limits

`FileValidatorService.validateFile(filename, type, size?)` validates file **extensions** and sizes (`size === 0` skips the size check; `DEFAULT_IMAGE_MAX_DIMENSIONS = { WIDTH: 1920, HEIGHT: 1080 }`):

| `UploadType` | Allowed Extensions | Default Max Size |
| :--- | :--- | :--- |
| `UploadType.IMAGE` (`'image'`) | `jpg`, `jpeg`, `png`, `webp`, `gif` | 5 MB |
| `UploadType.VIDEO` (`'video'`) | `mp4`, `webm`, `avi`, `mov` | 100 MB |
| `UploadType.AUDIO` (`'audio'`) | `mp3`, `wav`, `ogg`, `m4a` | 50 MB |
| `UploadType.FILE` (`'file'`) | `pdf`, `doc`, `docx`, `xls`, `xlsx`, `ppt`, `pptx`, `txt`, `zip` | 10 MB |
| `UploadType.MODEL3D` (`'model3d'`) | `glb`, `gltf`, `fbx`, `obj`, `stl`, `dae` | 100 MB |

---

## Testing and Building

```bash
# Build TypeScript output to dist/
npm run build

# Unit tests & coverage (Vitest)
npm run test
npm run test:watch
npm run test:cov

# End-to-End tests
npm run test:e2e
```

---

## Repository and Links

- **npm Package:** [@bts-soft/upload](https://www.npmjs.com/package/@bts-soft/upload)
- **GitHub Source:** [packages/upload](https://github.com/Omar-Sa6ry/bts-soft/tree/main/packages/upload)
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
