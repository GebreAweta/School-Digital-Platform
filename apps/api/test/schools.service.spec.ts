import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
  ConflictException,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { SchoolsService } from '../src/modules/tenants/services/schools.service';
import { PrismaService } from '../src/modules/prisma/prisma.service';
import { AuditService } from '../src/modules/audit/audit.service';
import { SchoolType, TermStatus } from '@edunexus/database';

describe('SchoolsService', () => {
  let schoolsService: SchoolsService;
  let prisma: PrismaService;
  let auditService: AuditService;

  beforeEach(() => {
    prisma = {
      school: {
        count: vi.fn(),
        findMany: vi.fn(),
        findUnique: vi.fn(),
        create: vi.fn(),
        update: vi.fn(),
      },
      campus: {
        findMany: vi.fn(),
        create: vi.fn(),
        updateMany: vi.fn(),
      },
      academicYear: {
        findMany: vi.fn(),
        findUnique: vi.fn(),
        findFirst: vi.fn(),
        create: vi.fn(),
        updateMany: vi.fn(),
      },
      $transaction: vi.fn((callback) => callback(prisma)),
    } as unknown as PrismaService;

    auditService = {
      log: vi.fn(),
    } as unknown as AuditService;

    schoolsService = new SchoolsService(prisma, auditService);
  });

  describe('findAll', () => {
    it('should return paginated schools with total and totalPages', async () => {
      const mockSchools = [
        {
          id: 'sch-1',
          code: 'ENS-AA-001',
          name: 'Menelik II Secondary School',
          _count: { campuses: 2, users: 50, academicYears: 3 },
        },
      ];

      (prisma.school.count as any).mockResolvedValue(1);
      (prisma.school.findMany as any).mockResolvedValue(mockSchools);

      const result = await schoolsService.findAll({ page: 1, limit: 10, search: 'Menelik' });

      expect(result.data).toEqual(mockSchools);
      expect(result.meta).toEqual({
        page: 1,
        limit: 10,
        total: 1,
        totalPages: 1,
      });
      expect(prisma.school.findMany).toHaveBeenCalledWith(
        expect.objectContaining({
          skip: 0,
          take: 10,
          where: expect.objectContaining({
            OR: expect.arrayContaining([
              { name: { contains: 'Menelik', mode: 'insensitive' } },
            ]),
          }),
        }),
      );
    });
  });

  describe('create', () => {
    const createDto = {
      code: 'ENS-AA-001',
      name: 'Menelik II Secondary School',
      email: 'info@menelik.edu.et',
      phoneNumber: '+251911223344',
      region: 'Addis Ababa',
      subCityOrZone: 'Arada Sub-City',
      woreda: 'Woreda 03',
      type: SchoolType.GOVERNMENT,
    };

    it('should successfully create a school and log SCHOOL.PROVISION audit event', async () => {
      (prisma.school.findUnique as any).mockResolvedValue(null);
      (prisma.school.create as any).mockResolvedValue({
        id: 'sch-created-1',
        ...createDto,
        isActive: true,
      });

      const result = await schoolsService.create(createDto, 'usr-admin-1', '127.0.0.1', 'Mozilla/5.0');

      expect(result.id).toBe('sch-created-1');
      expect(prisma.school.create).toHaveBeenCalled();
      expect(auditService.log).toHaveBeenCalledWith(
        expect.objectContaining({
          schoolId: 'sch-created-1',
          actorId: 'usr-admin-1',
          action: 'SCHOOL.PROVISION',
          resource: 'School',
          resourceId: 'sch-created-1',
        }),
      );
    });

    it('should throw ConflictException if school code is already taken', async () => {
      (prisma.school.findUnique as any).mockImplementation(({ where }: any) => {
        if (where.code) return Promise.resolve({ id: 'existing-sch' });
        return Promise.resolve(null);
      });

      await expect(schoolsService.create(createDto)).rejects.toThrow(ConflictException);
      expect(prisma.school.create).not.toHaveBeenCalled();
    });

    it('should throw ConflictException if school email is already registered', async () => {
      (prisma.school.findUnique as any).mockImplementation(({ where }: any) => {
        if (where.email) return Promise.resolve({ id: 'existing-sch' });
        return Promise.resolve(null);
      });

      await expect(schoolsService.create(createDto)).rejects.toThrow(ConflictException);
      expect(prisma.school.create).not.toHaveBeenCalled();
    });
  });

  describe('getCurrentSchool', () => {
    it('should return the current school profile with campuses', async () => {
      const mockSchool = {
        id: 'sch-001',
        name: 'Menelik II Secondary School',
        campuses: [{ id: 'cmp-1', name: 'Main Campus', isMain: true }],
      };

      (prisma.school.findUnique as any).mockResolvedValue(mockSchool);

      const result = await schoolsService.getCurrentSchool('sch-001');
      expect(result).toEqual(mockSchool);
      expect(prisma.school.findUnique).toHaveBeenCalledWith({
        where: { id: 'sch-001' },
        include: {
          campuses: {
            orderBy: [{ isMain: 'desc' }, { name: 'asc' }],
          },
        },
      });
    });

    it('should throw BadRequestException if schoolId is missing', async () => {
      await expect(schoolsService.getCurrentSchool('')).rejects.toThrow(BadRequestException);
    });

    it('should throw NotFoundException if school is not found', async () => {
      (prisma.school.findUnique as any).mockResolvedValue(null);

      await expect(schoolsService.getCurrentSchool('sch-nonexistent')).rejects.toThrow(NotFoundException);
    });
  });

  describe('updateCurrentSchool', () => {
    it('should update school and log SCHOOL.UPDATE audit event', async () => {
      const existing = {
        id: 'sch-001',
        name: 'Menelik II Secondary School',
        motto: 'Old Motto',
      };
      const updated = {
        ...existing,
        motto: 'Knowledge is Power',
      };

      (prisma.school.findUnique as any).mockResolvedValue(existing);
      (prisma.school.update as any).mockResolvedValue(updated);

      const result = await schoolsService.updateCurrentSchool(
        'sch-001',
        { motto: 'Knowledge is Power' },
        'usr-admin-1',
      );

      expect(result.motto).toBe('Knowledge is Power');
      expect(auditService.log).toHaveBeenCalledWith(
        expect.objectContaining({
          schoolId: 'sch-001',
          action: 'SCHOOL.UPDATE',
          resource: 'School',
          resourceId: 'sch-001',
        }),
      );
    });

    it('should throw NotFoundException if school does not exist', async () => {
      (prisma.school.findUnique as any).mockResolvedValue(null);

      await expect(
        schoolsService.updateCurrentSchool('sch-missing', { motto: 'New' }),
      ).rejects.toThrow(NotFoundException);
    });
  });

  describe('campuses', () => {
    it('should return campuses for school ordered by isMain desc', async () => {
      const mockCampuses = [
        { id: 'cmp-1', name: 'Main Campus', isMain: true },
        { id: 'cmp-2', name: 'Prep Branch', isMain: false },
      ];

      (prisma.campus.findMany as any).mockResolvedValue(mockCampuses);

      const result = await schoolsService.getCampuses('sch-001');
      expect(result).toEqual(mockCampuses);
      expect(prisma.campus.findMany).toHaveBeenCalledWith({
        where: { schoolId: 'sch-001' },
        orderBy: [{ isMain: 'desc' }, { name: 'asc' }],
      });
    });

    it('should create campus and demote previous main campus when isMain is true', async () => {
      (prisma.campus.updateMany as any).mockResolvedValue({ count: 1 });
      (prisma.campus.create as any).mockResolvedValue({
        id: 'cmp-new',
        schoolId: 'sch-001',
        name: 'New Main Campus',
        address: 'Churchill Ave',
        isMain: true,
      });

      const result = await schoolsService.createCampus(
        'sch-001',
        { name: 'New Main Campus', address: 'Churchill Ave', isMain: true },
        'usr-admin-1',
      );

      expect(prisma.campus.updateMany).toHaveBeenCalledWith({
        where: { schoolId: 'sch-001', isMain: true },
        data: { isMain: false },
      });
      expect(result.id).toBe('cmp-new');
      expect(auditService.log).toHaveBeenCalledWith(
        expect.objectContaining({
          action: 'CAMPUS.CREATE',
          resource: 'Campus',
          resourceId: 'cmp-new',
        }),
      );
    });
  });

  describe('academicYears', () => {
    it('should list academic years for school with terms', async () => {
      const mockYears = [
        {
          id: 'ay-2017',
          ethiopianYear: 2017,
          name: '2017 E.C.',
          terms: [{ id: 't-1', name: 'Semester 1', termNumber: 1 }],
        },
      ];

      (prisma.academicYear.findMany as any).mockResolvedValue(mockYears);

      const result = await schoolsService.getAcademicYears('sch-001');
      expect(result).toEqual(mockYears);
    });

    it('should create academic year with auto-generated Semester 1 & 2', async () => {
      (prisma.academicYear.findUnique as any).mockResolvedValue(null);
      (prisma.academicYear.updateMany as any).mockResolvedValue({ count: 0 });
      (prisma.academicYear.create as any).mockImplementation(({ data }: any) => {
        return Promise.resolve({
          id: 'ay-new',
          ...data,
          terms: data.terms.create,
        });
      });

      const result = await schoolsService.createAcademicYear(
        'sch-001',
        {
          name: '2017 E.C. (2024-2025 G.C.)',
          ethiopianYear: 2017,
          gregorianStart: '2024-09-11',
          gregorianEnd: '2025-07-07',
          isCurrent: true,
        },
        'usr-admin-1',
      );

      expect(result.id).toBe('ay-new');
      expect(result.terms).toHaveLength(2);
      expect(result.terms[0].name).toBe('Semester 1');
      expect(result.terms[0].termNumber).toBe(1);
      expect(result.terms[0].status).toBe(TermStatus.ACTIVE);
      expect(result.terms[1].name).toBe('Semester 2');
      expect(result.terms[1].termNumber).toBe(2);
      expect(auditService.log).toHaveBeenCalledWith(
        expect.objectContaining({
          action: 'ACADEMIC_YEAR.CREATE',
          resource: 'AcademicYear',
          resourceId: 'ay-new',
        }),
      );
    });

    it('should throw ConflictException if academic year already exists for school', async () => {
      (prisma.academicYear.findUnique as any).mockResolvedValue({ id: 'ay-existing' });

      await expect(
        schoolsService.createAcademicYear('sch-001', {
          name: '2017 E.C.',
          ethiopianYear: 2017,
          gregorianStart: '2024-09-11',
          gregorianEnd: '2025-07-07',
        }),
      ).rejects.toThrow(ConflictException);
    });

    it('should throw BadRequestException if start date is after end date', async () => {
      (prisma.academicYear.findUnique as any).mockResolvedValue(null);

      await expect(
        schoolsService.createAcademicYear('sch-001', {
          name: 'Invalid Dates',
          ethiopianYear: 2018,
          gregorianStart: '2025-09-11',
          gregorianEnd: '2024-09-11',
        }),
      ).rejects.toThrow(BadRequestException);
    });

    it('should return current active academic year', async () => {
      const currentYear = {
        id: 'ay-2017',
        ethiopianYear: 2017,
        isCurrent: true,
        terms: [{ id: 't-1', name: 'Semester 1' }],
      };

      (prisma.academicYear.findFirst as any).mockResolvedValue(currentYear);

      const result = await schoolsService.getCurrentAcademicYear('sch-001');
      expect(result).toEqual(currentYear);
    });

    it('should fallback to latest academic year if no year is explicitly marked current', async () => {
      (prisma.academicYear.findFirst as any)
        .mockResolvedValueOnce(null) // isCurrent: true query
        .mockResolvedValueOnce({
          id: 'ay-latest',
          ethiopianYear: 2016,
          isCurrent: false,
          terms: [],
        }); // fallback latest query

      const result = await schoolsService.getCurrentAcademicYear('sch-001');
      expect(result.id).toBe('ay-latest');
    });

    it('should throw NotFoundException if no academic year exists at all', async () => {
      (prisma.academicYear.findFirst as any).mockResolvedValue(null);

      await expect(schoolsService.getCurrentAcademicYear('sch-001')).rejects.toThrow(
        NotFoundException,
      );
    });
  });
});
