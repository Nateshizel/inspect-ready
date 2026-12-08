// Builds practice questions from the deficiency data, so every generated question traces
// to a line of HUD's checklist. Hand-written questions live in src/data/quiz.ts.
import { AREA_NAME, SEVERITY_NAME, timeframe } from './rules';
import { AREAS, SEVERITIES, type Deficiency } from './types';

export type Question = {
  id: string;
  scenario: string;
  prompt: string;
  options: string[];
  correct: number;
  explain: string;
  source: string;
  /** Standard this question belongs to, for "weak areas" stats. */
  standardId?: string;
};

const SEV_OPTIONS = SEVERITIES.map((s) => SEVERITY_NAME[s]);
const shortText = (t: string) => t.replace(/\.$/, '');

/** "What severity is this deficiency in the <area>?" One question per deficiency and area. */
export function severityQuestions(defs: Deficiency[]): Question[] {
  const out: Question[] = [];
  for (const d of defs) {
    for (const area of AREAS) {
      const sev = d.hcv[area];
      if (!sev) continue;
      const tf = timeframe('hcv', sev);
      out.push({
        id: `sev:${d.id}:${area}`,
        scenario: `${d.standard} · ${AREA_NAME[area]}`,
        prompt: `In a voucher inspection, you find this in the ${AREA_NAME[area]} area: "${shortText(d.text)}." What severity is it?`,
        options: SEV_OPTIONS,
        correct: SEVERITIES.indexOf(sev),
        explain: `HUD lists it as ${SEVERITY_NAME[sev]} in the ${AREA_NAME[area]} area. For vouchers that means: ${tf.fails ? `fail, fix within ${tf.label}` : 'pass, no deadline'}.${d.affirmative.includes(area) ? ' It is also an affirmative habitability requirement.' : ''}`,
        source: `${d.source.title}, ${d.source.locator}`,
        standardId: d.standardId,
      });
    }
  }
  return out;
}

/** "Does this pass or fail for vouchers?" Uses Low and Moderate items, where people most often guess wrong. */
export function passFailQuestions(defs: Deficiency[]): Question[] {
  const out: Question[] = [];
  for (const d of defs) {
    const area = AREAS.find((a) => d.hcv[a] === 'L' || d.hcv[a] === 'M');
    if (!area) continue;
    const sev = d.hcv[area]!;
    const pass = !timeframe('hcv', sev).fails;
    out.push({
      id: `pf:${d.id}:${area}`,
      scenario: `${d.standard} · ${AREA_NAME[area]}`,
      prompt: `Voucher unit, ${AREA_NAME[area]} area: "${shortText(d.text)}." If that is the only problem you find, does the unit pass?`,
      options: ['Pass', 'Fail'],
      correct: pass ? 0 : 1,
      explain: `It is ${SEVERITY_NAME[sev]}. In the voucher program only Low deficiencies pass.`,
      source: `${d.source.title}, ${d.source.locator}`,
      standardId: d.standardId,
    });
  }
  return out;
}
