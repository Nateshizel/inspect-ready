// Builds practice questions from the deficiency data, so every generated question traces
// to a line of HUD's checklist. Hand-written questions live in src/data/quiz.ts.
import { AREA_NAME, SEVERITY_NAME, timeframe } from './rules';
import { AREAS, SEVERITIES, type Deficiency, type Program } from './types';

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
  /** Only asked when studying this program. Leave out for questions true in every program. */
  program?: Program;
};

const SEV_OPTIONS = SEVERITIES.map((s) => SEVERITY_NAME[s]);
/** "Title, page 3" or just the title when there is no page. */
export const sourceText = (d: Deficiency) => (d.source.locator ? `${d.source.title}, ${d.source.locator}` : d.source.title);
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
        prompt: `During an inspection, you find this in the ${AREA_NAME[area]} area: "${shortText(d.text)}." What severity is it?`,
        options: SEV_OPTIONS,
        correct: SEVERITIES.indexOf(sev),
        explain: `HUD lists it as ${SEVERITY_NAME[sev]} in the ${AREA_NAME[area]} area. Vouchers: ${tf.fails ? `fail, fix within ${tf.label}` : 'passes, no deadline'}. Public housing: fix within ${timeframe('public', sev).label}.${d.affirmative.includes(area) ? ' It is also an affirmative habitability requirement.' : ''}`,
        source: sourceText(d),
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
      source: sourceText(d),
      standardId: d.standardId,
      program: 'hcv',
    });
  }
  return out;
}

const PH_OPTIONS = ['24 hours', '30 days', '60 days'];

/** "In public housing, how long does the owner have to fix this?" One per deficiency. */
export function publicTimeframeQuestions(defs: Deficiency[]): Question[] {
  const out: Question[] = [];
  for (const d of defs) {
    const area = AREAS.find((a) => d.hcv[a]);
    if (!area) continue;
    const sev = d.hcv[area]!;
    const tf = timeframe('public', sev);
    out.push({
      id: `ph:${d.id}:${area}`,
      scenario: `Public housing · ${d.standard}`,
      prompt: `Public housing, ${AREA_NAME[area]} area: "${shortText(d.text)}." How long does the owner have to fix it?`,
      options: PH_OPTIONS,
      correct: PH_OPTIONS.indexOf(tf.label),
      explain: `It is ${SEVERITY_NAME[sev]}. In public housing and multifamily: Life-Threatening and Severe 24 hours, Moderate 30 days, Low 60 days.`,
      source: `${sourceText(d)}; 24 CFR 5.711`,
      standardId: d.standardId,
      program: 'public',
    });
  }
  return out;
}

/** Questions for one program: shared ones plus that program's own. */
export const forProgram = (qs: Question[], program: Program) => qs.filter((q) => !q.program || q.program === program);
