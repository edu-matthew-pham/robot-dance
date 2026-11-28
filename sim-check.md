# Sim check: Twinkle

## Check @showdialog

Final code of Write your own music.

```template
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

```package
robot-dance=github:edu-matthew-pham/robot-dance#v0.5.0
```
