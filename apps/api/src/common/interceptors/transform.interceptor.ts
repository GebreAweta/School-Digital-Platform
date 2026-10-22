import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  StreamableFile,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Request } from 'express';
import { REQUEST_ID_HEADER } from './request-id.interceptor';

export interface StandardApiResponse<T = any> {
  success: boolean;
  data: T | null;
  error: null;
  meta: Record<string, any>;
}

/**
 * Wraps successful controller responses into the standard EduNexus API response envelope:
 * {
 *   success: true,
 *   data: <payload>,
 *   error: null,
 *   meta: { requestId, ...paginationMeta }
 * }
 */
@Injectable()
export class TransformInterceptor<T>
  implements NestInterceptor<T, StandardApiResponse<T> | any>
{
  intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<StandardApiResponse<T> | any> {
    const http = context.switchToHttp();
    const req = http.getRequest<Request>();

    // Pass through liveness/readiness probes and swagger docs unchanged
    const path = req?.url || '';
    if (
      path.startsWith('/health') ||
      path.startsWith('/ready') ||
      path.startsWith('/docs')
    ) {
      return next.handle();
    }

    const requestId =
      (req as any)?.requestId ||
      req?.headers?.[REQUEST_ID_HEADER] ||
      req?.headers?.['x-request-id'] ||
      undefined;

    return next.handle().pipe(
      map((data) => {
        // Allow binary streams and buffers to stream through untouched
        if (
          data instanceof StreamableFile ||
          (data && typeof data.pipe === 'function') ||
          Buffer.isBuffer(data)
        ) {
          return data;
        }

        // If response is already wrapped in the standard envelope format
        if (
          data &&
          typeof data === 'object' &&
          'success' in data &&
          'data' in data &&
          'meta' in data
        ) {
          return {
            ...data,
            meta: {
              ...data.meta,
              requestId: data.meta?.requestId || requestId,
            },
          };
        }

        // If data contains paginated shape: { data: [...], meta: { page, limit, total, totalPages } }
        if (
          data &&
          typeof data === 'object' &&
          'data' in data &&
          'meta' in data &&
          !('success' in data)
        ) {
          return {
            success: true,
            data: data.data,
            error: null,
            meta: {
              ...data.meta,
              requestId,
            },
          };
        }

        // Standard single or collection payload
        return {
          success: true,
          data: data ?? null,
          error: null,
          meta: {
            requestId,
          },
        };
      }),
    );
  }
}
