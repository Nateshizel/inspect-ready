import Ionicons from '@expo/vector-icons/Ionicons';
import { router, type Href } from 'expo-router';
import { View } from 'react-native';
import { Card, IconBadge, PageHeader, Row, Screen, Txt } from '@/components/ui';
import { DEFICIENCIES, STANDARDS } from '@/data/deficiencies';
import { useTheme } from '@/state/AppState';

type IconName = React.ComponentProps<typeof Ionicons>['name'];

const TOOLS: { title: string; sub: string; icon: IconName; href: Href }[] = [
  { title: 'Standards lookup', sub: `All ${STANDARDS.length} standards and ${DEFICIENCIES.length} deficiencies, with severity by area. Search like you would in the field.`, icon: 'search-outline', href: '/standards' },
  { title: 'Practice inspection', sub: 'Walk a pretend voucher unit, mark what you find, and see pass or fail with fix deadlines.', icon: 'clipboard-outline', href: '/inspection' },
  { title: 'Score calculator', sub: 'Estimate a public housing or multifamily NSPIRE score from defect counts.', icon: 'calculator-outline', href: '/score' },
  { title: 'Print and save as PDF', sub: 'Study sheets, checklists, and cheat sheets.', icon: 'print-outline', href: '/print' },
];

export default function Tools() {
  const { c } = useTheme();
  return (
    <Screen>
      <PageHeader title="Tools" sub="Field tools built on HUD's NSPIRE checklist and scoring notice." />
      {TOOLS.map((t) => (
        <Card key={t.title} onPress={() => router.push(t.href)} accessibilityLabel={t.title}>
          <Row gap={14} style={{ alignItems: 'flex-start' }}>
            <IconBadge name={t.icon} size={46} />
            <View style={{ flex: 1, gap: 4 }}>
              <Txt size={17} weight="700">{t.title}</Txt>
              <Txt size={14} muted>{t.sub}</Txt>
            </View>
            <Ionicons name="chevron-forward" size={20} color={c.muted} />
          </Row>
        </Card>
      ))}
      <Txt size={12} muted style={{ textAlign: 'center' }}>Study aid, not official guidance. Not affiliated with or endorsed by HUD.</Txt>
    </Screen>
  );
}
