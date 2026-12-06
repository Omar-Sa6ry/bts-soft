import { AsyncLocalStorage } from 'node:async_hooks';

export interface RequestContextData {
  correlationId: string;
  [key: string]: unknown;
}

const storage = new AsyncLocalStorage<RequestContextData>();

/**
 * RequestContext
 *
 * Lightweight AsyncLocalStorage wrapper for propagating request-scoped
 * metadata (such as correlationId) across async boundaries without external dependencies.
 */
export class RequestContext {
  static run<T>(data: RequestContextData, fn: () => T): T {
    return storage.run(data, fn);
  }

  static getStore(): RequestContextData | undefined {
    return storage.getStore();
  }

  static getCorrelationId(): string | undefined {
    return storage.getStore()?.correlationId;
  }
}
