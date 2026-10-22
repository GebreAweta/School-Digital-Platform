import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
  BadRequestException,
  ForbiddenException,
  NotFoundException,
} from '@nestjs/common';
import { FinanceService } from '../src/modules/finance/finance.service';
import { PrismaService } from '../src/modules/prisma/prisma.service';
import { AuditService } from '../src/modules/audit/audit.service';
import { InvoiceStatus, PaymentMethod, Prisma, EnrollmentStatus } from '@edunexus/database';
import { RoleType } from '@edunexus/shared';

describe('FinanceService', () => {
  let service: FinanceService;
  let prisma: PrismaService;
  let auditService: AuditService;

  const mockCaller = {
    userId: 'usr-accountant-1',
    schoolId: 'sch-001',
    roles: [RoleType.ACCOUNTANT],
  };

  beforeEach(() => {
    prisma = {
      academicYear: {
        findUnique: vi.fn(),
      },
      feeSchedule: {
        create: vi.fn(),
        findUnique: vi.fn(),
        findMany: vi.fn(),
      },
      enrollment: {
        findMany: vi.fn(),
      },
      invoice: {
        create: vi.fn(),
        findUnique: vi.fn(),
        update: vi.fn(),
        findMany: vi.fn(),
      },
      payment: {
        create: vi.fn(),
      },
      studentProfile: {
        findUnique: vi.fn(),
      },
      $transaction: vi.fn(),
    } as unknown as PrismaService;

    auditService = {
      log: vi.fn().mockResolvedValue(undefined),
    } as unknown as AuditService;

    service = new FinanceService(prisma, auditService);
  });

  describe('createFeeSchedule', () => {
    it('should create fee schedule and log audit', async () => {
      (prisma.academicYear.findUnique as any).mockResolvedValue({
        id: 'ay-1',
        schoolId: 'sch-001',
      });
      (prisma.feeSchedule.create as any).mockResolvedValue({
        id: 'sched-1',
        name: 'Grade 11 Tuition',
        amount: new Prisma.Decimal(2500),
      });

      const res = await service.createFeeSchedule(
        { academicYearId: 'ay-1', name: 'Grade 11 Tuition', amount: 2500 },
        mockCaller,
      );

      expect(res.id).toBe('sched-1');
      expect(auditService.log).toHaveBeenCalledWith(
        expect.objectContaining({ action: 'FINANCE.FEE_SCHEDULE_CREATED' }),
      );
    });
  });

  describe('recordCashPayment', () => {
    it('should successfully record cash payment and mark invoice PAID when fully settled', async () => {
      (prisma.invoice.findUnique as any).mockResolvedValue({
        id: 'inv-1',
        invoiceNumber: 'INV-2017-02-001',
        totalAmount: new Prisma.Decimal(2500),
        paidAmount: new Prisma.Decimal(0),
        status: InvoiceStatus.PENDING,
        student: { user: { schoolId: 'sch-001' } },
      });

      (prisma.$transaction as any).mockResolvedValue([
        {
          id: 'pay-1',
          receiptNumber: 'RCP-MOCK-001',
          amount: new Prisma.Decimal(2500),
          paidAt: new Date(),
        },
        {
          id: 'inv-1',
          status: InvoiceStatus.PAID,
          paidAmount: new Prisma.Decimal(2500),
        },
      ]);

      const res = await service.recordCashPayment(
        { invoiceId: 'inv-1', amount: 2500 },
        mockCaller,
      );

      expect(res.receiptNumber).toBe('RCP-MOCK-001');
      expect(res.invoiceStatus).toBe(InvoiceStatus.PAID);
      expect(auditService.log).toHaveBeenCalledWith(
        expect.objectContaining({ action: 'FINANCE.CASH_PAYMENT_COLLECTED' }),
      );
    });

    it('should reject payment if amount exceeds remaining balance', async () => {
      (prisma.invoice.findUnique as any).mockResolvedValue({
        id: 'inv-1',
        totalAmount: new Prisma.Decimal(2500),
        paidAmount: new Prisma.Decimal(2000), // Remaining = 500
        student: { user: { schoolId: 'sch-001' } },
      });

      await expect(
        service.recordCashPayment(
          { invoiceId: 'inv-1', amount: 1000 }, // Exceeds remaining 500
          mockCaller,
        ),
      ).rejects.toThrow(BadRequestException);
    });

    it('should reject non-positive payment amount', async () => {
      (prisma.invoice.findUnique as any).mockResolvedValue({
        id: 'inv-1',
        totalAmount: new Prisma.Decimal(2500),
        paidAmount: new Prisma.Decimal(0),
        student: { user: { schoolId: 'sch-001' } },
      });

      await expect(
        service.recordCashPayment(
          { invoiceId: 'inv-1', amount: 0 },
          mockCaller,
        ),
      ).rejects.toThrow(BadRequestException);
    });
  });

  describe('initiateTelebirrPayment', () => {
    it('should return Telebirr order number and payment URL', async () => {
      (prisma.invoice.findUnique as any).mockResolvedValue({
        id: 'inv-1',
        invoiceNumber: 'INV-2017-02-001',
        totalAmount: new Prisma.Decimal(2500),
        paidAmount: new Prisma.Decimal(500),
        student: { user: { schoolId: 'sch-001' } },
      });

      const res = await service.initiateTelebirrPayment(
        { invoiceId: 'inv-1' },
        mockCaller,
      );

      expect(res.amount).toBe(2000); // 2500 - 500
      expect(res.currency).toBe('ETB');
      expect(res.paymentUrl).toContain('telebirr.et');
    });
  });
});
