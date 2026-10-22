import { describe, it, expect, vi } from 'vitest';
import { GlobalExceptionFilter } from '../src/common/filters/global-exception.filter';
import { ArgumentsHost, BadRequestException, ForbiddenException, HttpStatus } from '@nestjs/common';

describe('GlobalExceptionFilter', () => {
  const filter = new GlobalExceptionFilter();

  const createMockArgumentsHost = (reqHeaders: Record<string, string> = {}) => {
    let statusCode = 200;
    let jsonResponse: any = null;
    const responseHeaders: Record<string, string> = {};

    const req: any = {
      method: 'POST',
      url: '/api/v1/enrollments',
      headers: reqHeaders,
    };

    const res: any = {
      status: vi.fn((code: number) => {
        statusCode = code;
        return res;
      }),
      json: vi.fn((payload: any) => {
        jsonResponse = payload;
        return res;
      }),
      setHeader: vi.fn((key: string, value: string) => {
        responseHeaders[key.toLowerCase()] = value;
      }),
    };

    const host: Partial<ArgumentsHost> = {
      switchToHttp: () => ({
        getRequest: () => req,
        getResponse: () => res,
        getNext: () => ({}) as any,
      } as any),
    };

    return {
      host: host as ArgumentsHost,
      req,
      res,
      responseHeaders,
      getStatusCode: () => statusCode,
      getJsonResponse: () => jsonResponse,
    };
  };

  it('should transform standard HttpException into canonical error envelope', () => {
    const { host, getStatusCode, getJsonResponse, responseHeaders } =
      createMockArgumentsHost({ 'x-request-id': 'req-err-1' });

    const exception = new ForbiddenException('Role not allowed to perform this operation');
    filter.catch(exception, host);

    expect(getStatusCode()).toBe(HttpStatus.FORBIDDEN);
    const json = getJsonResponse();
    expect(json.success).toBe(false);
    expect(json.data).toBeNull();
    expect(json.error.code).toBe('ROLE_UNAUTHORIZED');
    expect(json.error.message).toBe('Role not allowed to perform this operation');
    expect(json.meta.requestId).toBe('req-err-1');
    expect(json.meta.timestamp).toBeDefined();
    expect(responseHeaders['x-request-id']).toBe('req-err-1');
  });

  it('should handle ValidationPipe class-validator array errors properly', () => {
    const { host, getStatusCode, getJsonResponse } = createMockArgumentsHost();

    const exception = new BadRequestException({
      statusCode: 400,
      message: ['email must be an email', 'password is too short'],
      error: 'Bad Request',
    });

    filter.catch(exception, host);

    expect(getStatusCode()).toBe(HttpStatus.BAD_REQUEST);
    const json = getJsonResponse();
    expect(json.success).toBe(false);
    expect(json.error.code).toBe('VALIDATION_FAILED');
    expect(json.error.message).toBe('Input payload failed DTO validation rules');
    expect(Array.isArray(json.error.details)).toBe(true);
    expect(json.error.details).toHaveLength(2);
    expect(json.error.details[0].field).toBe('email');
    expect(json.error.details[1].field).toBe('password');
  });

  it('should handle unhandled runtime errors safely with 500 status code', () => {
    const { host, getStatusCode, getJsonResponse } = createMockArgumentsHost();

    const exception = new Error('Database connection unexpectedly dropped');
    filter.catch(exception, host);

    expect(getStatusCode()).toBe(HttpStatus.INTERNAL_SERVER_ERROR);
    const json = getJsonResponse();
    expect(json.success).toBe(false);
    expect(json.error.code).toBe('INTERNAL_SERVER_ERROR');
    expect(json.meta.requestId).toBeDefined();
  });
});
