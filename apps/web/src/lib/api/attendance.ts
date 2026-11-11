import { apiClient, ApiEnvelope } from './client';

export type AttendanceStatus = 'PRESENT' | 'ABSENT' | 'LATE' | 'EXCUSED' | 'SICK_LEAVE';
export type AttendanceType = 'DAILY_SECTION' | 'SUBJECT_PERIOD';

export interface AttendanceSession {
  id: string;
  sectionId: string;
  type: AttendanceType;
  date: string;
  notes?: string;
  takenByUserId: string;
  schoolId: string;
  createdAt: string;
  updatedAt: string;
  records?: AttendanceRecord[];
}

export interface AttendanceRecordItem {
  studentId: string;
  status: AttendanceStatus;
  arrivalMinutesLate?: number;
  remarks?: string;
}

export interface AttendanceRecord extends AttendanceRecordItem {
  id: string;
  sessionId: string;
  student?: {
    id: string;
    firstName: string;
    fatherName: string;
    admissionNumber: string;
  };
}

export interface CreateSessionPayload {
  sectionId: string;
  type?: AttendanceType;
  date: string;
  notes?: string;
}

export interface BulkRecordsPayload {
  records: AttendanceRecordItem[];
}

export interface AttendanceAnalytics {
  date: string;
  totalExpected: number;
  totalPresent: number;
  totalAbsent: number;
  totalLate: number;
  totalExcused: number;
  presentRate: number;
  bySection?: Array<{
    sectionId: string;
    sectionName: string;
    gradeLevel: number;
    presentRate: number;
    absentCount: number;
  }>;
}

export async function createOrGetAttendanceSession(
  payload: CreateSessionPayload
): Promise<ApiEnvelope<AttendanceSession>> {
  return apiClient.post<AttendanceSession>('/attendance/sessions', payload);
}

export async function submitAttendanceRecords(
  sessionId: string,
  payload: BulkRecordsPayload
): Promise<ApiEnvelope<{ updatedCount: number; sessionId: string }>> {
  return apiClient.post<{ updatedCount: number; sessionId: string }>(
    `/attendance/sessions/${sessionId}/records`,
    payload
  );
}

export async function getStudentAttendanceSummary(
  studentId: string,
  month?: number,
  year?: number
): Promise<ApiEnvelope<any>> {
  return apiClient.get(`/attendance/students/${studentId}/summary`, {
    params: {
      month: month?.toString() || '',
      year: year?.toString() || '',
    },
  });
}

export async function getSchoolAttendanceAnalytics(
  date?: string
): Promise<ApiEnvelope<AttendanceAnalytics>> {
  return apiClient.get<AttendanceAnalytics>('/attendance/analytics', {
    params: { date: date || new Date().toISOString().split('T')[0] },
  });
}
