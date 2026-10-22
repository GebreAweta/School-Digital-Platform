import {
  Injectable,
  ConflictException,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { AuditService } from '../../audit/audit.service';
import { SchoolType, TermStatus, Prisma } from '@edunexus/database';
import {
  CreateSchoolDto,
  UpdateSchoolDto,
  CreateCampusDto,
  CreateAcademicYearDto,
  QuerySchoolsDto,
} from '../dtos';

@Injectable()
export class SchoolsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly auditService: AuditService,
  ) {}

  /**
   * Lists all schools with pagination, search, and region filters.
   * Reserved for platform-wide SUPER_ADMIN governance.
   */
  async findAll(query: QuerySchoolsDto) {
    const { page = 1, limit = 20, search, region, isActive } = query;
    const skip = (page - 1) * limit;

    const where: Prisma.SchoolWhereInput = {};

    if (isActive !== undefined) {
      where.isActive = isActive;
    }

    if (region) {
      where.region = { equals: region, mode: 'insensitive' };
    }

    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { code: { contains: search, mode: 'insensitive' } },
        { email: { contains: search, mode: 'insensitive' } },
      ];
    }

    const [total, schools] = await Promise.all([
      this.prisma.school.count({ where }),
      this.prisma.school.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: {
          _count: {
            select: {
              campuses: true,
              users: true,
              academicYears: true,
            },
          },
        },
      }),
    ]);

    return {
      data: schools,
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  /**
   * Provisions a new school tenant on the EduNexus platform.
   * Reserved for SUPER_ADMIN.
   */
  async create(
    dto: CreateSchoolDto,
    actorId?: string,
    ipAddress?: string,
    userAgent?: string,
  ) {
    const existingCode = await this.prisma.school.findUnique({
      where: { code: dto.code.toUpperCase() },
    });
    if (existingCode) {
      throw new ConflictException(`School with code '${dto.code}' already exists`);
    }

    const existingEmail = await this.prisma.school.findUnique({
      where: { email: dto.email.toLowerCase() },
    });
    if (existingEmail) {
      throw new ConflictException(`School with email '${dto.email}' already exists`);
    }

    const school = await this.prisma.school.create({
      data: {
        code: dto.code.toUpperCase(),
        name: dto.name,
        nameAmharic: dto.nameAmharic,
        type: dto.type ?? SchoolType.GOVERNMENT,
        email: dto.email.toLowerCase(),
        phoneNumber: dto.phoneNumber,
        region: dto.region,
        subCityOrZone: dto.subCityOrZone,
        woreda: dto.woreda,
        kebele: dto.kebele,
        logoUrl: dto.logoUrl,
        motto: dto.motto,
        establishedYear: dto.establishedYear,
        settings: (dto.settings as Prisma.InputJsonValue) ?? {},
      },
    });

    await this.auditService.log({
      schoolId: school.id,
      actorId,
      action: 'SCHOOL.PROVISION',
      resource: 'School',
      resourceId: school.id,
      ipAddress,
      userAgent,
      metadata: { after: school as unknown as Record<string, unknown> },
    });

    return school;
  }

  /**
   * Retrieves profile, settings, and campuses for the caller's school tenant context.
   */
  async getCurrentSchool(schoolId: string) {
    if (!schoolId) {
      throw new BadRequestException('No school tenant context associated with caller');
    }

    const school = await this.prisma.school.findUnique({
      where: { id: schoolId },
      include: {
        campuses: {
          orderBy: [{ isMain: 'desc' }, { name: 'asc' }],
        },
      },
    });

    if (!school) {
      throw new NotFoundException(`School with id '${schoolId}' not found`);
    }

    return school;
  }

  /**
   * Updates current school settings, branding, and contact info.
   * Reserved for SCHOOL_ADMIN.
   */
  async updateCurrentSchool(
    schoolId: string,
    dto: UpdateSchoolDto,
    actorId?: string,
    ipAddress?: string,
    userAgent?: string,
  ) {
    if (!schoolId) {
      throw new BadRequestException('No school tenant context associated with caller');
    }

    const existing = await this.prisma.school.findUnique({
      where: { id: schoolId },
    });
    if (!existing) {
      throw new NotFoundException(`School with id '${schoolId}' not found`);
    }

    const updateData: Prisma.SchoolUpdateInput = {};
    if (dto.name !== undefined) updateData.name = dto.name;
    if (dto.nameAmharic !== undefined) updateData.nameAmharic = dto.nameAmharic;
    if (dto.type !== undefined) updateData.type = dto.type;
    if (dto.phoneNumber !== undefined) updateData.phoneNumber = dto.phoneNumber;
    if (dto.region !== undefined) updateData.region = dto.region;
    if (dto.subCityOrZone !== undefined) updateData.subCityOrZone = dto.subCityOrZone;
    if (dto.woreda !== undefined) updateData.woreda = dto.woreda;
    if (dto.kebele !== undefined) updateData.kebele = dto.kebele;
    if (dto.logoUrl !== undefined) updateData.logoUrl = dto.logoUrl;
    if (dto.motto !== undefined) updateData.motto = dto.motto;
    if (dto.establishedYear !== undefined) updateData.establishedYear = dto.establishedYear;
    if (dto.isActive !== undefined) updateData.isActive = dto.isActive;
    if (dto.settings !== undefined) updateData.settings = dto.settings as Prisma.InputJsonValue;

    const updated = await this.prisma.school.update({
      where: { id: schoolId },
      data: updateData,
    });

    await this.auditService.log({
      schoolId,
      actorId,
      action: 'SCHOOL.UPDATE',
      resource: 'School',
      resourceId: schoolId,
      ipAddress,
      userAgent,
      metadata: {
        before: existing as unknown as Record<string, unknown>,
        after: updated as unknown as Record<string, unknown>,
      },
    });

    return updated;
  }

  /**
   * Lists campuses for the caller's school tenant.
   */
  async getCampuses(schoolId: string) {
    if (!schoolId) {
      throw new BadRequestException('No school tenant context associated with caller');
    }

    return this.prisma.campus.findMany({
      where: { schoolId },
      orderBy: [{ isMain: 'desc' }, { name: 'asc' }],
    });
  }

  /**
   * Adds a new campus to the caller's school tenant.
   */
  async createCampus(
    schoolId: string,
    dto: CreateCampusDto,
    actorId?: string,
    ipAddress?: string,
    userAgent?: string,
  ) {
    if (!schoolId) {
      throw new BadRequestException('No school tenant context associated with caller');
    }

    // If marked as main, demote any other existing main campus in this school
    if (dto.isMain) {
      await this.prisma.campus.updateMany({
        where: { schoolId, isMain: true },
        data: { isMain: false },
      });
    }

    const campus = await this.prisma.campus.create({
      data: {
        schoolId,
        name: dto.name,
        address: dto.address,
        isMain: dto.isMain ?? false,
      },
    });

    await this.auditService.log({
      schoolId,
      actorId,
      action: 'CAMPUS.CREATE',
      resource: 'Campus',
      resourceId: campus.id,
      ipAddress,
      userAgent,
      metadata: { after: campus as unknown as Record<string, unknown> },
    });

    return campus;
  }

  /**
   * Lists all academic years with term schedules for the caller's school tenant.
   */
  async getAcademicYears(schoolId: string) {
    if (!schoolId) {
      throw new BadRequestException('No school tenant context associated with caller');
    }

    return this.prisma.academicYear.findMany({
      where: { schoolId },
      include: {
        terms: {
          orderBy: { termNumber: 'asc' },
        },
      },
      orderBy: { ethiopianYear: 'desc' },
    });
  }

  /**
   * Creates an academic year along with its terms (Semester 1 & 2).
   */
  async createAcademicYear(
    schoolId: string,
    dto: CreateAcademicYearDto,
    actorId?: string,
    ipAddress?: string,
    userAgent?: string,
  ) {
    if (!schoolId) {
      throw new BadRequestException('No school tenant context associated with caller');
    }

    const existing = await this.prisma.academicYear.findUnique({
      where: {
        schoolId_ethiopianYear: {
          schoolId,
          ethiopianYear: dto.ethiopianYear,
        },
      },
    });

    if (existing) {
      throw new ConflictException(
        `Academic year ${dto.ethiopianYear} E.C. already exists for this school`,
      );
    }

    const gregorianStart = new Date(dto.gregorianStart);
    const gregorianEnd = new Date(dto.gregorianEnd);

    if (gregorianStart >= gregorianEnd) {
      throw new BadRequestException('Academic year start date must be before end date');
    }

    const isCurrent = dto.isCurrent ?? false;

    // Build terms: if provided in DTO use them, otherwise auto-generate Semester 1 and Semester 2
    let termsToCreate: Array<{
      name: string;
      termNumber: number;
      startDate: Date;
      endDate: Date;
      status: TermStatus;
    }>;

    if (dto.terms && dto.terms.length > 0) {
      termsToCreate = dto.terms.map((term) => ({
        name: term.name,
        termNumber: term.termNumber,
        startDate: new Date(term.startDate),
        endDate: new Date(term.endDate),
        status: term.status ?? TermStatus.UPCOMING,
      }));
    } else {
      const midTime =
        gregorianStart.getTime() +
        Math.floor((gregorianEnd.getTime() - gregorianStart.getTime()) / 2);
      const midDate = new Date(midTime);
      const semester2Start = new Date(midTime + 24 * 60 * 60 * 1000);

      termsToCreate = [
        {
          name: 'Semester 1',
          termNumber: 1,
          startDate: gregorianStart,
          endDate: midDate,
          status: isCurrent ? TermStatus.ACTIVE : TermStatus.UPCOMING,
        },
        {
          name: 'Semester 2',
          termNumber: 2,
          startDate: semester2Start,
          endDate: gregorianEnd,
          status: TermStatus.UPCOMING,
        },
      ];
    }

    const academicYear = await this.prisma.$transaction(async (tx) => {
      if (isCurrent) {
        await tx.academicYear.updateMany({
          where: { schoolId, isCurrent: true },
          data: { isCurrent: false },
        });
      }

      return tx.academicYear.create({
        data: {
          schoolId,
          name: dto.name,
          ethiopianYear: dto.ethiopianYear,
          gregorianStart,
          gregorianEnd,
          isCurrent,
          terms: {
            create: termsToCreate,
          },
        },
        include: {
          terms: {
            orderBy: { termNumber: 'asc' },
          },
        },
      });
    });

    await this.auditService.log({
      schoolId,
      actorId,
      action: 'ACADEMIC_YEAR.CREATE',
      resource: 'AcademicYear',
      resourceId: academicYear.id,
      ipAddress,
      userAgent,
      metadata: { after: academicYear as unknown as Record<string, unknown> },
    });

    return academicYear;
  }

  /**
   * Retrieves the currently active academic year and terms for caller's school.
   * Falls back to the latest academic year if none is explicitly marked active.
   */
  async getCurrentAcademicYear(schoolId: string) {
    if (!schoolId) {
      throw new BadRequestException('No school tenant context associated with caller');
    }

    let academicYear = await this.prisma.academicYear.findFirst({
      where: { schoolId, isCurrent: true },
      include: {
        terms: {
          orderBy: { termNumber: 'asc' },
        },
      },
    });

    if (!academicYear) {
      academicYear = await this.prisma.academicYear.findFirst({
        where: { schoolId },
        orderBy: { ethiopianYear: 'desc' },
        include: {
          terms: {
            orderBy: { termNumber: 'asc' },
          },
        },
      });
    }

    if (!academicYear) {
      throw new NotFoundException('No academic year configured for this school tenant');
    }

    return academicYear;
  }
}
