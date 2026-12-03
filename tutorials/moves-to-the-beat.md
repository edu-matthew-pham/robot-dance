# Moves to the beat

## Moves to the beat @showdialog

Dancers don't move to seconds. They move to the **beat** of the music.

In this tutorial you'll time your robot's moves to a beat by hand: work out how long a beat lasts, fill a spin to the beat, and use a variable so one number changes the whole dance's speed.

In the next tutorial, the **Dance** blocks will do this maths for you.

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

Suppose your song is slower, **100 bpm**. Now one beat is 60000 ÷ 100 = **600 ms**, so 2 beats is 1200 ms.

Instead of working out every time again, let the code do it. In ``||variables:Variables||``, make a variable called **bpm** and one called **beat**. At the top of ``||basic:on start||``:

- set **bpm** to **100**
- set **beat** to **60000 ÷ bpm** (the ÷ block is in ``||math:Math||``)

Now use **beat** in the times:

- each glide: **2 × beat**
- the spin: leave it at **650**. The turn is about your robot, not the music.
- the pause: **2 × beat − 650**, the time that's left of the 2 beats

```blocks
let bpm = 100
let beat = 60000 / bpm
robot.kitronikMoveMotor.start()
robot.motorTank(50, 50, 2 * beat)
robot.motorTank(60, -60, 650)
robot.motorStop()
basic.pause(2 * beat - 650)
robot.motorTank(50, 50, 2 * beat)
robot.motorStop()
```

## Change the tempo by hand

Change **bpm** to **120**, then **160**, and watch.

- The glides get shorter or longer to fit the beat.
- The spin turns the **same amount** every time.
- Only the **hold** after the spin changes, so the move still lasts 2 beats.

At 120 bpm you should be back to your first version: 1000 ms glides and a 350 ms hold.

![A 2-beat spin at 120, 100 and 160 bpm: the turn is always 650 ms, only the hold changes](https://raw.githubusercontent.com/edu-matthew-pham/robot-dance/main/tutorials/images/beat-timeline.png)

Try a very fast tempo, like **200**. Now 2 beats is only 600 ms, but the spin needs 650. The hold can't be less than nothing, so the spin **runs over** and the next move starts late.

![At 200 bpm, 2 beats is 600 ms but the turn needs 650 ms, so it runs over by 50 ms](https://raw.githubusercontent.com/edu-matthew-pham/robot-dance/main/tutorials/images/running-over.png)

## Check on the real robot

Download your dance and try it at **120** and **160** bpm. Count the beats out loud, or clap, while it moves: does each move start on a count?

## Well done

You can time moves to a beat by hand, and change the speed of the whole dance with one number.

Next: the **Dance** blocks, which do this maths for you, for every move.

```package
robot-dance=github:edu-matthew-pham/robot-dance#v0.6.0
```
