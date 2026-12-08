import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppProvider, useApp, useTheme } from '@/state/AppState';
import { FONT_FILES, fontFor } from '@/theme/fonts';

function RootStack() {
  const { c, isDark } = useTheme();
  const { session } = useApp();
  const signedIn = !!session;
  return (
    <>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: c.bg },
          headerTintColor: c.primary,
          headerTitleStyle: { color: c.text, fontFamily: fontFor('600'), fontSize: 17 },
          headerBackTitleStyle: { fontFamily: fontFor('500') },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: c.bg },
        }}
      >
        {/* Signed out: only the login screen. Signed in: the whole app. */}
        <Stack.Protected guard={!signedIn}>
          <Stack.Screen name="login" options={{ headerShown: false }} />
        </Stack.Protected>
        <Stack.Protected guard={signedIn}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="settings" options={{ title: 'Settings' }} />
        <Stack.Screen name="category/[cat]" options={{ title: '' }} />
        <Stack.Screen name="lesson/[cat]/[id]" options={{ title: '' }} />
        <Stack.Screen name="standards/index" options={{ title: 'Standards lookup' }} />
        <Stack.Screen name="standards/[id]" options={{ title: 'Standard' }} />
        <Stack.Screen name="inspection" options={{ title: 'Practice inspection' }} />
        <Stack.Screen name="score" options={{ title: 'Score calculator' }} />
        <Stack.Screen name="print" options={{ title: 'Print' }} />
        </Stack.Protected>
      </Stack>
    </>
  );
}

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts(FONT_FILES);
  // Wait for Inter so text does not jump. If the font fails, carry on with the system font.
  if (!fontsLoaded && !fontError) return null;
  return (
    <SafeAreaProvider>
      <AppProvider>
        <RootStack />
      </AppProvider>
    </SafeAreaProvider>
  );
}
