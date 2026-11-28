# Write your own music

## Your own music @showdialog

Songs are built from **phrases**: short pieces of music, often repeated.

Dancers count music in phrases of **8 counts**. In the melody editor, one melody is 8 notes, so **one melody = one 8-count phrase**.

You'll build **Twinkle Twinkle Little Star** phrase by phrase, then make moves to match.

## The first phrase

The conductor's cue is ready. Under ``||radio:radio send string "start"||``, add ``||music:play melody||`` from **Music**, set to **until done**.

Click the melody to open the editor. Set the notes for "Twinkle twinkle little star": **C C G G A A G**, and leave the last column empty.

A higher square is a higher note. An empty column is a **rest**: one count of silence.

```template
input.onButtonPressed(Button.A, function () {
    radio.sendString("start")
})
robot.kitronikMoveMotor.start()
dance.setTempo(120)
dance.setFullTurnTime(1300)
radio.setGroup(1)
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
```

## Match the tempo

The melody block has its **own tempo** number (120 bpm). ``||dance:set tempo||`` doesn't change it.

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
```

## Moves for each phrase

Now the robot's part. Add ``||radio:on radio received receivedString||`` and check for "start", like in the Conductor tutorial.

Give each phrase **8 counts** of moves. When a phrase repeats, repeat its moves, so the audience can see the music's pattern.

- **A**: glide 4 + jazz hands 4
- **B**: pivot 4 + shimmy 4
- **C**: step touch 4 + kick 4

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
        dance.spin(DanceSpin.Pivot, DanceDirection.Left, 4)
        dance.wiggle(DanceWiggle.Shimmy, 4)
        dance.rock(DanceRock.StepTouch, 4)
        dance.rock(DanceRock.Kick, 4)
    }
})
robot.kitronikMoveMotor.start()
dance.setTempo(120)
dance.setFullTurnTime(1300)
radio.setGroup(1)
```

## Try it

Press **A** on the conductor. Each phrase of music should start a new pair of moves.

If a move runs over, everything after it is late. Give spins enough counts, or use a shorter move.

When A B C works, add the moves for **C A B** to finish the song.

## Your turn

Change the notes to make **your own tune**. Keep each melody to 8 notes, and plan which phrases repeat.

Repeated phrases are useful: the audience recognises them, and you only design the moves once.

## Well done

You built a song from phrases and matched moves to each one. Plan your routine the same way: phrase by phrase.

You also built the same moves more than once. Next you'll add arms and lights, and turn moves you repeat into your own blocks.

```package
robot-dance=github:edu-matthew-pham/robot-dance#v0.5.0
```
