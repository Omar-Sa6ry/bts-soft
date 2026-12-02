import { TestingModule } from '@nestjs/testing';
import { Logger } from '@nestjs/common';
import { createE2EApp } from '../setup';
import { RedisHealth } from '../../src/redis/health/redis.health';

describe('RedisHealth (E2E)', () => {
  let module: TestingModule;
  let health: RedisHealth;

  beforeAll(async () => {
    const setup = await createE2EApp(14);
    module = setup.module;
    health = module.get<RedisHealth>(RedisHealth);
  });

  afterAll(async () => {
    if (module) {
      await module.close();
    }
  });

  it('should verify connection on init', async () => {
    const logSpy = jest.spyOn(Logger.prototype, 'log').mockImplementation();
    await health.onModuleInit();
    expect(logSpy).toHaveBeenCalledWith(expect.stringContaining('Redis connection verified'));
    logSpy.mockRestore();
  });

  it('should return up status from check()', async () => {
    const status = await health.check();
    expect(status.status).toBe('up');
    expect(typeof status.latencyMs).toBe('number');
  });
});
