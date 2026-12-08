# Inspect Ready

A study app for new NSPIRE inspectors. One codebase runs on iPhone and Android (Samsung and others), built with Expo (SDK 58) and React Native.

## What works in this version

- **Demo login:** sign in with a sample account (shown on the login screen): `inspector@example.com` / `Inspect2027!` or `trainer@example.com` / `Trainer2027!`. Accounts are checked on the device only, so this is not real security. Log out is in Settings.

- **Home dashboard:** course progress, live countdown to the Feb 1, 2027 voucher deadline, up-next lesson, streak, today's goal, last test score, category progress, and a needs-review list.
- **Learn:** 73 bite-size lessons in 12 groups, with search. Each lesson has a plain-language version, what the inspector checks, and which areas it applies to (Unit, Inside, Outside).
- **Listen:** every lesson and flashcard can be read aloud by the phone's voice.
- **Cards:** two decks (severity and timeframes, and one card per standard). Flip, then mark "Got it" or "Study again". Spaced repetition: cards you know come back in 1, 3, 7, then 14 days; misses come back the same session.
- **Tests:** a bank of 550+ questions (hand-written scenarios plus questions built from HUD's checklist). Three modes. Practice (answer and HUD source after each question, 4-step walkthrough the first time), Exam simulation (timed, mixed order, review at the end), and Review missed.
- **Tools:** Standards lookup (all 63 standards and 206 deficiencies from HUD's checklist, with severity by area), Practice inspection (mark what you find in a pretend voucher unit, get pass or fail and fix deadlines), and an NSPIRE Score calculator (public housing and multifamily, using HUD's Final Scoring Notice).
- **Print** (inside Tools): seven printables (missed-question study sheet, answer key, unit must-haves checklist, mock inspection form, severity cheat sheet, all lessons). Opens the phone's print screen, which can also save as PDF.
- **Settings:** name, email, organization, Light/Dark/System mode, 5 light palettes and 2 dark palettes, text size, reminders, program focus, daily goal, reading speed, and reset progress. Everything is saved on the phone.

Not yet: real videos, phone notifications for reminders, accounts and sync between devices.

## Run it on your phone (no Mac needed)

1. Install **Node.js LTS** on your computer from nodejs.org.
2. Unzip this folder, open a terminal in it, and run:
   ```
   npm install
   npx expo start
   ```
3. On your phone, install **Expo Go** (App Store on iPhone, Google Play on Samsung).
4. Scan the QR code in the terminal:
   - **iPhone:** use the Camera app.
   - **Samsung / Android:** use the scanner inside Expo Go.
5. Your phone and computer must be on the same Wi-Fi. If that does not work, run `npx expo start --tunnel`.

Edit any file in `src/` and the app on your phone updates when you save.

## Project layout

```
src/
  app/                  Screens (Expo Router: each file is a screen)
    _layout.tsx         Root stack, theme, saved settings
    (tabs)/             Home, Learn, Cards, Tests, Print tabs
    category/[cat].tsx  A group of lessons
    lesson/[cat]/[id].tsx  One lesson
    settings.tsx        Settings
  components/ui.tsx     Shared buttons, cards, text, toggles
  data/lessons.ts       The 73 lessons
  data/quiz.ts          Practice test questions and flashcard decks
  state/AppState.tsx    Settings, progress, theme (saved with AsyncStorage)
  theme/palettes.ts     All 7 color palettes
```

## Checks

```
npm test                 # Unit tests: score math and data checks
npm run typecheck        # TypeScript
npx expo export          # Confirms the iOS and Android bundles build
```

## Updating the HUD data

The deficiency list is made from `reference/NSPIRE-HCV-Checklist.pdf`. When HUD publishes a new checklist, replace the PDF and run:

```
python3 -m pip install pdfplumber
python3 scripts/extract-hcv-checklist.py reference/NSPIRE-HCV-Checklist.pdf src/data/generated/hcvDeficiencies.ts
npm test
```

## Website build

`npm run build:web` makes `dist/` (a normal static site) and `dist-single/index.html` (the whole app in one file, used for the hosted demo page).

## Publishing later

App Store and Google Play builds are made with Expo's cloud build service (EAS):
`npx eas-cli@latest build --platform all`. Publishing needs paid developer accounts with Apple and Google. Change `com.inspectready.app` in `app.json` to your own ID before the first build.

## Content note

Lessons are plain-language summaries of HUD's NSPIRE standards, not official guidance. Check each one against the full standard at hud.gov/reac/nspire-standards before inspectors rely on it. Not affiliated with or endorsed by HUD.
