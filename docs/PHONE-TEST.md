# Phone test checklist

Goal: confirm the app works on a real iPhone or Android phone. Layout and touch problems only show up there.

## Start it

1. On your Mac, in the project folder: `npm install`, then `npx expo start`.
2. Install **Expo Go** on the phone (App Store or Google Play).
3. iPhone: scan the QR code with the Camera app. Android: scan it inside Expo Go.
4. Phone and Mac on the same Wi-Fi. If it will not connect, stop it and run `npx expo start --tunnel`.

## Check each item (write down anything odd, with the phone model)

- [ ] Login screen: tap a sample login, tap Sign in. The keyboard does not cover the Sign in button.
- [ ] Wrong password shows the red message.
- [ ] Home: text is not cut off; the 3 stat cards fit side by side.
- [ ] Learn: search for "window", open a lesson, tap Listen (you hear the phone voice), tap Mark done.
- [ ] Cards: flip a card, tap Got it and Study again. Switch decks.
- [ ] Tests: switch Vouchers / Public housing. Take a Practice test. Start an Exam and watch the timer count down.
- [ ] Tools > Standards lookup: search "outlet", tap a result, switch the deadline toggle.
- [ ] Tools > Practice inspection: add 3 findings in Vouchers, then switch to Public housing. Deadlines change.
- [ ] Tools > Score calculator: tap + and -, type a number of units. The keyboard is a number pad.
- [ ] Tools > Print: open one printable; the phone print screen appears.
- [ ] Settings: switch Dark mode and text size Large; screens still fit. Log out returns to the login screen.
- [ ] Close Expo Go and open it again: you are still signed in and progress is kept.
- [ ] Rotate is locked to portrait (expected).

Report: phone model, iOS or Android version, and a screenshot of anything that looks wrong.
