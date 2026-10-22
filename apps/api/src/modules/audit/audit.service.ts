import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@edunexus/database';

export interface CreateAuditLogDto {
  schoolId?: string | null;
  actorId?: string | null;
  action: string;
  resource: string;
  resourceId?: string | null;
  ipAddress?: string | null;
  userAgent?: string | null;
  metadata?: Record<string, unknown> | null;
}

@Injectable()
export class AuditService {
  private readonly logger = new Logger(AuditService.name);

  constructor(private readonly prisma: PrismaService) {}

  /**
   * Records an immutable audit log entry.
   * Strips out sensitive fields (passwords, tokens, secrets) before persisting.
   */
  async log(entry: CreateAuditLogDto): Promise<void> {
    try {
      const sanitizedMetadata = this.sanitizeMetadata(entry.metadata);

      await this.prisma.auditLog.create({
        data: {
          schoolId: entry.schoolId ?? undefined,
          actorId: entry.actorId ?? undefined,
          action: entry.action,
          resource: entry.resource,
          resourceId: entry.resourceId ?? undefined,
          ipAddress: entry.ipAddress ?? undefined,
          userAgent: entry.userAgent ?? undefined,
          metadata: sanitizedMetadata as Prisma.InputJsonValue,
        },
      });
    } catch (error) {
      // In audit logging, we log the failure to server stdout to ensure audit failures do not crash the primary flow,
      // but write critical alerts to logs.
      this.logger.error(`Failed to record audit log for action ${entry.action}: ${(error as Error).message}`);
    }
  }

  private sanitizeMetadata(data: Record<string, unknown> | null | undefined): Record<string, unknown> | null {
    if (!data || typeof data !== 'object') return null;

    const sensitiveKeys = ['password', 'passwordHash', 'refreshToken', 'accessToken', 'mfaSecret', 'secret', 'authorization', 'token', 'apikey'];
    const sanitized: Record<string, unknown> = {};

    for (const [key, value] of Object.entries(data)) {
      if (sensitiveKeys.some((k) => key.toLowerCase().includes(k.toLowerCase()))) {
        sanitized[key] = '[REDACTED]';
      } else if (Array.isArray(value)) {
        sanitized[key] = value.map((item) =>
          typeof item === 'object' && item !== null
            ? this.sanitizeMetadata(item as Record<string, unknown>)
            : item,
        );
      } else if (typeof value === 'object' && value !== null) {
        sanitized[key] = this.sanitizeMetadata(value as Record<string, unknown>);
      } else {
        sanitized[key] = value;
      }
    }

    return sanitized;
  }
}
