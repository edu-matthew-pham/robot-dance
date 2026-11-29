# Your first routine: on your own

## You've got the tools @showdialog

This one is **on your own**. There are no steps to follow: just goals, done in any order, any way you like.

The hint shows one example if you're stuck, but try without it first. If you can do this, you're ready to design your own routine.

## The goals

The conductor's cue and a two-phrase tune are ready. Make the robot dance to them.

Tick these off in any order:

- [ ] The robot starts when the conductor presses **A**.
- [ ] The dance lasts **16 counts**: one 8-count phrase for each melody.
- [ ] Nothing runs over: the beat bar never says "running over".
- [ ] It uses at least **one move of your own** (a function).
- [ ] It uses **arms or lights** at least once.
- [ ] It ends in a **pose**.

Check with the beat bar under the stage: each move's name and count shows as it runs.

```template
input.onButtonPressed(Button.A, function () {
    radio.sendString("start")
    music.play(music.stringPlayable("E G A G E D C - ", 120), music.PlaybackMode.UntilDone)
    music.play(music.stringPlayable("D E F E D C C - ", 120), music.PlaybackMode.UntilDone)
})
robot.kitronikMoveMotor.start()
dance.setTempo(120)
dance.setFullTurnTime(1300)
radio.setGroup(1)
```

```blocks
function sparkleSpin () {
    dance.moveName("sparkle spin")
    dance.lightsOn()
    dance.setArms(DanceArms.BothUp)
    dance.spin(DanceSpin.Pivot, DanceDirection.Left, 4)
    dance.lightsOff()
}
input.onButtonPressed(Button.A, function () {
    radio.sendString("start")
    music.play(music.stringPlayable("E G A G E D C - ", 120), music.PlaybackMode.UntilDone)
    music.play(music.stringPlayable("D E F E D C C - ", 120), music.PlaybackMode.UntilDone)
})
radio.onReceivedString(function (receivedString) {
    if (receivedString == "start") {
        dance.glide(DanceGlide.Walk, 4)
        sparkleSpin()
        dance.rock(DanceRock.StepTouch, 4)
        dance.pose(DancePose.JazzHands, 4)
    }
})
robot.kitronikMoveMotor.start()
dance.setTempo(120)
dance.setFullTurnTime(1300)
radio.setGroup(1)
```

## Check on the real robot

Download it to your robot and your conductor, with your own group number. Does it still fit 16 counts on the floor? Tune spins and speeds until it looks right. Close enough is good enough.

## Well done

You built a routine with no steps to follow. Next, you'll design your own: your song, your moves, and the reasons behind them.

```package
robot-dance=github:edu-matthew-pham/robot-dance#v0.5.0
```
