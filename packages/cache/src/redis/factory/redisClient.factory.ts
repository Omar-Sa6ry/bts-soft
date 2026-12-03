import { RedisClientType, createClient } from 'redis';
import { Logger } from '@nestjs/common';

export interface RedisClientModuleOptions {
  host?: string;
  port?: number;
  password?: string;
  db?: number;
  tls?: boolean;
  connectTimeout?: number;
  maxRetries?: number;
}

/**
 * createRedisClient
 */
export const createRedisClient = async (
  options?: RedisClientModuleOptions,
): Promise<RedisClientType> => {
  const logger = new Logger('RedisFactory');
  const maxRetries = options?.maxRetries ?? 5;

  const client = createClient({
    database:
      options?.db ??
      (process.env.REDIS_DB ? parseInt(process.env.REDIS_DB, 10) : 0),
    password: options?.password ?? (process.env.REDIS_PASSWORD || undefined),
    socket: {
      host: options?.host ?? (process.env.REDIS_HOST || 'localhost'),
      port: options?.port ?? parseInt(process.env.REDIS_PORT || '6379'),
      tls:
        options?.tls ??
        (process.env.REDIS_TLS === 'true' || process.env.REDISTLS === 'true'),
      connectTimeout: options?.connectTimeout ?? 5000,
      reconnectStrategy: (retries) => {
        logger.warn(`Redis connection attempt ${retries}`);
        if (retries > maxRetries) {
          logger.error('Max Redis connection attempts reached');
          return new Error('Could not connect to Redis');
        }
        return Math.min(retries * 100, 3000);
      },
    },
  });

  client.on('error', (err: unknown) => {
    const errorObj = err as { code?: string; message?: string };
    if (errorObj?.code === 'ECONNREFUSED') {
      logger.error('Redis connection refused - is Redis running?');
    } else {
      logger.error(`Redis error: ${errorObj?.message ?? String(err)}`);
    }
  });

  try {
    await client.connect();
    logger.log('Successfully connected to Redis');
    return client as RedisClientType;
  } catch (err: unknown) {
    if (err instanceof Error) {
      logger.error(`Failed to connect to Redis: ${err.message}`, err.stack);
    } else {
      logger.error('Failed to connect to Redis: Unknown error');
    }
    throw err;
  }
};
