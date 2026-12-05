import { Reflector } from '@nestjs/core';
import { Idempotent, IDEMPOTENT_METADATA } from './idempotent.decorator';

describe('Idempotent Decorator', () => {
  const reflector = new Reflector();

  it('should set default empty options metadata when called without arguments', () => {
    class TestClass {
      @Idempotent()
      handler() {}
    }

    const metadata = reflector.get(IDEMPOTENT_METADATA, TestClass.prototype.handler);
    expect(metadata).toEqual({});
  });

  it('should set provided options metadata', () => {
    const options = { ttl: 30, keyPrefix: 'custom:' };

    class TestClass {
      @Idempotent(options)
      handler() {}
    }

    const metadata = reflector.get(IDEMPOTENT_METADATA, TestClass.prototype.handler);
    expect(metadata).toEqual(options);
  });
});
