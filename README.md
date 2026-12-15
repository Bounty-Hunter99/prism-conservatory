# Prism Casebook — Spot the Difference

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Bounty-Hunter99/prism-conservatory/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Bounty-Hunter99/prism-conservatory/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

A complete spot-the-difference casebook game: 5 cases on a level map with stamps and 1-3 stars, daily streak, collection fragments, difficulty 5/7/9, relax/timed modes, synchronized zoom on both twins, fair tapping (edge taps count, re-tapping a found diff is never a mistake), and sparkle bursts when a difference is found in vanilla JavaScript + Canvas. No build
step, no network, no assets: every scene, sprite and sound is drawn or
synthesized in code.

Two near-identical twin pictures sit side by side under a glass dome. Nine
differences hide in each scene — a sun that turned to moon, a sign flipped to
CLOSED, a cat that lost its red bow. Click either twin where they differ;
found differences get green rings with check badges on both pictures, the
big counter ticks down how many are LEFT, and a named found-list records
each discovery while the rest stay "still hiding".

## What's inside

- **5 hand-painted scenes** (keys 1–5): Prism Conservatory, Lantern Harbor,
  Coral Reef Room, Alpine Tea Cabin, Night Market — each with 9 differences.
- **Systems that price every click:** combo multiplier, accuracy %, 3-minute
  clock, wrong clicks cost 5 seconds and reset the combo, hints cost 100
  points, time bonus on completion, 1–3 star finish.
- **Magnifier lens** (L) zooms 1.9× under the cursor; keyboard crosshair
  (arrows + Enter) plays the whole game without a mouse.
- Pause (P), restart (R), synthesized sound effects, toast naming each find.

Open `game/index.html` in a desktop browser, or `node serve.ts`.
