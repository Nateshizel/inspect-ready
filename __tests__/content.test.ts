import { CATEGORIES } from '@/data/lessons';
import { QUESTIONS } from '@/data/quiz';

// Facts corrected by the Dec 8, 2026 HUD content review. Keep them from coming back.
const lesson = (title: string) => CATEGORIES.flatMap((c) => c.lessons).find((l) => l.title === title)!;

describe('HUD content review fixes', () => {
  it('uses 2 business days for proof of 24-hour fixes, not 72 hours', () => {
    expect(lesson('After the inspection').checks).toMatch(/2 business days/);
    expect(QUESTIONS.find((q) => q.id === 'proof-2bd')?.options[1]).toBe('2 business days');
    expect(QUESTIONS.some((q) => q.id === 'proof-72')).toBe(false);
  });

  it('lists the inspectable areas from the V3.0 standards', () => {
    expect(lesson('Door: fire labeled').areas).toBe('UI');
    expect(lesson('Window').areas).toBe('UI');
    expect(lesson('Egress').areas).toBe('UIO');
    expect(lesson('Heating and cooling (HVAC)').areas).toBe('UIO');
  });

  it('says every Outside outlet needs GFCI', () => {
    expect(lesson('GFCI and AFCI protection').checks).toMatch(/Outside: every outlet needs GFCI/);
  });
});
