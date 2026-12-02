# A move from scratch

## A move from scratch @showdialog

The ready-made Dance moves aren't magic. Each one is built from the same Robot and Dance blocks you already know.

In this tutorial you'll rebuild one by hand, check it matches, and then change it into a move that's completely yours: your arms, your speed, your timing.

## Inside a ready-made move

Here's **glide walk** built by hand. Each count: one arm up, then drive forward for **1 count**.

The ``||dance:1 counts||`` block goes in the motor block's time slot. It works out how many ms that many counts last at the current tempo, so the move stays on the beat.

Build it: open **Advanced › Functions**, click **Make a Function**, and call it **myWalk**. Put the blocks inside, then add ``||functions:call myWalk||`` to ``||basic:on start||``.

It's the same two steps, done twice: left arm and step, right arm and step.

```template
robot.kitronikMoveMotor.start()
dance.setTempo(120)
dance.setFullTurnTime(1300)
```

```blocks
function myWalk () {
    dance.setArms(DanceArms.LeftUp)
    robot.motorTank(40, 40, dance.countsMs(1))
    dance.setArms(DanceArms.RightUp)
    robot.motorTank(40, 40, dance.countsMs(1))
    dance.setArms(DanceArms.LeftUp)
    robot.motorTank(40, 40, dance.countsMs(1))
    dance.setArms(DanceArms.RightUp)
    robot.motorTank(40, 40, dance.countsMs(1))
    robot.motorStop()
}
robot.kitronikMoveMotor.start()
dance.setTempo(120)
dance.setFullTurnTime(1300)
myWalk()
```

## Compare

Add the ready-made ``||dance:glide walk for 4 counts||`` after ``||functions:call myWalk||``.

The two should look almost the same: four counts of walking with the arms taking turns. That's all the ready-made move does.

```blocks
function myWalk () {
    dance.setArms(DanceArms.LeftUp)
    robot.motorTank(40, 40, dance.countsMs(1))
    dance.setArms(DanceArms.RightUp)
    robot.motorTank(40, 40, dance.countsMs(1))
    dance.setArms(DanceArms.LeftUp)
    robot.motorTank(40, 40, dance.countsMs(1))
    dance.setArms(DanceArms.RightUp)
    robot.motorTank(40, 40, dance.countsMs(1))
    robot.motorStop()
}
robot.kitronikMoveMotor.start()
dance.setTempo(120)
dance.setFullTurnTime(1300)
myWalk()
dance.glide(DanceGlide.Walk, 4)
```

## Make it yours

Now **myWalk** is yours to change. Nothing is decided for you any more. Some ideas:

- swap the arms for ``||dance:raise left arm 90° right arm 0°||`` and other angles
- make the steps slower, or one step fast and one slow
- add ``||dance:lights on||`` on one step and ``||dance:lights off||`` on the next

Here's one: a **strut**, with arms out to the side on every step and a light flash on the second.

Because this move is built from Robot blocks, the beat bar can't tell what it's called. Add ``||dance:move name||`` at the top so it shows your name. Click its **＋** to pick the icon the micro:bit shows during your move.

```blocks
function strut () {
    dance.moveName("strut")
    dance.raiseArms(0, 0)
    robot.motorTank(30, 30, dance.countsMs(1))
    dance.lightsOn()
    dance.raiseArms(90, 90)
    robot.motorTank(30, 30, dance.countsMs(1))
    dance.lightsOff()
    dance.raiseArms(0, 0)
    robot.motorTank(30, 30, dance.countsMs(1))
    dance.lightsOn()
    dance.raiseArms(90, 90)
    robot.motorTank(30, 30, dance.countsMs(1))
    dance.lightsOff()
    robot.motorStop()
}
robot.kitronikMoveMotor.start()
dance.setTempo(120)
dance.setFullTurnTime(1300)
strut()
```

## Spot the pattern

Look at your move: the same steps, written out twice. A ``||loops:repeat 2 times||`` block (in **Loops**) does that for you.

Put the first two steps inside a repeat, set it to **2**, and delete the copy. The move does exactly the same thing with fewer blocks, and if you change a step, you only change it once.

```blocks
function strut () {
    dance.moveName("strut")
    for (let index = 0; index < 2; index++) {
        dance.raiseArms(0, 0)
        robot.motorTank(30, 30, dance.countsMs(1))
        dance.lightsOn()
        dance.raiseArms(90, 90)
        robot.motorTank(30, 30, dance.countsMs(1))
        dance.lightsOff()
    }
    robot.motorStop()
}
robot.kitronikMoveMotor.start()
dance.setTempo(120)
dance.setFullTurnTime(1300)
strut()
```

## On your own: a move nobody else has

**Goal:** a new move built from Robot and Dance blocks, with arms you chose, lasting a whole number of counts. Give it a ``||dance:move name||`` and use it in a short dance.

Have a go first, help's here if you need it.

**Stuck?** Start from your strut and change one thing at a time: the arms, then the speed, then the lights. You did it in *Make it yours*.

**Still stuck?** Every step is an arms or lights block, then a motor block whose time is ``||dance:1 counts||`` (or 2). Count the steps: that's how many counts the move lasts.

```blocks
function wave () {
    dance.moveName("wave")
    dance.raiseArms(90, -90)
    robot.motorTank(0, 0, dance.countsMs(1))
    dance.raiseArms(-90, 90)
    robot.motorTank(0, 0, dance.countsMs(1))
    dance.raiseArms(90, 90)
    robot.motorTank(40, -40, dance.countsMs(2))
    robot.motorStop()
}
robot.kitronikMoveMotor.start()
dance.setTempo(120)
dance.setFullTurnTime(1300)
dance.glide(DanceGlide.Walk, 4)
wave()
dance.pose(DancePose.Bow, 4)
```

## Check on the real robot

Download and test. Moves built from Robot blocks use your own speeds, so check they travel and turn the way you expect on the real floor.

## Well done

You can build a move from scratch, and you know the ready-made moves are built the same way.

Next: your first routine, on your own.

```package
robot-dance=github:edu-matthew-pham/robot-dance#v0.6.0
```
