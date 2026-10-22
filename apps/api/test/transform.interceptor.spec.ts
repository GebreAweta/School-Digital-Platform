import { describe, it, expect } from 'vitest';
import { of } from 'rxjs';
import { TransformInterceptor } from '../src/common/interceptors/transform.interceptor';
import { ExecutionContext, CallHandler } from '@nestjs/common';

describe('TransformInterceptor', () => {
  const interceptor = new TransformInterceptor();

  const createMockContext = (url = '/api/v1/test', requestId = 'req-test-123') => {
    const req: any = {
      url,
      headers: { 'x-request-id': requestId },
      requestId,
    };
    const context: Partial<ExecutionContext> = {
      switchToHttp: () => ({
        getRequest: () => req,
        getResponse: () => ({}) as any,
        getNext: () => ({}) as any,
      } as any),
    };

    return { context: context as ExecutionContext, req };
  };

  it('should wrap standard raw data in the canonical envelope', async () => {
    const { context } = createMockContext('/api/v1/users', 'req-abc-123');
    const next: CallHandler = {
      handle: () => of({ id: 1, name: 'Abebe Kebede' }),
    };

    const result = await new Promise((resolve) => {
      interceptor.intercept(context, next).subscribe({
        next: (val) => resolve(val),
      });
    });

    expect(result).toEqual({
      success: true,
      data: { id: 1, name: 'Abebe Kebede' },
      error: null,
      meta: {
        requestId: 'req-abc-123',
      },
    });
  });

  it('should wrap paginated object maintaining meta pagination and requestId', async () => {
    const { context } = createMockContext('/api/v1/students', 'req-page-456');
    const next: CallHandler = {
      handle: () =>
        of({
          data: [{ id: 'stu-1' }, { id: 'stu-2' }],
          meta: {
            page: 1,
            limit: 20,
            total: 2,
            totalPages: 1,
          },
        }),
    };

    const result = await new Promise((resolve) => {
      interceptor.intercept(context, next).subscribe({
        next: (val) => resolve(val),
      });
    });

    expect(result).toEqual({
      success: true,
      data: [{ id: 'stu-1' }, { id: 'stu-2' }],
      error: null,
      meta: {
        page: 1,
        limit: 20,
        total: 2,
        totalPages: 1,
        requestId: 'req-page-456',
      },
    });
  });

  it('should bypass wrapping for /health and /ready probes', async () => {
    const { context } = createMockContext('/health', 'req-probe-123');
    const healthPayload = { status: 'ok', uptime: 100 };
    const next: CallHandler = {
      handle: () => of(healthPayload),
    };

    const result = await new Promise((resolve) => {
      interceptor.intercept(context, next).subscribe({
        next: (val) => resolve(val),
      });
    });

    expect(result).toEqual(healthPayload);
  });
});
