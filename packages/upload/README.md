# @bts-soft/upload

Enterprise-grade media orchestration, chunked multipart uploading, and CDN management toolkit for NestJS and GraphQL.

[![npm version](https://img.shields.io/npm/v/@bts-soft/upload.svg)](https://www.npmjs.com/package/@bts-soft/upload)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![Node.js Version](https://img.shields.io/badge/node-%3E%3D20.17.0-brightgreen.svg)](https://nodejs.org)
[![NestJS Version](https://img.shields.io/badge/nestjs-%3E%3D11.0.0-red.svg)](https://nestjs.com)

---

## Overview

`@bts-soft/upload` is an enterprise media processing and asset lifecycle management system tailored specifically for NestJS applications using REST or GraphQL. Engineered around classic design patterns (Strategy, Command, Observer, Factory, and Facade), the package decouples business logic from physical storage providers and execution layers.

It offers runtime switching between local disk storage and Cloudinary, resilient resumable chunked uploads, distributed rate limiting with Token Bucket algorithm backed by Redis, asynchronous chunk assembly through BullMQ, real-time client notifications via Server-Sent Events (SSE), Cloudinary webhook ingestion, SHA-256 deduplication, and automated CDN URL rewriting.

---

## Architectural Highlights

* **Multi-Provider Strategy**: Switch seamlessly between local filesystem storage (`UploadProvider.LOCAL`) and Cloudinary (`UploadProvider.CLOUDINARY`) without changing application service logic.
* **Resumable Chunked Ingestion**: Handles large file streams by saving individual indexed parts (`.part`), providing uploaded chunk tracking (`getUploadedChunks`), and assembling the final binary on demand.
* **Distributed Rate Limiting**: Built-in Token Bucket algorithm utilizing `@bts-soft/cache` (Redis) for distributed multi-instance clusters, complete with transparent fallback to an in-memory token store.
* **Asynchronous Queue Processing**: Integrates directly with BullMQ (`UploadQueueService` and `UploadProcessor`) to offload CPU- and I/O-intensive chunk merging and cloud synchronization away from the main Node.js event loop.
* **Server-Sent Events (SSE) Streaming**: Dedicated endpoints allow frontends to receive real-time progression percentages (0% to 100%) and terminal status events (`created`, `progress`, `completed`, `failed`).
* **Protocol Neutral**: First-class support for REST (Express, `multer`, `@UploadedFile()`) and GraphQL (`graphql-upload-minimal`, `GraphQLUpload`, `CreateImageDto`, `CreateVideoDto`).
* **Design Patterns Core**:
  * **Strategy Pattern**: Decoupled implementations for upload (`IUploadStrategy`) and deletion (`IDeleteStrategy`).
  * **Command Pattern**: Encapsulated operations (`UploadCommand`, `DeleteCommand`) ensuring transactional execution and backward-compatible specialized variants.
  * **Observer Pattern**: Publish-subscribe event lifecycle (`IUploadObserver`, `LoggingObserver`, `UploadNotificationController`) for upload/delete audit trails and monitoring.
  * **Factory Pattern**: Centralized client initialization (`UploadServiceFactory`).

---

## System Architecture

```mermaid
flowchart TD
    Client[Client Request] --> RL[RateLimiterService - Token Bucket]
    RL -->|Allowed| Val[FileValidatorService]
    RL -->|Rate Limited| E429[HTTP 429 Too Many Requests]
    
    Val -->|REST or GraphQL| Ctrl[Upload Controllers]
    Val -->|Validation Error| E400[HTTP 400 Bad Request]
    
    Ctrl -->|Single File| US[UploadService Facade]
    Ctrl -->|Chunks| CUS[ChunkedUploadService]
    
    US --> Cmd[UploadCommand / DeleteCommand]
    Cmd --> Strat{Active Storage Strategy}
    Strat -->|Local| LUS[LocalUploadStrategy / LocalDeleteStrategy]
    Strat -->|Cloudinary| CUS_STRAT[CloudinaryUploadStrategy / CloudinaryDeleteStrategy]
    
    CUS --> LCS[LocalChunkStorage]
    LCS -->|Last Chunk Received| UQS[UploadQueueService]
    UQS -->|Enqueue Job| BMQ[(BullMQ Queue)]
    
    BMQ --> Proc[UploadProcessor Worker]
    Proc --> Merge[Merge Binary Chunks]
    Merge --> Cmd
    
    CUS --> SSE[UploadNotificationController - SSE Stream]
    SSE -->|Progress 0-100%| Client
```

---

## System Requirements

* **Node.js**: `>= 20.17.0`
* **npm**: `>= 10.0.0`
* **NestJS**: `>= 11.0.0`
* **TypeScript**: `>= 5.0.0`
* **Redis** *(Optional, recommended for distributed environments)*: `>= 6.2.0`

---

## Installation

```bash
npm install @bts-soft/upload @bts-soft/cache
```

### Peer Dependencies

Ensure your NestJS core runtime packages are installed:

```bash
npm install @nestjs/common @nestjs/core @nestjs/config
```

If utilizing GraphQL uploads:

```bash
npm install @nestjs/graphql graphql graphql-upload-minimal
```

If utilizing BullMQ asynchronous background merging:

```bash
npm install @nestjs/bullmq bullmq
```

---

## Environment Configuration

Configure your environment variables in `.env` or inject them through `@nestjs/config`:

```env
# Storage Provider: "cloudinary" or "local" (Default: "cloudinary")
UPLOAD_PROVIDER=cloudinary

# Local Storage Directory (Used when UPLOAD_PROVIDER=local or for chunk buffering)
UPLOAD_LOCAL_PATH=uploads

# Cloudinary Credentials (Required if UPLOAD_PROVIDER=cloudinary)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Maximum File Sizes in Bytes (Optional, sensible defaults provided)
UPLOAD_MAX_IMAGE_SIZE=5242880       # 5MB
UPLOAD_MAX_VIDEO_SIZE=104857600     # 100MB
UPLOAD_MAX_AUDIO_SIZE=52428800      # 50MB
UPLOAD_MAX_FILE_SIZE=10485760       # 10MB
UPLOAD_MAX_MODEL_3D_SIZE=104857600  # 100MB

# Distributed Rate Limiting (Token Bucket)
UPLOAD_RATE_LIMIT_CAPACITY=10
UPLOAD_RATE_LIMIT_REFILL_RATE=2
```

### Configuration Validation Schema

The configuration is automatically validated using `class-validator` via `UploadConfigDto`:

| Variable | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `UPLOAD_PROVIDER` | `UploadProvider` | `'cloudinary'` | Target storage driver (`'cloudinary'` or `'local'`) |
| `UPLOAD_LOCAL_PATH` | `string` | `'uploads'` | Root filesystem folder for local assets and temp chunks |
| `CLOUDINARY_CLOUD_NAME` | `string` | `undefined` | Cloudinary Cloud Name identifier |
| `CLOUDINARY_API_KEY` | `string` | `undefined` | Cloudinary API Key |
| `CLOUDINARY_API_SECRET` | `string` | `undefined` | Cloudinary API Secret |
| `UPLOAD_MAX_IMAGE_SIZE` | `number` | `5242880` (5MB) | Maximum payload allowed for images |
| `UPLOAD_MAX_VIDEO_SIZE` | `number` | `104857600` (100MB) | Maximum payload allowed for video files |
| `UPLOAD_MAX_AUDIO_SIZE` | `number` | `52428800` (50MB) | Maximum payload allowed for audio tracks |
| `UPLOAD_MAX_FILE_SIZE` | `number` | `10485760` (10MB) | Maximum payload allowed for documents / raw binaries |
| `UPLOAD_MAX_MODEL_3D_SIZE`| `number` | `104857600` (100MB) | Maximum payload allowed for 3D spatial models |
| `UPLOAD_RATE_LIMIT_CAPACITY` | `number` | `10` | Maximum burst bucket size for chunk rate limiter |
| `UPLOAD_RATE_LIMIT_REFILL_RATE`| `number` | `2` | Refill rate in tokens per second |

---

## Module Registration

Import `UploadModule` into your root `AppModule` or domain feature modules:

```typescript
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { UploadModule } from '@bts-soft/upload';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    UploadModule,
  ],
})
export class AppModule {}
```

If utilizing distributed features (Redis rate-limiting and job state persistence), import `BtsCacheModule` from `@bts-soft/cache`:

```typescript
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { BtsCacheModule } from '@bts-soft/cache';
import { UploadModule } from '@bts-soft/upload';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    BtsCacheModule.register({
      host: 'localhost',
      port: 6379,
    }),
    UploadModule,
  ],
})
export class AppModule {}
```

---

## Standard File Uploads (REST API)

Inject `UploadService` into your controllers. All core methods accept streams or buffers along with metadata.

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
    const stream = new Readable();
    stream.push(file.buffer);
    stream.push(null);

    return this.uploadService.uploadImageCore({
      stream,
      filename: file.originalname,
      size: file.size,
    });
  }

  @Post('video')
  @UseInterceptors(FileInterceptor('file'))
  async uploadVideo(@UploadedFile() file: Express.Multer.File): Promise<UploadResult> {
    const stream = new Readable();
    stream.push(file.buffer);
    stream.push(null);

    return this.uploadService.uploadVideoCore({
      stream,
      filename: file.originalname,
      size: file.size,
    });
  }

  @Post('document')
  @UseInterceptors(FileInterceptor('file'))
  async uploadDocument(@UploadedFile() file: Express.Multer.File): Promise<UploadResult> {
    const stream = new Readable();
    stream.push(file.buffer);
    stream.push(null);

    return this.uploadService.uploadRawCore({
      stream,
      filename: file.originalname,
      size: file.size,
    });
  }

  @Delete()
  async deleteMedia(@Body('url') url: string): Promise<{ result: string }> {
    return this.uploadService.deleteImage(url);
  }
}
```

---

## GraphQL Upload Integration

### 1. Bootstrap Middleware

Add `setupGraphqlUpload` in your `main.ts` before initializing the NestJS app:

```typescript
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { setupGraphqlUpload } from '@bts-soft/upload';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Apply multipart upload middleware (Max: 10MB per file, up to 5 files per request)
  setupGraphqlUpload(app, 10_000_000, 5);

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
  async uploadImage(
    @Args('input') input: CreateImageDto
  ): Promise<UploadResult> {
    return this.uploadService.uploadImage(input);
  }

  @Mutation(() => UploadResult)
  async uploadVideo(
    @Args('input') input: CreateVideoDto
  ): Promise<UploadResult> {
    return this.uploadService.uploadVideo(input);
  }

  @Mutation(() => Boolean)
  async deleteAsset(@Args('url') url: string): Promise<boolean> {
    const result = await this.uploadService.deleteImage(url);
    return result.result === 'ok';
  }
}
```

---

## Resumable Chunked Uploads

Chunked uploads allow large files to be transferred reliably in sequential or parallel parts, preventing gateway timeouts (such as Cloudflare 100-second limits or AWS ALB 30-second thresholds).

```mermaid
sequenceDiagram
    autonumber
    actor Client
    participant Controller as Chunked Controller
    participant Service as ChunkedUploadService
    participant Storage as LocalChunkStorage
    participant Queue as BullMQ Queue
    participant Worker as UploadProcessor

    Client->>Controller: POST /chunk/initiate (filename, size, type, fileHash)
    Controller->>Service: initiateUpload()
    Service-->>Client: { jobId, status: "pending" }

    loop For each chunk (0 to N-1)
        Client->>Controller: POST /chunk/upload (jobId, chunkIndex, totalChunks, file)
        Controller->>Service: uploadChunk()
        Service->>Storage: saveChunk(jobId, index, buffer)
        Service-->>Client: { jobId, chunkIndex, status: "uploading" }
    end

    Note over Service,Queue: Last chunk triggers assembly
    Service->>Queue: enqueue(assemble-and-upload)
    Queue->>Worker: process(job)
    Worker->>Storage: Read stream & merge parts
    Worker->>Worker: Upload to Provider (Cloudinary / Local)
    Worker->>Service: completeJob(jobId, result)
```

### Step 1: Initiate Chunked Upload

Clients register intent before sending payload binaries:

```typescript
@Post('chunk/initiate')
async initiateUpload(
  @Body() body: { filename: string; size: number; type: UploadType; fileHash?: string; userId?: string }
) {
  return this.chunkedUploadService.initiateUpload(
    body.filename,
    body.size,
    body.type,
    body.fileHash,
    body.userId
  );
}
```

*Response (`UploadJob`):*
```json
{
  "jobId": "job_1732809123456_a9b8c7",
  "filename": "video.mp4",
  "size": 52428800,
  "type": "video",
  "status": "pending",
  "progress": 0,
  "createdAt": "2026-11-28T18:00:00.000Z",
  "updatedAt": "2026-11-28T18:00:00.000Z"
}
```

### Step 2: Ingest Chunks

Upload chunks as `multipart/form-data`:

```typescript
@Post('chunk/upload')
@UseInterceptors(FileInterceptor('file'))
async uploadChunk(
  @Body() body: { jobId: string; chunkIndex: string; totalChunks: string },
  @UploadedFile() file: Express.Multer.File
) {
  return this.chunkedUploadService.uploadChunk(
    body.jobId,
    parseInt(body.chunkIndex, 10),
    parseInt(body.totalChunks, 10),
    file.buffer
  );
}
```

### Step 3: Query Uploaded Chunks (Resume Capability)

Clients query existing uploaded parts after network interruptions:

```typescript
@Get('chunk/uploaded/:jobId')
async getUploadedChunks(@Param('jobId') jobId: string): Promise<number[]> {
  return this.chunkedUploadService.getUploadedChunks(jobId);
}
```

*Response:*
```json
[0, 1, 2, 3, 5]
```
*(The client notes that chunk index 4 failed or dropped, and retries only chunk index 4).*

---

## Real-Time Progress Streaming (SSE)

The package includes `UploadNotificationController` providing a Server-Sent Events endpoint at `GET /upload/jobs/:jobId/stream`.

### Client Consumption (Browser JavaScript)

```javascript
const jobId = 'job_1732809123456_a9b8c7';
const eventSource = new EventSource(`/upload/jobs/${jobId}/stream`);

eventSource.onmessage = (event) => {
  const payload = JSON.parse(event.data);
  console.log('Update received:', payload);

  if (payload.type === 'progress') {
    console.log(`Upload Progress: ${payload.progress}%`);
  } else if (payload.type === 'completed') {
    console.log('Upload Completed. Asset URL:', payload.url);
    eventSource.close();
  } else if (payload.type === 'failed') {
    console.error('Upload Failed:', payload.error);
    eventSource.close();
  }
};
```

---

## Webhook Notifications (Cloudinary)

`UploadWebhookController` is pre-wired to ingest asynchronous processing notifications from Cloudinary at `POST /upload/webhooks/cloudinary`.

```mermaid
sequenceDiagram
    autonumber
    participant Cloudinary as Cloudinary Cloud
    participant Webhook as UploadWebhookController
    participant JobService as UploadJobService
    participant SSE as UploadNotificationController
    actor Client

    Cloudinary->>Webhook: POST /upload/webhooks/cloudinary
    Webhook->>JobService: completeJob(jobId, payload)
    JobService->>SSE: onJobCompleted(jobId, result)
    SSE-->>Client: SSE Event: { type: "completed", url: "..." }
```

When uploading large assets using Cloudinary's eager or asynchronous transformations, Cloudinary sends a webhook containing the asset's metadata (`public_id`, `secure_url`, `bytes`, `format`, `duration`). The controller identifies the associated `jobId` from context attributes and notifies registered observers.

---

## CDN Service & On-The-Fly Optimizations

The `CdnService` rewrites asset URLs on the fly to generate optimized derivatives without modifying original files:

```typescript
import { Injectable } from '@nestjs/common';
import { CdnService } from '@bts-soft/upload';

@Injectable()
export class ThumbnailService {
  constructor(private readonly cdnService: CdnService) {}

  generateWebpThumbnail(originalUrl: string): string {
    return this.cdnService.transformImageUrl(originalUrl, {
      width: 400,
      height: 400,
      crop: 'fill',
      quality: 'auto',
      format: 'webp',
    });
  }

  generateMobileVideo(originalVideoUrl: string): string {
    return this.cdnService.transformVideoUrl(originalVideoUrl, {
      width: 720,
      quality: 'auto:eco',
    });
  }
}
```

---

## Distributed Rate Limiter

The `RateLimiterService` prevents server overload during parallel multipart chunking using the **Token Bucket** algorithm.

* **Capacity**: Maximum burst allowance (configurable via `UPLOAD_RATE_LIMIT_CAPACITY`, default `10`).
* **Refill Rate**: Tokens replenished per second (configurable via `UPLOAD_RATE_LIMIT_REFILL_RATE`, default `2`).
* **Storage**: Automatically synchronizes token state across cluster nodes using Redis (`@bts-soft/cache`). If Redis is unavailable, it falls back seamlessly to an in-memory `Map`.

When tokens are exhausted, the service throws an `HttpException` with HTTP status `429 Too Many Requests`.

---

## Custom Lifecycle Observers

Implement `IUploadObserver` to hook into lifecycle events (audit logging, database synchronization, metric increments):

```typescript
import { Injectable } from '@nestjs/common';
import { IUploadObserver, UploadService } from '@bts-soft/upload';

@Injectable()
export class AuditUploadObserver implements IUploadObserver {
  constructor(private readonly uploadService: UploadService) {
    this.uploadService.addObserver(this);
  }

  onUploadSuccess(result: Record<string, unknown>): void {
    console.log(`[Audit] Asset successfully stored: ${result.secure_url}`);
  }

  onUploadError(error: Error): void {
    console.error(`[Audit] Storage transaction failed: ${error.message}`);
  }

  onDeleteSuccess(result: Record<string, unknown>): void {
    console.log(`[Audit] Asset deleted: ${result.result || result.public_id}`);
  }

  onDeleteError(error: Error): void {
    console.error(`[Audit] Asset deletion error: ${error.message}`);
  }
}
```

---

## Supported File Formats

`FileValidatorService` validates extensions and sizes according to `UploadType`:

| Category (`UploadType`) | Allowed Extensions | Default Max Size |
| :--- | :--- | :--- |
| `UploadType.IMAGE` | `jpg`, `jpeg`, `png`, `webp`, `gif` | 5 MB |
| `UploadType.VIDEO` | `mp4`, `webm`, `avi`, `mov` | 100 MB |
| `UploadType.AUDIO` | `mp3`, `wav`, `ogg`, `m4a` | 50 MB |
| `UploadType.FILE` | `pdf`, `doc`, `docx`, `xls`, `xlsx`, `ppt`, `pptx`, `txt`, `zip` | 10 MB |
| `UploadType.MODEL3D` | `glb`, `gltf`, `fbx`, `obj`, `stl`, `dae` | 100 MB |

---

## Testing

The package includes comprehensive unit and end-to-end (E2E) suites executed via Vitest.

### Run Unit Tests

```bash
npm run test
```

### Run Coverage Analysis

```bash
npm run test:cov
```

### Run End-to-End (E2E) Tests

```bash
npm run test:e2e
```

---

## Repository & Links

* **npm Package**: [@bts-soft/upload](https://www.npmjs.com/package/@bts-soft/upload)
* **GitHub Repository**: [Omar-Sa6ry/bts-soft](https://github.com/Omar-Sa6ry/bts-soft)
* **Issues Tracker**: [bts-soft Issues](https://github.com/Omar-Sa6ry/bts-soft/issues)

---

## License

This project is licensed under the [MIT License](https://opensource.org/licenses/MIT).
