import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { Pressable, View } from 'react-native';
import { Button, Card, H1, H2, IconBadge, Label, PageHeader, Pill, ProgressBar, Row, Screen, Txt } from '@/components/ui';
import { ProgramToggle } from '@/components/nspire';
import { QUESTIONS, QUESTION_BY_ID, type Question } from '@/data/quiz';
import { forProgram } from '@/domain/questionBank';
import { PROGRAM_SHORT } from '@/domain/rules';
import { useApp, useProgram, useTheme } from '@/state/AppState';

type Mode = 'practice' | 'exam' | 'missed';

const SECONDS_PER_QUESTION = 60;
const PRACTICE_SIZE = 10;
const EXAM_SIZE = 25;

const MODES: { mode: Mode; title: string; sub: string }[] = [
  { mode: 'practice', title: 'Practice', sub: `${PRACTICE_SIZE} random questions. See the answer, the reason, and the HUD source after each one.` },
  { mode: 'exam', title: 'Exam simulation', sub: `${EXAM_SIZE} random questions, 1 minute each. No hints until the end, like the real test.` },
  { mode: 'missed', title: 'Review missed', sub: 'Only the questions you got wrong last time.' },
];

const STEPS = [
  'Read the scenario like you are standing in the unit. Details like distance matter.',
  'Pick one answer. You can change it until you tap Check answer.',
  'Tap Check answer. You will see if you are right, why, and the HUD source.',
  'Missed questions go to your printable study sheet and the Needs review list on Home.',
];

const shuffle = <T,>(arr: T[]) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};
const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

export default function Test() {
  const { c } = useTheme();
  const { settings, progress, update, saveTest } = useApp();
  const { program } = useProgram();
  const params = useLocalSearchParams<{ mode?: string }>();
  const [mode, setMode] = useState<Mode | null>(null);
  const [qs, setQs] = useState<Question[]>([]);
  const [tut, setTut] = useState(-1);
  const [qi, setQi] = useState(0);
  const [sel, setSel] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [finished, setFinished] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const answersRef = useRef<(number | null)[]>([]);
  answersRef.current = answers;

  const missedQs = progress.missed.map((id) => QUESTION_BY_ID[id]).filter(Boolean);

  const start = (m: Mode) => {
    const pool = forProgram(QUESTIONS, program);
    const list = m === 'exam' ? shuffle(pool).slice(0, EXAM_SIZE) : m === 'missed' ? missedQs : shuffle(pool).slice(0, PRACTICE_SIZE);
    if (!list.length) return;
    setMode(m); setQs(list); setQi(0); setSel(null); setChecked(false); setAnswers([]); setFinished(false);
    setSecondsLeft(list.length * SECONDS_PER_QUESTION);
    setTut(m === 'practice' && !settings.tutorialSeen ? 0 : -1);
  };

  // Deep link from Home's "Needs review" list: /test?mode=missed
  useEffect(() => {
    if (params.mode === 'missed' && missedQs.length) start('missed');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.mode]);

  const finish = (final: (number | null)[]) => {
    const missed = qs.filter((q, n) => final[n] !== q.correct).map((q) => q.id);
    const score = qs.length - missed.length;
    // A review round only clears what you got right; it does not erase other misses.
    const keep = mode === 'missed' ? progress.missed.filter((id) => missed.includes(id)) : missed;
    saveTest(score, qs.length, keep);
    setFinished(true);
  };

  // Exam timer. When time runs out, unanswered questions count as wrong.
  useEffect(() => {
    if (mode !== 'exam' || finished) return;
    if (secondsLeft <= 0) { finish(qs.map((_, n) => answersRef.current[n] ?? null)); return; }
    const t = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, finished, secondsLeft]);

  // ---------- Pick a mode ----------
  if (!mode) {
    return (
      <Screen>
        <PageHeader title="Tests" sub={`${forProgram(QUESTIONS, program).length} questions for ${PROGRAM_SHORT[program].toLowerCase()}, each with a HUD source. Every test draws a new mix.`} />
        <ProgramToggle />
        {MODES.map((m) => {
          const disabled = m.mode === 'missed' && missedQs.length === 0;
          return (
            <Card key={m.mode} onPress={disabled ? undefined : () => start(m.mode)} accessibilityLabel={`Start ${m.title}`} style={disabled ? { opacity: 0.55 } : undefined}>
              <Row gap={14} style={{ alignItems: 'flex-start' }}>
                <IconBadge name={m.mode === 'practice' ? 'school-outline' : m.mode === 'exam' ? 'timer-outline' : 'refresh-outline'} size={46} />
                <View style={{ flex: 1, gap: 4 }}>
                  <Row style={{ justifyContent: 'space-between' }}>
                    <Txt size={17} weight="700">{m.title}</Txt>
                    <Pill text={m.mode === 'missed' ? `${missedQs.length} questions` : m.mode === 'exam' ? clock(EXAM_SIZE * SECONDS_PER_QUESTION) : `${PRACTICE_SIZE} questions`} />
                  </Row>
                  <Txt size={14} muted>{disabled ? 'Nothing to review yet. Take a practice test or exam first.' : m.sub}</Txt>
                </View>
              </Row>
            </Card>
          );
        })}
        {progress.lastTest && (
          <Txt size={13} muted>Last result: {progress.lastTest.score} of {progress.lastTest.total} on {progress.lastTest.date}</Txt>
        )}
      </Screen>
    );
  }

  const q = qs[qi];
  const isExam = mode === 'exam';
  const title = MODES.find((m) => m.mode === mode)!.title;
  const ring = (step: number) => (tut === step ? { borderWidth: 3, borderColor: c.accent, borderRadius: 16 } : null);
  const endTutorial = () => { setTut(-1); update({ tutorialSeen: true }); };

  const record = () => {
    const next = [...answers]; next[qi] = sel; setAnswers(next); return next;
  };
  const check = () => {
    if (sel === null) return;
    record();
    setChecked(true);
    if (tut === 2) setTut(3);
  };
  const nextQuestion = () => {
    const all = isExam ? record() : answers;
    if (qi === qs.length - 1) { finish(all); return; }
    setQi(qi + 1); setSel(isExam ? all[qi + 1] ?? null : null); setChecked(false);
  };

  // ---------- Results ----------
  if (finished) {
    const score = qs.filter((x, n) => answers[n] === x.correct).length;
    const pct = Math.round((score / qs.length) * 100);
    return (
      <Screen>
        <H1>{title} done</H1>
        <Card>
          <Label>YOUR SCORE</Label>
          <Txt size={34} weight="700" color={c.primary}>{score} of {qs.length} ({pct}%)</Txt>
          {isExam && <Txt muted>Time used: {clock(qs.length * SECONDS_PER_QUESTION - Math.max(0, secondsLeft))}</Txt>}
          <Txt muted>{score === qs.length ? 'Perfect. Nothing to review.' : `${qs.length - score} saved to Review missed and your study sheet.`}</Txt>
        </Card>
        {isExam && (
          <>
            <H2>Answer review</H2>
            {qs.map((x, n) => {
              const right = answers[n] === x.correct;
              return (
                <Card key={x.id} style={{ borderColor: right ? c.border : c.accent }}>
                  <Label color={right ? c.primary : c.accent}>{right ? 'CORRECT' : answers[n] == null ? 'NOT ANSWERED' : 'MISSED'}</Label>
                  <Txt weight="700">{x.prompt}</Txt>
                  {!right && answers[n] != null && <Txt size={14} color={c.accent}>You said: {x.options[answers[n] as number]}</Txt>}
                  <Txt size={14}>Answer: {x.options[x.correct]}</Txt>
                  <Txt size={14} muted>{x.explain}</Txt>
                  <Txt size={12} muted>Source: {x.source}</Txt>
                </Card>
              );
            })}
          </>
        )}
        {score < qs.length && <Button title="Review what I missed" onPress={() => start('missed')} />}
        {score < qs.length && <Button title="Print my study sheet" variant="outline" onPress={() => router.push('/print')} />}
        <Button title="Back to test modes" variant="outline" onPress={() => setMode(null)} />
      </Screen>
    );
  }

  // ---------- Question ----------
  return (
    <Screen>
      <Row style={{ justifyContent: 'space-between' }}>
        <H1>{title}</H1>
        {mode === 'practice' ? (
          <Button title="Walkthrough" variant="outline" onPress={() => { start('practice'); setTut(0); }} style={{ minHeight: 40 }} />
        ) : isExam ? (
          <Pill text={`Time ${clock(Math.max(0, secondsLeft))}`} color={secondsLeft < 60 ? c.accent : c.primary} bg={secondsLeft < 60 ? c.accentTint : c.tint} />
        ) : null}
      </Row>
      <View style={[{ gap: 6, padding: 2 }, ring(3)]}>
        <ProgressBar value={(qi + 1) / qs.length} />
        <Row style={{ justifyContent: 'space-between' }}>
          <Txt size={13} muted>Question {qi + 1} of {qs.length}</Txt>
          <Pressable accessibilityRole="button" onPress={() => setMode(null)} style={{ minHeight: 32, justifyContent: 'center' }}>
            <Txt size={13} color={c.primary} weight="600">Quit</Txt>
          </Pressable>
        </Row>
      </View>

      {tut >= 0 && (
        <View accessibilityLiveRegion="polite" style={{ backgroundColor: c.text, borderRadius: 14, padding: 16, gap: 8 }}>
          <Label color={c.bg}>WALKTHROUGH · STEP {tut + 1} OF 4</Label>
          <Txt color={c.bg}>{STEPS[tut]}</Txt>
          <Row style={{ justifyContent: 'space-between' }}>
            <Pressable accessibilityRole="button" onPress={endTutorial} style={{ minHeight: 44, justifyContent: 'center' }}>
              <Txt color={c.bg} muted={false}>Skip tutorial</Txt>
            </Pressable>
            <Pressable accessibilityRole="button" onPress={() => (tut >= 3 ? endTutorial() : setTut(tut + 1))}
              style={{ minHeight: 44, paddingHorizontal: 18, borderRadius: 10, backgroundColor: c.bg, justifyContent: 'center' }}>
              <Txt weight="700">{tut >= 3 ? 'Start test' : 'Next'}</Txt>
            </Pressable>
          </Row>
        </View>
      )}

      <Card style={ring(0)}>
        <Label>SCENARIO · {q.scenario.toUpperCase()}</Label>
        <Txt size={18} weight="700">{q.prompt}</Txt>
      </Card>

      <View accessibilityRole="radiogroup" style={[{ gap: 8 }, ring(1)]}>
        {q.options.map((opt, i) => {
          const picked = sel === i;
          let border = picked ? c.primary : c.border;
          let bg = c.surface;
          if (checked && i === q.correct) { border = c.primary; bg = c.tint; }
          if (checked && picked && i !== q.correct) { border = c.accent; bg = c.accentTint; }
          return (
            <Pressable key={opt} accessibilityRole="radio" accessibilityState={{ selected: picked }} disabled={checked}
              onPress={() => { setSel(i); if (tut === 1) setTut(2); }}
              style={{ flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 56, paddingHorizontal: 14, borderRadius: 14, borderWidth: 1.5, borderColor: border, backgroundColor: bg }}>
              <View style={{ width: 28, height: 28, borderRadius: 14, backgroundColor: picked ? c.primary : c.border, alignItems: 'center', justifyContent: 'center' }}>
                <Txt size={13} weight="700" color={picked ? c.onPrimary : c.text}>{'ABCD'[i]}</Txt>
              </View>
              <Txt style={{ flex: 1 }}>{opt}</Txt>
            </Pressable>
          );
        })}
      </View>

      {isExam ? (
        <Row>
          {qi > 0 && <Button title="Back" variant="outline" onPress={() => { const all = record(); setQi(qi - 1); setSel(all[qi - 1] ?? null); }} style={{ flex: 1 }} />}
          <Button title={qi === qs.length - 1 ? 'Finish exam' : 'Next'} onPress={nextQuestion} style={{ flex: 2 }} />
        </Row>
      ) : !checked ? (
        <View style={ring(2)}>
          <Button title="Check answer" onPress={check} disabled={sel === null} />
        </View>
      ) : (
        <Card style={{ backgroundColor: sel === q.correct ? c.tint : c.accentTint, borderColor: 'transparent' }}>
          <Txt size={18} weight="700" color={sel === q.correct ? c.primary : c.accent}>
            {sel === q.correct ? 'Correct' : `Not quite: the answer is ${'ABCD'[q.correct]}`}
          </Txt>
          <Txt>{q.explain}</Txt>
          <Txt size={12} muted>Source: {q.source}</Txt>
          <Button title={qi === qs.length - 1 ? 'See my score' : 'Next question'} onPress={nextQuestion} />
        </Card>
      )}
    </Screen>
  );
}
