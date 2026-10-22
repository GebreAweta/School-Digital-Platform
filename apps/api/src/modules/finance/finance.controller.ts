import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Query,
  UseGuards,
  ParseUUIDPipe,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { FinanceService } from './finance.service';
import {
  CreateFeeScheduleDto,
  GenerateMonthlyInvoicesDto,
  RecordCashPaymentDto,
  InitiateTelebirrPaymentDto,
} from './dtos';
import { TenantAuthGuard } from '../../common/guards/tenant-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { RoleType } from '@edunexus/shared';
import { AuthenticatedUser } from '../../common/interfaces/authenticated-user.interface';

@ApiTags('Finance & Payments')
@ApiBearerAuth('JWT-auth')
@UseGuards(TenantAuthGuard, RolesGuard)
@Controller('finance')
export class FinanceController {
  constructor(private readonly financeService: FinanceService) {}

  @Post('fee-schedules')
  @Roles(RoleType.SUPER_ADMIN, RoleType.SCHOOL_ADMIN, RoleType.ACCOUNTANT)
  @ApiOperation({ summary: 'Configure a tuition or school fee schedule' })
  @ApiResponse({ status: 201, description: 'Fee schedule created' })
  async createFeeSchedule(
    @Body() dto: CreateFeeScheduleDto,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.financeService.createFeeSchedule(dto, {
      userId: user.userId,
      schoolId: user.schoolId,
      roles: user.roles,
    });
  }

  @Get('fee-schedules')
  @Roles(RoleType.SUPER_ADMIN, RoleType.SCHOOL_ADMIN, RoleType.ACCOUNTANT, RoleType.PRINCIPAL)
  @ApiOperation({ summary: 'List fee schedules for academic years' })
  async getFeeSchedules(
    @Query('academicYearId') academicYearId: string,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.financeService.getFeeSchedules(
      {
        userId: user.userId,
        schoolId: user.schoolId,
        roles: user.roles,
      },
      academicYearId,
    );
  }

  @Post('invoices/generate-monthly')
  @Roles(RoleType.SUPER_ADMIN, RoleType.SCHOOL_ADMIN, RoleType.ACCOUNTANT)
  @ApiOperation({ summary: 'Bulk generate monthly tuition invoices for enrolled students' })
  @ApiResponse({ status: 201, description: 'Invoices generated' })
  async generateMonthlyInvoices(
    @Body() dto: GenerateMonthlyInvoicesDto,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.financeService.generateMonthlyInvoices(dto, {
      userId: user.userId,
      schoolId: user.schoolId,
      roles: user.roles,
    });
  }

  @Post('payments/cash')
  @Roles(RoleType.SUPER_ADMIN, RoleType.SCHOOL_ADMIN, RoleType.ACCOUNTANT)
  @ApiOperation({ summary: 'Record in-person cash payment at bursar with official receipt' })
  @ApiResponse({ status: 200, description: 'Payment recorded and receipt generated' })
  async recordCashPayment(
    @Body() dto: RecordCashPaymentDto,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.financeService.recordCashPayment(dto, {
      userId: user.userId,
      schoolId: user.schoolId,
      roles: user.roles,
    });
  }

  @Post('payments/telebirr/initiate')
  @Roles(RoleType.PARENT, RoleType.ACCOUNTANT, RoleType.SCHOOL_ADMIN)
  @ApiOperation({ summary: 'Initiate online Telebirr SuperApp/USSD payment order' })
  async initiateTelebirrPayment(
    @Body() dto: InitiateTelebirrPaymentDto,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.financeService.initiateTelebirrPayment(dto, {
      userId: user.userId,
      schoolId: user.schoolId,
      roles: user.roles,
    });
  }

  @Get('invoices/students/:id')
  @Roles(RoleType.SUPER_ADMIN, RoleType.SCHOOL_ADMIN, RoleType.ACCOUNTANT, RoleType.PARENT)
  @ApiOperation({ summary: 'Get all billing invoices and payment receipts for a student' })
  async getStudentInvoices(
    @Param('id', ParseUUIDPipe) studentId: string,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.financeService.getStudentInvoices(studentId, {
      userId: user.userId,
      schoolId: user.schoolId,
      roles: user.roles,
    });
  }
}
