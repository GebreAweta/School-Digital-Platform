import { describe, it, expect, beforeEach, vi } from 'vitest';
import { ForbiddenException, ExecutionContext } from '@nestjs/common';
import { OwnershipGuard } from '../src/common/guards/ownership.guard';
import { PrismaService } from '../src/modules/prisma/prisma.service';
import { RoleType } from '@edunexus/shared';

describe('OwnershipGuard (ABAC)', () => {
  let guard: OwnershipGuard;
  let prisma: PrismaService;

  beforeEach(() => {
    prisma = {
      parentProfile: {
        findUnique: vi.fn(),
      },
      parentStudentRelation: {
        findUnique: vi.fn(),
      },
      teacherProfile: {
        findUnique: vi.fn(),
      },
      section: {
        findFirst: vi.fn(),
      },
      timetableEntry: {
        findFirst: vi.fn(),
      },
      studentProfile: {
        findUnique: vi.fn(),
      },
    } as unknown as PrismaService;

    guard = new OwnershipGuard(prisma);
  });

  function createMockExecutionContext(user: any, params: any = {}, query: any = {}, body: any = {}): ExecutionContext {
    return {
      switchToHttp: () => ({
        getRequest: () => ({ user, params, query, body }),
      }),
      getHandler: () => ({}),
      getClass: () => ({}),
    } as unknown as ExecutionContext;
  }

  describe('Administrative Role Bypass', () => {
    it('should bypass resource-level checks for SUPER_ADMIN, SCHOOL_ADMIN, and PRINCIPAL', async () => {
      const adminUsers = [
        { userId: 'u1', roles: [RoleType.SUPER_ADMIN] },
        { userId: 'u2', roles: [RoleType.SCHOOL_ADMIN] },
        { userId: 'u3', roles: [RoleType.PRINCIPAL] },
        { userId: 'u4', roles: [RoleType.VICE_PRINCIPAL] },
      ];

      for (const user of adminUsers) {
        const context = createMockExecutionContext(user, { studentId: 'stu-any' });
        const result = await guard.canActivate(context);
        expect(result).toBe(true);
      }
    });
  });

  describe('Parent-Student ABAC Verification', () => {
    it('should permit access when active ParentStudentRelation exists', async () => {
      const parentUser = { userId: 'usr-parent-01', roles: [RoleType.PARENT] };
      const context = createMockExecutionContext(parentUser, { studentId: 'stu-child-01' });

      (prisma.parentProfile.findUnique as any).mockResolvedValue({ id: 'prnt-prof-01' });
      (prisma.parentStudentRelation.findUnique as any).mockResolvedValue({
        id: 'rel-01',
        parentId: 'prnt-prof-01',
        studentId: 'stu-child-01',
      });

      const result = await guard.canActivate(context);
      expect(result).toBe(true);
      expect(prisma.parentStudentRelation.findUnique).toHaveBeenCalledWith({
        where: {
          parentId_studentId: {
            parentId: 'prnt-prof-01',
            studentId: 'stu-child-01',
          },
        },
      });
    });

    it('should deny access (throw ForbiddenException) when ParentStudentRelation is missing', async () => {
      const parentUser = { userId: 'usr-parent-01', roles: [RoleType.PARENT] };
      const context = createMockExecutionContext(parentUser, { studentId: 'stu-unrelated-02' });

      (prisma.parentProfile.findUnique as any).mockResolvedValue({ id: 'prnt-prof-01' });
      (prisma.parentStudentRelation.findUnique as any).mockResolvedValue(null);

      await expect(guard.canActivate(context)).rejects.toThrow(
        /parent does not have verified custody or relation/,
      );
    });
  });

  describe('Teacher-Section ABAC Verification', () => {
    it('should permit access when teacher is the homeroom teacher for the section', async () => {
      const teacherUser = { userId: 'usr-teacher-01', roles: [RoleType.TEACHER] };
      const context = createMockExecutionContext(teacherUser, { sectionId: 'sec-10a' });

      (prisma.teacherProfile.findUnique as any).mockResolvedValue({ id: 'tch-prof-01' });
      (prisma.section.findFirst as any).mockResolvedValue({ id: 'sec-10a', homeroomTeacherId: 'tch-prof-01' });

      const result = await guard.canActivate(context);
      expect(result).toBe(true);
    });

    it('should permit access when teacher has active timetable periods for the section', async () => {
      const teacherUser = { userId: 'usr-teacher-01', roles: [RoleType.TEACHER] };
      const context = createMockExecutionContext(teacherUser, { sectionId: 'sec-11b' });

      (prisma.teacherProfile.findUnique as any).mockResolvedValue({ id: 'tch-prof-01' });
      (prisma.section.findFirst as any).mockResolvedValue(null); // Not homeroom
      (prisma.timetableEntry.findFirst as any).mockResolvedValue({ id: 'tt-entry-01' }); // Has timetable entry

      const result = await guard.canActivate(context);
      expect(result).toBe(true);
    });

    it('should deny access when teacher is neither homeroom nor assigned in timetable for section', async () => {
      const teacherUser = { userId: 'usr-teacher-01', roles: [RoleType.TEACHER] };
      const context = createMockExecutionContext(teacherUser, { sectionId: 'sec-12c' });

      (prisma.teacherProfile.findUnique as any).mockResolvedValue({ id: 'tch-prof-01' });
      (prisma.section.findFirst as any).mockResolvedValue(null);
      (prisma.timetableEntry.findFirst as any).mockResolvedValue(null);

      await expect(guard.canActivate(context)).rejects.toThrow(
        /teacher is not assigned to the target section/,
      );
    });
  });

  describe('Student Self-Record ABAC Verification', () => {
    it('should permit student access to their own profile', async () => {
      const studentUser = { userId: 'usr-student-01', roles: [RoleType.STUDENT] };
      const context = createMockExecutionContext(studentUser, { studentId: 'stu-prof-01' });

      (prisma.studentProfile.findUnique as any).mockResolvedValue({
        id: 'stu-prof-01',
        userId: 'usr-student-01',
      });

      const result = await guard.canActivate(context);
      expect(result).toBe(true);
    });

    it('should deny student access to another student records', async () => {
      const studentUser = { userId: 'usr-student-01', roles: [RoleType.STUDENT] };
      const context = createMockExecutionContext(studentUser, { studentId: 'stu-victim-99' });

      (prisma.studentProfile.findUnique as any).mockResolvedValue({
        id: 'stu-prof-01',
        userId: 'usr-student-01',
      });

      await expect(guard.canActivate(context)).rejects.toThrow(
        /students can only access their own educational records/,
      );
    });
  });
});
