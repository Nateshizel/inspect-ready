// The NSPIRE deficiency data the whole app reads from.
// One record per deficiency, with its severity in each area and its source (CLAUDE.md task 3).
import { AREAS, type Deficiency, type Standard } from '@/domain/types';
import { HCV_DEFICIENCIES } from './generated/hcvDeficiencies';

const CHECKLIST_SOURCE = 'HUD NSPIRE HCV/PBV Inspection Checklist (OMB 2577-0289)';
const CHECKLIST_VERIFIED = '2026-12-08';

export const DEFICIENCIES: Deficiency[] = HCV_DEFICIENCIES.map((d) => ({
  ...d,
  source: { title: CHECKLIST_SOURCE, locator: `page ${d.page}`, verified: CHECKLIST_VERIFIED },
}));

export const DEFICIENCY_BY_ID: Record<string, Deficiency> = Object.fromEntries(DEFICIENCIES.map((d) => [d.id, d]));

export const STANDARDS: Standard[] = (() => {
  const map = new Map<string, Standard>();
  for (const d of DEFICIENCIES) {
    const s = map.get(d.standardId) ?? { id: d.standardId, name: d.standard, areas: [], deficiencies: [] };
    s.deficiencies.push(d);
    for (const a of AREAS) if (d.hcv[a] && !s.areas.includes(a)) s.areas.push(a);
    map.set(d.standardId, s);
  }
  for (const s of map.values()) s.areas.sort((a, b) => AREAS.indexOf(a) - AREAS.indexOf(b));
  return [...map.values()];
})();

export const STANDARD_BY_ID: Record<string, Standard> = Object.fromEntries(STANDARDS.map((s) => [s.id, s]));

/** Plain search over standard names and deficiency text. */
export function searchDeficiencies(query: string): Deficiency[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return DEFICIENCIES;
  return DEFICIENCIES.filter((d) => {
    const hay = `${d.standard} ${d.text}`.toLowerCase();
    return words.every((w) => hay.includes(w));
  });
}
