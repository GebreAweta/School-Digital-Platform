import { describe, it, expect } from 'vitest';
import {
  RoleType,
  AcademicStream,
  AttendanceStatus,
  EnrollmentStatus,
  AssessmentType,
  InvoiceStatus,
  PaymentMethod,
} from '../src/types/roles.js';

describe('Roles & Domain Enumerations', () => {
  it('defines all 14 platform roles correctly', () => {
    const expectedRoles = [
      'SUPER_ADMIN',
      'SCHOOL_ADMIN',
      'PRINCIPAL',
      'VICE_PRINCIPAL',
      'ACADEMIC_COORDINATOR',
      'TEACHER',
      'CLASS_TEACHER',
      'STUDENT',
      'PARENT',
      'ACCOUNTANT',
      'LIBRARIAN',
      'COUNSELOR',
      'HR_MANAGER',
      'TRANSPORT_MANAGER',
    ];

    expect(Object.values(RoleType)).toHaveLength(14);
    for (const role of expectedRoles) {
      expect(Object.values(RoleType)).toContain(role);
    }
  });

  it('defines secondary & preparatory academic streams', () => {
    expect(AcademicStream.GENERAL).toBe('GENERAL');
    expect(AcademicStream.NATURAL_SCIENCE).toBe('NATURAL_SCIENCE');
    expect(AcademicStream.SOCIAL_SCIENCE).toBe('SOCIAL_SCIENCE');
  });

  it('defines attendance statuses', () => {
    expect(AttendanceStatus.PRESENT).toBe('PRESENT');
    expect(AttendanceStatus.ABSENT).toBe('ABSENT');
    expect(AttendanceStatus.LATE).toBe('LATE');
    expect(AttendanceStatus.EXCUSED).toBe('EXCUSED');
    expect(AttendanceStatus.SUSPENDED).toBe('SUSPENDED');
  });

  it('defines student enrollment lifecycle statuses', () => {
    expect(EnrollmentStatus.ENROLLED).toBe('ENROLLED');
    expect(EnrollmentStatus.TRANSFERRED_OUT).toBe('TRANSFERRED_OUT');
    expect(EnrollmentStatus.SUSPENDED).toBe('SUSPENDED');
    expect(EnrollmentStatus.DROPPED_OUT).toBe('DROPPED_OUT');
    expect(EnrollmentStatus.GRADUATED).toBe('GRADUATED');
    expect(EnrollmentStatus.PROMOTED).toBe('PROMOTED');
    expect(EnrollmentStatus.RETAINED).toBe('RETAINED');
  });

  it('defines Ethiopian assessment types', () => {
    expect(AssessmentType.QUIZ).toBe('QUIZ');
    expect(AssessmentType.HOMEWORK).toBe('HOMEWORK');
    expect(AssessmentType.MID_EXAM).toBe('MID_EXAM');
    expect(AssessmentType.PROJECT_PRACTICAL).toBe('PROJECT_PRACTICAL');
    expect(AssessmentType.FINAL_EXAM).toBe('FINAL_EXAM');
  });

  it('defines billing invoice statuses', () => {
    expect(InvoiceStatus.PENDING).toBe('PENDING');
    expect(InvoiceStatus.PARTIALLY_PAID).toBe('PARTIALLY_PAID');
    expect(InvoiceStatus.PAID).toBe('PAID');
    expect(InvoiceStatus.OVERDUE).toBe('OVERDUE');
    expect(InvoiceStatus.CANCELLED).toBe('CANCELLED');
  });

  it('defines supported Ethiopian payment gateways and methods', () => {
    expect(PaymentMethod.TELEBIRR).toBe('TELEBIRR');
    expect(PaymentMethod.CBE_BIRR).toBe('CBE_BIRR');
    expect(PaymentMethod.CHAPA).toBe('CHAPA');
    expect(PaymentMethod.BANK_TRANSFER).toBe('BANK_TRANSFER');
    expect(PaymentMethod.CASH).toBe('CASH');
  });
});
