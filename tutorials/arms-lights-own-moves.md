# Arms, lights and your own moves

## Arms, lights and your own moves @showdialog

The wheels are your robot's footwork. Arms and lights are its style.

In this tutorial you'll control the arms and lights, look inside a ready-made move to see how it's built, and then make a move of your own.

## Arm positions

The tempo and turn blocks are already set up. Add ``||dance:arms both up||`` under them, then ``||dance:rest for 2 counts||``, then ``||dance:arms both down||``.

Watch the arms in the audience view under the stage. Try the other positions in the dropdown too.

```template
robot.kitronikMoveMotor.start()
dance.setTempo(120)
dance.setFullTurnTime(1300)
```

```blocks
robot.kitronikMoveMotor.start()
dance.setTempo(120)
dance.setFullTurnTime(1300)
dance.setArms(DanceArms.BothUp)
dance.rest(2)
dance.setArms(DanceArms.BothDown)
```

## Inside an arm

Each arm is moved by a small motor called a **servo**. The code tells it an angle from **0** to **180**, and it turns to that angle and holds it.

Replace the arm blocks with ``||robot:robot arm 0 angle 90°||`` from **Robot › Accessories**. Arm **0** is the left arm. Try **0**, **90** and **180** and watch it.

Now add one for arm **1**, the right arm. Which number lifts it? It's the other end: the two servos face opposite ways, so the same number moves them in opposite directions.

```blocks
robot.kitronikMoveMotor.start()
dance.setTempo(120)
dance.setFullTurnTime(1300)
robot.armAngle(0, 0)
robot.armAngle(1, 180)
```

## Arm angles

Working out opposite numbers for every pose gets fiddly. The Dance block ``||dance:raise left arm 45° right arm 45°||`` does it for you: you say how far each arm is **raised**, and it works out each servo's angle.

**90** is straight up, **0** is level and **-90** is straight down. Each arm can be different: try left **90** and right **0**.

Open **Robot data** under the stage to see the real servo angles it sends.

![Facing the robot: raise 90, 0 and -90 for each arm, with the real servo angles for arm 0 and arm 1](https://raw.githubusercontent.com/edu-matthew-pham/robot-dance/main/tutorials/images/arm-angles.png)

```blocks
robot.kitronikMoveMotor.start()
dance.setTempo(120)
dance.setFullTurnTime(1300)
dance.raiseArms(90, 0)
dance.rest(2)
dance.raiseArms(45, 45)
```

## Lights

The lights are the LEDs on the robot. Pick a colour with ``||dance:set dance light colour||``, then switch them with ``||dance:lights on||`` and ``||dance:lights off||``.

A flash of colour on a beat can mark an important moment, like the start of a chorus.

```blocks
robot.kitronikMoveMotor.start()
dance.setTempo(120)
dance.setFullTurnTime(1300)
dance.setLightColor(0x00ffff)
dance.lightsOn()
dance.rest(2)
dance.lightsOff()
```

## Inside a ready-made move

The ready-made Dance moves are built from the same blocks you already know.

Here's **glide walk** built by hand. Each count: one arm up, and drive forward for **1 count**. The ``||dance:2 counts||`` block works out how many ms that many counts last at the current tempo, so it stays on the beat.

Build it: open **Advanced › Functions**, click **Make a Function**, and call it **myWalk**. Put the blocks inside, then add ``||functions:call myWalk||`` to ``||basic:on start||``.

```blocks
function myWalk () {
    for (let index = 0; index < 2; index++) {
        dance.setArms(DanceArms.LeftUp)
        robot.motorTank(40, 40, dance.countsMs(1))
        dance.setArms(DanceArms.RightUp)
        robot.motorTank(40, 40, dance.countsMs(1))
    }
    robot.motorStop()
}
robot.kitronikMoveMotor.start()
dance.setTempo(120)
dance.setFullTurnTime(1300)
myWalk()
```

## Compare

Add the ready-made ``||dance:glide walk for 4 counts||`` after ``||functions:call myWalk||``.

The two should look almost the same: four counts of walking with the arms taking turns. Now you know what the ready-made move is doing, you can change it.

```blocks
function myWalk () {
    for (let index = 0; index < 2; index++) {
        dance.setArms(DanceArms.LeftUp)
        robot.motorTank(40, 40, dance.countsMs(1))
        dance.setArms(DanceArms.RightUp)
        robot.motorTank(40, 40, dance.countsMs(1))
    }
    robot.motorStop()
}
robot.kitronikMoveMotor.start()
dance.setTempo(120)
dance.setFullTurnTime(1300)
myWalk()
dance.glide(DanceGlide.Walk, 4)
```

## Your own move

Make a new function for a move of your own. Here's one idea, a **victory glide**: lights on, both arms up, a slow glide, then lights off.

Change it however you like: different arms, colours, speeds or counts. The same footwork with different arms and lights can read as a completely different move.

Start each of your moves with ``||dance:move name||`` and give it a name. The beat bar under the stage then shows which of your moves is running.

```blocks
function victoryGlide () {
    dance.moveName("victory glide")
    dance.setLightColor(0xffff00)
    dance.lightsOn()
    dance.setArms(DanceArms.BothUp)
    robot.motorTank(30, 30, dance.countsMs(4))
    robot.motorStop()
    dance.lightsOff()
}
```

## On your own: put it in a dance

**Goal:** a short dance, at least 8 counts, that mixes your own moves with ready-made ones. Try it without the hint first; the hint shows one example.

Your functions are moves you can reuse as many times as you like.

Have a go first, help's here if you need it.

**Stuck?** Your function is a block under **Functions**: drag ``||functions:call||`` in like any other move. You did it in *Inside a ready-made move*.

**Still stuck?** Call your own move, then a ready-made one, then your own move again. Check the counts add up to at least 8.

```blocks
function myWalk () {
    for (let index = 0; index < 2; index++) {
        dance.setArms(DanceArms.LeftUp)
        robot.motorTank(40, 40, dance.countsMs(1))
        dance.setArms(DanceArms.RightUp)
        robot.motorTank(40, 40, dance.countsMs(1))
    }
    robot.motorStop()
}
function victoryGlide () {
    dance.moveName("victory glide")
    dance.setLightColor(0xffff00)
    dance.lightsOn()
    dance.setArms(DanceArms.BothUp)
    robot.motorTank(30, 30, dance.countsMs(4))
    robot.motorStop()
    dance.lightsOff()
}
robot.kitronikMoveMotor.start()
dance.setTempo(120)
dance.setFullTurnTime(1300)
myWalk()
dance.spin(DanceSpin.Pivot, DanceDirection.Left, 2)
victoryGlide()
dance.pose(DancePose.Bow, 4)
```

## Check on the real robot

Download and watch the arms. Depending on how your arms are fitted, "up" might go the wrong way or not quite reach straight up.

If an arm moves the wrong way, its servo is fitted the other way round. Try the other angle (swap **90** for **-90**) and note it down, or change which way the arm is mounted. ``||robot:robot arm||`` shows you what the servo really does.

## Well done

You can style moves with arms and lights, and build your own moves from simple blocks.

Next: your first routine, on your own.

```package
robot-dance=github:edu-matthew-pham/robot-dance#v0.6.0
```
