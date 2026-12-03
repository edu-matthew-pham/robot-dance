# Conductor: music and a start cue

## Conductor @showdialog

In a performance, the music and the dancers start together. Here, a second micro:bit is the **conductor**: it plays the music and tells your robot when to start, using **radio**.

The conductor is just a micro:bit in someone's hand. Your robot's micro:bit listens for its cue.

## One program for both

The start code is ready: the robot, the tempo, your turn time, and ``||radio:radio set group 1||``.

The **same program** goes on both micro:bits, the conductor's and the robot's. Each one only reacts to the parts that matter to it: the conductor to its button, the robot to the radio message.

A radio **group** is like a channel. Micro:bits only hear messages in their own group.

```template
robot.kitronikMoveMotor.start()
dance.setTempo(120)
dance.setFullTurnTime(1300)
radio.setGroup(1)
```

## The conductor's cue

Add ``||input:on button A pressed||``. Inside it, put ``||radio:radio send string "start"||``.

This is the conductor's job: press A, and the word "start" goes out by radio.

```blocks
input.onButtonPressed(Button.A, function () {
    radio.sendString("start")
})
robot.kitronikMoveMotor.start()
dance.setTempo(120)
dance.setFullTurnTime(1300)
radio.setGroup(1)
```

## Start the music

Under the radio block, add ``||music:play melody||`` and pick a song. Set it to **looping in background**, so the music keeps going while the code moves on, and repeats until you stop it.

The cue goes first, then the music, so the robot and the song start together.

```blocks
input.onButtonPressed(Button.A, function () {
    radio.sendString("start")
    music.play(music.builtInPlayableMelody(Melodies.Entertainer), music.PlaybackMode.LoopingInBackground)
})
robot.kitronikMoveMotor.start()
dance.setTempo(120)
dance.setFullTurnTime(1300)
radio.setGroup(1)
```

## The robot's part

Add ``||radio:on radio received receivedString||``. Inside it, check the message is "start", then dance.

Use a few moves you know: a glide, a spin and a pose. This runs on the robot's micro:bit when the cue arrives.

```blocks
input.onButtonPressed(Button.A, function () {
    radio.sendString("start")
    music.play(music.builtInPlayableMelody(Melodies.Entertainer), music.PlaybackMode.LoopingInBackground)
})
radio.onReceivedString(function (receivedString) {
    if (receivedString == "start") {
        dance.glide(DanceGlide.Walk, 4)
        dance.spin(DanceSpin.Pivot, DanceDirection.Left, 2)
        dance.pose(DancePose.JazzHands, 2)
    }
})
robot.kitronikMoveMotor.start()
dance.setTempo(120)
dance.setFullTurnTime(1300)
radio.setGroup(1)
```

## Try it

Press **A** on micro:bit 1, the conductor.

A second micro:bit appears beside it: that's your robot's micro:bit. The music plays, and the robot dances on the stage.

Under each micro:bit you can see its role. The conductor never appears on the stage, because in real life it's just a micro:bit in someone's hand.

Look at the conductor's screen: it shows the robot's move icons too. The robot sends each one by radio, so on the real thing you can see what your robot is doing from the micro:bit in your hand.

## One tempo for both

``||dance:set tempo||`` sets the speed of the music **and** the length of a count, so the robot and the song stay together.

Try **100**, then **140**. Both slow down or speed up together.

## On your own: more cues

From here, some steps are **on your own**. The hint is still there if you need it, but try without it first. If you can build it yourself, you're ready for your own routine.

**Goal:** button B sends "pose", and the robot freezes when it hears it. It's the same pattern as the start cue.

Now you can start the dance, and call a pose at the moment you choose. Later you could use cues to start each section of your routine.

Have a go first, help's here if you need it.

**Stuck?** It's the start cue again with a different word. You built it in *The conductor's cue* and *The robot's part*.

**Still stuck?** Add ``||input:on button B pressed||`` with ``||radio:radio send string "pose"||``. In ``||radio:on radio received||``, add an **else if** that checks for "pose".

```blocks
input.onButtonPressed(Button.A, function () {
    radio.sendString("start")
    music.play(music.builtInPlayableMelody(Melodies.Entertainer), music.PlaybackMode.LoopingInBackground)
})
input.onButtonPressed(Button.B, function () {
    radio.sendString("pose")
})
radio.onReceivedString(function (receivedString) {
    if (receivedString == "start") {
        dance.glide(DanceGlide.Walk, 4)
        dance.spin(DanceSpin.Pivot, DanceDirection.Left, 2)
        dance.pose(DancePose.JazzHands, 2)
    } else if (receivedString == "pose") {
        dance.pose(DancePose.Freeze, 2)
    }
})
robot.kitronikMoveMotor.start()
dance.setTempo(120)
dance.setFullTurnTime(1300)
radio.setGroup(1)
```

## On real micro:bits

Download the same program to the conductor and to every robot it should start: just yours, or every robot in your crew. Press A on the conductor.

Change ``||radio:radio set group||`` to your own **group number** (ask your teacher). Every micro:bit that should hear this conductor uses the same number; anyone else uses a different one, so their conductor can't start your robots.

## Headphones or a speaker

In class, use **headphones**: with a whole class of conductors, music from every micro:bit at once is too much for anyone to hear their own.

The music also comes out of **pin 0**, so you can plug in with two crocodile clips: pin 0 to the tip of the headphone plug, GND to the base.

Then add ``||music:set built-in speaker off||`` to the conductor's start code, so only your headphones play.

For the **performance**, clip the same two leads to a **powered** speaker's input instead, so the audience can hear.

In robotsim, or testing on your own, the built-in speaker is fine: you can skip this step.

```blocks
input.onButtonPressed(Button.A, function () {
    radio.sendString("start")
    music.play(music.builtInPlayableMelody(Melodies.Entertainer), music.PlaybackMode.LoopingInBackground)
})
input.onButtonPressed(Button.B, function () {
    radio.sendString("pose")
})
radio.onReceivedString(function (receivedString) {
    if (receivedString == "start") {
        dance.glide(DanceGlide.Walk, 4)
        dance.spin(DanceSpin.Pivot, DanceDirection.Left, 2)
        dance.pose(DancePose.JazzHands, 2)
    } else if (receivedString == "pose") {
        dance.pose(DancePose.Freeze, 2)
    }
})
robot.kitronikMoveMotor.start()
dance.setTempo(120)
dance.setFullTurnTime(1300)
radio.setGroup(1)
music.setBuiltInSpeakerEnabled(false)
```

## Well done

Your robot now starts on a cue, in time with the music, the way a dancer waits for the conductor.

Next you'll write your own music, phrase by phrase.

```package
robot-dance=github:edu-matthew-pham/robot-dance#v0.6.0
```
