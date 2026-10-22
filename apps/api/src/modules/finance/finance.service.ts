import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  BadRequestException,
  ConflictException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AuditService } from '../audit/audit.service';
import { RoleType } from '@edunexus/shared';
import { Prisma, PaymentMethod, InvoiceStatus, EnrollmentStatus } from '@edunexus/database';
import {
  CreateFeeScheduleDto,
  GenerateMonthlyInvoicesDto,
  RecordCashPaymentDto,
  InitiateTelebirrPaymentDto,
} from './dtos';

export interface CallerContext {
  userId: string;
  schoolId?: string;
  roles: RoleType[];
}

@Injectable()
export class FinanceService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly auditService: AuditService,
  ) {}

  /**
   * Configures a fee schedule for an academic year.
   */
  async createFeeSchedule(dto: CreateFeeScheduleDto, caller: CallerContext) {
    const isSuperAdmin = caller.roles.includes(RoleType.SUPER_ADMIN);
    const academicYear = await this.prisma.academicYear.findUnique({
      where: { id: dto.academicYearId },
    });

    if (!academicYear) {
      throw new NotFoundException({
        code: 'ACADEMIC_YEAR_NOT_FOUND',
        message: `Academic year ${dto.academicYearId} not found`,
      });
    }

    if (!isSuperAdmin && caller.schoolId && academicYear.schoolId !== caller.schoolId) {
      throw new ForbiddenException({
        code: 'CROSS_TENANT_ACCESS',
        message: 'Academic year does not belong to caller school tenant',
      });
    }

    const schedule = await this.prisma.feeSchedule.create({
      data: {
        schoolId: academicYear.schoolId,
        academicYearId: dto.academicYearId,
        name: dto.name.trim(),
        amount: new Prisma.Decimal(dto.amount),
        frequency: dto.frequency || 'MONTHLY',
      },
    });

    await this.auditService.log({
      schoolId: academicYear.schoolId,
      actorId: caller.userId,
      action: 'FINANCE.FEE_SCHEDULE_CREATED',
      resource: 'FeeSchedule',
      resourceId: schedule.id,
      metadata: { name: dto.name, amount: dto.amount },
    });

    return schedule;
  }

  /**
   * Lists fee schedules configured for the school.
   */
  async getFeeSchedules(caller: CallerContext, academicYearId?: string) {
    const isSuperAdmin = caller.roles.includes(RoleType.SUPER_ADMIN);
    const schoolId = caller.schoolId;

    return this.prisma.feeSchedule.findMany({
      where: {
        ...(schoolId && !isSuperAdmin ? { schoolId } : {}),
        ...(academicYearId ? { academicYearId } : {}),
      },
      include: {
        academicYear: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  /**
   * Bulk generates monthly tuition invoices for all enrolled students in the academic year.
   */
  async generateMonthlyInvoices(dto: GenerateMonthlyInvoicesDto, caller: CallerContext) {
    const isSuperAdmin = caller.roles.includes(RoleType.SUPER_ADMIN);
    const feeSchedule = await this.prisma.feeSchedule.findUnique({
      where: { id: dto.feeScheduleId },
      include: { academicYear: true },
    });

    if (!feeSchedule) {
      throw new NotFoundException({
        code: 'FEE_SCHEDULE_NOT_FOUND',
        message: `Fee schedule ${dto.feeScheduleId} not found`,
      });
    }

    if (!isSuperAdmin && caller.schoolId && feeSchedule.schoolId !== caller.schoolId) {
      throw new ForbiddenException({
        code: 'CROSS_TENANT_ACCESS',
        message: 'Fee schedule does not belong to caller school',
      });
    }

    // Find all actively enrolled students in this academic year
    const enrollments = await this.prisma.enrollment.findMany({
      where: {
        academicYearId: dto.academicYearId,
        status: EnrollmentStatus.ENROLLED,
      },
      include: {
        student: true,
      },
    });

    if (enrollments.length === 0) {
      return {
        success: true,
        generatedCount: 0,
        message: 'No active enrollments found for this academic cycle',
      };
    }

    const dueDateObj = new Date(dto.dueDate);
    let count = 0;

    for (const enrollment of enrollments) {
      const studentId = enrollment.studentId;
      const invoiceNumber = `INV-${feeSchedule.academicYear.ethiopianYear}-${dto.ethiopianMonth}-${enrollment.student.admissionNumber.replace(/\//g, '')}`;

      // Check if invoice already exists
      const existing = await this.prisma.invoice.findUnique({
        where: { invoiceNumber },
      });

      if (!existing) {
        await this.prisma.invoice.create({
          data: {
            invoiceNumber,
            studentId,
            totalAmount: feeSchedule.amount,
            paidAmount: new Prisma.Decimal(0),
            status: InvoiceStatus.PENDING,
            dueDate: dueDateObj,
            ethiopianMonth: dto.ethiopianMonth,
            items: {
              create: [
                {
                  feeScheduleId: feeSchedule.id,
                  description: `${feeSchedule.name} (Month ${dto.ethiopianMonth})`,
                  amount: feeSchedule.amount,
                },
              ],
            },
          },
        });
        count++;
      }
    }

    await this.auditService.log({
      schoolId: feeSchedule.schoolId,
      actorId: caller.userId,
      action: 'FINANCE.INVOICES_GENERATED',
      resource: 'Invoice',
      metadata: {
        academicYearId: dto.academicYearId,
        ethiopianMonth: dto.ethiopianMonth,
        generatedCount: count,
      },
    });

    return {
      success: true,
      generatedCount: count,
      ethiopianMonth: dto.ethiopianMonth,
    };
  }

  /**
   * Records an in-person cash payment at the school bursar office with receipt generation.
   */
  async recordCashPayment(dto: RecordCashPaymentDto, caller: CallerContext) {
    const invoice = await this.prisma.invoice.findUnique({
      where: { id: dto.invoiceId },
      include: {
        student: {
          include: { user: true },
        },
      },
    });

    if (!invoice) {
      throw new NotFoundException({
        code: 'INVOICE_NOT_FOUND',
        message: `Invoice ${dto.invoiceId} not found`,
      });
    }

    const isSuperAdmin = caller.roles.includes(RoleType.SUPER_ADMIN);
    if (!isSuperAdmin && caller.schoolId && invoice.student.user.schoolId !== caller.schoolId) {
      throw new ForbiddenException({
        code: 'CROSS_TENANT_ACCESS',
        message: 'Invoice does not belong to caller school tenant',
      });
    }

    const currentTotal = Number(invoice.totalAmount);
    const currentPaid = Number(invoice.paidAmount);
    const remaining = currentTotal - currentPaid;

    if (dto.amount <= 0) {
      throw new BadRequestException({
        code: 'INVALID_AMOUNT',
        message: 'Payment amount must be greater than zero',
      });
    }

    if (dto.amount > remaining) {
      throw new BadRequestException({
        code: 'AMOUNT_EXCEEDS_REMAINING',
        message: `Payment amount of ${dto.amount} ETB exceeds remaining balance of ${remaining} ETB`,
      });
    }

    const receiptNumber = `RCP-${Date.now().toString(36).toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`;

    const newPaidAmount = new Prisma.Decimal(currentPaid + dto.amount);
    const newStatus = Number(newPaidAmount) >= currentTotal ? InvoiceStatus.PAID : InvoiceStatus.PARTIALLY_PAID;

    const [payment, updatedInvoice] = await this.prisma.$transaction([
      this.prisma.payment.create({
        data: {
          receiptNumber,
          invoiceId: dto.invoiceId,
          amount: new Prisma.Decimal(dto.amount),
          method: PaymentMethod.CASH,
          receivedByUserId: caller.userId,
          notes: dto.notes,
        },
      }),
      this.prisma.invoice.update({
        where: { id: dto.invoiceId },
        data: {
          paidAmount: newPaidAmount,
          status: newStatus,
        },
      }),
    ]);

    await this.auditService.log({
      schoolId: invoice.student.user.schoolId,
      actorId: caller.userId,
      action: 'FINANCE.CASH_PAYMENT_COLLECTED',
      resource: 'Payment',
      resourceId: payment.id,
      metadata: {
        receiptNumber,
        invoiceNumber: invoice.invoiceNumber,
        amount: dto.amount,
        status: newStatus,
      },
    });

    return {
      receiptNumber: payment.receiptNumber,
      amount: Number(payment.amount),
      paidAt: payment.paidAt,
      invoiceStatus: updatedInvoice.status,
      remainingBalance: currentTotal - Number(updatedInvoice.paidAmount),
    };
  }

  /**
   * Initiates an online Telebirr SuperApp / USSD payment order.
   */
  async initiateTelebirrPayment(dto: InitiateTelebirrPaymentDto, caller: CallerContext) {
    const invoice = await this.prisma.invoice.findUnique({
      where: { id: dto.invoiceId },
      include: {
        student: {
          include: { user: true },
        },
      },
    });

    if (!invoice) {
      throw new NotFoundException({
        code: 'INVOICE_NOT_FOUND',
        message: `Invoice ${dto.invoiceId} not found`,
      });
    }

    const isSuperAdmin = caller.roles.includes(RoleType.SUPER_ADMIN);
    if (!isSuperAdmin && caller.schoolId && invoice.student.user.schoolId !== caller.schoolId) {
      throw new ForbiddenException({
        code: 'CROSS_TENANT_ACCESS',
        message: 'Invoice does not belong to caller school tenant',
      });
    }

    const remaining = Number(invoice.totalAmount) - Number(invoice.paidAmount);
    if (remaining <= 0) {
      throw new BadRequestException({
        code: 'INVOICE_ALREADY_SETTLED',
        message: 'This invoice has already been fully paid',
      });
    }

    const telebirrOrderNo = `TB-${Date.now()}`;
    const mockPaymentUrl = `https://telebirr.et/pay?orderNo=${telebirrOrderNo}&amount=${remaining}&merchant=EduNexus`;

    return {
      invoiceId: invoice.id,
      invoiceNumber: invoice.invoiceNumber,
      orderNumber: telebirrOrderNo,
      amount: remaining,
      currency: 'ETB',
      paymentUrl: mockPaymentUrl,
      expiresInMinutes: 30,
    };
  }

  /**
   * Retrieves invoices for a student.
   */
  async getStudentInvoices(studentId: string, caller: CallerContext) {
    const student = await this.prisma.studentProfile.findUnique({
      where: { id: studentId },
      include: { user: true },
    });

    if (!student) {
      throw new NotFoundException({
        code: 'STUDENT_NOT_FOUND',
        message: `Student ${studentId} not found`,
      });
    }

    const isSuperAdmin = caller.roles.includes(RoleType.SUPER_ADMIN);
    if (!isSuperAdmin && caller.schoolId && student.user.schoolId !== caller.schoolId) {
      throw new ForbiddenException({
        code: 'CROSS_TENANT_ACCESS',
        message: 'Student does not belong to caller school tenant',
      });
    }

    return this.prisma.invoice.findMany({
      where: { studentId },
      include: {
        items: true,
        payments: {
          orderBy: { paidAt: 'desc' },
        },
      },
      orderBy: {
        dueDate: 'desc',
      },
    });
  }
}
