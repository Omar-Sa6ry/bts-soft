import { Injectable, Logger, Scope } from '@nestjs/common';
import { RequestContext } from './request-context';

export type LogLevel = 'log' | 'error' | 'warn' | 'debug' | 'verbose';

/**
 * CommonLoggerService
 *
 * Standardized logger service for all BTS Soft packages.
 * Supports automatic Correlation ID propagation via AsyncLocalStorage
 * and structured JSON logging in production.
 */
@Injectable({ scope: Scope.TRANSIENT })
export class CommonLoggerService {
  private context: string = 'BTS-Soft';
  private logger = new Logger();

  setContext(context: string) {
    this.context = context;
  }

  log(message: string, context?: string, meta?: Record<string, unknown>) {
    this.emit('log', message, context, undefined, meta);
  }

  error(message: string, trace?: string, context?: string, meta?: Record<string, unknown>) {
    this.emit('error', message, context, trace, meta);
  }

  warn(message: string, context?: string, meta?: Record<string, unknown>) {
    this.emit('warn', message, context, undefined, meta);
  }

  debug(message: string, context?: string, meta?: Record<string, unknown>) {
    this.emit('debug', message, context, undefined, meta);
  }

  verbose(message: string, context?: string, meta?: Record<string, unknown>) {
    this.emit('verbose', message, context, undefined, meta);
  }

  private emit(
    level: LogLevel,
    message: string,
    context?: string,
    trace?: string,
    meta?: Record<string, unknown>,
  ) {
    const resolvedContext = context || this.context;
    const correlationId = RequestContext.getCorrelationId();

    if (process.env.NODE_ENV === 'production') {
      const entry: Record<string, unknown> = {
        timestamp: new Date().toISOString(),
        level,
        context: resolvedContext,
        ...(correlationId ? { correlationId } : {}),
        message,
        ...(trace ? { trace } : {}),
        ...(meta ? { meta } : {}),
      };

      const serialized = JSON.stringify(entry);
      if (level === 'error') {
        console.error(serialized);
      } else if (level === 'warn') {
        console.warn(serialized);
      } else {
        console.log(serialized);
      }
      return;
    }

    const formattedMessage = correlationId ? `[${correlationId}] ${message}` : message;
    if (level === 'error') {
      this.logger.error(formattedMessage, trace, resolvedContext);
    } else {
      this.logger[level](formattedMessage, resolvedContext);
    }
  }
}
