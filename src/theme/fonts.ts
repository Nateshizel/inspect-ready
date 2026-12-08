// Inter is the app's typeface on every platform, so phone and web look the same.
// Import each weight from its own path, so only these 4 font files are bundled (not all 18).
import { Inter_400Regular } from '@expo-google-fonts/inter/400Regular';
import { Inter_500Medium } from '@expo-google-fonts/inter/500Medium';
import { Inter_600SemiBold } from '@expo-google-fonts/inter/600SemiBold';
import { Inter_700Bold } from '@expo-google-fonts/inter/700Bold';
import type { TextStyle } from 'react-native';

export const FONT_FILES = { Inter_400Regular, Inter_500Medium, Inter_600SemiBold, Inter_700Bold };

/** React Native picks a font file by family name, so map each weight to its own file. */
export function fontFor(weight: TextStyle['fontWeight'] = '400'): string {
  const w = Number(weight === 'bold' ? 700 : weight === 'normal' ? 400 : weight) || 400;
  if (w >= 700) return 'Inter_700Bold';
  if (w >= 600) return 'Inter_600SemiBold';
  if (w >= 500) return 'Inter_500Medium';
  return 'Inter_400Regular';
}
