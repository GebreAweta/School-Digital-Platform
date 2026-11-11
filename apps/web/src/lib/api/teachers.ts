import { apiClient, ApiEnvelope } from './client';

export interface TeacherSubject {
  id: string;
  subjectId: string;
  subject?: {
    id: string;
    name: string;
    code: string;
    gradeLevel?: {
      levelNumber: number;
      stream: string;
    };
  };
}

export interface TeacherListItem {
  id: string;
  userId: string;
  employeeNumber: string;
  qualification: string;
  specialization: string;
  joiningDate: string;
  createdAt: string;
  updatedAt: string;
  user: {
    id: string;
    username: string;
    email?: string;
    phoneNumber?: string;
    isActive: boolean;
    schoolId?: string;
  };
  teacherSubjects?: TeacherSubject[];
  homeroomSections?: Array<{
    id: string;
    name: string;
    gradeLevel?: {
      levelNumber: number;
    };
  }>;
}

export interface CreateTeacherPayload {
  employeeNumber: string;
  username?: string;
  email?: string;
  phoneNumber?: string;
  password?: string;
  qualification: string;
  specialization: string;
  joiningDate: string;
  subjectIds?: string[];
}

export interface QueryTeachersParams {
  [key: string]: string | number | boolean | undefined | null;
  page?: number;
  limit?: number;
  search?: string;
  subjectId?: string;
}

export async function getTeachers(params?: QueryTeachersParams): Promise<ApiEnvelope<TeacherListItem[]>> {
  return apiClient.get<TeacherListItem[]>('/teachers', {
    params: params as Record<string, string | number | boolean>,
  });
}

export async function createTeacher(payload: CreateTeacherPayload): Promise<ApiEnvelope<TeacherListItem>> {
  return apiClient.post<TeacherListItem>('/teachers', payload);
}

export async function assignTeacherSubject(teacherId: string, subjectId: string): Promise<ApiEnvelope<any>> {
  return apiClient.post(`/teachers/${teacherId}/assign-subject`, { subjectId });
}

export async function unassignTeacherSubject(teacherId: string, subjectId: string): Promise<ApiEnvelope<any>> {
  return apiClient.delete(`/teachers/${teacherId}/assign-subject/${subjectId}`);
}
