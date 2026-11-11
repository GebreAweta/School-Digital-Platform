/**
 * Configurable Ethiopian Grading Rules & Scales Engine
 *
 * Provides typed domain models, default Ministry of Education (MoE)
 * secondary/preparatory standards, and dynamic scoring/GPA calculation utilities.
 */

export interface GradeBand {
  grade: string;        // "A+", "A", "B+", "B", "C+", "C", "D", "F"
  labelEn: string;      // "Distinction", "Very Good", etc.
  labelAm: string;      // "እጅግ የላቀ", "በጣም ጥሩ", etc.
  minScorePct: number;  // Inclusive min % (e.g. 90)
  maxScorePct: number;  // Inclusive max % (e.g. 100)
  gradePoint: number;   // 4.0, 3.5, 3.0, 2.5, 2.0, 1.0, 0.0
  isPassing: boolean;
}

export interface GradingScaleConfig {
  id: string;
  name: string;
  passingThresholdPct: number;          // Default 50%
  distinctionThresholdPct: number;      // Default 85%
  continuousAssessmentWeightPct: number; // e.g. 40%
  finalExamWeightPct: number;           // e.g. 60%
  bands: GradeBand[];
}

/**
 * Standard Ethiopian MoE Secondary Curriculum Default Scale (Grades 9-12)
 */
export const DEFAULT_ETHIOPIAN_MOE_GRADING_SCALE: GradingScaleConfig = {
  id: 'moe-standard-sec',
  name: 'FDRE Ministry of Education Standard Secondary & Preparatory Scale',
  passingThresholdPct: 50,
  distinctionThresholdPct: 85,
  continuousAssessmentWeightPct: 40,
  finalExamWeightPct: 60,
  bands: [
    {
      grade: 'A+',
      labelEn: 'High Distinction',
      labelAm: 'እጅግ የላቀ',
      minScorePct: 90,
      maxScorePct: 100,
      gradePoint: 4.0,
      isPassing: true,
    },
    {
      grade: 'A',
      labelEn: 'Very Good',
      labelAm: 'እጅግ በጣም ጥሩ',
      minScorePct: 85,
      maxScorePct: 89.99,
      gradePoint: 4.0,
      isPassing: true,
    },
    {
      grade: 'B+',
      labelEn: 'Good',
      labelAm: 'በጣም ጥሩ',
      minScorePct: 80,
      maxScorePct: 84.99,
      gradePoint: 3.5,
      isPassing: true,
    },
    {
      grade: 'B',
      labelEn: 'Satisfactory',
      labelAm: 'ጥሩ',
      minScorePct: 75,
      maxScorePct: 79.99,
      gradePoint: 3.0,
      isPassing: true,
    },
    {
      grade: 'C+',
      labelEn: 'Fair',
      labelAm: 'አጥጋቢ',
      minScorePct: 65,
      maxScorePct: 74.99,
      gradePoint: 2.5,
      isPassing: true,
    },
    {
      grade: 'C',
      labelEn: 'Pass',
      labelAm: 'ማለፊያ',
      minScorePct: 50,
      maxScorePct: 64.99,
      gradePoint: 2.0,
      isPassing: true,
    },
    {
      grade: 'D',
      labelEn: 'Conditional / Remedial',
      labelAm: 'ዝቅተኛ / ማካካሻ',
      minScorePct: 40,
      maxScorePct: 49.99,
      gradePoint: 1.0,
      isPassing: false,
    },
    {
      grade: 'F',
      labelEn: 'Fail / Unsatisfactory',
      labelAm: 'ወደቀ',
      minScorePct: 0,
      maxScorePct: 39.99,
      gradePoint: 0.0,
      isPassing: false,
    },
  ],
};

/**
 * Calculates letter grade and matched GradeBand dynamically from a score and max possible score.
 * Never hardcodes score cutoffs — evaluates against the provided or default GradingScaleConfig.
 */
export function calculateScoreGrade(
  totalScore: number,
  maxScore: number = 100,
  config: GradingScaleConfig = DEFAULT_ETHIOPIAN_MOE_GRADING_SCALE,
  isExcused: boolean = false,
): { grade: string; labelEn: string; labelAm: string; gradePoint: number; isPassing: boolean; pct: number } {
  if (isExcused) {
    return {
      grade: 'INC',
      labelEn: 'Incomplete (Excused)',
      labelAm: 'ያልተጠናቀቀ (በፈቃድ የቀረ)',
      gradePoint: 0.0,
      isPassing: false,
      pct: 0,
    };
  }

  const safeMax = maxScore > 0 ? maxScore : 100;
  const pct = Math.max(0, Math.min(100, (totalScore / safeMax) * 100));

  // Find matching band sorted by minScorePct descending
  const sortedBands = [...config.bands].sort((a, b) => b.minScorePct - a.minScorePct);
  const matched = sortedBands.find(
    (b) => pct >= b.minScorePct - 0.001 && pct <= (b.maxScorePct >= 100 ? 100.001 : b.maxScorePct + 0.001)
  );

  if (matched) {
    return {
      grade: matched.grade,
      labelEn: matched.labelEn,
      labelAm: matched.labelAm,
      gradePoint: matched.gradePoint,
      isPassing: matched.isPassing,
      pct: Math.round(pct * 10) / 10,
    };
  }

  // Fallback to lowest band if below minimum
  const lowest = sortedBands[sortedBands.length - 1];
  return {
    grade: lowest ? lowest.grade : 'F',
    labelEn: lowest ? lowest.labelEn : 'Fail',
    labelAm: lowest ? lowest.labelAm : 'ወደቀ',
    gradePoint: lowest ? lowest.gradePoint : 0,
    isPassing: false,
    pct: Math.round(pct * 10) / 10,
  };
}

/**
 * Evaluates academic standing based on configurable thresholds.
 */
export function determineAcademicStanding(
  averagePct: number,
  config: GradingScaleConfig = DEFAULT_ETHIOPIAN_MOE_GRADING_SCALE,
  locale: 'en' | 'am' = 'en',
): { standing: string; isPromoted: boolean; isDistinction: boolean } {
  const isDistinction = averagePct >= config.distinctionThresholdPct;
  const isPromoted = averagePct >= config.passingThresholdPct;

  if (isDistinction) {
    return {
      standing: locale === 'am' ? 'በከፍተኛ ማዕረግ ያለፈ' : 'Promoted with High Distinction',
      isPromoted: true,
      isDistinction: true,
    };
  }

  if (isPromoted) {
    return {
      standing: locale === 'am' ? 'ያለፈ' : 'Promoted',
      isPromoted: true,
      isDistinction: false,
    };
  }

  return {
    standing: locale === 'am' ? 'የአካዳሚክ ማስጠንቀቂያ / ማካካሻ' : 'Academic Warning / Remedial',
    isPromoted: false,
    isDistinction: false,
  };
}
