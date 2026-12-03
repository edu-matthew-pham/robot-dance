# Your first routine: on your own

## You've got the tools @showdialog

This one is **on your own**. There are no steps to follow: just goals, done in any order, any way you like.

The hint shows one example if you're stuck, but try without it first. If you can do this, you're ready to design your own routine.

## The goals

The conductor's cue and a two-phrase tune are ready. Make the robot dance to them.

Goals, in any order:

- [ ] The robot starts when the conductor presses **A**.
- [ ] The dance lasts **16 counts**: one 8-count phrase for each melody.
- [ ] Every spin turns all the way: no red edge on any spin in the **Score**. (Click a spin to see how many counts it needs.)
- [ ] It uses at least **one move of your own**: moves combined into a function.
- [ ] Extra challenge: a move **built from scratch**, with arms you chose.
- [ ] It uses **arms or lights** at least once.
- [ ] It ends in a **pose**.

Check with the beat bar and the **Score** under the stage: each move's name and counts show as it runs.

Have a go first, help's here if you need it.

**Stuck?** Where you've done each one before:

- Start on **A**: the cue in tutorial 3, *The robot's part*.
- **16 counts**: add up the counts on your moves, like 4 + 4 + 4 + 4 in tutorial 4, *Moves for each phrase*.
- **Your own move**: a function, as in tutorial 5, *Combine moves into your own*.
- **Arms or lights** and a **pose**: the **Dance** blocks, tutorial 5.
- **Built from scratch**: tutorial 6, *Make it yours*. Give it a ``||dance:move name||`` so the beat bar shows it.

**Still stuck?** Start with ``||radio:on radio received||`` and **if** receivedString = "start". Inside it, put moves whose counts add up to 16, ending with a pose. Your own move goes in like any other block.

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
music.setBuiltInSpeakerEnabled(false)
```

```blocks
function sparkleSpin () {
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
music.setBuiltInSpeakerEnabled(false)
```

## Check on the real robot

**Before you download:** change ``||radio:radio set group 1||`` to **your own group number**, on both the robot and the conductor. With group 1, every conductor in the room starts every robot.

Download it to your robot and your conductor. Does it still fit 16 counts on the floor? Tune spins and speeds until it looks right. Close enough is good enough.

## How did you go?

Count the goals you reached **on your own**, before opening the hint. Write it down, for example "5 of 6 on your own".

Any you needed help with are worth practising in your own routine.

## Well done

You built a routine with no steps to follow. Next, you'll design your own: your song, your moves, and the reasons behind them.

```package
robot-dance=github:edu-matthew-pham/robot-dance#v0.6.0
```
