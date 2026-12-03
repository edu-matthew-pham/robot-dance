# Dance blocks: what they do underneath

Every Dance block is built from the [robot extension's](https://github.com/edu-matthew-pham/microbit-robot/blob/main/REFERENCE.md) blocks: `robot motor tank`, `robot arm angle`, `robot set color`, and `pause`. Nothing here is hidden from students on purpose; this page says exactly what each block sends. Source: [`dance.ts`](dance.ts).

**Words used below**
- **count** = one beat = `60000 ÷ bpm` ms (whole ms, rounded down). At 120 bpm, 500 ms.
- **speed** = motor percent, as in `robot motor tank`. Positive is forward.
- **raise** = how far an arm is lifted: 90 up, 0 level, −90 down.

## Setup (in `on start`)

| Block | What it does | Default | Notes |
|---|---|---|---|
| `set tempo to 120 bpm` | Sets the length of a count, and calls `music.setTempo` so built-in songs match | 120 | Clamped to 40–200. A melody you write in the melody editor carries its own tempo and is **not** changed |
| `one full turn takes 1200 ms` ＋ `at spin speed 60 %` | Tells spins and boxes how long a full turn takes, and at what motor speed | 1200 ms, 60% | Minimum 200 ms; speed 20–100. The time only holds at the speed you timed it at. On carpet, time at a higher speed and set both |
| `show move icons on` | Shows each move's icon on the micro:bit LEDs, pulsing on the beat; a conductor shows the dancer's icons by radio | on | Off: clears the screen, so the LEDs are free for your own pictures |

## Tempo

| Block | What it does |
|---|---|
| `one count (ms)` | Reports one count in ms |
| `2 counts` | Reports `counts × one count` in ms (rounded). Use it in any ms slot so your own moves stay on the beat |
| `rest for 1 counts` | `pause(counts × one count)`. Motors are not stopped first |
| `move name "my move"` | Names a move you built from Robot blocks, for robotsim's beat bar (Dance moves name themselves, so a combination of them doesn't need it). Does nothing on a real robot |

## Moves

All moves last their counts (minimum 1) and stop the motors at the end, **except spins that need more time than they're given** (see below). Arm and light changes inside a move happen instantly.

| Move | Style | Motors (left, right) per count | Arms | Lights |
|---|---|---|---|---|
| **glide** | walk | 40, 40 for the whole count | left up, right up, alternating each count | — |
| | run | 80, 80 in half-counts | alternating each half-count | — |
| | entrance | 35, 35 for all counts | both up | on |
| | moonwalk | −40, −40 (backward) for the whole count | left up, right up, alternating each count | — |
| **rock** | step touch | 35 forward for ½ count, 35 back for ½ | both level | — |
| | kick | 70 forward ¼, 70 back ¼, then still ½ | right up, then both down | on, then off |
| | bounce | 50 forward/back in four ¼-counts | alternating each count | — |
| **spin** | pivot / full turn / twirl | spin speed, opposite wheels, for ½ / 1 / 2 × full-turn time; then hold for the rest | full turn: both level; twirl: both up | twirl: on after the turn |
| **box** | square / big box | 4 sides: drive for ½ side, quarter turn in ½ side | square: both down; big: both up | — |
| | half box | 1 side | the turn side's arm up | — |
| **wiggle** | shimmy | ±70, swapping every ¼ count | alternating | — |
| | shake | ±70, swapping every ⅛ count | — | on, off at the end |
| | groove | ±40, swapping every ½ count | alternating | — |
| **pose** | freeze | stopped | left up, right down | on |
| | jazz hands | stopped | both up | on and off, 4 changes per count |
| | bow | stopped | both down | fade out in 6 steps |

**Optional speed (＋)** on glide and box replaces the style's speed (walk 40, run 80, entrance 35, moonwalk 40, square/half box 40, big box 50). Clamped to 5–100. Lower speed = less distance in the same counts.

### Spins, timing and turns cut short

- A spin turns for `turns × full-turn time` at the spin speed, stops, then holds for whatever is left of its counts. It never speeds up to fit.
- If the counts are shorter than the turn, **timing wins**: the turn stops when the counts run out, so the next move starts on the beat, and the robot ends up facing a different way. robotsim warns as the spin starts ("cut short") with the maths, and its **Turn maths** panel shows the counts each spin needs: `turn ms ÷ one count`, rounded up.
- Why timing first: an overrun would make every later move late; while testing, the rest of the routine stays on the beat so it can still be checked. A finished routine has no turns cut short.
- Changing tempo changes only the hold, never the turn. Students build this by hand in *Moves to the beat*.
- At 120 bpm with a 1200 ms full turn: pivot needs 2 counts, full turn 3, twirl 5.
- Box turns use the same time and speed but only get half of each side. If a quarter turn needs longer, it is cut short too.

## Arms and lights

| Block | Servo angles sent | Notes |
|---|---|---|
| `raise left arm L° right arm R°` | `robot arm 0 angle (90 − L)`, `robot arm 1 angle (90 + R)` | Clamped to −90…90. The two servos face opposite ways, so the same raise needs mirrored angles |
| `arms both up / level / down / left up / right up` | A raise of **60** (up), 0 (level) or **−60** (down) for each arm | Up is 60, not 90, so arms don't hit the stops on most builds |
| `set dance light colour` | Stores a colour; nothing changes yet | Default magenta |
| `lights on` / `lights off` | `robot set color (dance colour)` / `robot set color 0` | Colours fade over a few tens of ms (robot extension) |

**If an arm goes the wrong way** on a real robot, that servo is fitted the other way round. Swap the raise (90 for −90), or refit the arm. `robot arm` shows what the servo really does.

## Things the Dance blocks change once

The first Dance move (or `2 counts`) turns off three robot "assists":
- **Speed smoothing**: motors jump straight to their speed instead of easing in. This is why Dance moves start and stop more sharply than Robot blocks, and why a turn timed with Robot blocks may need a small tweak.
- **Sensor and motor display**: the robot extension stops drawing on the LEDs, so they're free for move icons or students' own pictures.
- **Line following**: never slows the robot near a line.

## Move icons

When icons are on (the default), each move shows a built-in MakeCode icon on the micro:bit's LEDs as it starts, drawn without MakeCode's usual pause so timing isn't affected:

| Move | Icon |
|---|---|
| glide | roller skate |
| rock | duck |
| spin | diamond |
| box | square |
| wiggle | snake |
| pose | stick figure |
| rest | asleep |
| your own (Robot blocks) | the icon picked on `move name` (＋), or happy |
| turn cut short | cross (no) |

- **Beat pulse:** from the first move, the LEDs pulse on every count: full brightness on count 1 of each bar of 4, softer on 2–4, dim in between.
- **Conductor:** each move's icon is also sent by radio (`radio send value "dmove" = icon`). A micro:bit that isn't dancing (the conductor) shows it and pulses at its own tempo. The extension listens with `on radio received value`; a student's own block of that kind replaces it (their "start" text handler is untouched). In a crew sharing one group, a conductor would show whichever dancer sent last.

## Crew

| Block | What it does |
|---|---|
| `set dancer number to 1` | Stores this micro:bit's number (1–9) |
| `dancer number` | Reports it. In robotsim it comes from the micro:bit's role instead (0 = conductor) |

## Simulator only

These send messages to robotsim and do nothing on a real micro:bit: a "move" message at the start of each move, a "beat" tick every count (timed by the micro:bit), "setup" (tempo and full-turn time) when either is set, "turn" (turns needed and counts given) as a spin or box starts, and "hold" when a spin's turn ends.
