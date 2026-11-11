import { apiClient, ApiEnvelope } from './client';

export interface StudentListItem {
  id: string;
  admissionNumber: string;
  nationalStudentId?: string;
  firstName: string;
  fatherName: string;
  grandfatherName: string;
  firstNameAmharic?: string;
  fatherNameAmharic?: string;
  grandfatherNameAmharic?: string;
  gender: 'MALE' | 'FEMALE';
  dateOfBirth: string;
  ethiopianBirthDate?: string;
  photoUrl?: string;
  bloodGroup?: string;
  emergencyContactName: string;
  emergencyContactPhone: string;
  user?: {
    id: string;
    username: string;
    email?: string;
    isActive: boolean;
  };
  enrollments?: Array<{
    id: string;
    status: string;
    gradeLevel?: { id: string; name: string; levelNumber: number; stream: string };
    section?: { id: string; name: string };
    academicYear?: { id: string; name: string; ethiopianYear: number };
  }>;
}

export interface StudentDetail extends StudentListItem {
  medicalConditions?: string;
  parentRelations?: Array<{
    id: string;
    relationshipType: string;
    isPrimaryContact: boolean;
    hasPickupAuthorization: boolean;
    parent?: {
      id: string;
      user: {
        username: string;
        email?: string;
        phoneNumber?: string;
      };
    };
  }>;
}

export interface CreateStudentPayload {
  admissionNumber: string;
  nationalStudentId?: string;
  firstName: string;
  fatherName: string;
  grandfatherName: string;
  firstNameAmharic?: string;
  fatherNameAmharic?: string;
  grandfatherNameAmharic?: string;
  gender: 'MALE' | 'FEMALE';
  dateOfBirth: string;
  ethiopianBirthDate?: string;
  photoUrl?: string;
  bloodGroup?: string;
  emergencyContactName: string;
  emergencyContactPhone: string;
  medicalConditions?: string;
  username?: string;
  email?: string;
  password?: string;
  sectionId?: string;
  academicYearId?: string;
}

export interface UpdateStudentPayload {
  firstName?: string;
  fatherName?: string;
  grandfatherName?: string;
  firstNameAmharic?: string;
  fatherNameAmharic?: string;
  grandfatherNameAmharic?: string;
  dateOfBirth?: string;
  photoUrl?: string;
  bloodGroup?: string;
  emergencyContactName?: string;
  emergencyContactPhone?: string;
  medicalConditions?: string;
  nationalStudentId?: string;
}

export interface QueryStudentsParams {
  [key: string]: string | number | boolean | undefined | null;
  page?: number;
  limit?: number;
  search?: string;
  admissionNumber?: string;
  gradeLevelId?: string;
  sectionId?: string;
}

export async function getStudents(
  params?: QueryStudentsParams,
): Promise<ApiEnvelope<StudentListItem[]>> {
  return apiClient.get<StudentListItem[]>('students', { params });
}

export async function getStudentById(id: string): Promise<ApiEnvelope<StudentDetail>> {
  return apiClient.get<StudentDetail>(`students/${id}`);
}

export async function createStudent(
  payload: CreateStudentPayload,
): Promise<ApiEnvelope<StudentDetail>> {
  return apiClient.post<StudentDetail>('students', payload);
}

export async function updateStudent(
  id: string,
  payload: UpdateStudentPayload,
): Promise<ApiEnvelope<StudentDetail>> {
  return apiClient.patch<StudentDetail>(`students/${id}`, payload);
}

export async function getStudentEnrollments(id: string): Promise<ApiEnvelope<any>> {
  return apiClient.get(`students/${id}/enrollments`);
}
