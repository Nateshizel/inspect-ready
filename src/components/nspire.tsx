// Shared NSPIRE pieces: severity badge, area tags, and a deficiency row.
import { Pressable, View } from 'react-native';
import { AREA_NAME, PROGRAM_SHORT, SEVERITY_NAME, TIMEFRAMES } from '@/domain/rules';
import { AREAS, SEVERITIES, type Area, type Deficiency, type Program, type Severity } from '@/domain/types';
import { useProgram, useTheme } from '@/state/AppState';
import { Segmented, Txt } from './ui';

export function useSeverityColors() {
  const { c } = useTheme();
  return (s: Severity) =>
    ({
      LT: { bg: c.accent, fg: c.onPrimary },
      S: { bg: c.accentTint, fg: c.accent },
      M: { bg: c.tint, fg: c.primary },
      L: { bg: c.border, fg: c.text },
    })[s];
}

export function SeverityBadge({ severity, short, affirmative }: { severity: Severity; short?: boolean; affirmative?: boolean }) {
  const colors = useSeverityColors()(severity);
  return (
    <View accessibilityLabel={`${SEVERITY_NAME[severity]}${affirmative ? ', affirmative requirement' : ''}`}
      style={{ backgroundColor: colors.bg, borderRadius: 999, paddingHorizontal: 9, paddingVertical: 3, alignSelf: 'flex-start' }}>
      <Txt size={12} weight="700" color={colors.fg}>{short ? severity : SEVERITY_NAME[severity]}{affirmative ? ' *' : ''}</Txt>
    </View>
  );
}

/** One line per area where the deficiency applies: "Unit  [Severe]". */
export function AreaSeverities({ d }: { d: Deficiency }) {
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
      {AREAS.filter((a) => d.hcv[a]).map((a) => (
        <View key={a} style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
          <Txt size={12} muted>{AREA_NAME[a]}</Txt>
          <SeverityBadge severity={d.hcv[a]!} short affirmative={d.affirmative.includes(a)} />
        </View>
      ))}
    </View>
  );
}

export function DeficiencyRow({ d, onPress, showStandard, first }: { d: Deficiency; onPress?: () => void; showStandard?: boolean; first?: boolean }) {
  const { c } = useTheme();
  const body = (
    <View style={{ gap: 6, paddingVertical: 12, paddingHorizontal: 14, borderTopWidth: first ? 0 : 1, borderTopColor: c.border }}>
      {showStandard && <Txt size={12} weight="700" color={c.primary}>{d.standard}</Txt>}
      <Txt size={15}>{d.text}</Txt>
      <AreaSeverities d={d} />
      {d.note ? <Txt size={12} muted>Note: {d.note}</Txt> : null}
    </View>
  );
  return onPress ? <Pressable accessibilityRole="button" onPress={onPress}>{body}</Pressable> : body;
}

export function AreaFilter({ value, onChange }: { value: Area | 'all'; onChange: (v: Area | 'all') => void }) {
  const { c } = useTheme();
  const opts: (Area | 'all')[] = ['all', ...AREAS];
  return (
    <View accessibilityRole="radiogroup" style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
      {opts.map((o) => {
        const on = o === value;
        return (
          <Pressable key={o} accessibilityRole="radio" accessibilityState={{ selected: on }} onPress={() => onChange(o)}
            style={{ minHeight: 36, paddingHorizontal: 14, borderRadius: 18, justifyContent: 'center', borderWidth: 1, borderColor: on ? c.primary : c.border, backgroundColor: on ? c.primary : c.surface }}>
            <Txt size={13} weight="600" color={on ? c.onPrimary : c.text}>{o === 'all' ? 'All areas' : AREA_NAME[o]}</Txt>
          </Pressable>
        );
      })}
    </View>
  );
}

/** Switch between Vouchers and Public housing. Saved in Settings, so every screen follows it. */
export function ProgramToggle() {
  const { program, setProgram } = useProgram();
  return (
    <Segmented label="Program" value={program} onChange={setProgram}
      options={[{ value: 'hcv', label: PROGRAM_SHORT.hcv }, { value: 'public', label: PROGRAM_SHORT.public }]} />
  );
}

/** One line per severity: what it means for deadlines in the chosen program. */
export function TimeframeTable({ program }: { program: Program }) {
  return (
    <View style={{ gap: 6 }}>
      {SEVERITIES.map((s) => {
        const tf = TIMEFRAMES[program][s];
        return (
          <View key={s} style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <View style={{ width: 132 }}><SeverityBadge severity={s} /></View>
            <Txt size={14} style={{ flex: 1 }}>{tf.label}{program === 'hcv' ? (tf.fails ? ' · fails' : '') : ''}</Txt>
          </View>
        );
      })}
    </View>
  );
}
