import { Test, TestingModule } from '@nestjs/testing';
import { ResilienceModule } from './resilience.module';
import { DistributedLockService } from './services/distributed-lock.service';
import { IdempotencyInterceptor } from './interceptors/idempotency.interceptor';

describe('ResilienceModule', () => {
  it('should compile and provide DistributedLockService and IdempotencyInterceptor', async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: [ResilienceModule],
    }).compile();

    expect(module.get(DistributedLockService)).toBeDefined();
    expect(module.get(IdempotencyInterceptor)).toBeDefined();
  });

  it('should configure dynamic module via forRoot()', async () => {
    const dynamicModule = ResilienceModule.forRoot();

    expect(dynamicModule.module).toBe(ResilienceModule);
    expect(dynamicModule.global).toBe(true);
    expect(dynamicModule.providers).toContain(DistributedLockService);
    expect(dynamicModule.providers).toContain(IdempotencyInterceptor);
    expect(dynamicModule.exports).toContain(DistributedLockService);
    expect(dynamicModule.exports).toContain(IdempotencyInterceptor);

    const module: TestingModule = await Test.createTestingModule({
      imports: [dynamicModule],
    }).compile();

    expect(module.get(DistributedLockService)).toBeDefined();
    expect(module.get(IdempotencyInterceptor)).toBeDefined();
  });
});
