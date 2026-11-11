import { apiClient, ApiEnvelope } from './client';

export type AssessmentType = 'HOMEWORK' | 'QUIZ' | 'MID_TERM' | 'PROJECT' | 'FINAL_EXAM' | 'LAB_PRACTICAL';

export interface AssessmentItem {
  id: string;
  termId: string;
  subjectId: string;
  sectionId: string;
  title: string;
  type: AssessmentType;
  maxScore: number;
  weightPct: number;
  dueDate?: string;
  isLocked: boolean;
  schoolId: string;
  createdByUserId: string;
  createdAt: string;
  updatedAt: string;
  subject?: {
    id: string;
    name: string;
    code: string;
  };
  section?: {
    id: string;
    name: string;
    gradeLevel?: {
      levelNumber: number;
    };
  };
  studentMarks?: StudentMark[];
}

export interface StudentMark {
  id?: string;
  studentId: string;
  scoreObtained: number;
  remarks?: string;
  student?: {
    id: string;
    firstName: string;
    fatherName: string;
    admissionNumber: string;
  };
}

export interface CreateAssessmentPayload {
  termId: string;
  subjectId: string;
  sectionId: string;
  title: string;
  type: AssessmentType;
  maxScore: number;
  weightPct: number;
  dueDate?: string;
}

export interface EnterMarksPayload {
  marks: Array<{
    studentId: string;
    scoreObtained: number;
    remarks?: string;
  }>;
}

export interface QueryAssessmentsParams {
  [key: string]: string | number | boolean | undefined | null;
  sectionId?: string;
  subjectId?: string;
  termId?: string;
  type?: AssessmentType;
  page?: number;
  limit?: number;
}

export async function getAssessments(
  params?: QueryAssessmentsParams
): Promise<ApiEnvelope<AssessmentItem[]>> {
  return apiClient.get<AssessmentItem[]>('/assessments', {
    params: params as Record<string, string | number | boolean>,
  });
}

export async function getAssessmentById(id: string): Promise<ApiEnvelope<AssessmentItem>> {
  return apiClient.get<AssessmentItem>(`/assessments/${id}`);
}

export async function createAssessment(
  payload: CreateAssessmentPayload
): Promise<ApiEnvelope<AssessmentItem>> {
  return apiClient.post<AssessmentItem>('/assessments', payload);
}

export async function enterMarks(
  assessmentId: string,
  payload: EnterMarksPayload
): Promise<ApiEnvelope<any>> {
  return apiClient.post(`/assessments/${assessmentId}/marks`, payload);
}

export async function setAssessmentLock(
  assessmentId: string,
  isLocked: boolean
): Promise<ApiEnvelope<AssessmentItem>> {
  return apiClient.patch<AssessmentItem>(`/assessments/${assessmentId}/lock`, { isLocked });
}
