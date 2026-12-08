import Ionicons from '@expo/vector-icons/Ionicons';
import { useMemo, useState } from 'react';
import { Pressable, View } from 'react-native';
import { AreaSeverities, SeverityBadge } from '@/components/nspire';
import { Button, Card, H2, Label, Row, Screen, SearchField, Segmented, Txt } from '@/components/ui';
import { DEFICIENCY_BY_ID, searchDeficiencies } from '@/data/deficiencies';
import { evaluateHcvInspection, type Finding } from '@/domain/inspection';
import { AREA_NAME, SEVERITY_NAME } from '@/domain/rules';
import type { Area } from '@/domain/types';
import { useTheme } from '@/state/AppState';

// Practice voucher (HCV) inspection. Nothing here is saved, and there are no address or
// tenant fields on purpose: no real participant information goes in the app (CLAUDE.md rule 4).
export default function PracticeInspection() {
  const { c } = useTheme();
  const [area, setArea] = useState<Area>('unit');
  const [q, setQ] = useState('');
  const [findings, setFindings] = useState<Finding[]>([]);

  const result = useMemo(() => evaluateHcvInspection(findings, DEFICIENCY_BY_ID), [findings]);
  const options = useMemo(() => searchDeficiencies(q).filter((d) => d.hcv[area]).slice(0, q.trim() ? 40 : 12), [q, area]);
  const has = (id: string) => findings.some((f) => f.deficiencyId === id && f.area === area);
  const toggle = (id: string) =>
    setFindings((fs0) => (fs0.some((f) => f.deficiencyId === id && f.area === area) ? fs0.filter((f) => !(f.deficiencyId === id && f.area === area)) : [...fs0, { deficiencyId: id, area }]));

  const fmt = (d: Date) => d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });

  return (
    <Screen edges={[]}>
      <Txt muted>Pretend you are inspecting a voucher unit. Pick an area, add what you find, and the result updates as you go. Practice only: nothing is saved.</Txt>

      <Card style={{ borderColor: findings.length === 0 ? c.border : result.pass ? c.primary : c.accent, borderWidth: 2 }}>
        <Label>RESULT</Label>
        <Row style={{ justifyContent: 'space-between' }}>
          <Txt size={30} weight="700" color={findings.length === 0 ? c.muted : result.pass ? c.primary : c.accent}>
            {findings.length === 0 ? 'Nothing yet' : result.pass ? 'Pass' : 'Fail'}
          </Txt>
          <Txt size={13} muted>{findings.length} found</Txt>
        </Row>
        {findings.length > 0 && (
          <Row gap={8} style={{ flexWrap: 'wrap' }}>
            {(['LT', 'S', 'M', 'L'] as const).filter((s) => result.bySeverity[s]).map((s) => (
              <Row key={s} gap={4}><SeverityBadge severity={s} short /><Txt size={13}>× {result.bySeverity[s]}</Txt></Row>
            ))}
          </Row>
        )}
        {findings.length > 0 && !result.pass && <Txt size={13} muted>In the voucher program, any Life-Threatening, Severe, or Moderate deficiency fails the unit.</Txt>}
      </Card>

      {result.findings.length > 0 && (
        <>
          <H2>Fix list</H2>
          <Card style={{ padding: 0, gap: 0 }}>
            {result.findings.map((f, i) => (
              <View key={`${f.deficiencyId}-${f.area}`} style={{ padding: 12, gap: 4, borderTopWidth: i ? 1 : 0, borderTopColor: c.border }}>
                <Row style={{ justifyContent: 'space-between' }}>
                  <Txt size={12} weight="700" color={c.primary}>{f.deficiency.standard} · {AREA_NAME[f.area]}</Txt>
                  <SeverityBadge severity={f.severity} short />
                </Row>
                <Txt size={14}>{f.deficiency.text}</Txt>
                <Txt size={13} muted>{f.dueDate ? `Fix within ${f.dueLabel}, by ${fmt(f.dueDate)}` : 'Low: passes, no deadline'}</Txt>
              </View>
            ))}
          </Card>
          <Button title="Start over" variant="outline" onPress={() => setFindings([])} />
        </>
      )}

      <H2>Add what you find</H2>
      <Segmented label="Inspectable area" value={area} onChange={setArea}
        options={(['unit', 'inside', 'outside'] as Area[]).map((a) => ({ value: a, label: AREA_NAME[a] }))} />
      <SearchField label="Search deficiencies" value={q} onChangeText={setQ} placeholder={`Search ${AREA_NAME[area]} deficiencies`} />
      {!q.trim() && <Txt size={12} muted>Showing a few to start. Type a word like "outlet" or "leak" to find more.</Txt>}
      <Card style={{ padding: 0, gap: 0 }}>
        {options.map((d, i) => {
          const on = has(d.id);
          return (
            <Pressable key={d.id} accessibilityRole="checkbox" accessibilityState={{ checked: on }}
              accessibilityLabel={`${d.text} ${SEVERITY_NAME[d.hcv[area]!]}`} onPress={() => toggle(d.id)}
              style={{ flexDirection: 'row', gap: 12, padding: 12, borderTopWidth: i ? 1 : 0, borderTopColor: c.border, backgroundColor: on ? c.tint : 'transparent' }}>
              <Ionicons name={on ? 'checkbox' : 'square-outline'} size={24} color={on ? c.primary : c.muted} />
              <View style={{ flex: 1, gap: 4 }}>
                <Txt size={12} weight="700" color={c.primary}>{d.standard}</Txt>
                <Txt size={14}>{d.text}</Txt>
                <AreaSeverities d={d} />
              </View>
            </Pressable>
          );
        })}
        {options.length === 0 && <View style={{ padding: 14 }}><Txt muted>No {AREA_NAME[area]} deficiencies match.</Txt></View>}
      </Card>
      <Txt size={12} muted>Severities and timeframes: HUD NSPIRE HCV/PBV Inspection Checklist. Study aid, not official guidance.</Txt>
    </Screen>
  );
}
