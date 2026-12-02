import { Logger } from "@nestjs/common";
import { RedisObservabilityService } from "./redisObservability.service";
import { RedisObservabilityHooks } from "./redisObservability.interface";

describe("RedisObservabilityService", () => {
  it("should track hits, misses, sets, deletes, errors, and hitRate", () => {
    const service = new RedisObservabilityService({ enableLogging: false });

    service.recordHit("k1", 2);
    service.recordHit("k2", 4);
    service.recordMiss("k3", 3);
    service.recordSet("k4", 5);
    service.recordDelete("k5", 1);
    service.recordError("GET", new Error("boom"), 10);

    const metrics = service.getMetrics();
    expect(metrics).toEqual({
      hits: 2,
      misses: 1,
      sets: 1,
      deletes: 1,
      errors: 1,
      totalCommands: 6,
      totalLatencyMs: 25,
      avgLatencyMs: 4.17,
      hitRate: 0.6667,
    });

    service.resetMetrics();
    expect(service.getMetrics()).toEqual({
      hits: 0,
      misses: 0,
      sets: 0,
      deletes: 0,
      errors: 0,
      totalCommands: 0,
      totalLatencyMs: 0,
      avgLatencyMs: 0,
      hitRate: 0,
    });
  });

  it("should invoke hooks and log slow commands", () => {
    const hooks: RedisObservabilityHooks = {
      onCacheHit: jest.fn(),
      onCacheMiss: jest.fn(),
      onCacheSet: jest.fn(),
      onCacheDelete: jest.fn(),
      onCommandError: jest.fn(),
      onSlowCommand: jest.fn(),
    };
    const warnSpy = jest.spyOn(Logger.prototype, "warn").mockImplementation();
    const errorSpy = jest.spyOn(Logger.prototype, "error").mockImplementation();

    const service = new RedisObservabilityService({
      enableLogging: true,
      slowCommandThresholdMs: 50,
      hooks,
    });

    service.recordHit("user:1", 60);
    service.recordMiss("user:2", 5);
    service.recordSet("user:3", 10);
    service.recordDelete("user:4", 2);
    const err = new Error("timeout");
    service.recordError("SET", err, 120);

    expect(hooks.onCacheHit).toHaveBeenCalledWith("user:1", 60);
    expect(hooks.onCacheMiss).toHaveBeenCalledWith("user:2", 5);
    expect(hooks.onCacheSet).toHaveBeenCalledWith("user:3", 10);
    expect(hooks.onCacheDelete).toHaveBeenCalledWith("user:4", 2);
    expect(hooks.onSlowCommand).toHaveBeenCalledWith("GET(hit)", 60, "user:1");
    expect(hooks.onCommandError).toHaveBeenCalledWith("SET", err, 120);
    expect(warnSpy).toHaveBeenCalled();
    expect(errorSpy).toHaveBeenCalled();

    warnSpy.mockRestore();
    errorSpy.mockRestore();
  });
});
