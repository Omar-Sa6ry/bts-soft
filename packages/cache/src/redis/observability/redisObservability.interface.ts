export interface RedisMetricsSnapshot {
  hits: number;
  misses: number;
  sets: number;
  deletes: number;
  errors: number;
  totalCommands: number;
  totalLatencyMs: number;
  avgLatencyMs: number;
  hitRate: number;
}

export interface RedisObservabilityHooks {
  onCacheHit?: (key: string, durationMs: number) => void;
  onCacheMiss?: (key: string, durationMs: number) => void;
  onCacheSet?: (key: string, durationMs: number) => void;
  onCacheDelete?: (key: string, durationMs: number) => void;
  onCommandError?: (
    operation: string,
    error: unknown,
    durationMs: number,
  ) => void;
  onSlowCommand?: (
    operation: string,
    durationMs: number,
    key?: string,
  ) => void;
}

export interface RedisObservabilityOptions {
  enableLogging?: boolean;
  slowCommandThresholdMs?: number;
  hooks?: RedisObservabilityHooks;
}

export const REDIS_OBSERVABILITY_OPTIONS = "REDIS_OBSERVABILITY_OPTIONS";
