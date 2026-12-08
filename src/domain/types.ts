// Core NSPIRE types used by every screen. Keep this file free of React code.

export type Area = 'unit' | 'inside' | 'outside';
export type Severity = 'LT' | 'S' | 'M' | 'L';
export type Program = 'hcv' | 'public';

export const AREAS: Area[] = ['unit', 'inside', 'outside'];
export const SEVERITIES: Severity[] = ['LT', 'S', 'M', 'L'];

/** Where a fact came from. Every NSPIRE fact in the app must have one (CLAUDE.md hard rule 1). */
export type SourceRef = {
  title: string;
  url?: string;
  /** Page or section inside the source, if useful. */
  locator?: string;
  /** Date (YYYY-MM-DD) someone last checked this record against the source. */
  verified: string;
};

/** One row of HUD's HCV checklist, as extracted from the PDF. */
export type RawDeficiency = {
  id: string;
  standardId: string;
  standard: string;
  text: string;
  /** Severity in each inspectable area where the deficiency applies (HCV checklist columns). */
  hcv: Partial<Record<Area, Severity>>;
  /** Areas where HUD marks this as an affirmative habitability requirement (asterisk on the checklist). */
  affirmative: Area[];
  page: number;
};

export type Deficiency = RawDeficiency & {
  source: SourceRef;
  /** Shown when this record differs from HUD's HCV checklist, and why. */
  note?: string;
};

export type Standard = {
  id: string;
  name: string;
  areas: Area[];
  deficiencies: Deficiency[];
};
