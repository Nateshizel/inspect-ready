import { computeScore, emptyCounts } from '@/domain/scoring';

const counts = (fill: (c: ReturnType<typeof emptyCounts>) => void) => { const c = emptyCounts(); fill(c); return c; };

describe('computeScore (Final NSPIRE Scoring Notice)', () => {
  it('scores 100 with no defects', () => {
    const r = computeScore(emptyCounts(), emptyCounts(), 10);
    expect(r.score).toBe(100);
    expect(r.pass).toBe(true);
  });

  it('divides deductions by units inspected', () => {
    // 1 Life-Threatening defect in a unit = 60 points; 60 / 10 units = 6 per unit.
    const r = computeScore(counts((c) => { c.LT.unit = 1; }), emptyCounts(), 10);
    expect(r.perUnit).toBe(6);
    expect(r.score).toBe(94);
  });

  it('uses the Table 1 values for each area', () => {
    const r = computeScore(counts((c) => { c.S.outside = 1; c.M.inside = 2; c.L.unit = 5; }), emptyCounts(), 1);
    // 12.2 + 2 * 5.0 + 5 * 2.4 = 34.2
    expect(r.totalDeduction).toBe(34.2);
    expect(r.score).toBe(66);
  });

  it('rounds a score between 59 and 60 down to 59 (fail)', () => {
    // 40.5 points per unit -> 59.5
    const r = computeScore(counts((c) => { c.M.outside = 9; }), emptyCounts(), 1);
    expect(r.score).toBe(59);
    expect(r.pass).toBe(false);
  });

  it('fails on the unit threshold even when the overall score is 60 or more', () => {
    // 3 LT unit defects over 5 units = 36 unit points per unit -> raw 64, but threshold is 30
    const r = computeScore(counts((c) => { c.LT.unit = 3; }), emptyCounts(), 5);
    expect(r.unitThresholdFailed).toBe(true);
    expect(r.score).toBe(59);
    expect(r.pass).toBe(false);
  });

  it('does not count non-scored defects', () => {
    const total = counts((c) => { c.LT.unit = 2; });
    const nonScored = counts((c) => { c.LT.unit = 2; });
    expect(computeScore(total, nonScored, 4).score).toBe(100);
  });

  it('never goes below 0 and flags enforcement referral', () => {
    const r = computeScore(counts((c) => { c.LT.inside = 10; }), emptyCounts(), 1);
    expect(r.score).toBe(0);
    expect(r.enforcementReferral).toBe(true);
  });

  it('warns when more than 32 units are entered', () => {
    expect(computeScore(emptyCounts(), emptyCounts(), 35).warnings.join(' ')).toMatch(/32/);
  });
});
