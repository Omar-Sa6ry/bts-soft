import { Inject, Injectable, Logger, Optional } from "@nestjs/common";
import {
  REDIS_OBSERVABILITY_OPTIONS,
  RedisMetricsSnapshot,
  RedisObservabilityOptions,
} from "./redisObservability.interface";

@Injectable()
export class RedisObservabilityService {
  private readonly logger = new Logger(RedisObservabilityService.name);
  private readonly enableLogging: boolean;
  private readonly slowCommandThresholdMs: number;

  private hits = 0;
  private misses = 0;
  private sets = 0;
  private deletes = 0;
  private errors = 0;
  private totalCommands = 0;
  private totalLatencyMs = 0;

  constructor(
    @Optional()
    @Inject(REDIS_OBSERVABILITY_OPTIONS)
    private readonly options?: RedisObservabilityOptions,
  ) {
    this.enableLogging = options?.enableLogging ?? true;
    this.slowCommandThresholdMs = options?.slowCommandThresholdMs ?? 100;
  }

  recordHit(key: string, durationMs: number): void {
    this.hits++;
    this.recordTiming("GET(hit)", durationMs, key);
    this.options?.hooks?.onCacheHit?.(key, durationMs);
  }

  recordMiss(key: string, durationMs: number): void {
    this.misses++;
    this.recordTiming("GET(miss)", durationMs, key);
    this.options?.hooks?.onCacheMiss?.(key, durationMs);
  }

  recordSet(key: string, durationMs: number): void {
    this.sets++;
    this.recordTiming("SET", durationMs, key);
    this.options?.hooks?.onCacheSet?.(key, durationMs);
  }

  recordDelete(key: string, durationMs: number): void {
    this.deletes++;
    this.recordTiming("DEL", durationMs, key);
    this.options?.hooks?.onCacheDelete?.(key, durationMs);
  }

  recordError(operation: string, error: unknown, durationMs: number): void {
    this.errors++;
    this.totalCommands++;
    this.totalLatencyMs += durationMs;

    if (this.enableLogging) {
      const msg = error instanceof Error ? error.message : String(error);
      this.logger.error(`Redis ${operation} failed (${durationMs}ms): ${msg}`);
    }

    this.options?.hooks?.onCommandError?.(operation, error, durationMs);
  }

  getMetrics(): RedisMetricsSnapshot {
    const reads = this.hits + this.misses;
    return {
      hits: this.hits,
      misses: this.misses,
      sets: this.sets,
      deletes: this.deletes,
      errors: this.errors,
      totalCommands: this.totalCommands,
      totalLatencyMs: this.totalLatencyMs,
      avgLatencyMs:
        this.totalCommands > 0
          ? Number((this.totalLatencyMs / this.totalCommands).toFixed(2))
          : 0,
      hitRate: reads > 0 ? Number((this.hits / reads).toFixed(4)) : 0,
    };
  }

  resetMetrics(): void {
    this.hits = 0;
    this.misses = 0;
    this.sets = 0;
    this.deletes = 0;
    this.errors = 0;
    this.totalCommands = 0;
    this.totalLatencyMs = 0;
  }

  private recordTiming(
    operation: string,
    durationMs: number,
    key?: string,
  ): void {
    this.totalCommands++;
    this.totalLatencyMs += durationMs;

    if (durationMs >= this.slowCommandThresholdMs) {
      if (this.enableLogging) {
        this.logger.warn(
          `Slow Redis ${operation} (${durationMs}ms)${key ? ` on key "${key}"` : ""}`,
        );
      }
      this.options?.hooks?.onSlowCommand?.(operation, durationMs, key);
    }
  }
}
