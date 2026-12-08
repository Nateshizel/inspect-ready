import { router, Stack, useLocalSearchParams } from 'expo-router';
import { DeficiencyRow, ProgramToggle, TimeframeTable } from '@/components/nspire';
import { Button, Card, H1, Label, Pill, Screen, Txt } from '@/components/ui';
import { STANDARD_BY_ID } from '@/data/deficiencies';
import { CATEGORIES } from '@/data/lessons';
import { LESSON_STANDARD_LINKS } from '@/data/lessonStandards';
import { AREA_NAME, RULE_SOURCES } from '@/domain/rules';
import { isNonScored } from '@/domain/scoring';
import { useProgram } from '@/state/AppState';

export default function StandardScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { program } = useProgram();
  const s = STANDARD_BY_ID[id ?? ''];
  if (!s) return <Screen edges={[]}><Txt>Standard not found.</Txt></Screen>;

  // Find the plain-language lesson for this standard, if there is one.
  const lessonTitle = Object.keys(LESSON_STANDARD_LINKS).find((t) => LESSON_STANDARD_LINKS[t] === s.id);
  let lessonHref: string | null = null;
  for (const cat of CATEGORIES) {
    const l = cat.lessons.find((x) => x.title === lessonTitle);
    if (l) { lessonHref = `/lesson/${cat.id}/${l.id}`; break; }
  }
  const nonScored = s.deficiencies.filter((d) => isNonScored(d.id));
  const pages = [...new Set(s.deficiencies.filter((d) => !d.note).map((d) => d.page))].join(', ');
  const verified = s.deficiencies[0].source.verified;

  return (
    <Screen edges={[]}>
      <Stack.Screen options={{ title: 'Standard' }} />
      <H1>{s.name}</H1>
      <Pill text={s.areas.map((a) => AREA_NAME[a]).join(' · ')} />
      {lessonHref && <Button title="Read the simple lesson" variant="outline" onPress={() => router.push(lessonHref as never)} />}

      <Label>{s.deficiencies.length} {s.deficiencies.length === 1 ? 'DEFICIENCY' : 'DEFICIENCIES'}</Label>
      <Card style={{ padding: 0, gap: 0 }}>
        {s.deficiencies.map((d, i) => <DeficiencyRow key={d.id} d={d} first={i === 0} />)}
      </Card>

      <Card style={{ gap: 12 }}>
        <Label>Deadlines to fix</Label>
        <ProgramToggle />
        <TimeframeTable program={program} />
        {program === 'public' && nonScored.length > 0 && (
          <Txt size={13} muted>Not scored in public housing, but still must be fixed: {nonScored.map((d) => d.text.replace(/\.$/, '')).join('; ')}.</Txt>
        )}
        <Txt size={12} muted>{RULE_SOURCES[program].title}.</Txt>
      </Card>
      <Txt size={12} muted>Source: HUD NSPIRE HCV/PBV Inspection Checklist, page {pages}. Checked against the checklist on {verified}. * means an affirmative habitability requirement. Read the full standard at hud.gov/reac/nspire-standards.</Txt>
    </Screen>
  );
}
