# Write your own music

## Your own music @showdialog

Songs are built from **phrases**: short pieces of music, often repeated.

Dancers count music in phrases of **8 counts**. In the melody editor, one melody is 8 notes, so **one melody = one 8-count phrase**.

You'll build **Twinkle Twinkle Little Star** phrase by phrase, then make moves to match.

## The first phrase

The conductor's cue is ready. Under ``||radio:radio send string "start"||``, add ``||music:play melody||`` from **Music**, set to **until done**.

Click the melody to open the editor. Set the notes for "Twinkle twinkle little star": **C C G G A A G**, and leave the last column empty.

A higher square is a higher note. An empty column is a **rest**: one count of silence.

The starting code turns the built-in speaker off, so in class the music only plays in your headphones (pin 0). In robotsim you'll still hear it.

```template
input.onButtonPressed(Button.A, function () {
    radio.sendString("start")
})
robot.kitronikMoveMotor.start()
dance.setTempo(120)
dance.setFullTurnTime(1300)
radio.setGroup(1)
music.setBuiltInSpeakerEnabled(false)
```

```blocks
input.onButtonPressed(Button.A, function () {
    radio.sendString("start")
    music.play(music.stringPlayable("C C G G A A G - ", 120), music.PlaybackMode.UntilDone)
})
robot.kitronikMoveMotor.start()
dance.setTempo(120)
dance.setFullTurnTime(1300)
radio.setGroup(1)
music.setBuiltInSpeakerEnabled(false)
```

## Match the tempo

The melody block has its **own tempo** number (120 bpm). ``||dance:set tempo||`` sets the speed of built-in songs, like the one in the Conductor tutorial, but a melody you write carries its own number, and ``||dance:set tempo||`` doesn't change it.

Keep the two numbers the **same**, or the music and the robot will drift apart. If you change one, change the other.

## The whole song

Twinkle Twinkle has **3 different phrases**:

- **A**: C C G G A A G (twinkle twinkle little star)
- **B**: F F E E D D C (how I wonder what you are)
- **C**: G G F F E E D (up above the world so high)

The song goes **A B C C A B**: 6 phrases, 48 counts. Right-click a melody block and choose **Duplicate** to copy it, then change the notes.

```blocks
input.onButtonPressed(Button.A, function () {
    radio.sendString("start")
    music.play(music.stringPlayable("C C G G A A G - ", 120), music.PlaybackMode.UntilDone)
    music.play(music.stringPlayable("F F E E D D C - ", 120), music.PlaybackMode.UntilDone)
    music.play(music.stringPlayable("G G F F E E D - ", 120), music.PlaybackMode.UntilDone)
    music.play(music.stringPlayable("G G F F E E D - ", 120), music.PlaybackMode.UntilDone)
    music.play(music.stringPlayable("C C G G A A G - ", 120), music.PlaybackMode.UntilDone)
    music.play(music.stringPlayable("F F E E D D C - ", 120), music.PlaybackMode.UntilDone)
})
robot.kitronikMoveMotor.start()
dance.setTempo(120)
dance.setFullTurnTime(1300)
radio.setGroup(1)
music.setBuiltInSpeakerEnabled(false)
```

## Moves for each phrase

Now the robot's part. Add ``||radio:on radio received receivedString||`` and check for "start", like in the Conductor tutorial.

Give each phrase **8 counts** of moves, and let the **music** choose them. Listen to where each phrase goes:

- **A** climbs up, reaching its top on "little star": glide forward 4 as it climbs, then **jazz hands** 4 to sparkle like a star.
- **B** steps back down to where it started, so the robot goes back to where it started too: a **moonwalk** 4 (a glide backwards, undoing the walk), then a **bow** 4 as it lands.
- **C** starts high and floats down ("up above the world so high"): a **pivot** 4 and a light **bounce** 4.

Start with **A B C** and test it before you add the rest.

```blocks
input.onButtonPressed(Button.A, function () {
    radio.sendString("start")
    music.play(music.stringPlayable("C C G G A A G - ", 120), music.PlaybackMode.UntilDone)
    music.play(music.stringPlayable("F F E E D D C - ", 120), music.PlaybackMode.UntilDone)
    music.play(music.stringPlayable("G G F F E E D - ", 120), music.PlaybackMode.UntilDone)
    music.play(music.stringPlayable("G G F F E E D - ", 120), music.PlaybackMode.UntilDone)
    music.play(music.stringPlayable("C C G G A A G - ", 120), music.PlaybackMode.UntilDone)
    music.play(music.stringPlayable("F F E E D D C - ", 120), music.PlaybackMode.UntilDone)
})
radio.onReceivedString(function (receivedString) {
    if (receivedString == "start") {
        dance.glide(DanceGlide.Walk, 4)
        dance.pose(DancePose.JazzHands, 4)
        dance.glide(DanceGlide.Moonwalk, 4)
        dance.pose(DancePose.Bow, 4)
        dance.spin(DanceSpin.Pivot, DanceDirection.Left, 4)
        dance.rock(DanceRock.Bounce, 4)
    }
})
robot.kitronikMoveMotor.start()
dance.setTempo(120)
dance.setFullTurnTime(1300)
radio.setGroup(1)
music.setBuiltInSpeakerEnabled(false)
```

## Try it

Press **A** on the conductor. Each phrase of music should start a new pair of moves.

If the beat bar warns that a spin was **cut short**, give it more counts or use a smaller turn. **Turn maths** under the stage shows how many counts each spin needs.

## On your own: finish the song

**Goal:** dance the whole song, **A B C C A B**. Try it without the hint first.

- When a phrase repeats, its moves repeat, so the audience can hear and see the pattern.
- The second C pivots the **other way**, so the two halves mirror each other and the robot ends up facing the front again.
- Every walk forward has a moonwalk back, so the robot finishes where it started. Plan your own routine the same way, or it will run out of stage.

The beat bar shows when it works: every phrase on time, no spin cut short.

Have a go first, help's here if you need it.

**Stuck?** Repeated phrases repeat their moves, so copy them with **Duplicate**, like the melodies in *The whole song*.

**Still stuck?** After the first C's moves, add C again with the pivot turned **right**, then A's two moves, then B's two moves.

```blocks
input.onButtonPressed(Button.A, function () {
    radio.sendString("start")
    music.play(music.stringPlayable("C C G G A A G - ", 120), music.PlaybackMode.UntilDone)
    music.play(music.stringPlayable("F F E E D D C - ", 120), music.PlaybackMode.UntilDone)
    music.play(music.stringPlayable("G G F F E E D - ", 120), music.PlaybackMode.UntilDone)
    music.play(music.stringPlayable("G G F F E E D - ", 120), music.PlaybackMode.UntilDone)
    music.play(music.stringPlayable("C C G G A A G - ", 120), music.PlaybackMode.UntilDone)
    music.play(music.stringPlayable("F F E E D D C - ", 120), music.PlaybackMode.UntilDone)
})
radio.onReceivedString(function (receivedString) {
    if (receivedString == "start") {
        dance.glide(DanceGlide.Walk, 4)
        dance.pose(DancePose.JazzHands, 4)
        dance.glide(DanceGlide.Moonwalk, 4)
        dance.pose(DancePose.Bow, 4)
        dance.spin(DanceSpin.Pivot, DanceDirection.Left, 4)
        dance.rock(DanceRock.Bounce, 4)
        dance.spin(DanceSpin.Pivot, DanceDirection.Right, 4)
        dance.rock(DanceRock.Bounce, 4)
        dance.glide(DanceGlide.Walk, 4)
        dance.pose(DancePose.JazzHands, 4)
        dance.glide(DanceGlide.Moonwalk, 4)
        dance.pose(DancePose.Bow, 4)
    }
})
robot.kitronikMoveMotor.start()
dance.setTempo(120)
dance.setFullTurnTime(1300)
radio.setGroup(1)
music.setBuiltInSpeakerEnabled(false)
```

## Your turn

Change the notes to make **your own tune**. Keep each melody to 8 notes, and plan which phrases repeat.

Then choose moves that fit what each phrase does: up or down, calm or busy, new or repeated. You should be able to say *why* each move fits.

Repeated phrases are useful: the audience recognises them, and you only design the moves once.

## Check on the real robot

**Before you download:** change ``||radio:radio set group 1||`` to **your own group number**, on both the robot and the conductor. With group 1, every conductor in the room starts every robot.

Download to your robot and your conductor, put your headphones on, and press **A**. Does each phrase start a new pair of moves?

## Well done

You built a song from phrases and matched moves to each one. Plan your routine the same way: phrase by phrase.

You also built the same moves more than once. Next you'll add arms and lights, and turn moves you repeat into your own blocks.

```package
robot-dance=github:edu-matthew-pham/robot-dance#v0.7.0
```
