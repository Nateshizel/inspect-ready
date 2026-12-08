import { DEFICIENCIES, DEFICIENCY_BY_ID } from '@/data/deficiencies';
import { QUESTIONS } from '@/data/quiz';
import { evaluateInspection } from '@/domain/inspection';
import { forProgram } from '@/domain/questionBank';
import { timeframe } from '@/domain/rules';
import { isNonScored } from '@/domain/scoring';

const start = new Date('2026-12-08T10:00:00Z');
const find = (id: string) => DEFICIENCY_BY_ID[id];

describe('program rules', () => {
  it('uses 24 CFR 5.711 deadlines for public housing', () => {
    expect(timeframe('public', 'S').label).toBe('24 hours');
    expect(timeframe('public', 'M').label).toBe('30 days');
    expect(timeframe('public', 'L').label).toBe('60 days');
  });

  it('uses the HCV checklist deadlines for vouchers', () => {
    expect(timeframe('hcv', 'S').label).toBe('30 days');
    expect(timeframe('hcv', 'L').fails).toBe(false);
  });

  it('gives a Severe item 24 hours in public housing and 30 days for vouchers', () => {
    const severe = DEFICIENCIES.find((d) => d.hcv.unit === 'S')!;
    const f = [{ deficiencyId: severe.id, area: 'unit' as const }];
    expect(evaluateInspection('public', f, DEFICIENCY_BY_ID, start).findings[0].dueDate?.toISOString()).toBe('2026-12-09T10:00:00.000Z');
    expect(evaluateInspection('hcv', f, DEFICIENCY_BY_ID, start).findings[0].dueDate?.toISOString()).toBe('2027-01-07T10:00:00.000Z');
  });

  it('gives a Low item a 60-day deadline in public housing', () => {
    const low = DEFICIENCIES.find((d) => d.hcv.outside === 'L')!;
    const r = evaluateInspection('public', [{ deficiencyId: low.id, area: 'outside' }], DEFICIENCY_BY_ID, start);
    expect(r.findings[0].dueLabel).toBe('60 days');
    expect(r.score?.score).toBe(98);
  });

  it('scores a public housing practice inspection as a 1-unit sample', () => {
    const r = evaluateInspection('public', [{ deficiencyId: 'exterior-sign-x', area: 'unit' }, { deficiencyId: 'entry-door-x', area: 'unit' }], DEFICIENCY_BY_ID);
    expect(r.score?.score).toBe(100); // unknown ids are ignored
    const lt = DEFICIENCIES.find((d) => d.hcv.unit === 'LT' && !isNonScored(d.id))!;
    const r2 = evaluateInspection('public', [{ deficiencyId: lt.id, area: 'unit' }], DEFICIENCY_BY_ID);
    expect(r2.score?.score).toBe(40);
    expect(r2.pass).toBe(false);
  });

  it('does not score smoke alarm defects in public housing but still requires a 24-hour fix', () => {
    expect(find('smoke-alarm-2')).toBeDefined();
    const r = evaluateInspection('public', [{ deficiencyId: 'smoke-alarm-2', area: 'unit' }], DEFICIENCY_BY_ID, start);
    expect(r.findings[0].nonScored).toBe(true);
    expect(r.findings[0].dueLabel).toBe('24 hours');
    expect(r.score?.score).toBe(100);
  });

  it('only asks each program its own questions', () => {
    const hcv = forProgram(QUESTIONS, 'hcv');
    const ph = forProgram(QUESTIONS, 'public');
    expect(hcv.some((q) => q.program === 'public')).toBe(false);
    expect(ph.some((q) => q.program === 'hcv')).toBe(false);
    expect(ph.filter((q) => q.program === 'public').length).toBeGreaterThan(100);
  });
});

describe('non-scored list (Final Scoring Notice IV.D)', () => {
  it('matches the confirmed list exactly', () => {
    const ids = DEFICIENCIES.filter((d) => isNonScored(d.id)).map((d) => `${d.standard}: ${d.text}`);
    expect(ids).toEqual([
      'Call-For-Aid System: System is blocked, or pull cord is higher than 6 inches off the floor.',
      'Carbon Monoxide: Carbon monoxide alarm is missing, not installed, or not installed in a proper location.',
      'Carbon Monoxide: Carbon monoxide alarm is obstructed.',
      'Carbon Monoxide: Carbon monoxide alarm does not produce an audio or visual alarm when tested.',
      'Handrail: Handrail is missing.',
      'Handrail: Handrail is not installed where required.',
      'Smoke Alarm: Smoke alarm is not installed where required.',
      'Smoke Alarm: Smoke alarm is obstructed.',
      'Smoke Alarm: Smoke alarm does not produce an audio or visual alarm when tested.',
    ]);
    expect(DEFICIENCIES.filter((d) => d.standardId === 'smoke-alarm').every((d) => isNonScored(d.id))).toBe(true);
    expect(DEFICIENCIES.filter((d) => d.standardId === 'carbon-monoxide').every((d) => isNonScored(d.id))).toBe(true);
    for (const std of ['door-fire', 'guardrail', 'electrical-gfci-afci', 'minimum-electrical-and-lighting']) {
      expect(DEFICIENCIES.filter((d) => d.standardId === std).some((d) => isNonScored(d.id))).toBe(false);
    }
  });
});
