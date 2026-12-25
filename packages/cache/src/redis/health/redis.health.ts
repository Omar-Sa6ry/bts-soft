import {
  Inject,
  Injectable,
  Logger,
  OnModuleDestroy,
  OnModuleInit,
} from '@nestjs/common';
import { RedisClientType } from 'redis';

export interface RedisHealthStatus {
  status: 'up' | 'down';
  latencyMs: number;
  error?: string;
}

/**
 * RedisHealth
 *
 * This service runs a health check when the module initializes.
 * It verifies the Redis connection using the PING command.
 * If Redis is unreachable, it logs the error and rethrows so the host app decides how to handle startup failure.
 */
@Injectable()
export class RedisHealth implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(RedisHealth.name);

  constructor(
    @Inject('REDIS_CLIENT') private readonly redisClient: RedisClientType,
  ) {}

  async onModuleInit() {
    try {
      await this.redisClient.ping();
      this.logger.log('Redis connection verified');
    } catch (err) {
      this.logger.error('Redis health check failed', err instanceof Error ? err.stack : String(err));
      throw err;
    }
  }

  async check(): Promise<RedisHealthStatus> {
    const start = Date.now();
    try {
      await this.redisClient.ping();
      return { status: 'up', latencyMs: Date.now() - start };
    } catch (err) {
      return {
        status: 'down',
        latencyMs: Date.now() - start,
        error: err instanceof Error ? err.message : String(err),
      };
    }
  }

  async onModuleDestroy() {
    if (this.redisClient.isOpen) {
      await this.redisClient.disconnect();
    }
  }
}
