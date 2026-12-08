import Ionicons from '@expo/vector-icons/Ionicons';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, Card, IconBadge, Label, Row, Txt, useElevation } from '@/components/ui';
import { DEMO_ACCOUNTS } from '@/data/demoAccounts';
import { useApp, useTheme } from '@/state/AppState';
import { fontFor } from '@/theme/fonts';

// Demo sign-in. Accounts are checked on this device against sample accounts
// (src/data/demoAccounts.ts). There is no server and no real security yet.
export default function Login() {
  const { c, fs, isDark } = useTheme();
  const { signIn } = useApp();
  const raised = useElevation(2);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');

  const submit = () => {
    if (!email.trim() || !password) { setError('Enter your email and password.'); return; }
    if (!signIn(email, password)) setError('That email and password do not match a demo account. Try a sample login below.');
  };
  const useSample = (n: number) => { setEmail(DEMO_ACCOUNTS[n].email); setPassword(DEMO_ACCOUNTS[n].password); setError(''); };

  const field = (focusLabel: string) => ({
    accessibilityLabel: focusLabel,
    placeholderTextColor: c.muted,
    autoCapitalize: 'none' as const,
    autoCorrect: false,
    style: { flex: 1, minWidth: 0, color: c.text, fontSize: fs(16), fontFamily: fontFor('400'), paddingVertical: 13 },
  });
  const box = { flexDirection: 'row' as const, alignItems: 'center' as const, gap: 10, borderRadius: 14, borderWidth: 1, borderColor: error ? c.accent : c.border, backgroundColor: isDark ? c.bg : '#FFFFFF', paddingHorizontal: 14 };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: isDark ? c.bg : c.primary }}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', padding: 20, gap: 18, width: '100%', maxWidth: 440, alignSelf: 'center' }} keyboardShouldPersistTaps="handled">
          <View style={{ alignItems: 'center', gap: 10, marginBottom: 4 }}>
            <View style={{ width: 64, height: 64, borderRadius: 20, backgroundColor: isDark ? c.tint : 'rgba(255,255,255,0.14)', alignItems: 'center', justifyContent: 'center' }}>
              <Ionicons name="shield-checkmark" size={34} color={isDark ? c.primary : '#FFFFFF'} />
            </View>
            <Txt size={28} weight="700" color={isDark ? c.text : '#FFFFFF'}>Inspect Ready</Txt>
            <Txt size={15} color={isDark ? c.muted : 'rgba(255,255,255,0.8)'} style={{ textAlign: 'center' }}>Study for NSPIRE inspections, one lesson at a time.</Txt>
          </View>

          <View style={[{ backgroundColor: c.surface, borderRadius: 24, padding: 22, gap: 14 }, raised]}>
            <Txt size={20} weight="700">Sign in</Txt>
            <View style={{ gap: 6 }}>
              <Txt size={13} weight="600">Email</Txt>
              <View style={box}>
                <Ionicons name="mail-outline" size={18} color={c.muted} />
                <TextInput {...field('Email')} value={email} onChangeText={(t) => { setEmail(t); setError(''); }} placeholder="you@example.com"
                  keyboardType="email-address" textContentType="username" autoComplete="email" returnKeyType="next" />
              </View>
            </View>
            <View style={{ gap: 6 }}>
              <Txt size={13} weight="600">Password</Txt>
              <View style={box}>
                <Ionicons name="lock-closed-outline" size={18} color={c.muted} />
                <TextInput {...field('Password')} value={password} onChangeText={(t) => { setPassword(t); setError(''); }} placeholder="Password"
                  secureTextEntry={!show} textContentType="password" autoComplete="password" returnKeyType="go" onSubmitEditing={submit} />
                <Pressable accessibilityRole="button" accessibilityLabel={show ? 'Hide password' : 'Show password'} onPress={() => setShow(!show)} hitSlop={10}>
                  <Ionicons name={show ? 'eye-off-outline' : 'eye-outline'} size={20} color={c.muted} />
                </Pressable>
              </View>
            </View>
            {error ? (
              <Row gap={8} style={{ alignItems: 'flex-start' }}>
                <Ionicons name="alert-circle" size={18} color={c.accent} />
                <Txt size={13} color={c.accent} style={{ flex: 1 }}>{error}</Txt>
              </Row>
            ) : null}
            <Button title="Sign in" onPress={submit} />
          </View>

          <Card style={{ gap: 12 }}>
            <Row gap={10}>
              <IconBadge name="key-outline" size={34} />
              <View style={{ flex: 1 }}>
                <Txt weight="700">Sample logins</Txt>
                <Txt size={12} muted>Tap one to fill it in, then Sign in.</Txt>
              </View>
            </Row>
            {DEMO_ACCOUNTS.map((a, n) => (
              <Pressable key={a.email} accessibilityRole="button" accessibilityLabel={`Use sample login for ${a.role}`} onPress={() => useSample(n)}
                style={({ pressed }) => ({ borderRadius: 14, backgroundColor: c.tint, padding: 12, gap: 2, opacity: pressed ? 0.8 : 1 })}>
                <Row style={{ justifyContent: 'space-between' }}>
                  <Label color={c.primary}>{a.role}</Label>
                  <Txt size={13} weight="600" color={c.primary}>Use</Txt>
                </Row>
                <Txt size={14}>{a.email}</Txt>
                <Txt size={14}>{a.password}</Txt>
              </Pressable>
            ))}
          </Card>

          <Txt size={12} color={isDark ? c.muted : 'rgba(255,255,255,0.75)'} style={{ textAlign: 'center' }}>
            Demo login: accounts are checked on this device only, so do not use a real password. Study aid, not official guidance. Not affiliated with or endorsed by HUD.
          </Txt>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
