# Inspect Ready: project brief for Claude Code

Inspect Ready is a study app that trains housing inspectors on HUD's NSPIRE inspection standards. Owner: Nathan. It is a **personal study tool first**. After Nathan tests it on himself and a few coworkers, he plans to show it to his employer (HOM Inc, a housing nonprofit in Phoenix) as a technical project.

Read this file, then `docs/ROADMAP.md` and `docs/NSPIRE-REFERENCE.md` before changing anything.

## How Nathan wants you to work

- **Plain language.** He is learning to code. Explain what you did and why in simple terms, and give the exact command to run.
- **No em dashes or en dashes** in your replies. He finds them hard to read.
- **Honest pushback over agreement.** If an idea is risky or wrong, say so and explain why.
- **Check facts against credible sources** (HUD, eCFR, Federal Register) before adding or changing any NSPIRE rule in the app.
- **End big explanations with a short "3rd grade version"** he can act on.

## Hard rules for content

1. Every NSPIRE fact in the app must trace to a HUD or federal source. Add the source to the record.
2. Never copy NAHRO, Nan McKay, or other paid course material. HUD documents are fine to use.
3. No HUD seal, no HOM name or logo, and no wording that implies HUD or HOM endorsed the app. Keep the line "Not affiliated with or endorsed by HUD."
4. No real participant names, addresses, or photos of anyone's home.
5. Lessons are summaries, not official guidance. Keep the study-aid disclaimer.

## Tech stack

- **Expo SDK 58 + React Native + TypeScript**, one codebase for iPhone, Android, and web.
- **Expo Router** with routes in `src/app/`. In SDK 58, JS tabs import from `expo-router/js-tabs` (not `expo-router`).
- **State:** `src/state/AppState.tsx` holds settings and progress, saved on device with AsyncStorage under the key `inspect-ready/v1`. `useTheme()` returns the active palette and a font scale.
- **Other packages:** `expo-speech` (read-aloud lessons), `expo-print` (printable PDFs), `@expo/vector-icons` (Ionicons), `react-native-web` (browser preview).
- Nathan works on a **Mac (Apple silicon)** in VS Code.

## Commands

```
npm install          # first time, or after adding packages
npm run web          # preview in the browser at http://localhost:8081
npx expo start       # preview on a phone with the Expo Go app (scan the QR code)
npm run typecheck    # TypeScript check; keep it passing
npm test             # unit tests (scoring math, data checks); keep them passing
npm run build:web    # website build: dist/ (static site) and dist-single/index.html (one file)
npx expo export      # confirms the iOS and Android bundles build
```

Use `npx expo install <package>` when adding Expo packages so versions match SDK 58.

## Project layout

```
src/app/_layout.tsx              Root stack, providers, status bar
src/app/(tabs)/_layout.tsx       Bottom tabs: Home, Learn, Cards, Tests, Print
src/app/(tabs)/index.tsx         Dashboard (progress, Feb 1 2027 deadline countdown, up next, streak)
src/app/(tabs)/learn.tsx         Lesson library with search
src/app/(tabs)/cards.tsx         Flashcards (2 decks), read aloud
src/app/(tabs)/test.tsx          10-question practice test with a 4-step walkthrough
src/app/(tabs)/tools.tsx         Tools hub: standards lookup, practice inspection, score calculator, print
src/app/standards/index.tsx      Search all 206 deficiencies, filter by area and severity
src/app/standards/[id].tsx       One standard: every deficiency with severity per area
src/app/inspection.tsx           Practice voucher inspection: pass/fail and fix deadlines
src/app/score.tsx                NSPIRE score calculator (public housing and multifamily)
src/app/print.tsx                7 printables via expo-print
src/app/category/[cat].tsx       One lesson group
src/app/lesson/[cat]/[id].tsx    One lesson (simple version, inspector checks, Listen, Mark done)
src/app/settings.tsx             Account, palettes, mode, text size, reminders, learning, audio, reset
src/components/ui.tsx            Shared UI (Screen, Txt, Card, Button, Segmented, ProgressBar, Pill)
src/components/nspire.tsx        Severity badges, area tags, deficiency rows
src/domain/                      Pure NSPIRE logic, no React: types, rules (timeframes), scoring, inspection, questionBank
src/data/generated/              hcvDeficiencies.ts, made by scripts/extract-hcv-checklist.py from the HUD PDF. Do not hand-edit.
src/data/deficiencies.ts         Deficiency and standard records the app reads (one record per deficiency, with source)
src/data/lessonStandards.ts      Links each standard lesson to its HUD standard
__tests__/                       Jest tests for scoring and data
src/data/lessons.ts              12 groups, 73 lessons (63 HUD standards + basics + process)
src/data/quiz.ts                 Hand-written questions + generated question bank, and 3 flashcard decks
src/theme/palettes.ts            7 palettes (5 light, 2 dark), same 8 roles plus tints
design/                          The original screen designs (see design/README.md)
reference/                       HUD files Nathan provided: HCV checklist PDF, NSPIRE score calculator
docs/                            Roadmap and NSPIRE reference facts
```

## Current status (Dec 7, 2026)

Done:
- Research guide, app design (9 screens), color system (HUD NSPIRE colors read from hud.gov/reac/nspire, plus 6 alternatives).
- Working app code. TypeScript check passed and iOS and Android bundles built cleanly.
- 73 lessons, 10 practice questions, 2 flashcard decks, 6 printables, full settings saved on device.

- Dec 8 program toggle: Vouchers / Public housing switch (saved as settings.program). Public housing uses 24 CFR 5.711 deadlines, non-scored defects from the Scoring Notice (domain/scoring.ts NON_SCORED_IDS), a 1-unit score estimate in Practice inspection, and its own timeframe questions. Phone test checklist: docs/PHONE-TEST.md.
- Dec 8 demo login: src/app/login.tsx, sample accounts in src/data/demoAccounts.ts (checked on device, not secure), Stack.Protected guards in _layout.tsx, Log out in Settings.
- Dec 8 design refresh: Inter font (src/theme/fonts.ts), soft-shadow cards, tinted buttons, PageHeader/SearchField/IconBadge in ui.tsx, new Home hero, refreshed HUD palettes.
- Dec 8 framework build: deficiency data layer (206 deficiencies, 63 standards) extracted from the HUD HCV checklist PDF with page sources; score calculator from the Final NSPIRE Scoring Notice (88 FR 43989) with tests; practice inspection; standards lookup; question bank grows from 10 to 550+ generated from the checklist; Tools tab replaces Print tab.
- Dec 7 demo build: spaced-repetition flashcards (Leitner boxes, saved per card), Tests tab with Practice, timed Exam simulation, and Review missed modes, centered layout for desktop browsers, web demo hosted as a single-file page (`npm run build:web`). Web routes load as one bundle (`asyncRoutes` off) so the single file works.

Not done yet:
- Lessons have **not** been checked word for word against HUD's full standard text. Treat them as drafts.
- Reminder settings are saved but no phone notifications are sent yet.
- No real audio or video (read-aloud via expo-speech stands in for audio).
- No accounts, sync, or app store builds. Not needed for the personal-use phase.
- Nathan has not yet confirmed the app runs on his own phone (see docs/PHONE-TEST.md).
- Severity levels are the same in every program (confirmed by the Dec 8 HUD review, except 2 rows where the HCV checklist and standard V3.0 differ: entry door self-closer and sprinkler component. Nathan chose Dec 8 to follow the standards; see STANDARD_OVERRIDES in src/data/deficiencies.ts).

## Next tasks (in order)

1. Help Nathan get it running on his Mac and phone. Fix any install or runtime errors.
2. **Phase 1, content accuracy:** verify lessons one category at a time against HUD's standards and `reference/NSPIRE-HCV-Checklist.pdf`. Start with Fire and Life Safety.
3. DONE for HCV (Dec 8): `src/data/deficiencies.ts`. Still to add per deficiency: public housing timeframes where a standard sets an exception, HUD standard URL, and a person's last-verified date. Original task: restructure so each **deficiency** is its own record (severity and timeframes are set per deficiency, not per standard). Fields: standard, deficiency text, location (Unit/Inside/Outside), affirmative requirement (y/n), severity, public housing timeframe, HCV timeframe, HCV pass/fail, source URL, last verified date.
4. Grow the question bank toward about 150 (2 per standard plus scenarios), each with a source.
5. Study features: spaced repetition for flashcards, timed exam simulator, real reminder notifications (expo-notifications).

See `docs/ROADMAP.md` for the full plan and the checks between phases.

## Open questions for Nathan

- Which NSPIRE credential does HOM want (NAHRO CSI-NSPIRE-V, Nan McKay, other)? This decides what the practice tests cover.
- Does HOM inspect under voucher (HCV) rules, CoC/ESG rules, or both?
- Before HOM edits the app: will Nathan hand it over, keep it and license it, or co-own it? Get it in writing. Keep building on his own time and computer until then.
