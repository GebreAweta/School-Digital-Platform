import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
} from '@nestjs/common';
import { PrismaService } from '../../modules/prisma/prisma.service';
import { AuthenticatedUser } from '../interfaces/authenticated-user.interface';
import { RoleType } from '@edunexus/shared';

@Injectable()
export class OwnershipGuard implements CanActivate {
  constructor(private readonly prisma: PrismaService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const user = request.user as AuthenticatedUser | undefined;

    if (!user) {
      throw new ForbiddenException({
        code: 'UNAUTHORIZED',
        message: 'Authentication context required for ownership verification',
      });
    }

    // Executive administrative roles bypass individual resource ownership checks
    const administrativeRoles: RoleType[] = [
      RoleType.SUPER_ADMIN,
      RoleType.SCHOOL_ADMIN,
      RoleType.PRINCIPAL,
      RoleType.VICE_PRINCIPAL,
    ];

    if (user.roles.some((r) => administrativeRoles.includes(r))) {
      return true;
    }

    const params = request.params || {};
    const query = request.query || {};
    const body = request.body || {};

    const targetStudentId =
      params.studentId ||
      (params.id && request.route?.path?.includes('/students') ? params.id : null) ||
      (params.id && request.route?.path?.includes('/parents/children') ? params.id : null) ||
      query.studentId ||
      body.studentId;
    const targetSectionId =
      params.sectionId ||
      (params.id && request.route?.path?.includes('/sections') ? params.id : null) ||
      query.sectionId ||
      body.sectionId;

    // 1. ABAC for PARENT role
    if (user.roles.includes(RoleType.PARENT) && targetStudentId) {
      const parentProfile = await this.prisma.parentProfile.findUnique({
        where: { userId: user.userId },
      });

      if (!parentProfile) {
        throw new ForbiddenException({
          code: 'RESOURCE_FORBIDDEN',
          message: 'Authenticated user does not have an active parent profile',
        });
      }

      const relation = await this.prisma.parentStudentRelation.findUnique({
        where: {
          parentId_studentId: {
            parentId: parentProfile.id,
            studentId: targetStudentId,
          },
        },
      });

      if (!relation) {
        throw new ForbiddenException({
          code: 'RESOURCE_FORBIDDEN',
          message: 'Access denied: parent does not have verified custody or relation to the requested student.',
        });
      }
    }

    // 2. ABAC for TEACHER role (Scope Boundary Enforcement)
    if (user.roles.includes(RoleType.TEACHER)) {
      const teacherProfile = await this.prisma.teacherProfile.findUnique({
        where: { userId: user.userId },
      });

      if (!teacherProfile) {
        throw new ForbiddenException({
          code: 'RESOURCE_FORBIDDEN',
          message: 'Authenticated user does not have an active teacher profile',
        });
      }

      // Check section-level authorization
      if (targetSectionId) {
        // Check if teacher is the homeroom teacher of this section
        const isHomeroom = await this.prisma.section.findFirst({
          where: {
            id: targetSectionId,
            homeroomTeacherId: teacherProfile.id,
          },
        });

        if (!isHomeroom) {
          // Check if teacher has active timetable periods assigned for this section
          const hasTimetable = await this.prisma.timetableEntry.findFirst({
            where: {
              sectionId: targetSectionId,
              teacherId: teacherProfile.id,
            },
          });

          if (!hasTimetable) {
            throw new ForbiddenException({
              code: 'RESOURCE_FORBIDDEN',
              message: 'Access denied: teacher is not assigned to the target section.',
            });
          }
        }
      }

      // Check student-level authorization (Teachers must not access students outside authorized scope)
      if (targetStudentId) {
        const isEnrolledInTeacherSection = await this.prisma.enrollment.findFirst({
          where: {
            student: {
              OR: [{ id: targetStudentId }, { userId: targetStudentId }],
            },
            section: {
              OR: [
                { homeroomTeacherId: teacherProfile.id },
                { timetableEntries: { some: { teacherId: teacherProfile.id } } },
              ],
            },
          },
        });

        if (!isEnrolledInTeacherSection) {
          throw new ForbiddenException({
            code: 'RESOURCE_FORBIDDEN',
            message: 'Access denied: teachers cannot access students outside their authorized scope.',
          });
        }
      }
    }

    // 3. ABAC for STUDENT role
    if (user.roles.includes(RoleType.STUDENT) && targetStudentId) {
      const studentProfile = await this.prisma.studentProfile.findUnique({
        where: { userId: user.userId },
      });

      if (!studentProfile || studentProfile.id !== targetStudentId) {
        throw new ForbiddenException({
          code: 'RESOURCE_FORBIDDEN',
          message: 'Access denied: students can only access their own educational records.',
        });
      }
    }

    return true;
  }
}
