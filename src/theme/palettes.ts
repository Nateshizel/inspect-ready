export type Palette = {
  name: string;
  dark: boolean;
  bg: string;
  surface: string;
  text: string;
  muted: string;
  primary: string;
  onPrimary: string;
  accent: string;
  border: string;
  tint: string;
  accentTint: string;
};

// Every palette uses the same roles, so any screen works with any palette.
// HUD NSPIRE colors were read from hud.gov/reac/nspire on Dec 1, 2026.
export const PALETTES: Record<string, Palette> = {
  'HUD NSPIRE': {
    name: 'HUD NSPIRE', dark: false,
    bg: '#F4F6FA', surface: '#FFFFFF', text: '#0E1A2B', muted: '#5B6B82',
    primary: '#163667', onPrimary: '#FFFFFF', accent: '#C2410C', border: '#E3E8EF',
    tint: '#E9F1FB', accentTint: '#FDEFE7',
  },
  'Field Teal': {
    name: 'Field Teal', dark: false,
    bg: '#F5F6F3', surface: '#FFFFFF', text: '#14201C', muted: '#55625D',
    primary: '#0E6B5A', onPrimary: '#FFFFFF', accent: '#B4490F', border: '#DDE2DE',
    tint: '#E6F2EE', accentTint: '#FBEDE4',
  },
  'Civic Navy': {
    name: 'Civic Navy', dark: false,
    bg: '#F4F6FA', surface: '#FFFFFF', text: '#111827', muted: '#4B5563',
    primary: '#1E3A8A', onPrimary: '#FFFFFF', accent: '#B45309', border: '#D9DEE8',
    tint: '#E0E7F5', accentTint: '#FBEFE1',
  },
  'Safety Orange': {
    name: 'Safety Orange', dark: false,
    bg: '#FAF7F2', surface: '#FFFFFF', text: '#1F1A17', muted: '#5C534C',
    primary: '#C2410C', onPrimary: '#FFFFFF', accent: '#1D4ED8', border: '#E6DFD5',
    tint: '#FCE9DE', accentTint: '#E3EAFB',
  },
  'Desert Sage': {
    name: 'Desert Sage', dark: false,
    bg: '#F6F3EC', surface: '#FFFDF8', text: '#2A2620', muted: '#5F5A50',
    primary: '#4D6B3C', onPrimary: '#FFFFFF', accent: '#A4492B', border: '#E3DCCD',
    tint: '#E7EEDF', accentTint: '#F7E6DF',
  },
  'HUD Night': {
    name: 'HUD Night', dark: true,
    bg: '#0A1426', surface: '#122039', text: '#EEF2F7', muted: '#A3B3CB',
    primary: '#8DBDF0', onPrimary: '#0A1426', accent: '#F39A66', border: '#203454',
    tint: '#18294A', accentTint: '#3A2A22',
  },
  'Night Shift': {
    name: 'Night Shift', dark: true,
    bg: '#0F1715', surface: '#1A2522', text: '#EEF2F0', muted: '#A3B1AB',
    primary: '#6FCFB8', onPrimary: '#0F1715', accent: '#F3A06E', border: '#2C3A36',
    tint: '#24312D', accentTint: '#3A2A22',
  },
};

export const LIGHT_PALETTES = ['HUD NSPIRE', 'Field Teal', 'Civic Navy', 'Safety Orange', 'Desert Sage'];
export const DARK_PALETTES = ['HUD Night', 'Night Shift'];
