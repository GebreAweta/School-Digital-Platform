/**
 * Configurable Grading Scale & Policy API Client
 *
 * Persists and fetches institutional assessment weights and grading bands
 * via /api/v1/assessments/grading-scale.
 */

import { apiClient } from './client';
import { GradingScaleConfig, DEFAULT_ETHIOPIAN_MOE_GRADING_SCALE } from '@edunexus/shared';

export interface UpdateGradingScalePayload {
  id?: string;
  name?: string;
  passingThresholdPct: number;
  distinctionThresholdPct: number;
  continuousAssessmentWeightPct: number;
  finalExamWeightPct: number;
  bands?: GradingScaleConfig['bands'];
}

export async function getGradingScale(): Promise<GradingScaleConfig> {
  try {
    const res = await apiClient.get<GradingScaleConfig>('/api/v1/assessments/grading-scale');
    return res.data || DEFAULT_ETHIOPIAN_MOE_GRADING_SCALE;
  } catch (error) {
    console.warn('Failed to load remote grading scale, using Ministry of Education default:', error);
    return DEFAULT_ETHIOPIAN_MOE_GRADING_SCALE;
  }
}

export async function updateGradingScale(payload: UpdateGradingScalePayload): Promise<GradingScaleConfig> {
  const res = await apiClient.put<GradingScaleConfig>('/api/v1/assessments/grading-scale', payload);
  if (!res.data) throw new Error("Failed to update grading scale"); return res.data;
}
