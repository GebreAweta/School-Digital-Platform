/**
 * Academic Calendar & Temporal Synchronization API Client
 *
 * Communicates with backend /api/v1/academics endpoints for multi-tenant
 * academic year and term lifecycle management.
 */

import { apiClient } from './client';

export interface TermDto {
  id: string;
  academicYearId: string;
  name: string;
  termNumber: number;
  startDate: string;
  endDate: string;
  status: 'UPCOMING' | 'ACTIVE' | 'COMPLETED' | 'LOCKED';
  _count?: {
    assessments: number;
    reportCards: number;
  };
}

export interface AcademicYearDto {
  id: string;
  schoolId: string;
  name: string;
  ethiopianYear: number;
  gregorianStart: string;
  gregorianEnd: string;
  isCurrent: boolean;
  terms: TermDto[];
  _count?: {
    enrollments: number;
    feeSchedules: number;
  };
}

export interface CreateAcademicYearPayload {
  name: string;
  ethiopianYear: number;
  gregorianStart: string;
  gregorianEnd: string;
  isCurrent?: boolean;
}

export interface CreateTermPayload {
  academicYearId: string;
  name: string;
  termNumber: number;
  startDate: string;
  endDate: string;
  status?: 'UPCOMING' | 'ACTIVE' | 'COMPLETED' | 'LOCKED';
}

export interface UpdateTermPayload {
  name?: string;
  startDate?: string;
  endDate?: string;
  status?: 'UPCOMING' | 'ACTIVE' | 'COMPLETED' | 'LOCKED';
}

export async function getAcademicYears(): Promise<AcademicYearDto[]> {
  const res = await apiClient.get<AcademicYearDto[]>('/api/v1/academics/academic-years');
  return res.data || [];
}

export async function getCurrentAcademicYear(): Promise<AcademicYearDto> {
  const res = await apiClient.get<AcademicYearDto>('/api/v1/academics/academic-years/current');
  if (!res.data) throw new Error('No active academic year found');
  return res.data;
}

export async function createAcademicYear(payload: CreateAcademicYearPayload): Promise<AcademicYearDto> {
  const res = await apiClient.post<AcademicYearDto>('/api/v1/academics/academic-years', payload);
  if (!res.data) throw new Error('Failed to create academic year');
  return res.data;
}

export async function setCurrentAcademicYear(id: string): Promise<AcademicYearDto> {
  const res = await apiClient.patch<AcademicYearDto>(`/api/v1/academics/academic-years/${id}/current`);
  if (!res.data) throw new Error('Failed to set current academic year');
  return res.data;
}

export async function getTerms(academicYearId?: string): Promise<TermDto[]> {
  const res = await apiClient.get<TermDto[]>('/api/v1/academics/terms', {
    params: academicYearId ? { academicYearId } : undefined,
  });
  return res.data || [];
}

export async function createTerm(payload: CreateTermPayload): Promise<TermDto> {
  const res = await apiClient.post<TermDto>('/api/v1/academics/terms', payload);
  if (!res.data) throw new Error('Failed to create term');
  return res.data;
}

export async function updateTerm(id: string, payload: UpdateTermPayload): Promise<TermDto> {
  const res = await apiClient.patch<TermDto>(`/api/v1/academics/terms/${id}`, payload);
  if (!res.data) throw new Error('Failed to update term');
  return res.data;
}
