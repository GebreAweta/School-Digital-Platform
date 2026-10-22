import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AuditService } from '../audit/audit.service';
import { IssueCertificateDto } from './dtos/documents.dto';
import { CertificateType, Prisma } from '@edunexus/database';
import * as crypto from 'crypto';

@Injectable()
export class DocumentsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly auditService: AuditService,
  ) {}

  async issueCertificate(
    schoolId: string,
    dto: IssueCertificateDto,
    actorId: string,
  ) {
    const student = await this.prisma.studentProfile.findFirst({
      where: { id: dto.studentId },
      include: {
        user: true,
      },
    });

    if (!student || student.user.schoolId !== schoolId) {
      throw new NotFoundException('Student not found in this school tenant.');
    }

    const randomSuffix = crypto.randomBytes(3).toString('hex').toUpperCase();
    const prefix = dto.certificateType === CertificateType.STUDENT_ID ? 'ID' : 'CERT';
    const year = new Date().getFullYear();
    const certificateNo = `${prefix}-${year}-${student.admissionNumber.replace(/[^a-zA-Z0-9]/g, '')}-${randomSuffix}`;

    const seed = `${schoolId}:${student.id}:${certificateNo}:${Date.now()}`;
    const hash = crypto.createHash('sha256').update(seed).digest('hex').toUpperCase();
    const verificationCode = `${hash.slice(0, 4)}-${hash.slice(4, 8)}-${hash.slice(8, 12)}-${hash.slice(12, 16)}`;

    const cert = await this.prisma.studentCertificate.create({
      data: {
        schoolId,
        studentId: student.id,
        certificateType: dto.certificateType,
        certificateNo,
        title: dto.title,
        description: dto.description,
        verificationCode,
        issuedByUserId: actorId,
        metadata: dto.metadata ? (dto.metadata as Prisma.InputJsonValue) : Prisma.JsonNull,
      },
      include: {
        student: {
          select: {
            id: true,
            admissionNumber: true,
            firstName: true,
            fatherName: true,
            grandfatherName: true,
            firstNameAmharic: true,
            fatherNameAmharic: true,
          },
        },
        school: {
          select: {
            id: true,
            name: true,
            nameAmharic: true,
            code: true,
          },
        },
      },
    });

    await this.auditService.log({
      schoolId,
      actorId,
      action: 'DOCUMENT.CERTIFICATE_ISSUED',
      resource: 'StudentCertificate',
      resourceId: cert.id,
      metadata: {
        certificateNo: cert.certificateNo,
        type: cert.certificateType,
        studentAdmission: student.admissionNumber,
      },
    });

    return cert;
  }

  async verifyCertificate(verificationCode: string) {
    const cert = await this.prisma.studentCertificate.findUnique({
      where: { verificationCode: verificationCode.trim().toUpperCase() },
      include: {
        student: {
          select: {
            id: true,
            admissionNumber: true,
            firstName: true,
            fatherName: true,
            grandfatherName: true,
            firstNameAmharic: true,
            fatherNameAmharic: true,
            grandfatherNameAmharic: true,
          },
        },
        school: {
          select: {
            id: true,
            name: true,
            nameAmharic: true,
            code: true,
            region: true,
          },
        },
      },
    });

    if (!cert) {
      throw new NotFoundException(
        'Invalid or unrecognized certificate verification code. This document could not be authenticated.',
      );
    }

    return {
      isValid: true,
      certificateNo: cert.certificateNo,
      certificateType: cert.certificateType,
      title: cert.title,
      description: cert.description,
      issuedAt: cert.issuedAt,
      school: cert.school,
      student: cert.student,
      metadata: cert.metadata,
    };
  }

  async getStudentCertificates(schoolId: string, studentId: string) {
    const student = await this.prisma.studentProfile.findFirst({
      where: { id: studentId },
      include: { user: true },
    });

    if (!student || student.user.schoolId !== schoolId) {
      throw new NotFoundException('Student not found in this school.');
    }

    return this.prisma.studentCertificate.findMany({
      where: { studentId },
      orderBy: { issuedAt: 'desc' },
      include: {
        school: {
          select: {
            name: true,
            nameAmharic: true,
          },
        },
      },
    });
  }
}
