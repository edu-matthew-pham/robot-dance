# Robot moves

## Robot moves @showdialog

Before a robot can dance, you need to know how it moves.

In this tutorial you'll drive your robot forward, spin it on the spot, and find out exactly how long it takes to turn around. That number is what makes a dance land in the right place.

## Start the robot

The ``||robot:robot kitronik move motor start||`` block is already in ``||basic:on start||``. It tells the micro:bit which robot it is driving, so the other blocks know which motors, lights and sensors to use.

If your class uses a different robot, pick it from the dropdown.

```template
robot.kitronikMoveMotor.start()
```

## Drive forward

From ``||robot:Robot||``, add ``||robot:robot motor tank||`` under the start block.

Watch the stage: the robot drives until it hits the wall. Nothing has told it to stop!

Click the block's **＋** and set the time to **1000 ms** (1 second). Then add ``||robot:robot motor stop||`` underneath. The time says how long to keep going before the next block, and the stop block ends the move.

**Tank** sets each wheel's speed separately: left wheel, then right wheel. It starts at **100%**, which is flat out, so change both to **50%** to keep the robot well away from the walls.

```blocks
robot.kitronikMoveMotor.start()
robot.motorTank(50, 50, 1000)
robot.motorStop()
```

## Speed and time

Try changing the speed and the time, and watch how far the robot goes. Change **both** wheel numbers together to keep driving straight.

How far it travels depends on both: **distance = speed × time**. Faster for the same time goes further, and so does the same speed for longer.

A negative speed drives backwards.

```blocks
robot.kitronikMoveMotor.start()
robot.motorTank(50, 50, 1000)
robot.motorTank(-50, -50, 1000)
robot.motorStop()
```

## Curves

Now make the two wheel numbers **different**, for example left **60%** and right **30%**.

The faster wheel travels further, so the robot curves towards the slower side. Curves and arcs are useful in a dance, like a dancer sweeping across the stage.

```blocks
robot.kitronikMoveMotor.start()
robot.motorTank(60, 30, 2000)
robot.motorStop()
```

## Spin on the spot

Push the difference all the way: turn the wheels in **opposite directions**, left wheel **60%** and right wheel **-60%**.

The robot turns on the spot instead of driving. Swap them (**-60%** and **60%**) to spin the other way.

```blocks
robot.kitronikMoveMotor.start()
robot.motorTank(60, -60, 1000)
robot.motorStop()
```

## Find your full turn

How long does your robot take to spin all the way round, back to facing the way it started?

Keep the speed at **60%** and change only the time. Too little turn? Add time. Too far? Take some away.

The time box offers a list (500, 1000, 2000 ms…), but you can also click it and **type any number**, like 1300.

The robot can't feel how far it has turned. It just spins for the time you give it, so the time **is** the turn.

```blocks
robot.kitronikMoveMotor.start()
robot.motorTank(60, -60, 1200)
robot.motorStop()
```

## Test it on the real robot

The stage is a model of the robot, not an exact copy, so the two won't always match. Use the stage to plan and try ideas quickly, then download your code and tune your numbers on the real robot, on the floor you'll dance on.

Once your numbers suit the real robot, the stage may look slightly off. That's fine: the real robot is the one that performs.

You'll probably need a different time from the one on the stage. The floor makes a big difference: in one test, the same spin turned roughly 300° on a wooden floor but only about 190° on carpet. Your numbers will be different, which is why you test your own. Robots also slow down as batteries run low.

Run it a few times. It won't land in exactly the same place every time: the wheels slip a little, and the motors change slightly as the batteries drain. That's normal for a robot that turns by time, so pick the time that's right **on average**. (Robots that need exact turns use sensors, like a compass, to check how far they've really turned.)

Don't chase perfection. Close enough is good enough: a dance is judged on its ideas and how it moves, not on landing to the exact centimetre. Tune until it looks right, then move on.

Write down your **full-turn time at 60%** and where you tested it.

On thick carpet, 60% might barely turn the robot, or take a very long time. If so, try **80%** (left **80%**, right **-80%**), time it again, and write down the speed with the time. The two numbers go together.

## There and back

Here's a check of your numbers: drive out, spin **half** your full-turn time, then drive back.

If your time is right, the robot ends up back where it started, facing the other way.

You only need one stop, at the end. Each tank block takes over from the one before, so the robot goes straight into the next move. Turns a bit messy? Add ``||robot:robot motor stop||`` and a short ``||basic:pause||`` (about 200 ms) before the spin, so the robot settles first.

```blocks
robot.kitronikMoveMotor.start()
robot.motorTank(50, 50, 1000)
robot.motorTank(60, -60, 650)
robot.motorTank(50, 50, 1000)
robot.motorStop()
```

```ghost
basic.pause(200)
```

## Well done

Your robot can drive and spin, and you know its full-turn time.

Keep that number. Next you'll time moves to the beat of a song, and later the Dance blocks will use your full-turn time so every spin turns the right amount.

```package
microbit-robot=github:edu-matthew-pham/microbit-robot#v2.9.3
```
