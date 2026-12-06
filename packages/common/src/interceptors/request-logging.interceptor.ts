import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { randomUUID } from 'node:crypto';
import { CommonLoggerService } from '../logger/logger.service';
import { RequestContext } from '../logger/request-context';

/**
 * RequestLoggingInterceptor
 *
 * Lightweight interceptor that:
 * 1. Propagates or generates a Correlation ID via RequestContext (AsyncLocalStorage).
 * 2. Logs request method/target, status, and latency in milliseconds.
 */
@Injectable()
export class RequestLoggingInterceptor implements NestInterceptor {
  private readonly logger = new CommonLoggerService();

  constructor() {
    this.logger.setContext('HTTP');
  }

  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const start = Date.now();
    const type = context.getType<'http' | 'graphql' | 'rpc' | 'ws'>();

    let correlationId: string;
    let label: string;
    let getStatus: () => number | string;

    if (type === 'http') {
      const http = context.switchToHttp();
      const req = http.getRequest();
      const res = http.getResponse();

      correlationId =
        (req?.headers?.['x-correlation-id'] as string) ||
        (req?.headers?.['x-request-id'] as string) ||
        randomUUID();

      if (typeof res?.setHeader === 'function') {
        res.setHeader('x-correlation-id', correlationId);
      }

      label = `${req?.method || 'UNKNOWN'} ${req?.originalUrl || req?.url || '/'}`;
      getStatus = () => res?.statusCode ?? 200;
    } else {
      correlationId = randomUUID();
      label = `${type.toUpperCase()} ${context.getClass().name}.${context.getHandler().name}`;
      getStatus = () => 'OK';
    }

    return RequestContext.run({ correlationId }, () =>
      next.handle().pipe(
        tap({
          next: () => {
            const duration = Date.now() - start;
            this.logger.log(`${label} ${getStatus()} - ${duration}ms`, undefined, {
              durationMs: duration,
              status: getStatus(),
            });
          },
          error: (err: unknown) => {
            const duration = Date.now() - start;
            const status =
              (err as { status?: number; getStatus?: () => number })?.getStatus?.() ??
              (err as { status?: number })?.status ??
              500;
            const message = err instanceof Error ? err.message : String(err);
            this.logger.error(
              `${label} ${status} - ${duration}ms - ${message}`,
              undefined,
              undefined,
              { durationMs: duration, status },
            );
          },
        }),
      ),
    );
  }
}
