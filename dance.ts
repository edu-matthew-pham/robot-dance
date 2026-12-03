/**
 * Dance moves for micro:bit robots.
 *
 * Six actions (glide, rock, spin, box, wiggle, pose), each with three styles,
 * timed in counts at the song's tempo. Built on the robot extension, so it
 * works on any robot that extension supports. Arms and lights add expression;
 * robots without them still dance, the arm and light parts just do nothing.
 */

enum DanceGlide {
    //% block="walk"
    Walk,
    //% block="run"
    Run,
    //% block="entrance"
    Entrance,
    //% block="moonwalk (back)"
    Moonwalk,
}

enum DanceRock {
    //% block="step touch"
    StepTouch,
    //% block="kick"
    Kick,
    //% block="bounce"
    Bounce,
}

enum DanceSpin {
    //% block="pivot (half turn)"
    Pivot,
    //% block="full turn"
    FullTurn,
    //% block="twirl (two turns)"
    Twirl,
}

enum DanceBox {
    //% block="square"
    Square,
    //% block="half box"
    HalfBox,
    //% block="big box"
    BigBox,
}

enum DanceWiggle {
    //% block="shimmy"
    Shimmy,
    //% block="shake"
    Shake,
    //% block="groove"
    Groove,
}

enum DancePose {
    //% block="freeze"
    Freeze,
    //% block="jazz hands"
    JazzHands,
    //% block="bow"
    Bow,
}

enum DanceDirection {
    //% block="left"
    Left,
    //% block="right"
    Right,
}

enum DanceArms {
    //% block="both up"
    BothUp,
    //% block="both level"
    BothLevel,
    //% block="both down"
    BothDown,
    //% block="left up, right down"
    LeftUp,
    //% block="right up, left down"
    RightUp,
}

/**
 * Dance moves timed to the beat
 */
//% weight=90 color="#e6007e" icon="" block="Dance"
//% groups='["Setup", "Tempo", "Moves", "Arms and lights", "Crew"]'
namespace dance {
    let bpm = 120
    let lightColor = 0xff00ff
    let fullTurnMs = 1200 // time for one full turn at spinSpeed; tune for your robot
    let spinSpeed = 60 // motor speed (percent) for spins and box turns
    let ready = false

    // arm angles for "up", "level" and "down" (how far each arm is raised)
    const UP = 60
    const DOWN = -60

    /**
     * Sets the tempo in beats per minute. Also sets the tempo for music blocks,
     * so "play note for 1 beat" and dance counts stay together.
     * @param bpm beats per minute, eg: 120
     */
    //% blockId=dance_set_tempo block="set tempo to $value bpm"
    //% value.min=40 value.max=200 value.defl=120
    //% group="Setup" weight=100
    export function setTempo(value: number) {
        bpm = Math.clamp(40, 200, value)
        music.setTempo(bpm)
        showSetup()
    }

    /**
     * The length of one count (beat) in milliseconds at the current tempo
     */
    //% blockId=dance_beat block="one count (ms)"
    //% group="Tempo" weight=90
    export function count(): number {
        return Math.idiv(60000, bpm)
    }

    /**
     * How long a number of counts lasts in milliseconds at the current tempo.
     * Use it in any "ms" slot so your own moves stay on the beat:
     * robot motor tank 40 40 for (2 counts) ms
     * @param counts how many counts, eg: 2
     */
    //% blockId=dance_counts_ms block="$counts counts"
    //% counts.defl=2
    //% group="Tempo" weight=85
    export function countsMs(counts: number): number {
        start()
        beginMove(ownMoveName, counts, ownIcon)
        return Math.round(counts * count())
    }

    let dancerNum = 1
    let simDancer = -1 // dancer number from the simulator's crew roles, -1 until it arrives
    let inSim = false

    /**
     * Sets this robot's dancer number. Every robot in a crew runs the same code;
     * set a different number on each robot's micro:bit before downloading.
     * In the simulator, each micro:bit's number comes from its role instead.
     * @param n the dancer number, eg: 1
     */
    //% blockId=dance_set_dancer block="set dancer number to $n"
    //% n.min=1 n.max=9 n.defl=1
    //% group="Crew" weight=100
    export function setDancerNumber(n: number) {
        dancerNum = n
    }

    /**
     * Which dancer this robot is, so one program can give each dancer its own
     * part: if dancer number = 1, do the solo. 0 means the conductor (simulator).
     */
    //% blockId=dance_dancer_number block="dancer number"
    //% group="Crew" weight=90
    export function dancerNumber(): number {
        if (inSim) {
            // the simulator sends each micro:bit its role just after the program starts
            let waited = 0
            while (simDancer < 0 && waited < 1000) {
                basic.pause(20)
                waited += 20
            }
            if (simDancer >= 0) return simDancer
        }
        return dancerNum
    }

    /**
     * Listens for this micro:bit's role from the simulator. Does nothing on a real micro:bit.
     */
    //% shim=TD_NOOP blockHidden=true
    export function listenForRole() {
        inSim = true
        control.simmessages.onReceived("dance", (b: Buffer) => {
            const msg = JSON.parse(b.toString())
            if (msg && msg.type === "role") simDancer = msg.dancer
        })
    }
    listenForRole()

    let ownMoveName = "your move"
    let ownIcon = IconNames.Happy

    /**
     * Names a move you built from Robot blocks, so the simulator's beat bar can show
     * it. Click ＋ to pick the icon the micro:bit shows while it runs.
     * Put it at the top of your move's function.
     * @param name the move's name, eg: "victory glide"
     * @param icon optional: the icon shown on the micro:bit
     */
    //% blockId=dance_move_name block="move name $name||icon $icon"
    //% name.defl="my move"
    //% icon.fieldEditor="imagedropdown" icon.fieldOptions.columns="5"
    //% icon.fieldOptions.width="380" icon.fieldOptions.maxRows=4
    //% expandableArgumentMode="toggle"
    //% group="Tempo" weight=84
    export function moveName(name: string, icon?: IconNames) {
        ownMoveName = name
        ownIcon = icon === undefined || icon === null ? IconNames.Happy : icon
    }

    /**
     * Waits for a number of counts without moving
     * @param counts how many counts, eg: 1
     */
    //% blockId=dance_rest block="rest for $counts counts"
    //% counts.defl=1
    //% group="Tempo" weight=80
    export function rest(counts: number) {
        beginMove("rest", counts, IconNames.Asleep)
        basic.pause(counts * count())
    }

    /** Speed to use: the student's choice if given, otherwise the style's own */
    function pick(speed: number, styleSpeed: number) {
        return speed === undefined || speed === null || speed <= 0 ? styleSpeed : Math.clamp(5, 100, speed)
    }

    /**
     * Glides: walk, run or entrance forward, or moonwalk backward (the same
     * speed as walk, so a walk and a moonwalk of the same counts end where they
     * started). Lower the speed to travel less.
     * @param counts how many counts, eg: 4
     * @param speed optional: how fast (percent); leave out for the style's speed, eg: 30
     */
    //% blockId=dance_glide block="glide $style for $counts counts||at speed $speed \\%"
    //% counts.defl=4 speed.min=5 speed.max=100 speed.defl=30
    //% expandableArgumentMode="toggle"
    //% group="Moves" weight=100
    export function glide(style: DanceGlide, counts: number, speed?: number) {
        start()
        beginMove("glide " + ["walk", "run", "entrance", "moonwalk"][style], counts, IconNames.Rollerskate)
        const n = Math.max(1, Math.round(counts))
        if (style === DanceGlide.Run) {
            const s = pick(speed, 80)
            for (let i = 0; i < n * 2; i++) {
                setArms(i % 2 === 0 ? DanceArms.LeftUp : DanceArms.RightUp)
                drive(s, s, count() / 2)
            }
        } else if (style === DanceGlide.Entrance) {
            const s = pick(speed, 35)
            setArms(DanceArms.BothUp)
            lightsOn()
            drive(s, s, n * count())
        } else if (style === DanceGlide.Moonwalk) {
            // the walk in reverse: same speed and arm swing, so it undoes a walk
            const s = pick(speed, 40)
            for (let i = 0; i < n; i++) {
                setArms(i % 2 === 0 ? DanceArms.LeftUp : DanceArms.RightUp)
                drive(-s, -s, count())
            }
        } else {
            const s = pick(speed, 40)
            for (let i = 0; i < n; i++) {
                setArms(i % 2 === 0 ? DanceArms.LeftUp : DanceArms.RightUp)
                drive(s, s, count())
            }
        }
        stop()
    }

    /**
     * Rocks forward and back: step touch, kick or bounce
     * @param counts how many counts, eg: 2
     */
    //% blockId=dance_rock block="rock $style for $counts counts"
    //% counts.defl=2
    //% group="Moves" weight=95
    export function rock(style: DanceRock, counts: number) {
        start()
        beginMove("rock " + ["step touch", "kick", "bounce"][style], counts, IconNames.Duck)
        const n = Math.max(1, Math.round(counts))
        const c = count()
        for (let i = 0; i < n; i++) {
            if (style === DanceRock.Kick) {
                setArms(DanceArms.RightUp)
                lightsOn()
                drive(70, 70, c / 4)
                drive(-70, -70, c / 4)
                setArms(DanceArms.BothDown)
                lightsOff()
                stop()
                basic.pause(c / 2)
            } else if (style === DanceRock.Bounce) {
                setArms(i % 2 === 0 ? DanceArms.LeftUp : DanceArms.RightUp)
                drive(50, 50, c / 4)
                drive(-50, -50, c / 4)
                drive(50, 50, c / 4)
                drive(-50, -50, c / 4)
            } else {
                setArms(DanceArms.BothLevel)
                drive(35, 35, c / 2)
                drive(-35, -35, c / 2)
            }
        }
        stop()
    }

    /**
     * Spins on the spot: pivot (half turn), full turn or twirl (two turns).
     * Always spins at the same speed; extra counts become a hold. Too few counts:
     * the turn is cut short so the next move stays on the beat (the simulator warns).
     * At 120 bpm with a 1200 ms full turn, a pivot needs 2 counts, a full turn 3 and a twirl 5.
     * @param counts how many counts, eg: 4
     */
    //% blockId=dance_spin block="spin $style $direction for $counts counts"
    //% counts.defl=4
    //% group="Moves" weight=90
    export function spin(style: DanceSpin, direction: DanceDirection, counts: number) {
        start()
        beginMove("spin " + ["pivot", "full turn", "twirl"][style] + (direction === DanceDirection.Left ? " left" : " right"), counts, IconNames.Diamond)
        const turns = style === DanceSpin.Pivot ? 0.5 : style === DanceSpin.FullTurn ? 1 : 2
        showTurn(turns, Math.max(1, counts))
        if (Math.round(turns * fullTurnMs) > Math.max(1, counts) * count()) warnCut()
        if (style === DanceSpin.FullTurn) setArms(DanceArms.BothLevel)
        if (style === DanceSpin.Twirl) setArms(DanceArms.BothUp)
        turn(direction, turns, Math.max(1, counts) * count(), true)
        if (style === DanceSpin.Twirl) lightsOn()
        stop()
    }

    /**
     * Traces a box: square, half box or big box. Lower the speed for a smaller box.
     * @param counts how many counts, eg: 4
     * @param speed optional: how fast (percent); leave out for the style's speed, eg: 30
     */
    //% blockId=dance_box block="box $style $direction for $counts counts||at speed $speed \\%"
    //% inlineInputMode=inline
    //% counts.defl=4 speed.min=5 speed.max=100 speed.defl=30
    //% expandableArgumentMode="toggle"
    //% group="Moves" weight=85
    export function box(style: DanceBox, direction: DanceDirection, counts: number, speed?: number) {
        start()
        beginMove("box " + ["square", "half box", "big box"][style], counts, IconNames.Square)
        const total = Math.max(1, counts) * count()
        const sides = style === DanceBox.HalfBox ? 1 : 4
        const side = Math.idiv(total, sides)
        const s = pick(speed, style === DanceBox.BigBox ? 50 : 40)
        showTurn(0.25, Math.max(1, counts) / sides / 2)
        if (Math.round(0.25 * fullTurnMs) > Math.idiv(Math.idiv(Math.max(1, counts) * count(), sides), 2)) warnCut()
        if (style === DanceBox.BigBox) setArms(DanceArms.BothUp)
        else if (style === DanceBox.HalfBox) setArms(direction === DanceDirection.Left ? DanceArms.LeftUp : DanceArms.RightUp)
        else setArms(DanceArms.BothDown)
        for (let i = 0; i < sides; i++) {
            drive(s, s, Math.idiv(side, 2))
            turn(direction, 0.25, Math.idiv(side, 2))
        }
        stop()
    }

    /**
     * Wiggles left and right on the spot: shimmy, shake or groove
     * @param counts how many counts, eg: 2
     */
    //% blockId=dance_wiggle block="wiggle $style for $counts counts"
    //% counts.defl=2
    //% group="Moves" weight=80
    export function wiggle(style: DanceWiggle, counts: number) {
        start()
        beginMove("wiggle " + ["shimmy", "shake", "groove"][style], counts, IconNames.Snake)
        const c = count()
        const n = Math.max(1, Math.round(counts))
        // shimmy: quarter-count wiggles; shake: sharp eighth-count wiggles; groove: half-count sways
        const step = style === DanceWiggle.Shimmy ? c / 4 : style === DanceWiggle.Shake ? c / 8 : c / 2
        const speed = style === DanceWiggle.Groove ? 40 : 70
        const steps = Math.round((n * c) / step)
        if (style === DanceWiggle.Shake) lightsOn()
        for (let i = 0; i < steps; i++) {
            const left = i % 2 === 0
            if (style !== DanceWiggle.Shake) setArms(left ? DanceArms.LeftUp : DanceArms.RightUp)
            drive(left ? -speed : speed, left ? speed : -speed, step)
        }
        if (style === DanceWiggle.Shake) lightsOff()
        stop()
    }

    /**
     * Strikes a pose: freeze, jazz hands or bow
     * @param counts how many counts, eg: 1
     */
    //% blockId=dance_pose block="pose $style for $counts counts"
    //% counts.defl=1
    //% group="Moves" weight=75
    export function pose(style: DancePose, counts: number) {
        start()
        beginMove("pose " + ["freeze", "jazz hands", "bow"][style], counts, IconNames.StickFigure)
        stop()
        const total = Math.max(1, counts) * count()
        if (style === DancePose.JazzHands) {
            setArms(DanceArms.BothUp)
            const flashes = Math.max(2, Math.round((total * 4) / count()))
            for (let i = 0; i < flashes; i++) {
                if (i % 2 === 0) lightsOn()
                else lightsOff()
                basic.pause(Math.idiv(total, flashes))
            }
            lightsOff()
        } else if (style === DancePose.Bow) {
            setArms(DanceArms.BothDown)
            // lights fade out over the pose
            const steps = 5
            for (let i = steps; i >= 0; i--) {
                robot.setColor(scaleColor(lightColor, i, steps))
                basic.pause(Math.idiv(total, steps + 1))
            }
        } else {
            setArms(DanceArms.LeftUp)
            lightsOn()
            basic.pause(total)
        }
    }

    /**
     * Moves both arms to a position
     */
    //% blockId=dance_arms block="arms $position"
    //% group="Arms and lights" weight=100
    export function setArms(position: DanceArms) {
        const left = position === DanceArms.BothUp || position === DanceArms.LeftUp ? UP : position === DanceArms.BothLevel ? 0 : DOWN
        const right = position === DanceArms.BothUp || position === DanceArms.RightUp ? UP : position === DanceArms.BothLevel ? 0 : DOWN
        raiseArms(left, right)
    }

    /**
     * Raises each arm by an angle: 90 straight up, 0 level, -90 straight down.
     * The two servos face opposite ways, so the same raise uses mirrored servo angles.
     * @param left how far the left arm is raised, eg: 45
     * @param right how far the right arm is raised, eg: 45
     */
    //% blockId=dance_raise_arms block="raise left arm $left ° right arm $right °"
    //% left.min=-90 left.max=90 right.min=-90 right.max=90
    //% group="Arms and lights" weight=90
    export function raiseArms(left: number, right: number) {
        robot.armAngle(0, 90 - Math.clamp(-90, 90, left))
        robot.armAngle(1, 90 + Math.clamp(-90, 90, right))
    }

    /**
     * Sets the colour the lights use in dance moves
     */
    //% blockId=dance_light_color block="set dance light colour $color"
    //% color.shadow=colorNumberPicker
    //% group="Arms and lights" weight=80
    export function setLightColor(color: number) {
        lightColor = color
    }

    /**
     * Turns the lights on in the dance light colour
     */
    //% blockId=dance_lights_on block="lights on"
    //% group="Arms and lights" weight=70
    export function lightsOn() {
        robot.setColor(lightColor)
    }

    /**
     * Turns the lights off
     */
    //% blockId=dance_lights_off block="lights off"
    //% group="Arms and lights" weight=60
    export function lightsOff() {
        robot.setColor(0)
    }

    /**
     * Sets how long one full turn takes on your robot, so spins and boxes turn the
     * right amount. Time a full spin on your floor (robot motor tank 60% -60%) and
     * enter it here. On carpet, if 60% barely turns, time it at a higher speed and
     * set that speed too (click ＋): the time only holds at the speed you timed it.
     * @param ms milliseconds for one full turn, eg: 1200
     * @param speed optional: the spin speed you timed it at (percent), eg: 60
     */
    //% blockId=dance_full_turn block="one full turn takes $ms ms||at spin speed $speed \\%"
    //% ms.defl=1200 speed.min=20 speed.max=100 speed.defl=60
    //% expandableArgumentMode="toggle"
    //% group="Setup" weight=90
    export function setFullTurnTime(ms: number, speed?: number) {
        fullTurnMs = Math.max(200, ms)
        spinSpeed = speed === undefined || speed === null || speed <= 0 ? 60 : Math.clamp(20, 100, speed)
        showSetup()
    }

    let iconsOn = true

    /**
     * Shows an icon for each move on the micro:bit's LEDs, pulsing on the beat
     * (brightest on count 1). A conductor shows the dancer's icons too, by radio.
     * Turn it off to use the LEDs for your own pictures.
     * @param on show icons, eg: true
     */
    //% blockId=dance_show_icons block="show move icons $on"
    //% on.shadow=toggleOnOff on.defl=true
    //% group="Setup" weight=80
    export function showIcons(on: boolean) {
        iconsOn = on
        if (!on) {
            basic.clearScreen()
            led.setBrightness(255)
        }
    }

    // --- helpers --------------------------------------------------------------

    const RADIO_MOVE = "dmove"
    const ICON_CUT = -1

    /** Starts a move: tells the simulator, and shows its icon here and on the conductor */
    function beginMove(name: string, counts: number, icon: number) {
        showMove(name, counts)
        if (!iconsOn) return
        showIcon(icon)
        startPulse()
        radio.sendValue(RADIO_MOVE, icon)
    }

    function showIcon(icon: number) {
        if (icon === ICON_CUT) images.iconImage(IconNames.No).plotImage(0)
        else images.iconImage(icon).plotImage(0)
    }

    let pulsing = false
    /** Pulses the LEDs on every count, brightest on count 1 of each bar */
    function startPulse() {
        if (pulsing) return
        pulsing = true
        control.inBackground(() => {
            let n = 0
            while (true) {
                if (iconsOn) {
                    led.setBrightness(n % 4 === 0 ? 255 : 120)
                    basic.pause(Math.min(120, count() / 3))
                    led.setBrightness(30)
                    basic.pause(Math.max(0, count() - Math.min(120, count() / 3)))
                } else basic.pause(count())
                n++
            }
        })
    }

    /** Shows the warning icon when a turn will be cut short (here and on the conductor) */
    function warnCut() {
        if (!iconsOn) return
        showIcon(ICON_CUT)
        radio.sendValue(RADIO_MOVE, ICON_CUT)
    }

    // A conductor (a micro:bit that isn't dancing) shows the dancer's icons.
    // A student's own "on radio received value" replaces this; their "start"
    // string handler is untouched.
    radio.onReceivedValue(function (name: string, value: number) {
        if (name !== RADIO_MOVE || ready || !iconsOn) return
        showIcon(value)
        startPulse()
    })

    /**
     * Tells the simulator which move is starting, for its beat display.
     * Does nothing on a real micro:bit.
     */
    //% shim=TD_NOOP blockHidden=true
    export function showMove(move: string, counts: number) {
        if (move !== ownMoveName) ownMoveName = "your move"
        startBeatClock()
        control.simmessages.send("dance", Buffer.fromUTF8(JSON.stringify({ type: "move", move: move, counts: counts, bpm: bpm })), false)
    }

    /**
     * Tells the simulator a spin's turn has finished and its hold begins, for the score.
     * Does nothing on a real micro:bit.
     */
    //% shim=TD_NOOP blockHidden=true
    export function showTurnDone() {
        control.simmessages.send("dance", Buffer.fromUTF8("{\"type\":\"hold\"}"), false)
    }

    /**
     * Tells the simulator the tempo and full-turn time, for its turn maths.
     * Does nothing on a real micro:bit.
     */
    //% shim=TD_NOOP blockHidden=true
    export function showSetup() {
        control.simmessages.send("dance", Buffer.fromUTF8(JSON.stringify({ type: "setup", bpm: bpm, fullTurnMs: fullTurnMs, spinSpeed: spinSpeed })), false)
    }

    /**
     * Tells the simulator how long a turn needs and how many counts it has,
     * so it can warn when a turn will be cut short. Does nothing on a real micro:bit.
     */
    //% shim=TD_NOOP blockHidden=true
    export function showTurn(turns: number, counts: number) {
        control.simmessages.send("dance", Buffer.fromUTF8(JSON.stringify({ type: "turn", turns: turns, counts: counts, bpm: bpm, fullTurnMs: fullTurnMs })), false)
    }

    let beatClock = false
    /**
     * Sends a tick to the simulator on every beat, timed by the micro:bit itself,
     * so the beat display keeps step with the moves. Does nothing on a real micro:bit.
     */
    //% shim=TD_NOOP blockHidden=true
    export function startBeatClock() {
        if (beatClock) return
        beatClock = true
        control.inBackground(() => {
            while (true) {
                control.simmessages.send("dance", Buffer.fromUTF8("{\"type\":\"beat\"}"), false)
                basic.pause(count())
            }
        })
    }

    function start() {
        if (ready) return
        ready = true
        // crisp moves, and keep the micro:bit's LEDs free for students' own pictures
        robot.setAssist(RobotAssist.Speed, false)
        robot.setAssist(RobotAssist.Display, false)
        robot.setAssist(RobotAssist.LineFollowing, false)
    }

    function drive(left: number, right: number, ms: number) {
        robot.motorTank(left, right)
        basic.pause(Math.max(0, Math.round(ms)))
    }

    function stop() {
        robot.motorStop()
    }

    /**
     * Turns on the spot at the calibrated spin speed, so the amount is reliable.
     * Extra time becomes a hold. Too little time: the turn is cut short when the
     * time runs out, so the routine stays on the beat (no hidden speed-up, which
     * made turns inaccurate). The simulator warns with the maths.
     */
    function turn(direction: DanceDirection, turns: number, ms: number, showHold?: boolean) {
        const needed = Math.round(turns * fullTurnMs)
        const t = Math.min(needed, Math.round(ms))
        const s = direction === DanceDirection.Left ? -spinSpeed : spinSpeed
        drive(s, -s, t)
        stop()
        if (showHold) showTurnDone()
        if (ms > t) basic.pause(ms - t)
    }

    function scaleColor(color: number, step: number, steps: number): number {
        const r = Math.idiv(((color >> 16) & 0xff) * step, steps)
        const g = Math.idiv(((color >> 8) & 0xff) * step, steps)
        const b = Math.idiv((color & 0xff) * step, steps)
        return (r << 16) | (g << 8) | b
    }
}
