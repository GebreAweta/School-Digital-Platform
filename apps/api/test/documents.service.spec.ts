import { describe, it, expect, beforeEach, vi } from 'vitest';
import { NotFoundException } from '@nestjs/common';
import { DocumentsService } from '../src/modules/documents/documents.service';
import { CertificateType } from '@edunexus/database';

describe('DocumentsService', () => {
  let service: DocumentsService;
  let mockPrisma: any;
  let mockAudit: any;

  const mockSchoolId = 'school-menelik-001';
  const mockActorId = 'user-admin-001';

  beforeEach(() => {
    mockPrisma = {
      studentProfile: {
        findFirst: vi.fn(),
      },
      studentCertificate: {
        create: vi.fn(),
        findUnique: vi.fn(),
        findMany: vi.fn(),
      },
    };

    mockAudit = {
      log: vi.fn().mockResolvedValue(undefined),
    };

    service = new DocumentsService(mockPrisma, mockAudit);
  });

  describe('issueCertificate', () => {
    it('should reject student from another school tenant', async () => {
      mockPrisma.studentProfile.findFirst.mockResolvedValue(null);

      await expect(
        service.issueCertificate(
          mockSchoolId,
          {
            studentId: 'student-foreign',
            certificateType: CertificateType.COMPLETION,
            title: 'Grade 10 Certificate',
          },
          mockActorId,
        ),
      ).rejects.toThrow(NotFoundException);
    });

    it('should generate certificate number, anti-tamper verification code, and record audit', async () => {
      mockPrisma.studentProfile.findFirst.mockResolvedValue({
        id: 'student-valid',
        admissionNumber: 'ADM/2017/089',
        user: { schoolId: mockSchoolId },
      });

      mockPrisma.studentCertificate.create.mockImplementation(({ data }) =>
        Promise.resolve({
          id: 'cert-1',
          ...data,
          student: {
            id: 'student-valid',
            admissionNumber: 'ADM/2017/089',
            firstName: 'Abebe',
            fatherName: 'Bikila',
          },
          school: {
            id: mockSchoolId,
            name: 'Menelik II Secondary School',
          },
        }),
      );

      const result = await service.issueCertificate(
        mockSchoolId,
        {
          studentId: 'student-valid',
          certificateType: CertificateType.COMPLETION,
          title: 'Grade 10 Completion Certificate',
          metadata: { gpa: 3.9 },
        },
        mockActorId,
      );

      expect(result.id).toBe('cert-1');
      expect(result.certificateNo).toMatch(/^CERT-\d{4}-ADM2017089-[A-Z0-9]{6}$/);
      expect(result.verificationCode).toMatch(/^[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}$/);
      expect(mockAudit.log).toHaveBeenCalledWith(
        expect.objectContaining({
          action: 'DOCUMENT.CERTIFICATE_ISSUED',
        }),
      );
    });
  });

  describe('verifyCertificate', () => {
    it('should return certificate details for a valid code', async () => {
      const mockCert = {
        id: 'cert-1',
        certificateNo: 'CERT-2017-001',
        certificateType: CertificateType.COMPLETION,
        title: 'Completion Certificate',
        verificationCode: 'ABCD-1234-EFGH-5678',
        issuedAt: new Date(),
        student: { firstName: 'Chala', fatherName: 'Kebede' },
        school: { name: 'Menelik II Secondary School' },
      };

      mockPrisma.studentCertificate.findUnique.mockResolvedValue(mockCert);

      const result = await service.verifyCertificate('ABCD-1234-EFGH-5678');

      expect(result.isValid).toBe(true);
      expect(result.certificateNo).toBe('CERT-2017-001');
      expect(result.student.firstName).toBe('Chala');
    });

    it('should throw NotFoundException for invalid or fake verification code', async () => {
      mockPrisma.studentCertificate.findUnique.mockResolvedValue(null);

      await expect(
        service.verifyCertificate('FAKE-CODE-9999-0000'),
      ).rejects.toThrow(NotFoundException);
    });
  });
});
