# Write your own music

## Your own music @showdialog

Songs are built from **phrases**: short pieces of music that repeat, like a verse and a chorus.

Dancers count music in phrases of **8 counts**. In the melody editor, one melody is 8 notes, so **one melody = one 8-count phrase**. That makes it easy to match moves to the music.

## The first phrase

The conductor's cue is ready. Under ``||radio:radio send string "start"||``, add ``||music:play melody||`` from **Music**. Set it to **until done**.

Click the melody to open the editor. Click squares to choose 8 notes. A higher square is a higher note. Press play in the editor to hear it.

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
    music.play(music.stringPlayable("C E G E F D C - ", 120), music.PlaybackMode.UntilDone)
})
robot.kitronikMoveMotor.start()
dance.setTempo(120)
dance.setFullTurnTime(1300)
radio.setGroup(1)
```

## Match the tempo

The melody block has its **own tempo** number (120 bpm). ``||dance:set tempo||`` doesn't change it.

Keep the two numbers the **same**, or the music and the robot will drift apart. If you change one, change the other.

## Verse and chorus

Add a second ``||music:play melody||`` underneath with a different tune: your chorus. Then copy the first one again at the end.

Now the song is **verse, chorus, verse**: 3 phrases, 24 counts.

Tip: an empty column in the editor is a **rest** (silence for one count).

```blocks
input.onButtonPressed(Button.A, function () {
    radio.sendString("start")
    music.play(music.stringPlayable("C E G E F D C - ", 120), music.PlaybackMode.UntilDone)
    music.play(music.stringPlayable("G G A G E E C5 - ", 120), music.PlaybackMode.UntilDone)
    music.play(music.stringPlayable("C E G E F D C - ", 120), music.PlaybackMode.UntilDone)
})
robot.kitronikMoveMotor.start()
dance.setTempo(120)
dance.setFullTurnTime(1300)
radio.setGroup(1)
```

## Moves for each phrase

Now the robot's part. Add ``||radio:on radio received receivedString||`` and check for "start", like in the Conductor tutorial.

Give each phrase **8 counts** of moves. The verse moves are the same both times, just like the music.

```blocks
input.onButtonPressed(Button.A, function () {
    radio.sendString("start")
    music.play(music.stringPlayable("C E G E F D C - ", 120), music.PlaybackMode.UntilDone)
    music.play(music.stringPlayable("G G A G E E C5 - ", 120), music.PlaybackMode.UntilDone)
    music.play(music.stringPlayable("C E G E F D C - ", 120), music.PlaybackMode.UntilDone)
})
radio.onReceivedString(function (receivedString) {
    if (receivedString == "start") {
        dance.glide(DanceGlide.Walk, 4)
        dance.pose(DancePose.JazzHands, 4)
        dance.spin(DanceSpin.FullTurn, DanceDirection.Left, 4)
        dance.wiggle(DanceWiggle.Shimmy, 4)
        dance.glide(DanceGlide.Walk, 4)
        dance.pose(DancePose.JazzHands, 4)
    }
})
robot.kitronikMoveMotor.start()
dance.setTempo(120)
dance.setFullTurnTime(1300)
radio.setGroup(1)
```

## Try it

Press **A** on the conductor. Watch the beat bar: each phrase should start a new set of moves.

If a move runs over, the next phrase starts late. Give spins enough counts, or use shorter moves.

## Well done

You wrote music in phrases and matched moves to each one. A real routine works the same way: plan it phrase by phrase.

Next you'll add arms and lights, and make moves of your own.

```package
robot-dance=github:edu-matthew-pham/robot-dance#v0.5.0
```
