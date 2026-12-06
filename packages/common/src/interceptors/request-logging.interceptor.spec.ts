import { vi } from 'vitest';
import { ExecutionContext, CallHandler } from '@nestjs/common';
import { of, throwError, lastValueFrom } from 'rxjs';
import { RequestLoggingInterceptor } from './request-logging.interceptor';
import { RequestContext } from '../logger/request-context';

describe('RequestLoggingInterceptor', () => {
  let interceptor: RequestLoggingInterceptor;

  beforeEach(() => {
    interceptor = new RequestLoggingInterceptor();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should propagate incoming x-correlation-id and set response header', async () => {
    const setHeader = vi.fn();
    const mockContext = {
      getType: () => 'http',
      switchToHttp: () => ({
        getRequest: () => ({
          method: 'GET',
          originalUrl: '/users',
          headers: { 'x-correlation-id': 'req-abc-123' },
        }),
        getResponse: () => ({
          statusCode: 200,
          setHeader,
        }),
      }),
    } as unknown as ExecutionContext;

    let capturedCorrelationId: string | undefined;
    const mockNext: CallHandler = {
      handle: () => {
        capturedCorrelationId = RequestContext.getCorrelationId();
        return of({ ok: true });
      },
    };

    const result = await lastValueFrom(interceptor.intercept(mockContext, mockNext));

    expect(result).toEqual({ ok: true });
    expect(capturedCorrelationId).toBe('req-abc-123');
    expect(setHeader).toHaveBeenCalledWith('x-correlation-id', 'req-abc-123');
  });

  it('should generate correlationId when header is missing and log errors', async () => {
    const setHeader = vi.fn();
    const mockContext = {
      getType: () => 'http',
      switchToHttp: () => ({
        getRequest: () => ({
          method: 'POST',
          url: '/orders',
          headers: {},
        }),
        getResponse: () => ({
          statusCode: 500,
          setHeader,
        }),
      }),
    } as unknown as ExecutionContext;

    const mockNext: CallHandler = {
      handle: () => throwError(() => new Error('Database failed')),
    };

    await expect(lastValueFrom(interceptor.intercept(mockContext, mockNext))).rejects.toThrow(
      'Database failed',
    );
    expect(setHeader).toHaveBeenCalledWith('x-correlation-id', expect.any(String));
  });
});
