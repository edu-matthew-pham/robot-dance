# Moves to the beat

## Moves to the beat @showdialog

Dancers don't move to seconds. They move to the **beat** of the music.

In this tutorial you'll time your robot's moves to a beat, first by hand, and then meet the **Dance** blocks, which do the same maths for you.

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

## Set the tempo

Changing one number kept the whole dance on the beat. The **Dance** blocks do exactly this for every move.

They're an **extension**: extra blocks that someone wrote using the same Robot blocks you've been using. Inside, ``||dance:set tempo||`` is your **bpm**, and each move's counts work like your **2 × beat**. Nothing magic, just the maths you did, done for you.

Remove everything except the start block. From ``||dance:Dance||``, add ``||dance:set tempo to 120 bpm||``.

Then add ``||dance:one full turn takes 1200 ms||`` from the same place. Type in **your** full-turn time from the last tutorial (double your half turn, e.g. 1300). If you timed it at a different speed on carpet, click **＋** on the block and set that speed too.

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

Click **Score** on the beat bar to see your whole dance laid out in beats: one row per 4 counts, each move a coloured bar. A spin shows its turn, then a lighter hold. It fills in as the dance plays, like a recording. (If you have a paper score sheet, count along and fill it in first, then open the Score and compare.)

Watch the micro:bit too: each move shows an **icon** (a roller skate for glide, a diamond for spin), and the screen pulses on every beat, brightest on count 1. On the real robot, that's how you can tell which move it's doing. A cross means a spin was cut short. (If you'd rather use the LEDs for your own pictures, ``||dance:show move icons||`` can turn them off.)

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

Just like your version by hand: the glides stretch or squeeze to fit the beat, the spin turns the same amount, and only the hold after it changes.

Now try **200** again. By hand, your spin ran over and made everything late. The Dance blocks choose **timing** instead: when a spin doesn't have enough counts, they cut the turn short so the next move still starts on the beat. The turn comes out smaller, so the beat bar warns you.

Look at the **Score**: the spin stops with a red edge at the end of its last count, and a dashed red line shows how far the turn still had to go.

How many counts does it need? **Click the spin** in the Score. **Turn maths** opens with that spin's numbers: the same sum you did by hand, the turn's ms ÷ one count's ms, rounded **up**. Try the sliders there to see what would fit. They don't change your code.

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
robot-dance=github:edu-matthew-pham/robot-dance#v0.6.0
```
