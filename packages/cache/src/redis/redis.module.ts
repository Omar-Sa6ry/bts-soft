import { DynamicModule, Module, ModuleMetadata } from "@nestjs/common";
import { RedisService } from "./fascade/redis.service";
import { RedisServiceProvider } from "./provider/redisService.provider";
import {
  createRedisClient,
  RedisClientModuleOptions,
} from "./factory/redisClient.factory";
import {
  REDIS_OBSERVABILITY_OPTIONS,
  RedisObservabilityOptions,
} from "./observability/redisObservability.interface";
import { RedisHealth } from "./health/redis.health";
import { RedisConfigService } from "./config/redisConfig.service";
import { CoreRedisService } from "./services/core.service";
import { StringRedisService } from "./services/stringRedis.service";
import { NumberRedisService } from "./services/numberRedis.service";
import { UtilityRedisService } from "./services/utilityRedis.service";
import { HashRedisService } from "./services/hashRedis.service";
import { OperationRedisService } from "./services/operationRedis.service";
import { SortedORedisService } from "./services/sortedORedis.service";
import { ListORedisService } from "./services/ListORedis.service";
import { HyperLogLogRedisService } from "./services/hyperLogLogRedis.service";
import { GeoRedisService } from "./services/geoRedis.service";
import { TransactionRedisService } from "./services/transactionRedis.service";
import { PubSubRedisService } from "./services/pubSubRedis.service";
import { LockRedisService } from "./services/lockRedis.service";

import { StreamRedisService } from "./services/streamRedis.service";
import { BitmapRedisService } from "./services/bitmapRedis.service";
import { RedisObservabilityService } from "./observability/redisObservability.service";

/**
 * RedisModule
 *
 * This module integrates Redis into your NestJS application.
 * It sets up:
 *  - A shared Redis client.
 *  - Health checking for Redis connection.
 *  - Providers for dependency injection.
 *  - RedisConfigService: CacheOptionsFactory for CacheModule.registerAsync
 *    (Redis-backed `stores` on @nestjs/cache-manager@3/v12, legacy `store` on v2).
 *  - CACHE_MANAGER shim backed by REDIS_CLIENT (node-redis v4)
 *    to replace the broken @nestjs/cache-manager@2 with Nest 12.
 */
export interface RedisModuleOptions extends RedisClientModuleOptions {
  observability?: RedisObservabilityOptions;
}

export interface RedisModuleAsyncOptions extends Pick<ModuleMetadata, "imports"> {
  useFactory: (
    ...args: any[]
  ) => Promise<RedisModuleOptions> | RedisModuleOptions;
  inject?: any[];
}

@Module({
  imports: [],
  providers: [
    // Provides a singleton Redis client connection
    {
      provide: "REDIS_CLIENT",
      useFactory: createRedisClient,
    },
    // Health check provider for connection verification
    RedisHealth,
    // Factory-based service provider (implements interface)
    RedisServiceProvider,
    // Options factory for CacheModule.registerAsync (needs REDIS_CLIENT above)
    RedisConfigService,

    // Observability (metrics & slow-command / error logging)
    RedisObservabilityService,

    // CACHE_MANAGER shim — minimal cache-manager v5 compatible interface
    // backed by the native Redis client (node-redis v4).
    // Replaces broken @nestjs/cache-manager@2 CacheModule.registerAsync
    // which calls async loadPackage() without await on Nest 12.
    {
      provide: "CACHE_MANAGER",
      useFactory: (
        redisClient: any,
        observability: RedisObservabilityService,
      ) => ({
        async get(key: string) {
          const start = Date.now();
          try {
            const val = await redisClient.get(key);
            const durationMs = Date.now() - start;
            if (val === null || val === undefined) {
              observability.recordMiss(key, durationMs);
              return undefined;
            }
            observability.recordHit(key, durationMs);
            try {
              return JSON.parse(val);
            } catch {
              return val;
            }
          } catch (err) {
            observability.recordError("GET", err, Date.now() - start);
            throw err;
          }
        },
        async set(key: string, value: unknown, ttl?: number) {
          const start = Date.now();
          try {
            const str = typeof value === "string" ? value : JSON.stringify(value);
            if (ttl) {
              await redisClient.set(key, str, { PX: ttl * 1000 });
            } else {
              await redisClient.set(key, str);
            }
            observability.recordSet(key, Date.now() - start);
          } catch (err) {
            observability.recordError("SET", err, Date.now() - start);
            throw err;
          }
        },
        async del(key: string) {
          const start = Date.now();
          try {
            await redisClient.del(key);
            observability.recordDelete(key, Date.now() - start);
          } catch (err) {
            observability.recordError("DEL", err, Date.now() - start);
            throw err;
          }
        },
      }),
      inject: ["REDIS_CLIENT", RedisObservabilityService],
    },

    // Services
    RedisService,
    CoreRedisService,
    StringRedisService,
    NumberRedisService,
    UtilityRedisService,
    HashRedisService,
    OperationRedisService,
    SortedORedisService,
    ListORedisService,
    HyperLogLogRedisService,
    GeoRedisService,
    TransactionRedisService,
    PubSubRedisService,
    LockRedisService,
    StreamRedisService,
    BitmapRedisService,
  ],
  // Expose these providers for other modules to use
  exports: [
    "REDIS_CLIENT",
    RedisService,
    RedisServiceProvider,
    RedisConfigService,
    RedisObservabilityService,
    RedisHealth,
  ],
})
export class RedisModule {
  static forRoot(options: RedisModuleOptions = {}): DynamicModule {
    const { observability, ...clientOptions } = options;
    return {
      module: RedisModule,
      providers: [
        {
          provide: "REDIS_CLIENT",
          useFactory: () => createRedisClient(clientOptions),
        },
        ...(observability
          ? [
              {
                provide: REDIS_OBSERVABILITY_OPTIONS,
                useValue: observability,
              },
            ]
          : []),
      ],
    };
  }

  static forRootAsync(options: RedisModuleAsyncOptions): DynamicModule {
    const optionsToken = "REDIS_MODULE_OPTIONS";
    return {
      module: RedisModule,
      imports: options.imports ?? [],
      providers: [
        {
          provide: optionsToken,
          useFactory: options.useFactory,
          inject: options.inject ?? [],
        },
        {
          provide: "REDIS_CLIENT",
          useFactory: (modOptions: RedisModuleOptions) =>
            createRedisClient(modOptions),
          inject: [optionsToken],
        },
        {
          provide: REDIS_OBSERVABILITY_OPTIONS,
          useFactory: (modOptions: RedisModuleOptions) =>
            modOptions?.observability,
          inject: [optionsToken],
        },
      ],
    };
  }
}
