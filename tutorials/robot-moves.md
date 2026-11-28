# Robot moves

## Robot moves @showdialog

A dance is built from moves. In this tutorial you'll teach your robot its first two: a **glide** forward and a **spin** on the spot.

Then you'll check how far your robot really turns, because no two robots (or floors) are quite the same.

## Start the robot

The ``||robot:robot kitronik move motor start||`` block is already in ``||basic:on start||``. It tells the micro:bit which robot it is driving, so the other blocks know which motors, lights and sensors to use.

If your class uses a different robot, pick it from the dropdown.

```template
robot.kitronikMoveMotor.start()
```

## Glide forward

From ``||dance:Dance||``, drag a ``||dance:glide||`` block under the start block.

Watch the stage: the robot travels forward, then stops.

A move lasts a number of **counts**. A count is one beat of the music, so moves line up with a song. For now each count is half a second, so **4 counts** is 2 seconds.

```blocks
robot.kitronikMoveMotor.start()
dance.glide(DanceGlide.Walk, 4)
```

## Change the glide

Try different settings and watch what changes:

- **walk**, **run** and **entrance** are three styles of the same move.
- More counts means a longer glide, so the robot travels further.
- Click the **＋** on the block to set a **speed**. A lower speed travels less in the same counts, which helps on a small stage.

Distance is speed × time. Counts set the time, and speed does the rest.

```blocks
robot.kitronikMoveMotor.start()
dance.glide(DanceGlide.Walk, 4, 30)
```

## Spin

Add a ``||dance:spin||`` block after the glide and set it to **full turn**.

A full turn should bring the robot back to facing the same way it started. **pivot** is a half turn and **twirl** is two turns. **left** and **right** set the direction.

```blocks
robot.kitronikMoveMotor.start()
dance.glide(DanceGlide.Walk, 4, 30)
dance.spin(DanceSpin.FullTurn, DanceDirection.Left, 4)
```

## There and back

Here's a quick test of your moves: glide out, **pivot** (half turn), then glide back.

If the turn is right, the robot ends up back where it started, facing the other way.

```blocks
robot.kitronikMoveMotor.start()
dance.glide(DanceGlide.Walk, 4, 30)
dance.spin(DanceSpin.Pivot, DanceDirection.Left, 2)
dance.glide(DanceGlide.Walk, 4, 30)
```

## How far does it really turn?

The robot can't feel how far it has turned. It spins for a set **time**, based on how long one full turn should take.

The real amount changes with the robot, the floor (carpet or desk) and how fresh the batteries are. So download your code to the real robot and check the **there and back** test:

- **Turned too little?** It needs more time.
- **Turned too far?** It needs less time.

## Calibrate the turn

Open ``||dance:Dance||``, click **more**, and add ``||dance:one full turn takes 1200 ms||`` near the top of ``||basic:on start||``.

Change the number and test again until the pivot brings the robot back to its starting spot. Bigger numbers turn further.

Keep this block at the top of your dance code. When the floor or batteries change, you only need to fix one number.

```blocks
robot.kitronikMoveMotor.start()
dance.setFullTurnTime(1200)
dance.glide(DanceGlide.Walk, 4, 30)
dance.spin(DanceSpin.Pivot, DanceDirection.Left, 2)
dance.glide(DanceGlide.Walk, 4, 30)
```

## Well done

Your robot can glide and spin, and its turns are tuned to your robot.

Note down your number for **one full turn**, and where you tested it (which floor). Next you'll put moves on the beat of a song.

```package
robot-dance=github:edu-matthew-pham/robot-dance#v0.2.0
```
