# Robot dance

Dance moves for micro:bit robots in MakeCode, timed to the beat.

Built on the [robot extension](https://github.com/edu-matthew-pham/microbit-robot) (a fork of Microsoft's `microbit-robot` that adds the Kitronik :MOVE Motor and servo arm angles), so it works on any robot that extension supports. Arms and lights add expression; on robots without them the dance still runs.

Try it in the simulator: https://robotsim.learningwaypoints.com

## Blocks

**Setup** (in `on start`)
- `show move icons on/off`: an icon per move on the micro:bit, pulsing on the beat (on by default; the conductor shows them too, by radio)
- `set tempo to 120 bpm` (also sets the tempo for built-in songs, so music beats and dance counts match; a melody you write keeps its own tempo)
- `one full turn takes 1200 ms`, so spins and boxes turn the right amount on your robot. Click ＋ to set the spin speed you timed it at (default 60%), e.g. a higher speed on carpet. The time only holds at that speed.

**Tempo**
- `one count (ms)`, `2 counts` (ms for any number of counts, for your own moves), `rest for 1 counts`, `move name`

**Moves** (six actions, three styles each)

| Action | Styles |
|---|---|
| glide | walk, run, entrance, moonwalk (backward) |
| rock | step touch, kick, bounce |
| spin (left/right) | pivot (half turn), full turn, twirl (two turns) |
| box (left/right) | square, half box, big box |
| wiggle | shimmy, shake, groove |
| pose | freeze, jazz hands, bow |

Every move lasts the number of counts you give it, so routines stay on the beat.

glide and box have an optional speed (click ＋ on the block): `glide walk for 4 counts at speed 30 %`. Distance is speed × time, so a lower speed travels less in the same counts. Leave it out to use the style's own speed.

**Arms and lights**
- `arms both up / both level / both down / left up / right up`
- `raise left arm 45° right arm 45°` (90 up, 0 level, -90 down; the mirrored servo angles are handled for you)
- `set dance light colour`, `lights on`, `lights off`

What each block does underneath (speeds, times, angles): see [REFERENCE.md](REFERENCE.md).

**Hardware:** micro:bit V2 only. The extension is marked V2-only (the original V1 has too little space once radio and music are in).

## Use as extension

In MakeCode for micro:bit, add an extension by URL: `https://github.com/edu-matthew-pham/robot-dance`

## Licence

- Code: [PolyForm Noncommercial 1.0.0](LICENSE.md). Free for any non-commercial use, including schools and teachers; ask for commercial use.
- Tutorials (`tutorials/`): [CC BY-NC 4.0](tutorials/LICENSE.txt).
- The robot extension it builds on is Microsoft's MIT-licensed `microbit-robot`.
