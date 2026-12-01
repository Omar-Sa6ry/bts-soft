import { RedisClientType } from "redis";

/**
 * Prefix applied to every key written through the CacheModule `stores` path.
 * Keeps cache entries namespaced (collisions with raw application keys are impossible)
 * and lets `clear()` wipe only cache data instead of flushing the whole Redis database.
 */
export const CACHE_KEY_PREFIX = "bts:cache:";

/**
 * Minimal promise-based store understood by Keyv's bridge adapter, which
 * `@nestjs/cache-manager@3+` wraps around every `stores` entry.
 *
 * Contract notes:
 * - `ttl` arrives as a **relative duration in milliseconds** (the bridge converts
 *   Keyv's absolute expiry before calling us), so it maps directly onto `PX`.
 * - `value` is already serialized by Keyv (a string), `JSON.stringify` is only a
 *   defensive fallback.
 * - `disconnect` is intentionally omitted: KeyvBridgeAdapter treats it as a no-op,
 *   and the shared `REDIS_CLIENT` must not be closed when the cache is destroyed.
 */
export interface RedisKeyvStore {
  get(key: string): Promise<string | undefined>;
  set(key: string, value: unknown, ttl?: number): Promise<unknown>;
  delete(key: string): Promise<boolean>;
  clear(): Promise<void>;
}

export const createRedisKeyvStore = (client: RedisClientType): RedisKeyvStore => ({
  async get(key: string): Promise<string | undefined> {
    const value = await client.get(CACHE_KEY_PREFIX + key);
    return value === null ? undefined : value;
  },

  async set(key: string, value: unknown, ttl?: number): Promise<void> {
    const payload = typeof value === "string" ? value : JSON.stringify(value);
    const fullKey = CACHE_KEY_PREFIX + key;
    if (typeof ttl === "number" && ttl > 0) {
      await client.set(fullKey, payload, { PX: ttl });
    } else {
      await client.set(fullKey, payload);
    }
  },

  async delete(key: string): Promise<boolean> {
    return (await client.del(CACHE_KEY_PREFIX + key)) > 0;
  },

  async clear(): Promise<void> {
    const batch: string[] = [];
    for await (const key of client.scanIterator({
      MATCH: `${CACHE_KEY_PREFIX}*`,
      COUNT: 200,
    })) {
      batch.push(key);
      if (batch.length >= 500) {
        await client.del(batch.splice(0));
      }
    }
    if (batch.length > 0) {
      await client.del(batch);
    }
  },
});
