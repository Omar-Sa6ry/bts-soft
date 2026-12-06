import { vi } from 'vitest';
import { CommonLoggerService } from './logger.service';
import { RequestContext } from './request-context';

describe('CommonLoggerService', () => {
  let service: CommonLoggerService;
  const originalEnv = process.env.NODE_ENV;

  beforeEach(() => {
    service = new CommonLoggerService();
    process.env.NODE_ENV = 'test';
  });

  afterEach(() => {
    process.env.NODE_ENV = originalEnv;
    vi.restoreAllMocks();
  });

  it('should log info messages', () => {
    service.log('test log');
  });

  it('should set context', () => {
    service.setContext('TestContext');
    service.log('test with context');
  });

  it('should log all levels', () => {
    service.error('err');
    service.warn('warn');
    service.debug('debug');
    service.verbose('verbose');
  });

  it('should output structured JSON in production with correlationId', () => {
    process.env.NODE_ENV = 'production';
    const consoleSpy = vi.spyOn(console, 'log').mockImplementation(() => {});
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    RequestContext.run({ correlationId: 'corr-123' }, () => {
      service.setContext('ProdContext');
      service.log('hello prod', undefined, { userId: 42 });
      service.error('boom', 'stack-trace');
    });

    expect(consoleSpy).toHaveBeenCalledTimes(1);
    const logPayload = JSON.parse(consoleSpy.mock.calls[0][0] as string);
    expect(logPayload).toMatchObject({
      level: 'log',
      context: 'ProdContext',
      correlationId: 'corr-123',
      message: 'hello prod',
      meta: { userId: 42 },
    });
    expect(logPayload.timestamp).toBeDefined();

    expect(errorSpy).toHaveBeenCalledTimes(1);
    const errPayload = JSON.parse(errorSpy.mock.calls[0][0] as string);
    expect(errPayload).toMatchObject({
      level: 'error',
      context: 'ProdContext',
      correlationId: 'corr-123',
      message: 'boom',
      trace: 'stack-trace',
    });
  });
});
