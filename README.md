# NIGHT SHIFT — AGV Warehouse Spot the Difference

The robots rearranged the warehouse again. Find **10 differences** in each of
**3 hand-drawn scenes** before the shift timer runs out.

## Scenes (3 sets × 10 differences = 30 total)

| Set | Scene | What you will see |
|-----|-------|-------------------|
| 1 | **Inbound Dock** | Roller shutter DOCK 07, forklift, conveyor, AGV-12 with cargo, dock signage |
| 2 | **Picking Aisle** | Twin racking aisles, scanner arch, rolling ladder, AGV-07 with tote bin |
| 3 | **Charging Bay** | Three charge pads, fleet battery board, spare batteries, tool cabinet |

Every set mixes **3 obvious** changes (objects vanish, signs flip),
**4 medium** changes (repaints, status lights) and **3 detail** changes
(clock hands, fan blades, label stripes), spread across corners and centre.
Both pictures are drawn by the same scene code — the right panel applies
exactly the 10 answer-key changes and nothing else, so the pair is
geometrically identical apart from the differences.

## Systems

- Start screen, set-clear screens and a final results table with grade
- Countdown timer (2:30 per set) with progress bar and low-time warning
- Score: 100 pts per find, +25 per combo step, +5 pts per second left
- Combo streaks, wrong-tap penalty (−5s, screen shake), best-combo tracking
- 3 hints per set (−10s each) with a pulsing ring on both pictures
- Pause, restart, found-differences log, gold rings with ✓ badges
- Synthesised WebAudio sound effects with mute toggle (no audio files)
- Keyboard: `H` hint · `R` restart · `P` pause · `Enter` confirm
- Click either picture; generous hit radius; responsive layout, stacks on mobile

## Run it

Open `index.html` in any desktop or mobile browser. Fully offline:
no network requests, no external assets, no build step.

## Source layout

```
index.html          page shell: HUD, twin panels, overlays
css/style.css       night-shift theme, HUD, cards, chips, responsive rules
js/differences.js   answer key: 3 sets × 10 differences with tiers + labels
js/renderer.js      flat-vector primitives (AGV, carton, cone, lamp…) + panel painter
js/scenes.js        the 3 warehouse scenes; alt=true applies the 10 changes
js/audio.js         WebAudio synth: chimes, buzz, fanfare
js/game-state.js    flow, timer, scoring, combos, hints, input, overlays
screenshots/        gameplay screenshots
```

## make.fun entry

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/yangyangzhikai5-sys/night-shift-spot-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/yangyangzhikai5-sys/night-shift-spot-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

Entered in [Make the best spot the difference game](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400) on make.fun. Run locally: `node main.ts` hands the game in; open `game/index.html` to play.
