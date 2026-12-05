import { ExecutionContext, CallHandler } from '@nestjs/common';
import { of } from 'rxjs';
import { GeneralResponseInterceptor } from './generalResponse.interceptor';

describe('GeneralResponseInterceptor', () => {
  let interceptor: GeneralResponseInterceptor<any>;
  let executionContext: ExecutionContext;
  let callHandler: CallHandler;

  beforeEach(() => {
    interceptor = new GeneralResponseInterceptor();
    executionContext = {
      getType: jest.fn().mockReturnValue('http'),
      switchToHttp: jest.fn().mockReturnValue({
        getRequest: jest.fn().mockReturnValue({}),
        getResponse: jest.fn().mockReturnValue({}),
      }),
    } as any;

    callHandler = {
      handle: jest.fn().mockReturnValue(of({ id: 1, name: 'Test' })),
    };
  });

  it('should be defined', () => {
    expect(interceptor).toBeDefined();
  });

  it('should intercept and format the response', async () => {
    const result = await new Promise<any>((resolve) => {
      interceptor.intercept(executionContext, callHandler).subscribe(resolve);
    });

    expect(result.success).toBe(true);
    expect(result.data).toEqual({ id: 1, name: 'Test' });
    expect(result.message).toBeDefined();
  });

  it('should handle errors in HTTP context', async () => {
    const error = new Error('HTTP Error');
    const { throwError } = require('rxjs');
    callHandler.handle = jest.fn().mockReturnValue(throwError(() => error));

    const err = await new Promise<any>((resolve, reject) => {
      interceptor.intercept(executionContext, callHandler).subscribe({
        next: () => reject(new Error('expected the stream to error')),
        error: resolve,
      });
    });

    expect(err.success).toBe(false);
    expect(err.message).toBe('HTTP Error');
  });

  it('should re-throw errors in GraphQL context', async () => {
    (executionContext.getType as jest.Mock).mockReturnValue('graphql');
    const error = new Error('GQL Error');
    const { throwError } = require('rxjs');
    callHandler.handle = jest.fn().mockReturnValue(throwError(() => error));

    const err = await new Promise<any>((resolve, reject) => {
      interceptor.intercept(executionContext, callHandler).subscribe({
        next: () => reject(new Error('expected the stream to error')),
        error: resolve,
      });
    });

    expect(err).toBe(error);
  });
});

