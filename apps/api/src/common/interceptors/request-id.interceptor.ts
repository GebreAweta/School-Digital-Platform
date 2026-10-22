import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { v4 as uuidv4 } from 'uuid';
import { Request, Response } from 'express';

export const REQUEST_ID_HEADER = 'x-request-id';

/**
 * Attaches a unique X-Request-Id UUID header to every incoming HTTP request and
 * echoes it back in the response headers conforming to docs/API-SPEC.md.
 */
@Injectable()
export class RequestIdInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const http = context.switchToHttp();
    const req = http.getRequest<Request>();
    const res = http.getResponse<Response>();

    const rawId = req?.headers?.[REQUEST_ID_HEADER] || req?.headers?.['x-request-id'];
    const requestId =
      typeof rawId === 'string' && rawId.trim().length > 0
        ? rawId.trim()
        : `req-${uuidv4()}`;

    // Tag request object
    if (req) {
      req.headers[REQUEST_ID_HEADER] = requestId;
      (req as any).requestId = requestId;
    }

    // Set response header
    if (res && typeof res.setHeader === 'function') {
      res.setHeader('X-Request-Id', requestId);
    }

    return next.handle();
  }
}
