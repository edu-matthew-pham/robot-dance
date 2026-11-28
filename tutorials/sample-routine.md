# Sample dance routine

## A dance in six moves @showdialog

This robot dances a short routine using all six dance actions: glide, rock, spin, box, wiggle and pose.

Watch it on the stage, then change the moves, styles and counts to make it your own.

## Watch the routine

The routine is already built. Look at the **Dance** blocks in ``||basic:on start||``:

- ``||dance:set tempo||`` sets the beat (120 beats per minute).
- Each move lasts a number of **counts**, so the robot stays on the beat.

Try changing a style (for example **walk** to **run**) and watch what changes.

```template
robot.kitronikMoveMotor.start()
dance.setTempo(120)
dance.setLightColor(0xff00ff)
dance.glide(DanceGlide.Entrance, 4, 25)
dance.pose(DancePose.JazzHands, 2)
dance.rock(DanceRock.StepTouch, 4)
dance.rock(DanceRock.Kick, 2)
dance.spin(DanceSpin.Pivot, DanceDirection.Left, 2)
dance.wiggle(DanceWiggle.Shimmy, 4)
dance.box(DanceBox.Square, DanceDirection.Right, 8)
dance.spin(DanceSpin.Twirl, DanceDirection.Right, 4)
dance.glide(DanceGlide.Walk, 4)
dance.pose(DancePose.Bow, 4)
```

```package
robot-dance=github:edu-matthew-pham/robot-dance#v0.3.3
```
