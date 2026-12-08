import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, View } from 'react-native';
import { AreaFilter, DeficiencyRow, SeverityBadge } from '@/components/nspire';
import { Card, Label, Row, Screen, SearchField, Txt } from '@/components/ui';
import { STANDARDS, searchDeficiencies } from '@/data/deficiencies';
import { SEVERITY_NAME, SEVERITY_NOTE } from '@/domain/rules';
import { SEVERITIES, type Area, type Severity } from '@/domain/types';
import { useTheme } from '@/state/AppState';

export default function StandardsLookup() {
  const { c } = useTheme();
  const [q, setQ] = useState('');
  const [area, setArea] = useState<Area | 'all'>('all');
  const [sev, setSev] = useState<Severity | 'all'>('all');

  const matches = useMemo(() => searchDeficiencies(q).filter((d) => {
    const areas = area === 'all' ? (Object.keys(d.hcv) as Area[]) : [area];
    return areas.some((a) => d.hcv[a] && (sev === 'all' || d.hcv[a] === sev));
  }), [q, area, sev]);
  const filtering = q.trim() !== '' || area !== 'all' || sev !== 'all';

  return (
    <Screen edges={[]}>
      <SearchField label="Search standards and deficiencies" value={q} onChangeText={setQ} placeholder="Search, for example: outlet, smoke, door" />
      <AreaFilter value={area} onChange={setArea} />
      <Row gap={8} style={{ flexWrap: 'wrap' }}>
        <Pressable accessibilityRole="radio" accessibilityState={{ selected: sev === 'all' }} onPress={() => setSev('all')} style={{ minHeight: 32, justifyContent: 'center', paddingHorizontal: 6 }}>
          <Txt size={13} weight={sev === 'all' ? '700' : '400'} color={sev === 'all' ? c.primary : c.muted}>Any severity</Txt>
        </Pressable>
        {SEVERITIES.map((s) => (
          <Pressable key={s} accessibilityRole="radio" accessibilityLabel={SEVERITY_NAME[s]} accessibilityState={{ selected: sev === s }} onPress={() => setSev(sev === s ? 'all' : s)}
            style={{ minHeight: 32, justifyContent: 'center', opacity: sev === 'all' || sev === s ? 1 : 0.45 }}>
            <SeverityBadge severity={s} />
          </Pressable>
        ))}
      </Row>
      <Txt size={12} muted>{SEVERITY_NOTE} * marks an affirmative requirement. Open a standard to see deadlines.</Txt>

      {filtering ? (
        <>
          <Label>{matches.length} {matches.length === 1 ? 'DEFICIENCY' : 'DEFICIENCIES'}</Label>
          {matches.length === 0 ? (
            <Card><Txt muted>Nothing matches. Try a shorter word, like "door" instead of "doors".</Txt></Card>
          ) : (
            <Card style={{ padding: 0, gap: 0 }}>
              {matches.slice(0, 80).map((d, i) => (
                <DeficiencyRow key={d.id} d={d} first={i === 0} showStandard onPress={() => router.push(`/standards/${d.standardId}`)} />
              ))}
            </Card>
          )}
          {matches.length > 80 && <Txt size={12} muted>Showing the first 80. Add a word to narrow it down.</Txt>}
        </>
      ) : (
        <>
          <Label>{STANDARDS.length} STANDARDS, A TO Z</Label>
          <Card style={{ padding: 0, gap: 0 }}>
            {STANDARDS.map((s, i) => (
              <Pressable key={s.id} accessibilityRole="button" onPress={() => router.push(`/standards/${s.id}`)}
                style={{ paddingVertical: 12, paddingHorizontal: 14, borderTopWidth: i ? 1 : 0, borderTopColor: c.border, flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                <View style={{ flex: 1 }}>
                  <Txt weight="600">{s.name}</Txt>
                  <Txt size={12} muted>{s.deficiencies.length} {s.deficiencies.length === 1 ? 'deficiency' : 'deficiencies'} · {s.areas.map((a) => a[0].toUpperCase() + a.slice(1)).join(' · ')}</Txt>
                </View>
              </Pressable>
            ))}
          </Card>
        </>
      )}
    </Screen>
  );
}
