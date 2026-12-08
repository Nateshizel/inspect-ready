// NSPIRE inspection score for public housing and multifamily properties.
// Source: Final NSPIRE Scoring Notice, 88 FR 43989 (July 7, 2023), Table 1 and the scoring method.
// https://www.federalregister.gov/documents/2023/07/07/2023-14362
// Voucher (HCV) inspections are pass/fail per unit and are not scored this way.
import type { Area, Severity, SourceRef } from './types';

export const SCORING_SOURCE: SourceRef = {
  title: 'Final NSPIRE Scoring Notice, 88 FR 43989 (July 7, 2023)',
  url: 'https://www.federalregister.gov/documents/2023/07/07/2023-14362/national-standards-for-the-physical-inspection-of-real-estate-and-associated-protocols-scoring',
  locator: 'Table 1, Defect Severity Values',
  verified: '2026-12-08',
};

/** Points deducted per defect (Table 1). */
export const DEFECT_VALUES: Record<Severity, Record<Area, number>> = {
  LT: { outside: 49.6, inside: 54.5, unit: 60.0 },
  S: { outside: 12.2, inside: 13.4, unit: 14.8 },
  M: { outside: 4.5, inside: 5.0, unit: 5.5 },
  L: { outside: 2.0, inside: 2.2, unit: 2.4 },
};

export const PASSING_SCORE = 60;
export const UNIT_THRESHOLD = 30;
export const MAX_SAMPLE = 32;
/** Scores of 30 or less are referred to HUD's Departmental Enforcement Center. */
export const ENFORCEMENT_REFERRAL_SCORE = 30;

/**
 * Not scored, per the Final Scoring Notice, section IV.D (they still must be fixed on time):
 * all smoke alarm and carbon monoxide alarm deficiencies, only the call-for-aid "blocked or pull cord
 * higher than 6 inches" deficiency, and only the handrail "missing" and "not installed where required"
 * deficiencies. Fire labeled doors, guardrails, and the new affirmative requirements are scored as of
 * October 1, 2026 (FR Doc 2026-19881), so they are not on this list. Confirmed by the HUD review, Dec 8 2026.
 */
export const NON_SCORED_IDS = new Set([
  'smoke-alarm-1', 'smoke-alarm-2', 'smoke-alarm-3',
  'carbon-monoxide-1', 'carbon-monoxide-2', 'carbon-monoxide-3',
  'call-for-aid-system-1',
  'handrail-1', 'handrail-4',
]);
export const isNonScored = (deficiencyId: string) => NON_SCORED_IDS.has(deficiencyId);

export type DefectCounts = Record<Severity, Record<Area, number>>;

export const emptyCounts = (): DefectCounts => ({
  LT: { outside: 0, inside: 0, unit: 0 },
  S: { outside: 0, inside: 0, unit: 0 },
  M: { outside: 0, inside: 0, unit: 0 },
  L: { outside: 0, inside: 0, unit: 0 },
});

export type ScoreResult = {
  /** Total points deducted, before dividing by units. */
  totalDeduction: number;
  /** Points deducted per unit inspected, all areas. */
  perUnit: number;
  /** Points deducted per unit inspected, Unit area only (the unit threshold check). */
  unitPerUnit: number;
  /** Final score, 0 to 100, after rounding and the unit threshold rule. */
  score: number;
  pass: boolean;
  unitThresholdFailed: boolean;
  enforcementReferral: boolean;
  /** Notes for the user, such as a sample above 32 units. */
  warnings: string[];
};

/**
 * Estimate an NSPIRE score.
 * @param total   all defects found, by severity and area
 * @param nonScored defects that HUD does not score (for example smoke alarm defects), same shape
 * @param unitsInspected units in the inspection sample
 */
export function computeScore(total: DefectCounts, nonScored: DefectCounts, unitsInspected: number): ScoreResult {
  const warnings: string[] = [];
  if (!(unitsInspected >= 1)) {
    return { totalDeduction: 0, perUnit: 0, unitPerUnit: 0, score: 100, pass: true, unitThresholdFailed: false, enforcementReferral: false, warnings: ['Enter at least 1 unit inspected.'] };
  }
  if (unitsInspected > MAX_SAMPLE) warnings.push(`Under NSPIRE, no more than ${MAX_SAMPLE} units are included in the inspection sample.`);

  let totalDeduction = 0;
  let unitDeduction = 0;
  for (const sev of Object.keys(DEFECT_VALUES) as Severity[]) {
    for (const area of Object.keys(DEFECT_VALUES[sev]) as Area[]) {
      const scored = Math.max(0, (total[sev][area] || 0) - (nonScored[sev][area] || 0));
      if ((nonScored[sev][area] || 0) > (total[sev][area] || 0)) warnings.push('Some non-scored counts are higher than the total found. They were capped.');
      const points = scored * DEFECT_VALUES[sev][area];
      totalDeduction += points;
      if (area === 'unit') unitDeduction += points;
    }
  }
  const perUnit = totalDeduction / unitsInspected;
  const unitPerUnit = unitDeduction / unitsInspected;
  const raw = Math.max(0, 100 - perUnit);

  // Rounded to the nearest whole number, except 59 to 60 always rounds down to 59.
  let score = raw >= 59 && raw < 60 ? 59 : Math.round(raw);
  const unitThresholdFailed = unitPerUnit >= UNIT_THRESHOLD;
  if (unitThresholdFailed && score >= PASSING_SCORE) score = 59;

  return {
    totalDeduction: round1(totalDeduction),
    perUnit: round1(perUnit),
    unitPerUnit: round1(unitPerUnit),
    score,
    pass: score >= PASSING_SCORE,
    unitThresholdFailed,
    enforcementReferral: score <= ENFORCEMENT_REFERRAL_SCORE,
    warnings: [...new Set(warnings)],
  };
}

const round1 = (n: number) => Math.round(n * 10) / 10;
