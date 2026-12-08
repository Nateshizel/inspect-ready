import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useColorScheme } from 'react-native';
import { checkLogin } from '@/data/demoAccounts';
import type { Program as DomainProgram } from '@/domain/types';
import { PALETTES, type Palette } from '@/theme/palettes';

/** Who is signed in. Demo only: checked against sample accounts on this device. */
export type Session = { email: string; name: string; role: string; signedInAt: string } | null;

export type Mode = 'light' | 'dark' | 'system';
export type TextSize = 'small' | 'default' | 'large';
export type Program = 'vouchers' | 'public';

export type Settings = {
  name: string;
  email: string;
  organization: string;
  mode: Mode;
  lightPalette: string;
  darkPalette: string;
  textSize: TextSize;
  program: Program;
  dailyGoal: number;
  dailyReminder: boolean;
  reminderTime: string;
  deadlineAlerts: boolean;
  reviewReminders: boolean;
  weeklyEmail: boolean;
  autoplay: boolean;
  speechRate: number;
  captions: boolean;
  wifiOnly: boolean;
  tutorialSeen: boolean;
};

export type Progress = {
  done: Record<string, boolean>;
  missed: string[];
  lastTest: { score: number; total: number; date: string } | null;
  streak: number;
  lastStudyDay: string | null;
  todayCount: number;
  // Spaced repetition: which Leitner box each flashcard is in, and when it is due next.
  cards: Record<string, CardState>;
};

export type CardState = { box: number; due: string };

// Days to wait before a card comes back, by box (box 1 = every session, box 5 = mastered).
export const BOX_DAYS = [0, 0, 1, 3, 7, 14];
export const MAX_BOX = 5;

const DEFAULT_SETTINGS: Settings = {
  name: '',
  email: '',
  organization: '',
  mode: 'system',
  lightPalette: 'HUD NSPIRE',
  darkPalette: 'HUD Night',
  textSize: 'default',
  program: 'vouchers',
  dailyGoal: 3,
  dailyReminder: true,
  reminderTime: '7:00 PM',
  deadlineAlerts: true,
  reviewReminders: true,
  weeklyEmail: false,
  autoplay: true,
  speechRate: 1,
  captions: true,
  wifiOnly: true,
  tutorialSeen: false,
};

const DEFAULT_PROGRESS: Progress = {
  done: {},
  missed: [],
  lastTest: null,
  streak: 0,
  lastStudyDay: null,
  todayCount: 0,
  cards: {},
};

const STORAGE_KEY = 'inspect-ready/v1';
// Local calendar dates (YYYY-MM-DD), so a day ends at the user's midnight, not UTC midnight.
const ymd = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const today = () => ymd(new Date());
const yesterday = () => { const d = new Date(); d.setDate(d.getDate() - 1); return ymd(d); };
const addDays = (n: number) => { const d = new Date(); d.setDate(d.getDate() + n); return ymd(d); };

type Ctx = {
  settings: Settings;
  progress: Progress;
  update: (patch: Partial<Settings>) => void;
  setDone: (key: string, value: boolean) => void;
  saveTest: (score: number, total: number, missed: string[]) => void;
  rateCard: (id: string, gotIt: boolean) => void;
  resetProgress: () => void;
  session: Session;
  signIn: (email: string, password: string) => boolean;
  signOut: () => void;
};

const AppContext = createContext<Ctx | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [progress, setProgress] = useState<Progress>(DEFAULT_PROGRESS);
  const [session, setSession] = useState<Session>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => {
        if (!raw) return;
        const saved = JSON.parse(raw) as { settings?: Partial<Settings>; progress?: Partial<Progress>; session?: Session };
        setSession(saved.session ?? null);
        setSettings({ ...DEFAULT_SETTINGS, ...saved.settings });
        const p = { ...DEFAULT_PROGRESS, ...saved.progress };
        p.cards = p.cards ?? {};
        // 'both' was an older option; vouchers is the default view now.
        setSettings((st) => ((st.program as string) === 'both' ? { ...st, program: 'vouchers' } : st));
        if (p.lastStudyDay !== today()) p.todayCount = 0;
        setProgress(p);
      })
      .catch(() => {})
      .finally(() => setLoaded(true));
  }, []);

  useEffect(() => {
    if (!loaded) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify({ settings, progress, session })).catch(() => {});
  }, [settings, progress, session, loaded]);

  const update = useCallback((patch: Partial<Settings>) => setSettings((s) => ({ ...s, ...patch })), []);

  const setDone = useCallback((key: string, value: boolean) => {
    setProgress((p) => {
      const wasDone = !!p.done[key];
      const next: Progress = { ...p, done: { ...p.done, [key]: value } };
      if (value && !wasDone) {
        const d = today();
        if (p.lastStudyDay !== d) {
          next.streak = p.lastStudyDay === yesterday() ? p.streak + 1 : 1;
          next.todayCount = 1;
        } else {
          next.todayCount = p.todayCount + 1;
        }
        next.lastStudyDay = d;
      }
      return next;
    });
  }, []);

  const saveTest = useCallback((score: number, total: number, missed: string[]) => {
    setProgress((p) => ({ ...p, lastTest: { score, total, date: today() }, missed }));
  }, []);

  // Leitner boxes: "Got it" moves a card up one box (it comes back later),
  // "Study again" sends it back to box 1 (it comes back this session).
  const rateCard = useCallback((id: string, gotIt: boolean) => {
    setProgress((p) => {
      const box = gotIt ? Math.min(MAX_BOX, (p.cards[id]?.box ?? 1) + 1) : 1;
      return { ...p, cards: { ...p.cards, [id]: { box, due: addDays(BOX_DAYS[box]) } } };
    });
  }, []);

  const resetProgress = useCallback(() => setProgress(DEFAULT_PROGRESS), []);

  const signIn = useCallback((email: string, password: string) => {
    const account = checkLogin(email, password);
    if (!account) return false;
    setSession({ email: account.email, name: account.name, role: account.role, signedInAt: new Date().toISOString() });
    return true;
  }, []);
  // Signing out keeps progress on this device; it only ends the session.
  const signOut = useCallback(() => setSession(null), []);

  const value = useMemo(() => ({ settings, progress, update, setDone, saveTest, rateCard, resetProgress, session, signIn, signOut }),
    [settings, progress, update, setDone, saveTest, rateCard, resetProgress, session, signIn, signOut]);

  if (!loaded) return null;
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}

export type Theme = { c: Palette; isDark: boolean; fs: (size: number) => number };

/** The program the user is studying, as the domain code names it. */
export function useProgram() {
  const { settings, update } = useApp();
  const program: DomainProgram = settings.program === 'public' ? 'public' : 'hcv';
  const setProgram = (p: DomainProgram) => update({ program: p === 'public' ? 'public' : 'vouchers' });
  return { program, setProgram };
}

export function useTheme(): Theme {
  const { settings } = useApp();
  const scheme = useColorScheme();
  const isDark = settings.mode === 'dark' || (settings.mode === 'system' && scheme === 'dark');
  const c = PALETTES[isDark ? settings.darkPalette : settings.lightPalette] ?? PALETTES['HUD NSPIRE'];
  const scale = settings.textSize === 'small' ? 0.9 : settings.textSize === 'large' ? 1.15 : 1;
  return { c, isDark: c.dark, fs: (size: number) => Math.round(size * scale) };
}
