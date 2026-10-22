import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  UseGuards,
  ParseUUIDPipe,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { DocumentsService } from './documents.service';
import { IssueCertificateDto } from './dtos';
import { TenantAuthGuard } from '../../common/guards/tenant-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { RoleType } from '@edunexus/shared';
import { AuthenticatedUser } from '../../common/interfaces/authenticated-user.interface';

@ApiTags('Documents & Certificates')
@Controller('documents')
export class DocumentsController {
  constructor(private readonly documentsService: DocumentsService) {}

  @Get('verify/:code')
  @ApiOperation({
    summary: 'Public anti-tamper verification of student certificates and ID credentials',
  })
  @ApiResponse({ status: 200, description: 'Certificate authenticity record' })
  @ApiResponse({ status: 404, description: 'Invalid or fraudulent verification code' })
  async verifyCertificate(@Param('code') code: string) {
    return this.documentsService.verifyCertificate(code);
  }

  @Post('certificates/issue')
  @ApiBearerAuth('JWT-auth')
  @UseGuards(TenantAuthGuard, RolesGuard)
  @Roles(
    RoleType.SUPER_ADMIN,
    RoleType.SCHOOL_ADMIN,
    RoleType.PRINCIPAL,
    RoleType.VICE_PRINCIPAL,
    RoleType.ACADEMIC_COORDINATOR,
  )
  @ApiOperation({ summary: 'Issue an official tamper-evident digital certificate or ID card' })
  @ApiResponse({ status: 201, description: 'Certificate issued with verification code' })
  async issueCertificate(
    @Body() dto: IssueCertificateDto,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.documentsService.issueCertificate(
      user.schoolId!,
      dto,
      user.userId,
    );
  }

  @Get('students/:studentId/certificates')
  @ApiBearerAuth('JWT-auth')
  @UseGuards(TenantAuthGuard, RolesGuard)
  @ApiOperation({ summary: 'List certificates and ID documents issued to a student' })
  @ApiResponse({ status: 200, description: 'Student certificates' })
  async getStudentCertificates(
    @Param('studentId', ParseUUIDPipe) studentId: string,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.documentsService.getStudentCertificates(user.schoolId!, studentId);
  }
}
