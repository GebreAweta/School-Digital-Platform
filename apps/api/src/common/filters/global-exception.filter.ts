import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { REQUEST_ID_HEADER } from '../interceptors/request-id.interceptor';

export interface StandardErrorResponse {
  success: false;
  data: null;
  error: {
    code: string;
    message: string;
    details: any;
  };
  meta: {
    requestId: string;
    timestamp: string;
  };
}

/**
 * Maps standard HTTP status codes to EduNexus canonical API error codes
 * specified in docs/API-SPEC.md Section 3.
 */
function getDefaultErrorCode(status: number): string {
  switch (status) {
    case HttpStatus.BAD_REQUEST:
      return 'VALIDATION_FAILED';
    case HttpStatus.UNAUTHORIZED:
      return 'INVALID_CREDENTIALS';
    case HttpStatus.FORBIDDEN:
      return 'ROLE_UNAUTHORIZED';
    case HttpStatus.NOT_FOUND:
      return 'RESOURCE_NOT_FOUND';
    case HttpStatus.CONFLICT:
      return 'TIMETABLE_CONFLICT';
    case HttpStatus.UNPROCESSABLE_ENTITY:
      return 'BUSINESS_RULE_VIOLATION';
    case HttpStatus.TOO_MANY_REQUESTS:
      return 'RATE_LIMIT_EXCEEDED';
    default:
      return 'INTERNAL_SERVER_ERROR';
  }
}

/**
 * Global exception filter transforming all HTTP and unexpected runtime exceptions
 * into the canonical EduNexus error response envelope.
 */
@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(GlobalExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    // Retrieve or generate request ID
    const requestId =
      (request as any)?.requestId ||
      (request?.headers?.[REQUEST_ID_HEADER] as string) ||
      (request?.headers?.['x-request-id'] as string) ||
      `req-${uuidv4()}`;

    // Ensure X-Request-Id header is echoed back on response
    if (response && typeof response.setHeader === 'function') {
      response.setHeader('X-Request-Id', requestId);
    }

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let code = 'INTERNAL_SERVER_ERROR';
    let message = 'An unexpected internal server error occurred.';
    let details: any = null;

    if (exception instanceof HttpException) {
      status = exception.getStatus();
      const exceptionResponse = exception.getResponse();

      if (typeof exceptionResponse === 'string') {
        message = exceptionResponse;
        code = getDefaultErrorCode(status);
      } else if (typeof exceptionResponse === 'object' && exceptionResponse !== null) {
        const responseObj = exceptionResponse as Record<string, any>;

        // Custom domain code or default code
        code = responseObj.code || getDefaultErrorCode(status);

        // ValidationPipe formatting: class-validator returns { message: string[], error: string }
        if (Array.isArray(responseObj.message)) {
          code = 'VALIDATION_FAILED';
          message = 'Input payload failed DTO validation rules';
          details = responseObj.message.map((issue: string) => {
            // Check if string contains field hints e.g. "email must be an email"
            const firstSpace = issue.indexOf(' ');
            const field = firstSpace > 0 ? issue.substring(0, firstSpace) : undefined;
            return {
              field,
              issue,
            };
          });
        } else {
          message = responseObj.message || exception.message || 'Request failed';
          details = responseObj.details ?? null;
        }
      }
    } else {
      // Unhandled runtime or system exceptions (Never leak internal stack trace in production)
      const err = exception as Error;
      this.logger.error(
        `Unhandled Exception [RequestId: ${requestId}] [${request?.method} ${request?.url}]: ${err?.message}`,
        err?.stack,
      );

      status = HttpStatus.INTERNAL_SERVER_ERROR;
      code = 'INTERNAL_SERVER_ERROR';
      message = 'An unexpected internal server error occurred.';
      if (process.env.NODE_ENV !== 'production') {
        details = {
          errorMessage: err?.message,
          stack: err?.stack,
        };
      }
    }

    const payload: StandardErrorResponse = {
      success: false,
      data: null,
      error: {
        code,
        message,
        details,
      },
      meta: {
        requestId,
        timestamp: new Date().toISOString(),
      },
    };

    response.status(status).json(payload);
  }
}
