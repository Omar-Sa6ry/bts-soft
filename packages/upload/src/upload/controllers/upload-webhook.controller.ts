import {
  Controller,
  Post,
  Body,
  Headers,
  Req,
  HttpCode,
  HttpStatus,
  Logger,
  Optional,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createHash, timingSafeEqual } from 'crypto';
import { UploadJobService } from '../services/upload-job.service';

export interface CloudinaryWebhookBody {
  notification_type?: string;
  public_id?: string;
  secure_url?: string;
  status?: string;
  bytes?: number;
  format?: string;
  width?: number;
  height?: number;
  duration?: number;
  error?: { message?: string };
  context?: {
    custom?: {
      jobId?: string;
    };
  };
}

interface RawBodyRequest {
  rawBody?: Buffer | string;
}

const MAX_SIGNATURE_AGE_SECONDS = 7200; // 2 hours (Cloudinary default guidance)

@Controller('upload/webhooks')
export class UploadWebhookController {
  private readonly logger = new Logger(UploadWebhookController.name);

  constructor(
    private readonly jobService: UploadJobService,
    @Optional() private readonly configService?: ConfigService,
  ) {}

  private verifySignature(
    body: CloudinaryWebhookBody,
    signature?: string,
    timestamp?: string,
    rawBody?: Buffer | string,
  ): void {
    const apiSecret =
      this.configService?.get<string>('CLOUDINARY_API_SECRET') ??
      process.env.CLOUDINARY_API_SECRET;

    if (!apiSecret) {
      if (process.env.NODE_ENV === 'production') {
        throw new UnauthorizedException(
          'CLOUDINARY_API_SECRET is required to verify webhook signatures in production',
        );
      }
      this.logger.warn(
        'CLOUDINARY_API_SECRET is not set; skipping Cloudinary webhook signature verification',
      );
      return;
    }

    if (!signature || !timestamp) {
      throw new UnauthorizedException(
        'Missing Cloudinary webhook signature headers (x-cld-signature / x-cld-timestamp)',
      );
    }

    const parsedTimestamp = Number(timestamp);
    const nowSeconds = Math.floor(Date.now() / 1000);
    if (
      !Number.isFinite(parsedTimestamp) ||
      Math.abs(nowSeconds - parsedTimestamp) > MAX_SIGNATURE_AGE_SECONDS
    ) {
      throw new UnauthorizedException('Cloudinary webhook timestamp is expired or invalid');
    }

    const payload =
      rawBody !== undefined
        ? Buffer.isBuffer(rawBody)
          ? rawBody.toString('utf8')
          : rawBody
        : JSON.stringify(body);

    const expected = createHash('sha1')
      .update(`${payload}${timestamp}${apiSecret}`)
      .digest('hex');

    const providedBuf = Buffer.from(signature, 'utf8');
    const expectedBuf = Buffer.from(expected, 'utf8');

    if (
      providedBuf.length !== expectedBuf.length ||
      !timingSafeEqual(providedBuf, expectedBuf)
    ) {
      throw new UnauthorizedException('Invalid Cloudinary webhook signature');
    }
  }

  @Post('cloudinary')
  @HttpCode(HttpStatus.OK)
  async handleCloudinaryWebhook(
    @Body() body: CloudinaryWebhookBody,
    @Headers('x-cld-signature') signature?: string,
    @Headers('x-cld-timestamp') timestamp?: string,
    @Req() req?: RawBodyRequest,
  ) {
    this.verifySignature(body, signature, timestamp, req?.rawBody);

    this.logger.log(`Received Cloudinary webhook notification: ${JSON.stringify(body)}`);

    const { notification_type, public_id, secure_url, status, error } = body;

    // Resolve jobId from context custom fields
    let jobId = body.context?.custom?.jobId;

    if (!jobId && public_id) {
      // Fallback: If jobId is embedded in public_id (e.g. job_xxx_filename)
      const match = public_id.match(/(job_[a-z0-9_]+)/i);
      if (match) {
        jobId = match[1];
      }
    }

    if (!jobId) {
      this.logger.warn(`Could not resolve jobId from webhook body for public_id: ${public_id}`);
      return { received: true, error: 'No jobId found' };
    }

    const job = await this.jobService.getJob(jobId);
    if (!job) {
      this.logger.warn(`No active upload job found for jobId: ${jobId}`);
      return { received: true, error: 'Job not found' };
    }

    if (notification_type === 'eager' || notification_type === 'upload') {
      if (status === 'failed') {
        const errorMsg = error?.message || 'Processing/transcoding failed';
        await this.jobService.failJob(jobId, errorMsg);
        this.logger.error(`Job ${jobId} failed via webhook callback: ${errorMsg}`);
      } else {
        // Complete the job with the webhook-updated secure url
        const resultPayload = {
          url: secure_url || job.result?.url,
          size: body.bytes || job.size,
          filename: job.filename,
          type: job.type,
          format: body.format,
          width: body.width,
          height: body.height,
          duration: body.duration,
        };
        await this.jobService.completeJob(jobId, resultPayload);
        this.logger.log(`Job ${jobId} completed successfully via webhook callback`);
      }
    }

    return { received: true };
  }
}
