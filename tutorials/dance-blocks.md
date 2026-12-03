# The Dance blocks

## The Dance blocks @showdialog

Last time you timed a dance to the beat by hand: one count is 60000 ÷ bpm, and the hold fills whatever the turn leaves.

The **Dance** blocks do that maths for you, for every move. In this tutorial you'll swap your by-hand dance for Dance blocks, and see your dance laid out beat by beat.

```template
let bpm = 120
let beat = 60000 / bpm
robot.kitronikMoveMotor.start()
robot.motorTank(50, 50, 2 * beat)
robot.motorTank(60, -60, 650)
robot.motorStop()
basic.pause(2 * beat - 650)
robot.motorTank(50, 50, 2 * beat)
robot.motorStop()
```

## Set the tempo

Here's your by-hand dance from last time. Changing **bpm** kept the whole dance on the beat. The **Dance** blocks do exactly this for every move.

They're an **extension**: extra blocks that someone wrote using the same Robot blocks you've been using. Inside, ``||dance:set tempo||`` is your **bpm**, and each move's counts work like your **2 × beat**. Nothing magic, just the maths you did, done for you.

Remove everything except the start block. From ``||dance:Dance||``, add ``||dance:set tempo to 120 bpm||``.

Then add ``||dance:one full turn takes 1200 ms||`` from the same place. Type in **your** full-turn time from *Robot moves* (double your half turn, e.g. 1300). If you timed it at a different speed on carpet, click **＋** on the block and set that speed too.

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

Now try **200**. By hand, your spin ran over and made everything late. The Dance blocks choose **timing** instead: when a spin doesn't have enough counts, they cut the turn short so the next move still starts on the beat. The turn comes out smaller, so the beat bar warns you.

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

You can build a dance in counts with the Dance blocks, and you know what they do underneath: the same maths you did by hand.

Next you'll start your robot on a cue from a conductor, with music.

```package
robot-dance=github:edu-matthew-pham/robot-dance#v0.6.0
```
