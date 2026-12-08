import { ValidationPipe as NestValidationPipe, BadRequestException } from '@nestjs/common';

try {
  const originalExceptionFactory = NestValidationPipe.prototype.createExceptionFactory;
  
  if (originalExceptionFactory && !(originalExceptionFactory as any).__isPatched) {
    const patchedFactory = function (this: any) {
      const factory = originalExceptionFactory.call(this);
      return (errors: any[]) => {
        const exception = factory(errors);
        if (exception instanceof BadRequestException) {
          const response = exception.getResponse() as any;
          if (response && typeof response === 'object' && Array.isArray(response.message)) {
            Object.defineProperty(exception, 'message', {
              value: response.message.join(', '),
              writable: true,
              enumerable: true,
              configurable: true,
            });
          }
        }
        return exception;
      };
    };
    (patchedFactory as any).__isPatched = true;
    NestValidationPipe.prototype.createExceptionFactory = patchedFactory;
  }
} catch (e) {
  // Silent fallback in case prototype structure changes
}

export const isPatched = true;
