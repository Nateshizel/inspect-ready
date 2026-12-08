import { passFailQuestions, publicTimeframeQuestions, severityQuestions, type Question } from '@/domain/questionBank';
import { AREAS } from '@/domain/types';
import { AREA_NAME, SEVERITY_NAME, timeframe } from '@/domain/rules';
import { DEFICIENCIES } from './deficiencies';
import { CATEGORIES } from './lessons';

export type { Question } from '@/domain/questionBank';

// Every answer here is checked against HUD sources listed in `source`.
// Hand-written scenario questions. Every answer is checked against the HUD source in `source`.
export const HANDWRITTEN: Question[] = [
  {
    id: 'gfci-6ft', scenario: 'Kitchen',
    prompt: 'An outlet sits 4 feet from the center of the kitchen sink. What must it have?',
    options: ['A cover plate only', 'GFCI protection', 'Its own dedicated circuit', 'Nothing, it is over 3 feet away'],
    correct: 1,
    explain: 'Outlets within 6 feet of a water source must be GFCI protected. Distance is measured from the center of the sink.',
    source: '24 CFR 5.703',
  },
  {
    id: 'severe-hcv', program: 'hcv', scenario: 'Voucher unit',
    prompt: 'You find a Severe deficiency in a Housing Choice Voucher unit. How long does the owner have to fix it?',
    options: ['24 hours', '30 days', '60 days', 'It does not need fixing'],
    correct: 1,
    explain: 'Severe items get 30 days in the voucher program. In public housing and multifamily, Severe items must be fixed in 24 hours.',
    source: 'HUD NSPIRE terms and definitions',
  },
  {
    id: 'three-areas', scenario: 'Basics',
    prompt: 'What are the three NSPIRE inspectable areas?',
    options: ['Kitchen, Bath, Bedroom', 'Unit, Inside, Outside', 'Front, Back, Roof', 'Site, Building, Office'],
    correct: 1,
    explain: 'Unit is the home itself. Inside is common areas and building systems. Outside is the site and building envelope.',
    source: 'NSPIRE final rule',
  },
  {
    id: 'low-hcv', program: 'hcv', scenario: 'Voucher unit',
    prompt: 'A voucher unit has only a Low deficiency. What is the result?',
    options: ['Fail', 'Pass', 'Fix within 24 hours', 'Re-inspect tomorrow'],
    correct: 1,
    explain: 'Low deficiencies pass in the voucher program. In public housing and multifamily they must be fixed within 60 days.',
    source: 'NSPIRE standards notice',
  },
  {
    id: 'lt-24', scenario: 'Any program',
    prompt: 'How fast must a Life-Threatening deficiency be corrected?',
    options: ['24 hours', '72 hours', '30 days', '60 days'],
    correct: 0,
    explain: 'All Life-Threatening deficiencies must be corrected within 24 hours in every program.',
    source: '24 CFR 5.711',
  },
  {
    id: 'min-electric', scenario: 'Bedroom',
    prompt: 'What is the minimum for outlets and lights in each room people live in?',
    options: ['One outlet', 'Two working outlets, or one outlet and a permanent light', 'Three outlets', 'One ceiling light'],
    correct: 1,
    explain: 'Each habitable room needs two working outlets, or one working outlet and a permanently installed light.',
    source: '24 CFR 5.703',
  },
  {
    id: 'hcv-deadline', program: 'hcv', scenario: 'Program rules',
    prompt: 'What is the NSPIRE compliance deadline for voucher programs?',
    options: ['October 1, 2025', 'July 1, 2023', 'February 1, 2027', 'There is none'],
    correct: 2,
    explain: 'HUD extended the voucher compliance date to February 1, 2027.',
    source: 'PIH 2026-18',
  },
  {
    id: 'moderate-30', program: 'public', scenario: 'Public housing',
    prompt: 'In public housing, how long does the owner have to fix a Moderate deficiency?',
    options: ['24 hours', '30 days', '60 days', '90 days'],
    correct: 1,
    explain: 'Moderate deficiencies must be corrected within 30 days.',
    source: '24 CFR 5.711',
  },
  {
    id: 'proof-2bd', program: 'public', scenario: 'After the inspection',
    prompt: 'In public housing and multifamily, after the 24-hour fix deadline, how long does the owner have to send proof of the fix?',
    options: ['24 hours', '2 business days', '72 hours', '7 days'],
    correct: 1,
    explain: 'Owners fix Life-Threatening and Severe items within 24 hours, then certify with evidence within 2 business days after that deadline. Over a weekend that can be more than 72 hours.',
    source: '24 CFR 5.711(c)(1)',
  },
  {
    id: 'elevator-area', scenario: 'Building systems',
    prompt: 'Which inspectable area does the Elevator standard apply to?',
    options: ['Unit only', 'Inside only', 'Outside only', 'All three'],
    correct: 1,
    explain: 'HUD lists the Elevator standard under Inside only.',
    source: 'hud.gov/reac/nspire-standards',
  },
];

/** Every question the app can ask: hand-written ones first, then ones built from HUD's checklist. */
export const QUESTIONS: Question[] = [...HANDWRITTEN, ...severityQuestions(DEFICIENCIES), ...passFailQuestions(DEFICIENCIES), ...publicTimeframeQuestions(DEFICIENCIES)];
export const QUESTION_BY_ID: Record<string, Question> = Object.fromEntries(QUESTIONS.map((q) => [q.id, q]));

export type Card = { id: string; front: string; back: string; more?: string; source: string };

const TIMEFRAMES: Card[] = [
  { id: 'tf-severe-hcv', front: 'A Severe deficiency is found in a voucher unit. How long to fix it?', back: '30 days', more: 'In public housing and multifamily, Severe items must be fixed within 24 hours.', source: '24 CFR 5.711; HUD NSPIRE terms' },
  { id: 'tf-gfci', front: 'Inside a unit, outlets within how many feet of a water source need GFCI protection?', back: '6 feet', more: 'Unit and Inside: measured from the center of the sink, tub, shower, faucet, or toilet in the same room. Outside: every outlet needs GFCI, with no distance rule.', source: '24 CFR 5.703; NSPIRE GFCI or AFCI standard V3.0' },
  { id: 'tf-areas', front: 'Name the three NSPIRE inspectable areas.', back: 'Unit, Inside, Outside', more: 'Inside covers common areas and building systems. Outside covers the site and building envelope.', source: 'NSPIRE final rule' },
  { id: 'tf-low-hcv', front: 'Does a Low deficiency fail a voucher inspection?', back: 'No, it passes', more: 'In public housing and multifamily, Low items must still be fixed within 60 days.', source: 'NSPIRE standards notice' },
  { id: 'tf-deadline', front: 'What is the NSPIRE deadline for voucher programs?', back: 'February 1, 2027', more: 'Smoke and carbon monoxide alarm standards already apply.', source: 'PIH 2026-18' },
];

// One card per standard: the plain-language version on the back.
const STANDARDS: Card[] = CATEGORIES.slice(1, 11).flatMap((c) =>
  c.lessons.map((l) => ({ id: `std-${c.id}-${l.id}`, front: `What is "${l.title}" about?`, back: l.simple, more: l.checks, source: 'HUD NSPIRE standards' })),
);

// One card per deficiency: what severity is it, and how long for vouchers.
const DEFICIENCY_CARDS: Card[] = DEFICIENCIES.map((d) => {
  const area = AREAS.find((a) => d.hcv[a])!;
  const sev = d.hcv[area]!;
  const others = AREAS.filter((a) => a !== area && d.hcv[a]).map((a) => `${AREA_NAME[a]}: ${SEVERITY_NAME[d.hcv[a]!]}`);
  return {
    id: `def-${d.id}`,
    front: `${d.standard}, ${AREA_NAME[area]}: ${d.text} What severity?`,
    back: SEVERITY_NAME[sev],
    more: `Vouchers: ${timeframe('hcv', sev).fails ? `fail, fix within ${timeframe('hcv', sev).label}` : 'passes'}. Public housing: fix within ${timeframe('public', sev).label}.${others.length ? ` Other areas: ${others.join(', ')}.` : ''}`,
    source: `${d.source.title}, ${d.source.locator}`,
  };
});

export const DECKS: { name: string; cards: Card[] }[] = [
  { name: 'Timeframes', cards: TIMEFRAMES },
  { name: 'Standards', cards: STANDARDS },
  { name: 'Deficiencies', cards: DEFICIENCY_CARDS },
];
