# Arms, lights and custom moves

## Arms, lights and custom moves @showdialog

The wheels are your robot's footwork. Arms and lights are its style.

In this tutorial you'll control the arms and lights, change the ready-made moves, and then combine moves into a move of your own.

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

## Change a ready-made move

Every Dance move has settings you can change right on the block:

- the **style** dropdown: glide **walk**, **run** or **entrance**
- the **counts**: how long it lasts
- the **direction** on spins and boxes: left or right
- the **speed** on glides and boxes: click **＋**

Try a slow, grand entrance: ``||dance:glide entrance for 8 counts||``, then click **＋** and set the speed to **20**. Then a quick run for **2** counts. Same action, very different feeling.

Many moves come with their own arms and lights built in. To choose those yourself, you'll build a move from scratch in the next tutorial.

```blocks
robot.kitronikMoveMotor.start()
dance.setTempo(120)
dance.setFullTurnTime(1300)
dance.glide(DanceGlide.Entrance, 8, 20)
dance.glide(DanceGlide.Run, 2)
```

## Combine moves into your own

A few moves that go well together can become **your own move**, with its own name, that you can use again and again.

Open **Advanced › Functions**, click **Make a Function**, and call it **showOff**. Inside it put ``||dance:set dance light colour||``, ``||dance:glide run for 2 counts||``, ``||dance:spin pivot right for 2 counts||`` and ``||dance:pose jazz hands for 2 counts||``.

Then add ``||functions:call showOff||`` to ``||basic:on start||``. One block now does a whole 6-count move.

```blocks
function showOff () {
    dance.setLightColor(0xffff00)
    dance.glide(DanceGlide.Run, 2)
    dance.spin(DanceSpin.Pivot, DanceDirection.Right, 2)
    dance.pose(DancePose.JazzHands, 2)
}
robot.kitronikMoveMotor.start()
dance.setTempo(120)
dance.setFullTurnTime(1300)
showOff()
```

## On your own: put it in a dance

**Goal:** a short dance, at least 8 counts, that uses your own move and some ready-made ones. Change showOff, or make a new one, so it's yours.

Have a go first, help's here if you need it.

**Stuck?** Your function is a block under **Functions**: drag ``||functions:call||`` in like any other move. You did it in *Combine moves into your own*.

**Still stuck?** Call your own move, then a ready-made one, then your own move again. Check the counts add up to at least 8.

```blocks
function showOff () {
    dance.setLightColor(0xffff00)
    dance.glide(DanceGlide.Run, 2)
    dance.spin(DanceSpin.Pivot, DanceDirection.Right, 2)
    dance.pose(DancePose.JazzHands, 2)
}
robot.kitronikMoveMotor.start()
dance.setTempo(120)
dance.setFullTurnTime(1300)
showOff()
dance.rock(DanceRock.StepTouch, 2)
showOff()
dance.pose(DancePose.Bow, 4)
```

## Check on the real robot

Download and watch the arms. Depending on how your arms are fitted, "up" might go the wrong way or not quite reach straight up.

If an arm moves the wrong way, its servo is fitted the other way round. Try the other angle (swap **90** for **-90**) and note it down, or change which way the arm is mounted. ``||robot:robot arm||`` shows you what the servo really does.

## Well done

You can style moves with arms and lights, change the ready-made moves, and combine them into moves of your own.

Next: build a move from scratch, so you choose every detail. Or, if your teacher says so, go straight to your first routine.

```package
robot-dance=github:edu-matthew-pham/robot-dance#v0.6.0
```
