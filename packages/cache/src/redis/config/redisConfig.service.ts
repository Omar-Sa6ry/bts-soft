import { Inject, Injectable, Logger, Optional } from "@nestjs/common";
import { CacheModuleOptions, CacheOptionsFactory } from "@nestjs/cache-manager";
import * as redisStore from "cache-manager-ioredis";
import { RedisClientType } from "redis";
import { createRedisKeyvStore } from "./redisKeyvStore.factory";

@Injectable()
export class RedisConfigService implements CacheOptionsFactory {
  private readonly logger = new Logger(RedisConfigService.name);
  private warnedMissingClient = false;

  constructor(
    @Optional() @Inject("REDIS_CLIENT") private readonly redisClient?: RedisClientType,
  ) {}

  /**
   * Options consumed by `CacheModule.registerAsync({ imports: [RedisModule], useExisting: RedisConfigService })`.
   *
   * Two generations of `@nestjs/cache-manager` are served at once:
   * - v2 (`store`, `cache-manager@v5`): the `cache-manager-ioredis` factory — legacy Nest ≤10 apps.
   * - v3 / v12 (`stores`, Keyv-based): a Redis-backed store built from the shared
   *   `REDIS_CLIENT`, which is what Nest 11/12 apps actually resolve. Without it the
   *   module silently falls back to an in-memory cache.
   *
   * The remaining keys (host/port/tls/...) are forwarded to `redisStore.create()`
   * on the legacy path and ignored by the modern path (configuration comes from
   * the `REDIS_CLIENT` factory, which reads the same env variables).
   */
  createCacheOptions(): CacheModuleOptions {
    const options: CacheModuleOptions = {
      isGlobal: true,
      store: redisStore,
      host: process.env.REDIS_HOST || "localhost",
      port: parseInt(process.env.REDIS_PORT || "6379", 10),
      password: process.env.REDIS_PASSWORD || undefined,
      db: process.env.REDIS_DB ? parseInt(process.env.REDIS_DB, 10) : 0,
      tls:
        process.env.REDIS_TLS === "true" || process.env.REDISTLS === "true"
          ? { rejectUnauthorized: false }
          : undefined,
      family: 4,
      // cache-manager v5 (`store` path) counts the default ttl in SECONDS;
      // v6/v7 (`stores`/Keyv path) counts it in MILLISECONDS. Both generations
      // read the same `ttl` key, so the installed major decides the unit.
      ttl: this.isModernCacheManager() ? 3600 * 1000 : 3600,
      retryStrategy: (times: number) => {
        if (times > 10) {
          return undefined;
        }
        return Math.min(times * 100, 5000);
      },
    };

    if (this.redisClient) {
      options.stores = [createRedisKeyvStore(this.redisClient)];
    } else if (!this.warnedMissingClient) {
      this.warnedMissingClient = true;
      this.logger.warn(
        "REDIS_CLIENT is not available - CacheModule will fall back to an in-memory cache. " +
          "Import RedisModule (it provides 'REDIS_CLIENT') together with CacheModule to enable Redis-backed caching.",
      );
    }

    return options;
  }

  /**
   * True when the installed `@nestjs/cache-manager` is v3+ (Keyv `stores` path,
   * cache-manager v6/v7, ttl in milliseconds); false for v2 (legacy `store` path,
   * cache-manager v5, ttl in seconds).
   *
   * Reads the installed package.json directly instead of importing the module so
   * this also works with the ESM-only v12 build. Any resolution failure (ESM-only
   * exports without "./package.json", dedupe surprises) falls back to "modern",
   * which is what Nest 11/12 apps resolve.
   */
  private isModernCacheManager(): boolean {
    try {
      const raw = require("fs").readFileSync(
        require.resolve("@nestjs/cache-manager/package.json"),
        "utf8",
      );
      const major = Number(
        (JSON.parse(raw) as { version?: string }).version?.split(".")[0],
      );
      return Number.isFinite(major) ? major >= 3 : true;
    } catch {
      return true;
    }
  }
}
