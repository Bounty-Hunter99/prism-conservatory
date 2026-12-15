# Emberwick Bakery — Spot the Difference

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Bounty-Hunter99/prism-conservatory/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Bounty-Hunter99/prism-conservatory/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

A complete spot-the-difference game in vanilla JavaScript + Canvas: two dense,
near-identical bakery pictures side by side, 9 differences per scene, green
rings with check badges on every find, and a big counter of how many are LEFT.
No build step, no network, no assets: every scene, character and sound is
drawn or synthesized in code.

## What's inside

- **3 hand-drawn scenes**: Morning Bakery, Berry Bookshop, Night Tea House —
  a baker with a tray of loaves, a scarf-wearing cat, cake stand, clock,
  hanging sign, bunting, shelves of jars and books in every twin picture.
- **Readable differences**: sun turned to moon, sign flipped to CLOSED, clock
  jumped 3 hours, lamp repainted, hair bow vanished, cherry gone, cat scarf
  recolored, teapot repainted, bunting flag missing.
- **Systems that price every click**: combo multiplier, accuracy %, 3-minute
  clock, wrong clicks cost 5 seconds and reset the combo, hints cost 100
  points, fair tapping (edge taps count, re-tapping a found diff is never a
  mistake), sparkle bursts, time bonus and a 3-star finish.
- Keyboard crosshair (arrows + Enter) plays the whole game without a mouse;
  pause (P), restart (R), next scene (N), mute (M), synthesized sound.

Open `game/index.html` in a desktop browser, or `node serve.ts`.
