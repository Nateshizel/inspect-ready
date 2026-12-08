# Inspect Ready roadmap

Goal right now: a personal study tool Nathan uses to prepare for NSPIRE certification. Later: test with 2 or 3 coworkers, then show HOM.

Each phase ends with a check. Do not start the next phase until the check passes.

## Phase 0: Run it (now)
- Install and run on Nathan's Mac (`npm install`, `npm run web`) and phone (Expo Go).
- Ask HOM which NSPIRE credential they want.
- Read HOM's handbook on side projects and ownership.

**Check:** the app opens on his phone and every tab works.

## Phase 1: Make the content trustworthy (2 to 4 weeks)
- Verify all 73 lessons against HUD's full standard text, one category at a time. Start with Fire and Life Safety (10 standards).
- Restructure data so each deficiency is one record with its own severity and timeframes (see CLAUDE.md task 3).
- Grow questions from 10 to about 150. Nathan writes some himself; writing questions is good studying.

**Check:** every lesson, deficiency, and question has a source link and a last-verified date.

## Phase 2: Real study features (2 to 3 weeks)
- Spaced repetition for flashcards (missed cards come back sooner).
- Timed exam simulator with mixed questions.
- Reminder notifications wired to the existing settings.
- Photo scenarios using Nathan's own or staged photos only.
- Optional: recorded audio in place of read-aloud.

**Check:** Nathan uses it for a few weeks and his practice scores go up.

## Phase 3: Small test (2 weeks)
- 2 or 3 coworkers or classmates use it.
- Set up a way for them to install it without Nathan's laptop running (for example an EAS build or update).
- Measure: do scores improve, and do they come back without being told?

**Check:** people return on their own. If not, fix that before building more.

## Phase 4: Bring it to HOM (only after Phase 3)
- Settle ownership in writing first.
- Prepare a short demo and one-page summary.
- If HOM adopts it: accounts and sync (Supabase or Firebase) and a trainer dashboard.

## Phase 5: App stores (only if needed)
- Apple Developer Program: $99 per year. Google Play: $25 one time. Google requires closed testing (12 testers for 14 days) for new personal accounts.
- Needs a privacy policy, store screenshots, and a real app ID in `app.json` (replace `com.inspectready.app`).
