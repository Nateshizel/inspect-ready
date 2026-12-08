// Practice inspection: pick what you found, get the result and the fix list, for either program.
// Pure functions so they can be tested without the app.
import { timeframe } from './rules';
import { computeScore, emptyCounts, isNonScored, type ScoreResult } from './scoring';
import type { Area, Deficiency, Program, Severity } from './types';

export type Finding = { deficiencyId: string; area: Area; note?: string };

export type FindingResult = Finding & {
  deficiency: Deficiency;
  severity: Severity;
  fails: boolean;
  dueLabel: string;
  dueDate: Date | null;
  /** Public housing only: HUD does not score this defect (it still must be fixed). */
  nonScored: boolean;
};

export type InspectionResult = {
  program: Program;
  /** Vouchers: the unit passes or fails. Public housing: true when the estimated score is 60 or more. */
  pass: boolean;
  findings: FindingResult[];
  bySeverity: Record<Severity, number>;
  /** Public housing only: score estimate treating this as a one-unit sample. */
  score: ScoreResult | null;
};

const ORDER: Severity[] = ['LT', 'S', 'M', 'L'];

export function evaluateInspection(program: Program, findings: Finding[], lookup: Record<string, Deficiency>, inspectedOn = new Date()): InspectionResult {
  const results: FindingResult[] = [];
  const total = emptyCounts();
  const non = emptyCounts();
  for (const f of findings) {
    const deficiency = lookup[f.deficiencyId];
    const severity = deficiency?.hcv[f.area];
    if (!deficiency || !severity) continue; // not a valid deficiency for that area
    const tf = timeframe(program, severity);
    const nonScored = program === 'public' && isNonScored(deficiency.id);
    total[severity][f.area]++;
    if (nonScored) non[severity][f.area]++;
    results.push({
      ...f,
      deficiency,
      severity,
      fails: tf.fails,
      dueLabel: tf.label,
      dueDate: tf.hours == null ? null : new Date(inspectedOn.getTime() + tf.hours * 3600 * 1000),
      nonScored,
    });
  }
  results.sort((a, b) => ORDER.indexOf(a.severity) - ORDER.indexOf(b.severity));
  const bySeverity = { LT: 0, S: 0, M: 0, L: 0 } as Record<Severity, number>;
  for (const r of results) bySeverity[r.severity]++;
  const score = program === 'public' ? computeScore(total, non, 1) : null;
  return { program, pass: score ? score.pass : results.every((r) => !r.fails), findings: results, bySeverity, score };
}

/** Voucher-only shortcut kept for older code and tests. */
export const evaluateHcvInspection = (findings: Finding[], lookup: Record<string, Deficiency>, inspectedOn = new Date()) =>
  evaluateInspection('hcv', findings, lookup, inspectedOn);
