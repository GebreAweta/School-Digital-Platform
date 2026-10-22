import { describe, it, expect, beforeEach, vi } from 'vitest';
import { AiService } from '../src/modules/ai/ai.service';
import { AssistantLanguage } from '../src/modules/ai/dtos';
import { AcademicStream } from '@edunexus/shared';

describe('AiService', () => {
  let service: AiService;
  let mockPrisma: any;

  beforeEach(() => {
    mockPrisma = {
      studentProfile: {
        findFirst: vi.fn(),
      },
    };

    service = new AiService(mockPrisma);
  });

  describe('askStudentTutor', () => {
    it('should generate Socratic national curriculum guidance in English', async () => {
      const result = await service.askStudentTutor({
        gradeLevel: 11,
        stream: AcademicStream.NATURAL_SCIENCE,
        subject: 'Physics',
        topic: 'Projectile Motion',
        question: 'Why does horizontal velocity remain constant?',
        language: AssistantLanguage.EN,
      });

      expect(result.language).toBe('en');
      expect(result.curriculumContext).toContain('Grade 11 Physics (NATURAL SCIENCE)');
      expect(result.keyConcepts.length).toBeGreaterThan(0);
      expect(result.followUpQuestion).toBeDefined();
    });

    it('should generate Socratic national curriculum guidance in Amharic', async () => {
      const result = await service.askStudentTutor({
        gradeLevel: 10,
        subject: 'ባዮሎጂ',
        question: 'የሴል አወቃቀር ምንድን ነው?',
        language: AssistantLanguage.AM,
      });

      expect(result.language).toBe('am');
      expect(result.curriculumContext).toContain('የትምህርት ሚኒስቴር');
      expect(result.moeReference).toContain('የተማሪ መማሪያ መጽሐፍ');
    });
  });

  describe('generateLessonPlan', () => {
    it('should construct structured MoE lesson plan with weekly breakdown', async () => {
      const result = await service.generateLessonPlan({
        gradeLevel: 12,
        subject: 'Mathematics',
        topic: 'Calculus - Derivatives',
        durationWeeks: 1,
        language: AssistantLanguage.EN,
      });

      expect(result.title).toContain('Grade 12 Mathematics');
      expect(result.objectives.length).toBeGreaterThanOrEqual(2);
      expect(result.weeklyBreakdown.length).toBe(3);
      expect(result.requiredMaterials.length).toBeGreaterThan(0);
    });
  });

  describe('summarizeStudentProgress', () => {
    it('should compute attendance rate and generate parent progress report', async () => {
      mockPrisma.studentProfile.findFirst.mockResolvedValue({
        id: 'student-1',
        admissionNumber: 'ADM/2017/042',
        firstName: 'Dawit',
        fatherName: 'Haile',
        user: { schoolId: 'school-1' },
        studentAttendances: [
          { status: 'PRESENT' },
          { status: 'PRESENT' },
          { status: 'ABSENT' },
          { status: 'PRESENT' },
        ],
        studentMarks: [
          { scoreObtained: 90 },
          { scoreObtained: 80 },
        ],
        enrollments: [
          {
            section: {
              name: 'A',
              gradeLevel: { name: 'Grade 11' },
            },
          },
        ],
      });

      const result = await service.summarizeStudentProgress('school-1', {
        studentId: 'student-1',
        language: AssistantLanguage.EN,
      });

      expect(result.studentName).toBe('Dawit Haile');
      expect(result.attendanceRate).toBe('75%');
      expect(result.averageScore).toBe('85%');
      expect(result.academicStrengths.length).toBeGreaterThan(0);
      expect(result.recommendationsForParents.length).toBeGreaterThan(0);
    });
  });
});
