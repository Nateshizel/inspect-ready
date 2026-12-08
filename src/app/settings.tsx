import { fontFor } from '@/theme/fonts';
import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, Linking, Pressable, Switch, TextInput, View } from 'react-native';
import { Button, Card, Label, Row, Screen, Segmented, Txt } from '@/components/ui';
import { useApp, useTheme, type Settings } from '@/state/AppState';
import { DARK_PALETTES, LIGHT_PALETTES, PALETTES } from '@/theme/palettes';

const TIMES = ['6:00 AM', '12:00 PM', '7:00 PM', '8:00 PM'];
const RATES = [0.8, 1, 1.25, 1.5];

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={{ gap: 8 }}>
      <Label>{title}</Label>
      <Card style={{ padding: 0, gap: 0 }}>{children}</Card>
    </View>
  );
}

function Item({ label, sub, right, below, first }: { label: string; sub?: string; right?: React.ReactNode; below?: React.ReactNode; first?: boolean }) {
  const { c } = useTheme();
  return (
    <View style={{ padding: 14, gap: 10, borderTopWidth: first ? 0 : 1, borderTopColor: c.border }}>
      <Row gap={12}>
        <View style={{ flex: 1 }}>
          <Txt weight="500">{label}</Txt>
          {sub ? <Txt size={12} muted>{sub}</Txt> : null}
        </View>
        {right}
      </Row>
      {below}
    </View>
  );
}

function Toggle({ k }: { k: keyof Settings }) {
  const { c } = useTheme();
  const { settings, update } = useApp();
  return (
    <Switch value={!!settings[k]} onValueChange={(v) => update({ [k]: v } as Partial<Settings>)}
      trackColor={{ true: c.primary, false: c.border }} thumbColor="#FFFFFF" ios_backgroundColor={c.border} />
  );
}

function Value({ text, onPress }: { text: string; onPress?: () => void }) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} disabled={!onPress} style={{ minHeight: 44, justifyContent: 'center' }}>
      <Txt muted>{text}{onPress ? '  ›' : ''}</Txt>
    </Pressable>
  );
}

function PalettePicker({ names, value, onPick }: { names: string[]; value: string; onPick: (n: string) => void }) {
  const { c } = useTheme();
  return (
    <View accessibilityRole="radiogroup" style={{ gap: 6 }}>
      {names.map((n) => {
        const p = PALETTES[n];
        const on = n === value;
        return (
          <Pressable key={n} accessibilityRole="radio" accessibilityState={{ selected: on }} onPress={() => onPick(n)}
            style={{ flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 48, paddingHorizontal: 12, borderRadius: 12, borderWidth: 2, borderColor: on ? c.primary : c.border }}>
            <View style={{ flexDirection: 'row' }}>
              {[p.bg, p.primary, p.accent, p.text].map((hex, i) => (
                <View key={i} style={{ width: 18, height: 18, borderRadius: 9, backgroundColor: hex, marginLeft: i ? -5 : 0, borderWidth: 1, borderColor: '#9AA8BE' }} />
              ))}
            </View>
            <Txt weight="600" style={{ flex: 1 }}>{n}</Txt>
            {on ? <Txt size={13} weight="700" color={c.primary}>Selected</Txt> : null}
          </Pressable>
        );
      })}
    </View>
  );
}

export default function SettingsScreen() {
  const { c, fs } = useTheme();
  const { settings: s, update, resetProgress, session, signOut } = useApp();
  const [name, setName] = useState(s.name);
  const cycle = <T,>(list: T[], cur: T) => list[(list.indexOf(cur) + 1) % list.length];
  const input = { color: c.text, fontSize: fs(15), fontFamily: fontFor('400'), minWidth: 140, textAlign: 'right' as const, paddingVertical: 8 };

  return (
    <Screen edges={[]}>
      <Section title="SIGNED IN">
        <Item first label={session?.name ?? 'Not signed in'} sub={session ? `${session.email} · ${session.role} · demo account` : undefined}
          right={<Value text="Log out" onPress={signOut} />} />
      </Section>

      <Section title="PROFILE">
        <Item first label="Name" right={<TextInput accessibilityLabel="Name" value={name} onChangeText={setName} onEndEditing={() => update({ name: name.trim() })} style={input} placeholderTextColor={c.muted} />} />
        <Item label="Email" right={<TextInput accessibilityLabel="Email" value={s.email} onChangeText={(v) => update({ email: v })} placeholder="you@example.com" keyboardType="email-address" autoCapitalize="none" style={input} placeholderTextColor={c.muted} />} />
        <Item label="Organization" sub="Optional" right={<TextInput accessibilityLabel="Organization" value={s.organization} onChangeText={(v) => update({ organization: v })} placeholder="Not set" style={input} placeholderTextColor={c.muted} />} />
      </Section>

      <Section title="APPEARANCE">
        <Item first label="Mode" sub="System follows your phone's setting"
          below={<Segmented label="Mode" value={s.mode} onChange={(v) => update({ mode: v })} options={[{ value: 'light', label: 'Light' }, { value: 'dark', label: 'Dark' }, { value: 'system', label: 'System' }]} />} />
        <Item label="Light palette" sub="Used in Light mode" below={<PalettePicker names={LIGHT_PALETTES} value={s.lightPalette} onPick={(n) => update({ lightPalette: n, mode: s.mode === 'dark' ? 'light' : s.mode })} />} />
        <Item label="Dark palette" sub="Used in Dark mode" below={<PalettePicker names={DARK_PALETTES} value={s.darkPalette} onPick={(n) => update({ darkPalette: n, mode: s.mode === 'light' ? 'dark' : s.mode })} />} />
        <Item label="Text size"
          below={<Segmented label="Text size" value={s.textSize} onChange={(v) => update({ textSize: v })} options={[{ value: 'small', label: 'Small' }, { value: 'default', label: 'Default' }, { value: 'large', label: 'Large' }]} />} />
      </Section>

      <Section title="REMINDERS">
        <Item first label="Daily study reminder" sub="A nudge to do one lesson" right={<Toggle k="dailyReminder" />} />
        <Item label="Reminder time" right={<Value text={s.reminderTime} onPress={() => update({ reminderTime: cycle(TIMES, s.reminderTime) })} />} />
        <Item label="Deadline countdown" sub="Alerts as Feb 1, 2027 gets close" right={<Toggle k="deadlineAlerts" />} />
        <Item label="Review missed questions" right={<Toggle k="reviewReminders" />} />
        <Item label="Weekly email summary" right={<Toggle k="weeklyEmail" />} />
        <Item label="Note" sub="These choices are saved now. Phone notifications get switched on in the next build." />
      </Section>

      <Section title="LEARNING">
        <Item first label="Program focus" sub="Which fix-it timeframes you see first"
          below={<Segmented label="Program focus" value={s.program} onChange={(v) => update({ program: v })} options={[{ value: 'vouchers', label: 'Vouchers' }, { value: 'public', label: 'Public housing' }, { value: 'both', label: 'Both' }]} />} />
        <Item label="Daily goal" sub="Lessons per day" right={<Value text={`${s.dailyGoal} lessons`} onPress={() => update({ dailyGoal: cycle([1, 3, 5, 10], s.dailyGoal) })} />} />
        <Item label="Show walkthrough again" sub="Replays the test tutorial" right={<Value text={s.tutorialSeen ? 'Off' : 'On'} onPress={() => update({ tutorialSeen: !s.tutorialSeen })} />} />
      </Section>

      <Section title="AUDIO AND VIDEO">
        <Item first label="Reading speed" sub="For Listen and Read aloud" right={<Value text={`${s.speechRate}x`} onPress={() => update({ speechRate: cycle(RATES, s.speechRate) })} />} />
        <Item label="Autoplay next lesson" right={<Toggle k="autoplay" />} />
        <Item label="Captions on videos" right={<Toggle k="captions" />} />
        <Item label="Download on Wi-Fi only" right={<Toggle k="wifiOnly" />} />
      </Section>

      <Section title="PRIVACY AND DATA">
        <Item first label="Reset my progress" sub="Clears lessons done, streak, and test results"
          right={<Value text="Reset" onPress={() => Alert.alert('Reset progress?', 'This clears your lessons, streak, and test results. It cannot be undone.', [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Reset', style: 'destructive', onPress: resetProgress },
          ])} />} />
      </Section>

      <Section title="ABOUT">
        <Item first label="HUD NSPIRE standards" sub="The official source for every lesson" right={<Value text="Open" onPress={() => Linking.openURL('https://www.hud.gov/reac/nspire-standards')} />} />
        <Item label="Version" right={<Value text="0.1 draft" />} />
      </Section>

      <Txt size={12} muted style={{ textAlign: 'center' }}>Inspect Ready is a study aid. Not affiliated with or endorsed by HUD.</Txt>
      <Button title="Done" variant="outline" onPress={() => { update({ name: name.trim() }); router.back(); }} />
    </Screen>
  );
}
