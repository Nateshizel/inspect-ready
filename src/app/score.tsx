import { fontFor } from '@/theme/fonts';
import { useMemo, useState } from 'react';
import { Pressable, TextInput, View } from 'react-native';
import { SeverityBadge } from '@/components/nspire';
import { Button, Card, H2, Label, Row, Screen, Txt } from '@/components/ui';
import { AREA_NAME } from '@/domain/rules';
import { DEFECT_VALUES, PASSING_SCORE, SCORING_SOURCE, UNIT_THRESHOLD, computeScore, emptyCounts, type DefectCounts } from '@/domain/scoring';
import { SEVERITIES, type Area, type Severity } from '@/domain/types';
import { useTheme } from '@/state/AppState';

const COLS: Area[] = ['outside', 'inside', 'unit'];

function CountGrid({ value, onChange, label }: { value: DefectCounts; onChange: (v: DefectCounts) => void; label: string }) {
  const { c, fs } = useTheme();
  const set = (s: Severity, a: Area, n: number) => onChange({ ...value, [s]: { ...value[s], [a]: Math.max(0, n) } });
  return (
    <View style={{ gap: 8 }}>
      <Row gap={6}>
        <View style={{ width: 54 }} />
        {COLS.map((a) => <Txt key={a} size={12} weight="700" muted style={{ flex: 1, textAlign: 'center' }}>{AREA_NAME[a]}</Txt>)}
      </Row>
      {SEVERITIES.map((s) => (
        <Row key={s} gap={6}>
          <View style={{ width: 54 }}><SeverityBadge severity={s} short /></View>
          {COLS.map((a) => (
            <View key={a} style={{ flex: 1, flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: c.border, borderRadius: 10, backgroundColor: c.surface, overflow: 'hidden' }}>
              <Pressable accessibilityRole="button" accessibilityLabel={`${label} ${s} ${AREA_NAME[a]} minus one`} onPress={() => set(s, a, value[s][a] - 1)} style={{ width: 32, minHeight: 44, alignItems: 'center', justifyContent: 'center' }}>
                <Txt size={18} color={c.primary}>−</Txt>
              </Pressable>
              <TextInput
                value={String(value[s][a])} keyboardType="number-pad" selectTextOnFocus
                accessibilityLabel={`${label}: ${s} in ${AREA_NAME[a]}`}
                onChangeText={(t) => set(s, a, parseInt(t.replace(/\D/g, '') || '0', 10))}
                style={{ flex: 1, minWidth: 0, textAlign: 'center', color: c.text, fontSize: fs(16), fontFamily: fontFor('600'), minHeight: 44 }}
              />
              <Pressable accessibilityRole="button" accessibilityLabel={`${label} ${s} ${AREA_NAME[a]} plus one`} onPress={() => set(s, a, value[s][a] + 1)} style={{ width: 32, minHeight: 44, alignItems: 'center', justifyContent: 'center' }}>
                <Txt size={18} color={c.primary}>+</Txt>
              </Pressable>
            </View>
          ))}
        </Row>
      ))}
    </View>
  );
}

export default function ScoreCalculator() {
  const { c, fs } = useTheme();
  const [total, setTotal] = useState<DefectCounts>(emptyCounts);
  const [nonScored, setNonScored] = useState<DefectCounts>(emptyCounts);
  const [units, setUnits] = useState('10');
  const [showNon, setShowNon] = useState(false);

  const r = useMemo(() => computeScore(total, nonScored, parseInt(units || '0', 10)), [total, nonScored, units]);
  const color = r.pass ? c.primary : c.accent;

  return (
    <Screen edges={[]}>
      <Txt muted>For public housing and multifamily inspections. Voucher units are pass or fail instead, so use Practice inspection for those.</Txt>

      <Card style={{ borderWidth: 2, borderColor: color }}>
        <Label>ESTIMATED NSPIRE SCORE</Label>
        <Row style={{ justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <Txt size={44} weight="700" color={color}>{r.score}</Txt>
          <Txt size={20} weight="700" color={color}>{r.pass ? 'Pass' : 'Fail'}</Txt>
        </Row>
        <Txt size={13} muted>{r.totalDeduction} points deducted ÷ {units || 0} units = {r.perUnit} per unit. Unit-area points per unit: {r.unitPerUnit} (fails at {UNIT_THRESHOLD}).</Txt>
        {r.unitThresholdFailed && <Txt size={14} color={c.accent}>Unit deficiencies took {r.unitPerUnit} points per unit, which is {UNIT_THRESHOLD} or more, so the property fails with a score of 59 or lower.</Txt>}
        {r.enforcementReferral && <Txt size={14} color={c.accent}>A score of 30 or less is referred to HUD's Departmental Enforcement Center.</Txt>}
        {r.warnings.map((w) => <Txt key={w} size={13} color={c.accent}>{w}</Txt>)}
      </Card>

      <H2>Units inspected</H2>
      <TextInput value={units} onChangeText={(t) => setUnits(t.replace(/\D/g, ''))} keyboardType="number-pad" accessibilityLabel="Number of units inspected"
        style={{ minHeight: 48, borderRadius: 12, borderWidth: 1, borderColor: c.border, backgroundColor: c.surface, color: c.text, paddingHorizontal: 14, fontSize: fs(16), fontFamily: fontFor('500') }} />

      <H2>Defects found</H2>
      <Txt size={13} muted>All defects, scored and non-scored, by severity and area.</Txt>
      <CountGrid label="Defects found" value={total} onChange={setTotal} />

      <Button title={showNon ? 'Hide non-scored defects' : 'Subtract non-scored defects'} variant="outline" onPress={() => setShowNon(!showNon)} />
      {showNon && (
        <>
          <Txt size={13} muted>Some defects must be fixed but are not scored, for example smoke alarm and carbon monoxide alarm defects. Enter how many of the defects above are non-scored.</Txt>
          <CountGrid label="Non-scored" value={nonScored} onChange={setNonScored} />
        </>
      )}
      <Button title="Clear all" variant="outline" onPress={() => { setTotal(emptyCounts()); setNonScored(emptyCounts()); }} />

      <Card>
        <Label>POINTS PER DEFECT (TABLE 1)</Label>
        {SEVERITIES.map((s) => (
          <Row key={s} style={{ justifyContent: 'space-between' }}>
            <SeverityBadge severity={s} />
            <Txt size={13}>{COLS.map((a) => `${AREA_NAME[a]} ${DEFECT_VALUES[s][a]}`).join(' · ')}</Txt>
          </Row>
        ))}
        <Txt size={12} muted>Score = 100 − (points ÷ units), rounded. 59 to 60 rounds down to 59. Below {PASSING_SCORE} fails.</Txt>
      </Card>
      <Txt size={12} muted>Source: {SCORING_SOURCE.title}, {SCORING_SOURCE.locator}. Checked {SCORING_SOURCE.verified}. This is an estimate for study, not an official score.</Txt>
    </Screen>
  );
}
