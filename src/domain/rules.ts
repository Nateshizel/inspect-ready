// Severity labels, correction timeframes, and pass/fail rules, with sources.
import type { Area, Program, Severity, SourceRef } from './types';

export const SEVERITY_NAME: Record<Severity, string> = {
  LT: 'Life-Threatening',
  S: 'Severe',
  M: 'Moderate',
  L: 'Low',
};

export const AREA_NAME: Record<Area, string> = { unit: 'Unit', inside: 'Inside', outside: 'Outside' };

export const PROGRAM_NAME: Record<Program, string> = {
  hcv: 'Vouchers (HCV, PBV)',
  public: 'Public housing and multifamily',
};

export const PROGRAM_SHORT: Record<Program, string> = { hcv: 'Vouchers', public: 'Public housing' };

/**
 * Severity levels are set per deficiency in HUD's NSPIRE standards and are the same in every program.
 * What changes by program is the correction timeframe and whether a unit passes or fails (HCV only).
 * The levels in this app come from the HCV checklist; the content review checks them against the standards.
 */
export const SEVERITY_NOTE = 'Severity levels come from the HUD NSPIRE standards and apply in every program. Deadlines differ by program.';

type Timeframe = { label: string; hours: number | null; fails: boolean };

/**
 * Correction timeframes by program and severity.
 * HCV: legend of HUD's NSPIRE HCV/PBV Inspection Checklist (LT 24 hours fail, S 30 days fail, M 30 days fail, L pass).
 * Public housing and multifamily: 24 CFR 5.711 (LT and S 24 hours, M 30 days, L 60 days).
 * Individual standards can set exceptions, so screens should show the deficiency's own record when one exists.
 */
export const TIMEFRAMES: Record<Program, Record<Severity, Timeframe>> = {
  hcv: {
    LT: { label: '24 hours', hours: 24, fails: true },
    S: { label: '30 days', hours: 30 * 24, fails: true },
    M: { label: '30 days', hours: 30 * 24, fails: true },
    L: { label: 'No deadline (passes)', hours: null, fails: false },
  },
  public: {
    LT: { label: '24 hours', hours: 24, fails: true },
    S: { label: '24 hours', hours: 24, fails: true },
    M: { label: '30 days', hours: 30 * 24, fails: true },
    L: { label: '60 days', hours: 60 * 24, fails: true },
  },
};

export const RULE_SOURCES: Record<Program, SourceRef> = {
  hcv: {
    title: 'HUD NSPIRE HCV/PBV Inspection Checklist (OMB 2577-0289), severity legend',
    locator: 'page 1',
    verified: '2026-12-08',
  },
  public: {
    title: '24 CFR 5.711',
    url: 'https://www.ecfr.gov/current/title-24/subtitle-A/part-5/subpart-G/section-5.711',
    verified: '2026-12-01',
  },
};

export const timeframe = (program: Program, severity: Severity) => TIMEFRAMES[program][severity];
