// The NSPIRE deficiency data the whole app reads from.
// One record per deficiency, with its severity in each area and its source (CLAUDE.md task 3).
import { AREAS, type Deficiency, type Standard } from '@/domain/types';
import { HCV_DEFICIENCIES } from './generated/hcvDeficiencies';

const CHECKLIST_SOURCE = 'HUD NSPIRE HCV/PBV Inspection Checklist (OMB 2577-0289)';
const CHECKLIST_VERIFIED = '2026-12-08';

/**
 * Rows where HUD's HCV checklist and the NSPIRE standards (V3.0) disagree. Nathan chose on Dec 8, 2026
 * to follow the standards. For vouchers the result is the same (fail); public housing deadlines change.
 */
const STANDARD_OVERRIDES: Record<string, { hcv: Deficiency['hcv']; note: string; source: string }> = {
  'door-entry-3': {
    hcv: { unit: 'M', inside: 'M' },
    note: 'HUD\'s HCV checklist lists this as Severe in the Unit. The NSPIRE Entry Door standard (V3.0) says Moderate, and the app follows the standard.',
    source: 'NSPIRE Door - Entry standard V3.0',
  },
  'sprinkler-assembly-2': {
    hcv: { unit: 'LT', inside: 'LT', outside: 'LT' },
    note: 'HUD\'s HCV checklist lists this for Unit and Inside only. The NSPIRE Sprinkler Assembly standard (V3.0) also includes Outside, and the app follows the standard.',
    source: 'NSPIRE Sprinkler Assembly standard V3.0',
  },
};

export const DEFICIENCIES: Deficiency[] = HCV_DEFICIENCIES.map((d) => {
  const o = STANDARD_OVERRIDES[d.id];
  if (o) return { ...d, hcv: o.hcv, note: o.note, source: { title: o.source, url: 'https://www.hud.gov/reac/nspire-standards', verified: '2026-12-08' } };
  return { ...d, source: { title: CHECKLIST_SOURCE, locator: `page ${d.page}`, verified: CHECKLIST_VERIFIED } };
});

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
