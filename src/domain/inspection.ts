// Practice voucher (HCV) inspection: pick what you found, get the result and the fix list.
// Pure functions so they can be tested without the app.
import { timeframe } from './rules';
import type { Area, Deficiency, Severity } from './types';

export type Finding = { deficiencyId: string; area: Area; note?: string };

export type FindingResult = Finding & {
  deficiency: Deficiency;
  severity: Severity;
  fails: boolean;
  dueLabel: string;
  dueDate: Date | null;
};

export type InspectionResult = {
  pass: boolean;
  findings: FindingResult[];
  bySeverity: Record<Severity, number>;
};

const ORDER: Severity[] = ['LT', 'S', 'M', 'L'];

export function evaluateHcvInspection(findings: Finding[], lookup: Record<string, Deficiency>, inspectedOn = new Date()): InspectionResult {
  const results: FindingResult[] = [];
  for (const f of findings) {
    const deficiency = lookup[f.deficiencyId];
    const severity = deficiency?.hcv[f.area];
    if (!deficiency || !severity) continue; // not a valid deficiency for that area
    const tf = timeframe('hcv', severity);
    results.push({
      ...f,
      deficiency,
      severity,
      fails: tf.fails,
      dueLabel: tf.label,
      dueDate: tf.hours == null ? null : new Date(inspectedOn.getTime() + tf.hours * 3600 * 1000),
    });
  }
  results.sort((a, b) => ORDER.indexOf(a.severity) - ORDER.indexOf(b.severity));
  const bySeverity = { LT: 0, S: 0, M: 0, L: 0 } as Record<Severity, number>;
  for (const r of results) bySeverity[r.severity]++;
  return { pass: results.every((r) => !r.fails), findings: results, bySeverity };
}
