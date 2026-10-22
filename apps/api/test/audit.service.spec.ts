import { describe, it, expect, beforeEach, vi } from 'vitest';
import { AuditService } from '../src/modules/audit/audit.service';
import { PrismaService } from '../src/modules/prisma/prisma.service';

describe('AuditService', () => {
  let auditService: AuditService;
  let prisma: PrismaService;

  beforeEach(() => {
    prisma = {
      auditLog: {
        create: vi.fn(),
      },
    } as unknown as PrismaService;

    auditService = new AuditService(prisma);
  });

  it('should successfully record an audit log with sanitized metadata', async () => {
    (prisma.auditLog.create as any).mockResolvedValue({ id: 'audit-1' });

    await auditService.log({
      schoolId: 'sch-001',
      actorId: 'usr-1',
      action: 'USER.UPDATE',
      resource: 'User',
      resourceId: 'usr-target',
      ipAddress: '192.168.1.1',
      userAgent: 'EduNexusClient',
      metadata: {
        email: 'test@edunexus.et',
        password: 'PlainTextPassword123!',
        passwordHash: '$argon2id$secretHash',
        nested: {
          refreshToken: 'secretRefreshToken',
          mfaSecret: 'JBSWY3DPEHPK3PXP',
          safeField: 'safeValue',
        },
        itemsArray: [{ secretKey: 'topsecret' }, { regular: 'data' }],
      },
    });

    expect(prisma.auditLog.create).toHaveBeenCalledWith({
      data: {
        schoolId: 'sch-001',
        actorId: 'usr-1',
        action: 'USER.UPDATE',
        resource: 'User',
        resourceId: 'usr-target',
        ipAddress: '192.168.1.1',
        userAgent: 'EduNexusClient',
        metadata: {
          email: 'test@edunexus.et',
          password: '[REDACTED]',
          passwordHash: '[REDACTED]',
          nested: {
            refreshToken: '[REDACTED]',
            mfaSecret: '[REDACTED]',
            safeField: 'safeValue',
          },
          itemsArray: [{ secretKey: '[REDACTED]' }, { regular: 'data' }],
        },
      },
    });
  });

  it('should handle metadata null or undefined gracefully', async () => {
    (prisma.auditLog.create as any).mockResolvedValue({ id: 'audit-2' });

    await auditService.log({
      action: 'AUTH.LOGOUT',
      resource: 'Session',
    });

    expect(prisma.auditLog.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          action: 'AUTH.LOGOUT',
          resource: 'Session',
          metadata: null,
        }),
      }),
    );
  });

  it('should catch database errors gracefully without throwing', async () => {
    (prisma.auditLog.create as any).mockRejectedValue(new Error('DB Connection Lost'));

    // Should not throw
    await expect(
      auditService.log({
        action: 'FAILED.ACTION',
        resource: 'Test',
      }),
    ).resolves.not.toThrow();
  });
});
