import { DEFICIENCIES, STANDARDS } from '@/data/deficiencies';
import { LESSON_STANDARD_LINKS, standardForLesson } from '@/data/lessonStandards';
import { DECKS, QUESTIONS } from '@/data/quiz';
import { evaluateHcvInspection } from '@/domain/inspection';
import { SEVERITIES } from '@/domain/types';
import { DEFICIENCY_BY_ID } from '@/data/deficiencies';

describe('deficiency data', () => {
  it('has all 63 NSPIRE standards', () => expect(STANDARDS).toHaveLength(63));

  it('gives every deficiency a severity, text, and source', () => {
    for (const d of DEFICIENCIES) {
      expect(d.text.length).toBeGreaterThan(5);
      const sevs = Object.values(d.hcv);
      expect(sevs.length).toBeGreaterThan(0);
      for (const s of sevs) expect(SEVERITIES).toContain(s);
      expect(d.source.title).toBeTruthy();
      expect(d.source.verified).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      for (const a of d.affirmative) expect(d.hcv[a]).toBeDefined();
    }
  });

  it('uses unique ids', () => {
    expect(new Set(DEFICIENCIES.map((d) => d.id)).size).toBe(DEFICIENCIES.length);
    expect(new Set(QUESTIONS.map((q) => q.id)).size).toBe(QUESTIONS.length);
    for (const deck of DECKS) expect(new Set(deck.cards.map((c) => c.id)).size).toBe(deck.cards.length);
  });

  it('matches spot checks against the HUD checklist PDF', () => {
    const find = (t: string) => DEFICIENCIES.find((d) => d.text.startsWith(t))!;
    expect(find('Carbon monoxide alarm is missing').hcv).toEqual({ unit: 'LT' });
    expect(find('An unprotected outlet is present within six feet').hcv).toEqual({ unit: 'S', inside: 'S', outside: 'S' });
    expect(find('An unprotected outlet is present within six feet').affirmative).toEqual(['unit', 'inside', 'outside']);
    expect(find('Entry door is missing').hcv).toEqual({ unit: 'LT', inside: 'S' });
    expect(find('Exterior dryer vent cover').hcv).toEqual({ outside: 'L' });
  });

  it('links every standard lesson to a standard', () => {
    for (const title of Object.keys(LESSON_STANDARD_LINKS)) expect(standardForLesson(title)).toBeDefined();
  });

  it('builds valid questions', () => {
    expect(QUESTIONS.length).toBeGreaterThan(150);
    for (const q of QUESTIONS) {
      expect(q.correct).toBeGreaterThanOrEqual(0);
      expect(q.correct).toBeLessThan(q.options.length);
      expect(q.source).toBeTruthy();
    }
  });
});

describe('evaluateHcvInspection', () => {
  const low = DEFICIENCIES.find((d) => d.hcv.outside === 'L')!;
  const lt = DEFICIENCIES.find((d) => d.hcv.unit === 'LT')!;

  it('passes with only Low deficiencies', () => {
    const r = evaluateHcvInspection([{ deficiencyId: low.id, area: 'outside' }], DEFICIENCY_BY_ID);
    expect(r.pass).toBe(true);
    expect(r.findings[0].dueDate).toBeNull();
  });

  it('fails with a Life-Threatening deficiency due in 24 hours', () => {
    const start = new Date('2026-12-08T10:00:00Z');
    const r = evaluateHcvInspection([{ deficiencyId: low.id, area: 'outside' }, { deficiencyId: lt.id, area: 'unit' }], DEFICIENCY_BY_ID, start);
    expect(r.pass).toBe(false);
    expect(r.findings[0].severity).toBe('LT');
    expect(r.findings[0].dueDate?.toISOString()).toBe('2026-12-09T10:00:00.000Z');
  });

  it('ignores a deficiency in an area where it does not apply', () => {
    const unitOnly = DEFICIENCIES.find((d) => d.hcv.unit && !d.hcv.outside)!;
    expect(evaluateHcvInspection([{ deficiencyId: unitOnly.id, area: 'outside' }], DEFICIENCY_BY_ID).findings).toHaveLength(0);
  });
});
