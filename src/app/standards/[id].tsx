import { router, Stack, useLocalSearchParams } from 'expo-router';
import { DeficiencyRow } from '@/components/nspire';
import { Button, Card, H1, Label, Pill, Screen, Txt } from '@/components/ui';
import { STANDARD_BY_ID } from '@/data/deficiencies';
import { CATEGORIES } from '@/data/lessons';
import { LESSON_STANDARD_LINKS } from '@/data/lessonStandards';
import { AREA_NAME, TIMEFRAMES } from '@/domain/rules';
import { SEVERITIES } from '@/domain/types';

export default function StandardScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const s = STANDARD_BY_ID[id ?? ''];
  if (!s) return <Screen edges={[]}><Txt>Standard not found.</Txt></Screen>;

  // Find the plain-language lesson for this standard, if there is one.
  const lessonTitle = Object.keys(LESSON_STANDARD_LINKS).find((t) => LESSON_STANDARD_LINKS[t] === s.id);
  let lessonHref: string | null = null;
  for (const cat of CATEGORIES) {
    const l = cat.lessons.find((x) => x.title === lessonTitle);
    if (l) { lessonHref = `/lesson/${cat.id}/${l.id}`; break; }
  }
  const pages = [...new Set(s.deficiencies.map((d) => d.page))].join(', ');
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

      <Card>
        <Label>VOUCHER TIMEFRAMES</Label>
        {SEVERITIES.map((sev) => (
          <Txt key={sev} size={14}>{sev}: {TIMEFRAMES.hcv[sev].label}{TIMEFRAMES.hcv[sev].fails ? ', fails' : ''}</Txt>
        ))}
      </Card>
      <Txt size={12} muted>Source: HUD NSPIRE HCV/PBV Inspection Checklist, page {pages}. Checked against the checklist on {verified}. * means an affirmative habitability requirement. Read the full standard at hud.gov/reac/nspire-standards.</Txt>
    </Screen>
  );
}
