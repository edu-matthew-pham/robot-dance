# Moves to the beat

## Moves to the beat @showdialog

Dancers don't move to seconds. They move to the **beat** of the music.

In this tutorial you'll time your robot's moves to a beat, and then meet the **Dance** blocks, which do the beat maths for you.

## Your moves from last time

Here's the "there and back" code from the last tutorial. Change the spin time to **your** half-turn time if it was different.

Right now every move is measured in milliseconds (ms). Next you'll measure them in beats instead.

```template
robot.kitronikMoveMotor.start()
robot.motorTank(50, 50, 1000)
robot.motorTank(60, -60, 650)
robot.motorTank(50, 50, 1000)
robot.motorStop()
```

## How long is a beat?

Music speed is measured in **beats per minute (bpm)**. A lot of pop music is around **120 bpm**: 120 beats in 60 seconds, so one beat is **half a second (500 ms)**.

To work out any beat: **60000 ÷ bpm** gives one beat in ms.

So at 120 bpm, a 1000 ms glide lasts exactly **2 beats**. Your glides are already on the beat!

## Fill the spin to the beat

Your spin isn't a whole number of beats: 650 ms is a bit more than 1 beat.

Make it last **2 beats** (1000 ms) by holding still after it: stop, then ``||basic:pause||`` for the time that's left. 650 + 350 = 1000.

A dancer does the same thing: turn, then hold the pose until the next beat.

```blocks
robot.kitronikMoveMotor.start()
robot.motorTank(50, 50, 1000)
robot.motorTank(60, -60, 650)
robot.motorStop()
basic.pause(350)
robot.motorTank(50, 50, 1000)
robot.motorStop()
```

## What if the song changes?

Suppose your song is slower, **100 bpm**. Now one beat is 60000 ÷ 100 = **600 ms**.

To keep every move on the beat you'd have to work out and change **every** time in your code. Easy to get wrong, and slow for a long dance.

That's the job the **Dance** blocks do for you.

## Set the tempo

Remove the moves (keep the start block). From ``||dance:Dance||``, add ``||dance:set tempo to 120 bpm||``.

Then open **Dance › more** and add ``||dance:one full turn takes 1200 ms||``. Type in **your** full-turn time from the last tutorial (double your half turn, e.g. 1300).

These two numbers are all the Dance blocks need: how fast the music is, and how your robot turns.

```blocks
robot.kitronikMoveMotor.start()
dance.setTempo(120)
dance.setFullTurnTime(1300)
```

## Moves in counts

Now add the same dance with Dance blocks: ``||dance:glide||``, ``||dance:spin||``, ``||dance:glide||``.

Each move lasts a number of **counts** (beats). No ms, no maths.

The blocks start at **4** counts. Change each one to **2**, to match the dance you timed by hand: 2-beat glides and a 2-beat spin.

The spin uses your full-turn time, so a **pivot** (half turn) turns the right amount. If it has more counts than it needs, it holds still for the rest, just like your pause.

You might see the arms move too. Each Dance move has its own arm style built in. You'll learn to change it in the next tutorial.

Under the stage, the **beat bar** counts 1, 2, 3, 4 and shows which move is running, so you can check each move lands on the beat.

```blocks
robot.kitronikMoveMotor.start()
dance.setTempo(120)
dance.setFullTurnTime(1300)
dance.glide(DanceGlide.Walk, 2)
dance.spin(DanceSpin.Pivot, DanceDirection.Left, 2)
dance.glide(DanceGlide.Walk, 2)
```

## Change the tempo

Change the tempo to **100**, then **160**, and watch.

The glides stretch or squeeze to fit the beat. The spin still turns the same amount, because a turn depends on your robot, not the music. Only the hold after it changes.

If a spin is given too few counts, it finishes the turn anyway and runs over the beat. At 120 bpm a pivot needs about **2 counts**, a full turn **3**, and a twirl (two turns) **5**.

## Hold still

``||dance:rest||`` holds still for a number of counts. Use it to pause between moves, or to wait for the music to start.

Try a rest at the very start, then one in the middle of your dance.

```blocks
robot.kitronikMoveMotor.start()
dance.setTempo(120)
dance.setFullTurnTime(1300)
dance.rest(2)
dance.glide(DanceGlide.Walk, 2)
dance.spin(DanceSpin.Pivot, DanceDirection.Left, 2)
dance.rest(1)
dance.glide(DanceGlide.Walk, 2)
```

## Check on the real robot

Download and test. The Dance blocks start and stop the motors more sharply than the Robot blocks did, so your turn might need a small tweak. Adjust **one full turn takes** if the pivot is off, and remember: close enough is good enough.

## Well done

You can time moves to a beat by hand, and you know why the Dance blocks help: change one tempo number and the whole dance stays on the beat.

Next you'll start your robot on a cue from a conductor, with music.

```package
robot-dance=github:edu-matthew-pham/robot-dance#v0.3.3
```
