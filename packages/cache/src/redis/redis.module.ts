import { Module } from "@nestjs/common";
import { RedisService } from "./fascade/redis.service";
import { RedisServiceProvider } from "./provider/redisService.provider";
import { createRedisClient } from "./factory/redisClient.factory";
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

    // CACHE_MANAGER shim — minimal cache-manager v5 compatible interface
    // backed by the native Redis client (node-redis v4).
    // Replaces broken @nestjs/cache-manager@2 CacheModule.registerAsync
    // which calls async loadPackage() without await on Nest 12.
    {
      provide: "CACHE_MANAGER",
      useFactory: (redisClient: any) => ({
        async get(key: string) {
          const val = await redisClient.get(key);
          if (val === null || val === undefined) return undefined;
          try {
            return JSON.parse(val);
          } catch {
            return val;
          }
        },
        async set(key: string, value: unknown, ttl?: number) {
          const str = typeof value === "string" ? value : JSON.stringify(value);
          if (ttl) {
            await redisClient.set(key, str, { PX: ttl * 1000 });
          } else {
            await redisClient.set(key, str);
          }
        },
        async del(key: string) {
          await redisClient.del(key);
        },
      }),
      inject: ["REDIS_CLIENT"],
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
  exports: ["REDIS_CLIENT", RedisService, RedisServiceProvider, RedisConfigService],
})
export class RedisModule {}
