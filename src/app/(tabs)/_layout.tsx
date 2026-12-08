import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs } from 'expo-router/js-tabs';
import { Platform, type ColorValue } from 'react-native';
import { useTheme } from '@/state/AppState';
import { fontFor } from '@/theme/fonts';

type IconName = React.ComponentProps<typeof Ionicons>['name'];
// Filled icon when the tab is active, outline when it is not.
const icon = (name: string) => ({ color, focused }: { color: ColorValue; size: number; focused: boolean }) =>
  <Ionicons name={(focused ? name : `${name}-outline`) as IconName} color={color as string} size={23} />;

export default function TabLayout() {
  const { c } = useTheme();
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: c.primary,
        tabBarInactiveTintColor: c.muted,
        tabBarLabelStyle: { fontFamily: fontFor('600'), fontSize: 11, marginTop: 2 },
        tabBarStyle: {
          backgroundColor: c.surface,
          borderTopColor: c.border,
          borderTopWidth: 1,
          height: Platform.OS === 'web' ? 64 : undefined,
          paddingTop: 6,
          paddingBottom: Platform.OS === 'web' ? 8 : undefined,
        },
        sceneStyle: { backgroundColor: c.bg },
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Home', tabBarIcon: icon('home') }} />
      <Tabs.Screen name="learn" options={{ title: 'Learn', tabBarIcon: icon('book') }} />
      <Tabs.Screen name="cards" options={{ title: 'Cards', tabBarIcon: icon('albums') }} />
      <Tabs.Screen name="test" options={{ title: 'Tests', tabBarIcon: icon('checkmark-circle') }} />
      <Tabs.Screen name="tools" options={{ title: 'Tools', tabBarIcon: icon('construct') }} />
    </Tabs>
  );
}
