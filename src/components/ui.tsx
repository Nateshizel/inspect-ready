import Ionicons from '@expo/vector-icons/Ionicons';
import React from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View, type StyleProp, type TextStyle, type ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '@/state/AppState';
import { fontFor } from '@/theme/fonts';

// Design tokens. Keep spacing and corner sizes here so every screen matches.
export const RADIUS = { sm: 10, md: 14, lg: 20 };
export const SPACE = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24 };

/** A soft shadow for raised surfaces in light mode. Dark mode uses a hairline border instead. */
export function useElevation(level: 1 | 2 = 1): ViewStyle {
  const { isDark, c } = useTheme();
  if (isDark) return { borderWidth: 1, borderColor: c.border };
  const blur = level === 1 ? 14 : 24;
  const y = level === 1 ? 2 : 8;
  const opacity = level === 1 ? 0.06 : 0.1;
  return Platform.select<ViewStyle>({
    web: { boxShadow: `0 ${y}px ${blur}px rgba(14, 26, 43, ${opacity}), 0 0 0 1px rgba(14, 26, 43, 0.04)` } as ViewStyle,
    default: { shadowColor: '#0E1A2B', shadowOpacity: opacity, shadowRadius: blur / 2, shadowOffset: { width: 0, height: y }, elevation: level * 2 },
  })!;
}

export function Screen({ children, scroll = true, edges = ['top'] }: { children: React.ReactNode; scroll?: boolean; edges?: ('top' | 'bottom')[] }) {
  const { c } = useTheme();
  return (
    <SafeAreaView edges={edges} style={{ flex: 1, backgroundColor: c.bg }}>
      {scroll ? (
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          {children}
        </ScrollView>
      ) : (
        <View style={[styles.content, { flex: 1 }]}>{children}</View>
      )}
    </SafeAreaView>
  );
}

type TxtProps = { children: React.ReactNode; size?: number; weight?: TextStyle['fontWeight']; color?: string; muted?: boolean; style?: StyleProp<TextStyle>; numberOfLines?: number };

export function Txt({ children, size = 15, weight = '400', color, muted, style, numberOfLines }: TxtProps) {
  const { c, fs } = useTheme();
  const px = fs(size);
  return (
    <Text
      numberOfLines={numberOfLines}
      style={[{
        fontFamily: fontFor(weight),
        fontSize: px,
        lineHeight: Math.round(px * (size >= 24 ? 1.2 : 1.45)),
        letterSpacing: size >= 24 ? -0.4 : size >= 18 ? -0.2 : 0,
        color: color ?? (muted ? c.muted : c.text),
      }, style]}
    >
      {children}
    </Text>
  );
}

export const H1 = ({ children }: { children: React.ReactNode }) => <Txt size={28} weight="700">{children}</Txt>;
export const H2 = ({ children }: { children: React.ReactNode }) => <Txt size={18} weight="700" style={{ marginTop: SPACE.sm }}>{children}</Txt>;

/** Small uppercase eyebrow above a value or a section. */
export const Label = ({ children, color }: { children: React.ReactNode; color?: string }) => (
  <Txt size={11} weight="600" muted color={color} style={{ letterSpacing: 0.8, textTransform: 'uppercase' }}>{children}</Txt>
);

/** Screen title with an optional one-line description. */
export function PageHeader({ title, sub, right }: { title: string; sub?: string; right?: React.ReactNode }) {
  return (
    <View style={{ gap: 4, marginBottom: SPACE.xs }}>
      <Row style={{ justifyContent: 'space-between' }}>
        <View style={{ flex: 1 }}><H1>{title}</H1></View>
        {right}
      </Row>
      {sub ? <Txt muted>{sub}</Txt> : null}
    </View>
  );
}

export function Card({ children, style, onPress, accessibilityLabel }: { children: React.ReactNode; style?: StyleProp<ViewStyle>; onPress?: () => void; accessibilityLabel?: string }) {
  const { c } = useTheme();
  const elevation = useElevation(1);
  const base = [styles.card, { backgroundColor: c.surface }, elevation, style];
  if (!onPress) return <View style={base}>{children}</View>;
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={accessibilityLabel} onPress={onPress}
      style={({ pressed, hovered }: { pressed: boolean; hovered?: boolean }) => [base, hovered && { transform: [{ translateY: -1 }] }, pressed && { opacity: 0.9, transform: [{ scale: 0.995 }] }]}>
      {children}
    </Pressable>
  );
}

type ButtonVariant = 'primary' | 'outline' | 'warn' | 'ghost';

export function Button({ title, onPress, variant = 'primary', disabled, style, icon }: { title: string; onPress: () => void; variant?: ButtonVariant; disabled?: boolean; style?: StyleProp<ViewStyle>; icon?: React.ComponentProps<typeof Ionicons>['name'] }) {
  const { c, fs } = useTheme();
  // "outline" is kept as a name for older screens; it now draws a soft tinted button.
  const look = {
    primary: { bg: c.primary, fg: c.onPrimary },
    outline: { bg: c.tint, fg: c.primary },
    warn: { bg: c.accentTint, fg: c.accent },
    ghost: { bg: 'transparent', fg: c.primary },
  }[variant];
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [styles.button, { backgroundColor: look.bg, opacity: disabled ? 0.45 : pressed ? 0.85 : 1 }, style]}
    >
      {icon ? <Ionicons name={icon} size={18} color={look.fg} /> : null}
      <Text style={{ color: look.fg, fontSize: fs(15), fontFamily: fontFor('600') }}>{title}</Text>
    </Pressable>
  );
}

export function ProgressBar({ value, color, track, height = 6 }: { value: number; color?: string; track?: string; height?: number }) {
  const { c } = useTheme();
  const pct = Math.max(0, Math.min(1, value));
  return (
    <View style={{ height, borderRadius: height / 2, backgroundColor: track ?? c.tint, overflow: 'hidden' }}>
      <View style={{ width: `${pct * 100}%`, height, borderRadius: height / 2, backgroundColor: color ?? c.primary }} />
    </View>
  );
}

export function Pill({ text, color, bg }: { text: string; color?: string; bg?: string }) {
  const { c } = useTheme();
  return (
    <View style={{ alignSelf: 'flex-start', backgroundColor: bg ?? c.tint, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 4 }}>
      <Txt size={12} weight="600" color={color ?? c.primary}>{text}</Txt>
    </View>
  );
}

export function Segmented<T extends string>({ value, options, onChange, label }: { value: T; options: { value: T; label: string }[]; onChange: (v: T) => void; label: string }) {
  const { c, isDark } = useTheme();
  const raised = useElevation(1);
  return (
    <View accessibilityRole="radiogroup" accessibilityLabel={label} style={[styles.segment, { backgroundColor: isDark ? c.surface : c.border }]}>
      {options.map((o) => {
        const on = o.value === value;
        return (
          <Pressable key={o.value} accessibilityRole="radio" accessibilityState={{ selected: on }} onPress={() => onChange(o.value)}
            style={[styles.segmentItem, on && [{ backgroundColor: isDark ? c.tint : c.surface }, !isDark && raised]]}>
            <Txt size={13} weight="600" color={on ? c.text : c.muted} numberOfLines={1}>{o.label}</Txt>
          </Pressable>
        );
      })}
    </View>
  );
}

/** Search box with an icon, used on every list screen. */
export function SearchField({ value, onChangeText, placeholder, label }: { value: string; onChangeText: (t: string) => void; placeholder: string; label: string }) {
  const { c, fs } = useTheme();
  const elevation = useElevation(1);
  return (
    <View style={[styles.search, { backgroundColor: c.surface }, elevation]}>
      <Ionicons name="search" size={18} color={c.muted} />
      <TextInput
        accessibilityLabel={label} value={value} onChangeText={onChangeText} placeholder={placeholder} placeholderTextColor={c.muted}
        autoCorrect={false} clearButtonMode="while-editing"
        style={{ flex: 1, minWidth: 0, color: c.text, fontSize: fs(16), fontFamily: fontFor('400'), paddingVertical: 12 }}
      />
      {value ? (
        <Pressable accessibilityRole="button" accessibilityLabel="Clear search" onPress={() => onChangeText('')} hitSlop={10}>
          <Ionicons name="close-circle" size={18} color={c.muted} />
        </Pressable>
      ) : null}
    </View>
  );
}

/** A round tinted icon, used in list rows and tiles. */
export function IconBadge({ name, size = 40, color, bg }: { name: React.ComponentProps<typeof Ionicons>['name']; size?: number; color?: string; bg?: string }) {
  const { c } = useTheme();
  return (
    <View style={{ width: size, height: size, borderRadius: size * 0.32, backgroundColor: bg ?? c.tint, alignItems: 'center', justifyContent: 'center' }}>
      <Ionicons name={name} size={size * 0.5} color={color ?? c.primary} />
    </View>
  );
}

export const Row = ({ children, gap = 10, style }: { children: React.ReactNode; gap?: number; style?: StyleProp<ViewStyle> }) => (
  <View style={[{ flexDirection: 'row', alignItems: 'center', gap }, style]}>{children}</View>
);

const styles = StyleSheet.create({
  // maxWidth keeps the layout readable on a wide desktop browser.
  content: { padding: 20, gap: 14, paddingBottom: 48, width: '100%', maxWidth: 760, alignSelf: 'center' },
  card: { borderRadius: RADIUS.lg, padding: 16, gap: 8 },
  button: { minHeight: 50, borderRadius: RADIUS.md, flexDirection: 'row', gap: 8, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 18 },
  segment: { flexDirection: 'row', borderRadius: RADIUS.md, padding: 4, gap: 4 },
  segmentItem: { flex: 1, minHeight: 38, borderRadius: RADIUS.sm, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 6 },
  search: { flexDirection: 'row', alignItems: 'center', gap: 10, borderRadius: RADIUS.md, paddingHorizontal: 14, minHeight: 50 },
});
