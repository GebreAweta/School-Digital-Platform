import { PrismaClient, Prisma } from '@prisma/client';

export * from '@prisma/client';
export { PrismaClient, Prisma };

/**
 * Tenant context payload extracted from authenticated requests.
 * Used for multi-tenant row-level security and scoping queries.
 */
export interface TenantContext {
  schoolId: string;
  userId?: string;
  role?: string;
}

/**
 * Audit log entry parameters for recording domain audit events.
 */
export interface AuditLogParams {
  schoolId?: string;
  actorId?: string;
  action: string;
  resource: string;
  resourceId?: string;
  ipAddress?: string;
  userAgent?: string;
  metadata?: Prisma.InputJsonValue;
}

/**
 * Global singleton reference for PrismaClient in development environments
 * to prevent exhausting PostgreSQL connection pools during hot reloads.
 */
declare global {
  // eslint-disable-next-line no-var
  var __prismaClient: PrismaClient | undefined;
}

export function createPrismaClient(): PrismaClient {
  return new PrismaClient({
    log:
      process.env.NODE_ENV === 'development'
        ? ['query', 'info', 'warn', 'error']
        : ['warn', 'error'],
  });
}

export const prisma = global.__prismaClient ?? createPrismaClient();

if (process.env.NODE_ENV !== 'production') {
  global.__prismaClient = prisma;
}

export default prisma;
