import { describe, it, expect } from 'vitest';
import { of } from 'rxjs';
import { RequestIdInterceptor, REQUEST_ID_HEADER } from '../src/common/interceptors/request-id.interceptor';
import { ExecutionContext, CallHandler } from '@nestjs/common';

describe('RequestIdInterceptor', () => {
  const interceptor = new RequestIdInterceptor();

  const createMockContext = (headers: Record<string, string> = {}) => {
    const req: any = { headers };
    const resHeaders: Record<string, string> = {};
    const res: any = {
      setHeader: (name: string, value: string) => {
        resHeaders[name.toLowerCase()] = value;
      },
    };

    const context: Partial<ExecutionContext> = {
      switchToHttp: () => ({
        getRequest: () => req,
        getResponse: () => res,
        getNext: () => ({}),
      } as any),
    };

    const next: CallHandler = {
      handle: () => of('test-response'),
    };

    return { context: context as ExecutionContext, next, req, res, resHeaders };
  };

  it('should generate a new req-UUID when X-Request-Id is missing', async () => {
    const { context, next, req, resHeaders } = createMockContext();

    await new Promise((resolve) => {
      interceptor.intercept(context, next).subscribe({
        next: (val) => {
          expect(val).toBe('test-response');
          resolve(val);
        },
      });
    });

    const generatedId = req.headers[REQUEST_ID_HEADER];
    expect(generatedId).toBeDefined();
    expect(generatedId).toMatch(/^req-[a-f0-9-]+$/);
    expect(resHeaders['x-request-id']).toBe(generatedId);
  });

  it('should preserve existing X-Request-Id if provided in request headers', async () => {
    const existingId = 'req-custom-client-id-123';
    const { context, next, req, resHeaders } = createMockContext({
      'x-request-id': existingId,
    });

    await new Promise((resolve) => {
      interceptor.intercept(context, next).subscribe({
        next: (val) => {
          expect(val).toBe('test-response');
          resolve(val);
        },
      });
    });

    expect(req.headers[REQUEST_ID_HEADER]).toBe(existingId);
    expect(resHeaders['x-request-id']).toBe(existingId);
  });
});
