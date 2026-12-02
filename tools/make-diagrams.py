# Draws the tutorial diagrams in tutorials/images (SVG + PNG). Needs Playwright and Chrome.
# Usage: cd tutorials/images && python3 ../../tools/make-diagrams.py
# Builds the tutorial diagrams as SVG, then PNG via headless Chrome.
import asyncio, sys
from playwright.async_api import async_playwright

FONT = "font-family='Helvetica, Arial, sans-serif'"
MS = 0.22  # px per ms

def row(y, bpm, label, turn=650, beats=2, note=""):
    beat = 60000 / bpm
    x0 = 120
    out = [f"<text x='10' y='{y+22}' {FONT} font-size='15' font-weight='700' fill='#333'>{label}</text>",
           f"<text x='10' y='{y+40}' {FONT} font-size='12' fill='#666'>1 beat = {round(beat)} ms</text>"]
    for i in range(beats):
        out.append(f"<rect x='{x0+i*beat*MS}' y='{y}' width='{beat*MS}' height='14' fill='{'#e6007e' if i%2==0 else '#f06aa8'}'/>")
        out.append(f"<text x='{x0+i*beat*MS+4}' y='{y+11}' {FONT} font-size='10' fill='#fff' font-weight='700'>beat {i+1}</text>")
    move = beats * beat
    t = turn
    out.append(f"<rect x='{x0}' y='{y+20}' width='{t*MS}' height='26' rx='3' fill='#1f7a99'/>")
    out.append(f"<text x='{x0+6}' y='{y+38}' {FONT} font-size='13' fill='#fff' font-weight='700'>turn {t} ms</text>")
    if move > t:
        out.append(f"<rect x='{x0+t*MS}' y='{y+20}' width='{(move-t)*MS}' height='26' rx='3' fill='#a9d6e5'/>")
        hx = x0+t*MS+6 if (move-t)*MS > 90 else x0+move*MS+8
        out.append(f"<text x='{hx}' y='{y+38}' {FONT} font-size='13' fill='#234'>hold {round(move-t)} ms</text>")
    else:
        over = t - move
        out.append(f"<rect x='{x0+move*MS}' y='{y+20}' width='{over*MS}' height='26' fill='url(#over)'/>")
        out.append(f"<text x='{x0+t*MS+6}' y='{y+38}' {FONT} font-size='13' fill='#c1121f' font-weight='700'>runs over {round(over)} ms</text>")
    end = x0 + move*MS
    out.append(f"<line x1='{end}' y1='{y-4}' x2='{end}' y2='{y+52}' stroke='#333' stroke-dasharray='4 3'/>")
    if note:
        out.append(f"<text x='{end+6 if move>t else x0+t*MS+6}' y='{y+62 if move<=t else y+8}' {FONT} font-size='11' fill='#555'>{note}</text>")
    return "\n".join(out)

DEFS = "<defs><pattern id='over' width='8' height='8' patternUnits='userSpaceOnUse' patternTransform='rotate(45)'><rect width='8' height='8' fill='#f08080'/><rect width='4' height='8' fill='#d62828'/></pattern></defs>"

def svg(w, h, body):
    return f"<svg xmlns='http://www.w3.org/2000/svg' width='{w}' height='{h}' viewBox='0 0 {w} {h}'><rect width='100%' height='100%' fill='#fff'/>{DEFS}{body}</svg>"

timeline = svg(520, 270,
    f"<text x='10' y='24' {FONT} font-size='16' font-weight='700' fill='#111'>A 2-beat spin at three tempos</text>"
    f"<text x='10' y='44' {FONT} font-size='12' fill='#555'>The turn is always 650 ms. Only the hold changes, so the move still fills 2 beats.</text>"
    + row(70, 120, "120 bpm") + row(140, 100, "100 bpm") + row(210, 160, "160 bpm"))

over = svg(520, 160,
    f"<text x='10' y='24' {FONT} font-size='16' font-weight='700' fill='#111'>Too fast: the spin runs over</text>"
    f"<text x='10' y='44' {FONT} font-size='12' fill='#555'>At 200 bpm, 2 beats is 600 ms but the turn needs 650. The next move starts late.</text>"
    + row(70, 200, "200 bpm", note="2 beats end here"))

def arm(cx, cy, side, raise_):
    import math
    # side: -1 left of robot (audience view), +1 right
    a = math.radians(raise_)
    L = 48
    x2 = cx + side*L*math.cos(a); y2 = cy - L*math.sin(a)
    return f"<line x1='{cx}' y1='{cy}' x2='{x2:.1f}' y2='{y2:.1f}' stroke='#e6007e' stroke-width='9' stroke-linecap='round'/>"

def robot(ox, title, lr, rr, ls, rs):
    cx = ox + 140
    sx = 62
    return f"""<text x='{cx}' y='26' {FONT} font-size='14' font-weight='700' fill='#111' text-anchor='middle'>{title}</text>
<rect x='{cx-40}' y='140' width='80' height='60' rx='8' fill='#222'/>
<rect x='{cx-54}' y='175' width='14' height='30' rx='4' fill='#f2c200'/><rect x='{cx+40}' y='175' width='14' height='30' rx='4' fill='#f2c200'/>
<line x1='{cx}' y1='140' x2='{cx}' y2='100' stroke='#666' stroke-width='5'/>
<line x1='{cx-sx}' y1='100' x2='{cx+sx}' y2='100' stroke='#666' stroke-width='5'/>
{arm(cx+sx, 100, 1, lr)}{arm(cx-sx, 100, -1, rr)}
<circle cx='{cx+sx}' cy='100' r='6' fill='#333'/><circle cx='{cx-sx}' cy='100' r='6' fill='#333'/>
<text x='{cx+70}' y='232' {FONT} font-size='12' fill='#333' text-anchor='middle'>left arm</text>
<text x='{cx+70}' y='248' {FONT} font-size='12' fill='#333' text-anchor='middle'>raise {lr}</text>
<text x='{cx+70}' y='264' {FONT} font-size='12' fill='#1f7a99' text-anchor='middle'>arm 0: {ls}°</text>
<text x='{cx-70}' y='232' {FONT} font-size='12' fill='#333' text-anchor='middle'>right arm</text>
<text x='{cx-70}' y='248' {FONT} font-size='12' fill='#333' text-anchor='middle'>raise {rr}</text>
<text x='{cx-70}' y='264' {FONT} font-size='12' fill='#1f7a99' text-anchor='middle'>arm 1: {rs}°</text>"""

arms = svg(840, 310,
    robot(0, "both up (raise 90)", 90, 90, 0, 180) + robot(280, "both level (raise 0)", 0, 0, 90, 90) + robot(560, "both down (raise -90)", -90, -90, 180, 0)
    + f"<text x='420' y='298' {FONT} font-size='12' fill='#555' text-anchor='middle'>Facing the robot, as the audience sees it. Black: raise (Dance block). Blue: real servo angle (robot arm block).</text>")

files = {"beat-timeline": timeline, "running-over": over, "arm-angles": arms}

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome")
        for name, s in files.items():
            open(f"{name}.svg", "w").write(s)
            w = int(s.split("width='")[1].split("'")[0]); h = int(s.split("height='")[1].split("'")[0])
            pg = await b.new_page(viewport={"width": w, "height": h}, device_scale_factor=2)
            await pg.set_content(f"<html><body style='margin:0'>{s}</body></html>")
            await pg.screenshot(path=f"{name}.png")
        await b.close()
asyncio.run(main())
