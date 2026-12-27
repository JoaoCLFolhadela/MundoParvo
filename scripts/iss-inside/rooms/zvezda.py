"""Zvezda, where the first crews lived: a wide end with two cabins and the table, a narrow end with the command post,
and a ball that leads up, down and ahead.

From photographs: olive-cream walls with blue panels of switches, a green floor, aluminium rails, laptops in a row under
the round hatch, blue canisters, the salmon-coloured box on its post, plum boxes with white velcro on the table, the
tall steel cylinder that makes oxygen, pictures and flags over the way aft.
"""
from russian import *  # noqa: F401,F403
from russian import IVORY, WEB, rnd

PLACE = place((0, 2.57, -36), (0, 0, 1))
FLOOR, TOP = -1.1, 1.02
WIDE, SLIM = 1.24, .94
AFT, STEP, NARROW, POST = .86, 5.72, 6.5, 10.42       # where the wide part, the cone, the narrow part and its end wall stand
BALL, R = 12.14, 1.1
CABIN = 2.7                                            # the middle of the open cabin, on the left
PANE = NARROW + 1.5 * (POST - NARROW) / 5                    # the window in the floor, in the place of the second board
GREEN = (.13, .19, .07)
WALLC = (.6, .56, .4)


def wall(side, x, z=0., out=0., w=None):
    s = 1 if side == 'left' else -1
    return frame((x, s * ((w if w else SLIM if x > NARROW else WIDE) - out), z), (0, -s, 0))


def deck(x, y=0., out=0.):
    return frame((x, y, FLOOR + out), (0, 0, 1), (1, 0, 0))


def over(x, y=0., out=0.):
    return frame((x, y, TOP - out), (0, 0, -1), (1, 0, 0))


TALL = TOP - FLOOR
MIDZ = (TOP + FLOOR) / 2


def panel(side, x, wide, name, part=(0, 0, 1, 1), w=None):
    card(wall(side, x, MIDZ, 0, w), wide - .008, TALL - .01, name, part)


def floor_and_ceiling():
    for a, b, w, n in ((AFT, STEP, WIDE, 6), (STEP, NARROW, None, 1), (NARROW, POST, SLIM, 5)):
        step = (b - a) / n
        for k in range(n):
            x = a + step * (k + .5)
            half = w or (WIDE + SLIM) / 2
            hole = abs(x - PANE) < step / 2 and w == SLIM
            if not hole:
                m = deck(x)
                card(m, 2 * half, step - .008, 'boards', (0, .25, 1, .5) if w else (0, .25, .9, .5))
            for q in (-1, 1):
                m = over(x, q * half / 2)
                card(m, half - .008, step - .008, 'boards', (.0, .5, .5, .75) if (k + (q > 0)) % 2 else (.5, .5, 1, .75))
            if w:
                m = over(x, .0, .002)
                box((.36, step * .6, .012), m, 'white', bevel=.004), lamp(at(m, 0, 0, .014) @ Matrix.Rotation(math.pi / 2, 4, 'Z'), step * .5, .22, 10.5 if w == WIDE else 9, (1, .99, .94), 'cream')
    for z, s in ((FLOOR - .05, 1), (TOP + .04, -1)):
        for a, b in ((AFT - .4, PANE - .4), (PANE + .4, POST + .1)) if s > 0 else ((AFT - .4, POST + .1),):
            box((b - a, 2 * WIDE + .2, .04), ((a + b) / 2, 0, z), 'dark', bevel=0)
    # The window in the floor, 40 centimetres of glass over the Earth
    m = deck(PANE)
    outline = [(-SLIM, -.39), (SLIM, -.39), (SLIM, .39), (-SLIM, .39)]
    plate(m, outline, [circle(-.1, 0, .22)], GREEN)
    porthole(at(m, -.1, 0, .0), .2, .3, strength=1.0)
    lid_ = lean(at(m, .36, 0, .14), -64, 'Y')
    tube(lid_, [(.001, .03), (.19, .03), (.22, .015), (.22, -.01), (.001, -.01)], 'steel', 'metal', 40, False)
    # Rails of bare aluminium to hook one's feet under
    for x, y0, y1 in ((8.12, -.7, .7), (8.75, -.85, -.15), (9.4, -.8, .8), (1.5, -.6, .6)):
        rod((x, y0, FLOOR + .09), (x, y1, FLOOR + .09), .015, 'steel', 'metal')
        for y in (y0, y1):
            box((.05, .05, .1), (x, y, FLOOR + .05), 'steel', 'metal', bevel=.006)
    for s in (-1, 1):
        rod((6.8, s * .74, FLOOR + .07), (9.9, s * .74, FLOOR + .07), .014, 'steel', 'metal')


def walls():
    # The wide part, left then right, leaving the cabin's door out
    door = .42
    for x, wide, name in ((1.4, 1.08, 'cabin'), (3.94, .96, 'switches'), (4.9, .96, 'cabin'), (5.55, .34, None)):
        panel('left', x, wide, name) if name else card(wall('left', x, MIDZ), wide - .008, TALL - .01, 'ivory2')
    for x, wide, name in ((1.4, 1.08, 'switches'), (2.7, 1.52, None), (3.94, .96, 'cabin'), (4.9, .96, 'switches'), (5.55, .34, None)):
        if name:
            panel('right', x, wide, name)
        else:
            card(wall('right', x, MIDZ), wide - .008, TALL - .01, 'ivory' if wide > 1 else 'ivory2')
    # The narrow part
    for x, wide, name in ((6.98, .96, 'switches'), (7.94, .96, 'fgb'), (8.9, .96, 'switches'), (9.9, 1.04, 'cabin')):
        panel('left', x, wide, name)
    for x, wide, name in ((6.98, .96, 'cabin'), (7.94, .96, 'switches'), (8.9, .96, 'cabin'), (9.9, 1.04, 'switches')):
        panel('right', x, wide, name)
    for s in (-1, 1):
        # The cone between them
        m = frame(((STEP + NARROW) / 2, s * (WIDE + SLIM) / 2, MIDZ), (-(WIDE - SLIM), -s * (NARROW - STEP), 0))
        card(m, math.hypot(NARROW - STEP, WIDE - SLIM) - .01, TALL - .01, 'boards', (0, .5, .5, .75))
        for a, b, w in ((AFT - .3, STEP, WIDE), (NARROW, POST + .1, SLIM)):
            if s > 0 and w == WIDE:
                for p, q in ((a, CABIN - door - .3), (CABIN + door + .3, b)):
                    box((q - p, .04, TALL + .2), ((p + q) / 2, s * (w + .05), MIDZ), 'dark', bevel=0)
            else:
                box((b - a, .04, TALL + .2), ((a + b) / 2, s * (w + .05), MIDZ), 'dark', bevel=0)
        box((NARROW - STEP + .2, .04, TALL + .2), Matrix.Translation(((STEP + NARROW) / 2, s * ((WIDE + SLIM) / 2 + .06), MIDZ)) @ Matrix.Rotation(-s * math.atan2(WIDE - SLIM, NARROW - STEP), 4, 'Z'), 'dark', bevel=0)
        # Upright rails of aluminium with their clamps
        side = 'left' if s > 0 else 'right'
        for x in (3.46, 4.42, 5.38, 6.52, 7.46, 8.42, 9.38):
            m = wall(side, x, MIDZ, .02)
            box((.035, TALL - .1, .035), m, 'steel', 'metal', bevel=.005)
            for z in (-.7, -.1, .5):
                box((.06, .05, .05), at(m, 0, z, .01), 'grey', bevel=.008)
        for a, b, w in ((AFT, STEP, WIDE), (NARROW, POST, SLIM)):
            for z, c in ((FLOOR + .03, GREEN), (TOP - .03, 'cream')):
                box((b - a, .05, .06), ((a + b) / 2, s * (w - .02), z), c, bevel=.008)


def cabin():
    """The one on the left stands open: a sleeping bag on the wall, a window, pictures from home"""
    x, door, deep = CABIN, .42, 2.02
    w = WIDE
    m = wall('left', x, MIDZ)
    hole = loop_points([(-door, -.88, 0), (door, -.88, 0), (door, .88, 0), (-door, .88, 0)], .16, 6)
    hole = [(p.x, p.y) for p in hole]
    skin([square(m, (.76, TALL / 2), .02), square(m, (door, .88), .16)], WALLC)
    around = lambda g, z: [m @ Vector((p[0] * (1 + g / door), p[1] * (1 + g / .88), z)) for p in hole]
    skin([around(.04, .002), around(.034, .018), around(.008, .018), around(0, 0), around(0, -.06)], (.045, .045, .05))
    # The folding door, pushed to one side
    for k in range(5):
        box((.05, 1.66, .012), at(m, door - .045 - .012 * k, 0, -.09 - k * .028) @ Matrix.Rotation((-1) ** k * 1.15, 4, 'Y'), (.5, .43, .29), bevel=.004)
    y0, y1 = w + .06, deep
    half = .56
    cloth_ = (.42, .36, .27)
    far = frame((x, y1, 0), (0, -1, 0))
    lo, hi = -.98, .84
    plate(far, [(-half, lo), (half, lo), (half, hi), (-half, hi)], [circle(0, .22, .135)], (.6, .57, .46))
    porthole(at(far, 0, .22, 0), .12, .12, strength=1.2)
    for s in (-1, 1):
        q = frame((x + s * half, (y0 + y1) / 2, (lo + hi) / 2), (-s, 0, 0))
        box((y1 - y0 + .1, hi - lo, .02), q, (.52, .46, .34) if s > 0 else (.55, .5, .4), bevel=0)
    box((2 * half, y1 - y0 + .1, .02), (x, (y0 + y1) / 2, lo), GREEN, bevel=0), box((2 * half, y1 - y0 + .1, .02), (x, (y0 + y1) / 2, hi), 'cream', bevel=0)
    # Asleep standing: the bag is laced to the side wall
    b = frame((x + half - .1, (y0 + y1) / 2 + .02, -.14), (-1, 0, 0))
    soft([((0, -.62, 0), (0, .5, 0), .2, .24), ((0, .62, .0), (.2, .14, .1))], (.05, .12, .3), .01, .024, 14, faces=4400, tight=5)
    made[-1].data.transform(b @ Matrix.Diagonal((1.25, 1, .48, 1)))
    soft([((0, .62, .06), (.17, .11, .05))], 'cloth', .012, .02, 3, faces=900)
    made[-1].data.transform(b)
    box((.012, 1.1, .012), at(b, 0, -.1, .128), 'yellow', bevel=.003)
    # The other side: a shelf, a small computer, photographs, letters
    p = frame((x - half + .012, (y0 + y1) / 2, 0), (1, 0, 0))
    laptop(lean(at(p, .0, -.2, .15), -70), 'plan'), box((.4, .02, .26), at(p, 0, -.24, .13), 'steel', 'metal', bevel=.004)
    for k, (u, v, name) in enumerate(((-.2, .3, 'frame1'), (.06, .42, 'frame2'), (.24, .24, 'drawing'), (.02, .16, 'frame0'), (-.22, .62, 'list3'), (.2, .62, 'flag1'))):
        card(lean(at(p, u, v, .006), rnd.uniform(-4, 4), 'Z'), .17, .115 if name in ('flag1', 'drawing') else .21, name)
    for k in range(3):
        bag((.24, .18, .14), at(p, -.18 + k * .19, -.62, .08), ((.5, .1, .06), 'cloth', (.06, .2, .32))[k], straps=False)
    lamp(frame((x - .1, (y0 + y1) / 2, hi - .03), (0, 0, -1), (0, 1, 0)), .3, .07, 3.6, (1, .9, .72), 'cream')
    card(at(far, .34, .36, .006), .15, .19, 'list0'), card(at(far, -.35, .3, .006), .16, .2, 'frame3')
    hose([far @ Vector((-.4, .6, .03)), far @ Vector((-.2, .56, .05)), far @ Vector((.1, .6, .04)), far @ Vector((.42, .55, .03))], .006, 'white', sides=6)
    rung(far @ Vector((-.2, -.12, 0)), far @ Vector((.2, -.12, 0)), (0, -1, 0))


def shut_door(m, wide=.78, tall=1.66):
    """A cabin with its door closed"""
    half = (wide / 2, tall / 2)
    skin([square(m, (half[0] + .035, half[1] + .035), .14, .003), square(m, (half[0] + .03, half[1] + .03), .14, .018), square(m, half, .12, .018), square(m, half, .12, .006)], (.045, .045, .05))
    skin([square(m, half, .12, .006), square(m, (half[0] - .04, half[1] - .04), .1, .012), square(m, (.02, .02), .01, .014)], (.56, .47, .3), fill=True)
    box((.09, .05, .03), at(m, -half[0] + .1, 0, .02), 'steel', 'metal', bevel=.006), box((.02, .12, .02), at(m, -half[0] + .1, 0, .04), 'steel', 'metal', bevel=.004)


def aft_wall():
    m = frame((AFT, 0, 0), (1, 0, 0))
    outline = [(-WIDE, FLOOR), (WIDE, FLOOR), (WIDE, TOP), (-WIDE, TOP)]
    plate(m, outline, [circle(0, -.12, .52)], WALLC)
    h = at(m, 0, -.12, 0)
    tube(h, [(.6, .0), (.58, .012), (.52, .0), (.5, -.02), (.42, -.02)], WALLC, sides=48)
    roundway(at(h, 0, 0, -.02), .41, .7)
    lid(at(h, 0, 0, -.5), .4), light(at(h, 0, 0, -.06), .5, .5, 1.2)
    # Doors either side; over the way aft, the place of honour: portraits, flags, a rocket
    for s in (-1, 1):
        shut_door(at(m, s * .9, -.1, 0), .5, 1.7)
    for x, name, w, h_ in ((-.26, 'frame1', .15, .19), (-.08, 'frame0', .15, .19), (.1, 'frame3', .15, .19), (.28, 'frame2', .15, .19)):
        box((w + .03, h_ + .03, .014), at(m, x, .66, .006), (.2, .12, .05), bevel=.003), card(at(m, x, .66, .0145), w, h_, name)
    for k, name in enumerate(('flag4', 'flag1', 'flag7', 'flag0')):
        card(at(m, -.24 + k * .16, .5, .006), .14, .09, name)
    for x in (-.86, .86):
        q = at(m, x, .9, .012)
        box((.52, .2, .03), q, (.5, .4, .24), bevel=.01)
        for k in range(19):
            box((.014, .15, .02), at(q, -.22 + k * .0245, 0, .012), (.6, .22, .06), bevel=.003)
    card(at(m, .0, .88, .006), .84, .19, 'switches', (.02, .0, .98, .2))
    card(at(m, .55, .1, .01), .17, .22, 'list2'), card(at(m, -.55, .16, .01), .17, .22, 'list0')
    rung(at(m, -.56, -.3).translation, at(m, -.56, -.02).translation, (1, 0, 0)), rung(at(m, .56, -.3).translation, at(m, .56, -.02).translation, (1, 0, 0))


def living():
    # The table, on the right: boxes of cutlery and tins let into it, all in plum with squares of velcro
    x, y = 4.72, -.62
    top = -.22
    box((1.02, .92, .05), (x, y, top), 'steel', 'metal', bevel=.012)
    for s in (-1, 1):
        for q in (-1, 1):
            rod((x + s * .44, y + q * .38, top), (x + s * .44, y + q * .38, FLOOR), .018, 'steel', 'metal')
    for dx, dy, a, b, h in ((-.26, .16, .44, .5, .17), (.25, .16, .44, .5, .17), (0, -.28, .92, .28, .2)):
        c = Vector((x + dx, y + dy, top - .03 - h / 2))
        box((a, b, h), c, 'plum', bevel=.01)
        for n in ((0, 1, 0), (1, 0, 0), (-1, 0, 0)):
            w = a if n[1] else b
            card(frame(c + Vector((n[0] * a / 2, n[1] * b / 2, 0)) + Vector(n) * .002, n), w * .92, h * .8, 'plaid', (0, 0, 1, .4))
    card(frame((x, y + .16, top + .027), (0, 0, 1), (0, 1, 0)), .94, .5, 'plaid', (0, 0, 1, .5))
    rod((x - .56, y + .5, top + .04), (x + .56, y + .5, top + .04), .013, 'steel', 'metal')
    for k in range(7):
        c = Vector((x - .4 + (k % 4) * .26 + rnd.uniform(-.03, .03), y - .3 + (k // 4) * .34, top + .05))
        m = frame(c, (rnd.uniform(-.1, .1), rnd.uniform(-.1, .1), 1), (0, 1, 0))
        if k % 2:
            rod(m @ Vector((0, 0, -.022)), m @ Vector((0, 0, .02)), .05, 'steel', 'metal', 26), card(at(m, 0, 0, .021), .064, .06, f'tin{k % 6}')
        else:
            pouch(at(m, 0, 0, .0), f'food{k}', .12, .16)
    for k in range(4):       # spoons under a strap
        m = lean(frame((x + .1 + k * .06, y + .3, top + .034), (0, 0, 1), (0, 1, 0)), rnd.uniform(-9, 9), 'Z')
        rod(m @ Vector((0, -.09, 0)), m @ Vector((0, .05, 0)), .004, 'steel', 'metal', 8), ball(m @ Matrix.Translation((0, .07, 0)), .017, 'steel', 'metal', (1, 1.4, .35), 14)
    # One tin and a slice of bread on the loose
    m = Matrix.Translation((x - .1, y + .36, .12)) @ Matrix.Rotation(.7, 4, 'X') @ Matrix.Rotation(.5, 4, 'Y')
    rod(m @ Vector((0, 0, -.022)), m @ Vector((0, 0, .022)), .05, 'steel', 'metal', 26), card(at(m, 0, 0, .0225), .066, .062, 'tin0')
    pouch(Matrix.Translation((x + .42, y + .3, .22)) @ Matrix.Rotation(-.6, 4, 'X') @ Matrix.Rotation(1.0, 4, 'Z'), 'food7', .12, .16)
    # Onions growing in a jar, as crews have always done
    p = Vector((5.3, -1.06, -.2))
    rod(p, p + Vector((0, 0, .1)), .05, (.5, .5, .46), 'metal', 24)
    for k in range(9):
        a = 2.4 * k
        tip = p + Vector((.07 * math.cos(a), .07 * math.sin(a), .34 + .05 * math.sin(k * 3)))
        hose([p + Vector((0, 0, .09)), p + Vector((.02 * math.cos(a), .02 * math.sin(a), .2)), tip], .006, (.09, .3, .04), sides=6)
    # Left: the case that warms food, the oxygen maker, its grilles
    m = wall('left', 5.35, -.5, .13)
    box((.5, .36, .24), m, (.33, .34, .36), bevel=.03, segments=4), box((.51, .37, .012), at(m, 0, 0, .06), 'dark', bevel=.004), card(at(m, 0, .04, .1215), .24, .06, 'tag1')
    hose([m @ Vector((-.09, .18, 0)), m @ Vector((-.08, .23, .0)), m @ Vector((.08, .23, 0)), m @ Vector((.09, .18, 0))], .013, 'black', sides=8, steps=5)
    m = wall('left', 4.32, -.1, .17)
    a, b = m @ Vector((0, -.62, 0)), m @ Vector((0, .5, 0))
    steel = (.4, .38, .34)
    tube(frame(a, b - a, (1, 0, 0)), [(.001, 0), (.15, .0), (.15, .1), (.165, .1), (.165, .16), (.14, .17), (.14, .42), (.16, .43), (.16, .5), (.14, .51), (.14, .82), (.165, .83), (.165, .9), (.15, .91), (.15, 1.1), (.001, 1.12)], steel, 'metal', 40, False)
    for z in (-.7, .58):
        q = at(m, 0, z, 0)
        box((.36, .16, .3), q, steel, 'metal', bevel=.014)
        for k in range(3):
            rod(q @ Vector((-.11 + k * .11, 0, .14)), q @ Vector((-.11 + k * .11, 0, .19)), .036, (.8, .45, .02), sides=20)
    ring(at(m, 0, .3, .14), .1, .012, 'steel', sides=30), disc(at(m, 0, .3, .143), .1, steel, 'metal', 30)
    for z in (-.38, -.05, .12):
        box((.38, .025, .008), at(m, 0, z, .165), (.35, .16, .08), bevel=.002)
    # The treadmill, let into the floor
    m = deck(6.02, .1, .012)
    box((.62, 1.3, .03), m, 'lilac', bevel=.008), box((.44, 1.18, .012), at(m, 0, 0, .016), 'soot', bevel=.003)
    for k in range(20):
        box((.44, .006, .004), at(m, 0, -.56 + k * .059, .023), 'dark', bevel=0)
    rod(m @ Vector((-.3, .72, .05)), m @ Vector((.3, .72, .05)), .07, 'steel', 'metal', 24)
    for s in (-1, 1):
        hose([m @ Vector((s * .33, -.1, .02)), m @ Vector((s * .4, -.05, .24)), m @ Vector((s * .36, .05, .42)), m @ Vector((s * .3, .1, .5))], .012, 'yellow', sides=8)
    # Overhead: folded computers on arms, looms, a net with towels
    for x0, y0, turn, pic in ((4.4, .62, 30, 'page1'), (5.2, -.7, -25, 'cam1')):
        m = Matrix.Translation((x0, y0, .7)) @ Matrix.Rotation(math.radians(turn), 4, 'Z') @ Matrix.Rotation(math.radians(160), 4, 'Y')
        box((.36, .26, .03), m, 'dark', bevel=.008), card(at(m, 0, 0, .0165), .32, .21, pic, group='glow')
        arm([m @ Vector((0, .02, -.02)), m @ Vector((.04, .06, -.12)), Vector((x0 + .05, y0, TOP - .01))])
    looms(lambda u, v, out: over(v, u, out), ((-1.0, 1.1, 5.6, 4), (.9, 1.2, 5.6, 4)))
    for x0, z, size, c in ((1.55, -.72, (.5, .4, .3), 'cloth'), (3.55, -.8, (.5, .4, .28), (.45, .36, .26)), (5.0, .5, (.42, .3, .2), (.03, .1, .4))):
        cargo(wall('left', x0, z, size[2] / 2 + .01), size, c, across=(-.4, .4), along=(), strap=WEB, label=False, puff=.12)
    shut_door(wall('right', 2.7, -.02, .001), .84, 1.74)
    m = wall('right', 3.72, .1, .02)
    pockets(m, .66, .5, (.025, .035, .07), 3, 3)
    bag((.5, .42, .28), wall('right', 3.75, -.74, .15), (.42, .36, .27)), bag((.4, .36, .22), wall('right', 1.4, -.7, .12), (.65, .15, .03), straps=False)
    for x0, z, name in ((1.25, .2, 'list0'), (1.55, .24, 'list3'), (1.42, -.12, 'badge0')):
        card(wall('right', x0, z, .012), .19, .24 if name[0] == 'l' else .19, name)


def workshop():
    """The narrow part: every wall in use"""
    sky = (.03, .2, .42)
    # Left: blue instruments on brackets
    for x, z, a, b, c in ((7.2, .42, .36, .42, .26), (7.62, .5, .3, .26, .2), (7.3, -.02, .34, .3, .24), (7.72, .08, .24, .34, .2)):
        m = wall('left', x, z, c / 2 + .02)
        box((a, b, c), m, sky, bevel=.012), box((a * .8, b * .5, .01), at(m, 0, b * .12, c / 2), (.02, .12, .28), bevel=.004)
        for k in range(4):
            rod(m @ Vector((-a * .3 + k * a * .2, -b * .3, c / 2)), m @ Vector((-a * .3 + k * a * .2, -b * .3, c / 2 + .025)), .014, 'gold' if k % 2 else 'steel', 'metal', 12)
        hose([m @ Vector((0, -b / 2, .02)), m @ Vector((.08, -b / 2 - .12, .06)), m @ Vector((-.06, -b / 2 - .26, .02)), m @ Vector((.05, -b / 2 - .36, -c / 2))], .012, 'white', sides=8)
    m = wall('left', 8.25, -.42, .16)
    rod(m @ Vector((-.14, 0, 0)), m @ Vector((.16, 0, 0)), .15, 'black', sides=32), tube(frame(m @ Vector((-.14, 0, 0)), m.to_3x3() @ Vector((-1, 0, 0))), [(.152, -.02), (.152, .02), (.12, .03), (.001, .03)], sky, sides=32)
    bag((.56, .5, .34), wall('left', 6.95, -.66, .18), (.42, .34, .25)), bag((.4, .46, .2), wall('left', 8.7, -.55, .11), 'white', straps=False), bag((.34, .4, .18), wall('left', 9.1, -.3, .1), 'white', straps=False)
    for x, z, name in ((8.15, .55, 'list0'), (8.35, .42, 'list1'), (8.12, .22, 'list2'), (9.0, .5, 'list3'), (8.75, .2, 'badge2')):
        card(lean(wall('left', x, z, .014), rnd.uniform(-6, 6), 'Z'), .18, .24 if name[0] == 'l' else .18, name)
    for k in range(7):
        lens(lean(wall('left', 8.55 + rnd.uniform(-.2, .8), rnd.uniform(.3, .9), .0), rnd.choice([0, 90, -90, 200]), 'Z'), rnd.uniform(.12, .24), rnd.uniform(.03, .05))
    # Right: blue canisters, batteries in their loops, coils, a camera bag, the exercise machine's case
    for k in range(3):
        a = wall('right', 6.86 + k * .2, .32, .11)
        canister(a.translation, a @ Vector((0, .56, 0)), .09, (.02, .2, .62), ('black', 'black'))
    for r_ in range(6):
        m = wall('right', 7.05, .2 - r_ * .09, .01)
        box((.62, .03, .012), m, 'black', bevel=.002)
        for k in range(12):
            rod(at(m, -.28 + k * .051, -.025, .014).translation, at(m, -.28 + k * .051, .03, .014).translation, .012, rnd.choice(['white', 'white', (.3, .4, .6)]), sides=9)
    m = wall('right', 6.85, -.62, .07)
    box((.4, .62, .14), m, (.42, .5, .6), bevel=.04, segments=4), box((.2, .14, .01), at(m, .02, .16, .07), 'grey', bevel=.003)
    for k in range(4):
        coil(wall('right', 7.45 + k * .05, -.35 - k * .04, .03 + k * .03), .17, 'black', .009, 3)
    m = wall('right', 7.9, -.05, .08)
    box((.3, .24, .14), m, (.4, .32, .16), bevel=.01), box((.1, .14, .1), at(m, -.22, .02, .0), (.7, .12, .03), bevel=.01)
    coil(at(m, .1, .02, .08), .06, 'white', .006, 5)
    bag((.4, .34, .22), wall('right', 8.75, .28, .12), (.75, .22, .02), straps=False), bag((.46, .56, .26), wall('right', 8.8, -.62, .14), 'dark')
    m = lean(wall('right', 8.2, -.2, .32), 18, 'Y')
    box((.5, .36, .02), lean(m, -70), GREEN, bevel=.006), laptop(at(lean(m, -70), 0, 0, .022), 'docking'), arm([m @ Vector((0, -.03, -.02)), m @ Vector((-.04, -.12, -.12)), m @ Vector((-.02, -.16, -.3))])
    for x, z in ((8.0, .72), (8.3, .62), (8.6, .75), (9.3, .55), (9.1, .75)):
        lens(lean(wall('right', x, z, .0), rnd.choice([0, 90, -90]), 'Z'), rnd.uniform(.14, .26), rnd.uniform(.032, .055))
    for x, z, name in ((9.65, .4, 'list2'), (9.35, .1, 'list0'), (7.75, .5, 'frame3')):
        card(lean(wall('right', x, z, .014), rnd.uniform(-6, 6), 'Z'), .18, .24, name)
    # The salmon box on its post
    p = Vector((8.35, 0, FLOOR))
    rod(p, p + Vector((0, 0, .34)), .05, 'steel', 'metal', 20), box((.3, .3, .06), p + Vector((0, 0, .04)), (.03, .1, .22), bevel=.01)
    box((.34, .34, .34), p + Vector((0, 0, .5)), (.52, .23, .12), bevel=.008)
    for n in ((-1, 0, 0), (1, 0, 0)):
        card(frame(p + Vector((n[0] * .172, 0, .5)), n), .16, .16, 'switches', (.12, .27, .47, .48))
    laptop(frame(p + Vector((.0, 0, .69)), (0, 0, 1), (1, 0, 0)), 'track')
    looms(lambda u, v, out: over(v, u, out), ((-.78, 6.7, 10.2, 4), (.68, 6.7, 10.2, 5)))
    for k in range(3):
        x = 7.2 + k * 1.05
        cargo(over(x, (-1) ** k * .5, .09), (.4, .5, .16), rnd.choice([(.03, .09, .35), (.4, .5, .36), 'cloth']), across=(-.4, .4), along=(), strap=WEB, label=False, puff=.1)
    tangle_ = lambda n: [hose([wall(s, x + j * .12, z + rnd.uniform(-.08, .08), .03 + .03 * (j % 2)).translation for j in range(5)], rnd.choice([.005, .007, .01]), rnd.choice(['white', 'white', 'dark', 'black', (.6, .24, .05)]), sides=6, steps=5) for s, x, z in ((rnd.choice(['left', 'right']), rnd.uniform(6.7, 9.6), rnd.uniform(-.8, .8)) for _ in range(n))]
    tangle_(26)


def command_post():
    """The end wall: the round hatch and, under it, the desk the station is flown from"""
    m = frame((POST, 0, 0), (-1, 0, 0))
    outline = [(-SLIM, FLOOR), (SLIM, FLOOR), (SLIM, TOP), (-SLIM, TOP)]
    plate(m, outline, [circle(0, .08, .5)], GREEN)
    h = at(m, 0, .08, 0)
    tube(h, [(.62, .0), (.6, .03), (.54, .05), (.42, .05)], (.3, .34, .22), sides=48)
    roundway(at(h, 0, 0, .05), .41, .52)
    for s in (-1, 1):
        for k in range(2):
            box((.2, .46, .03), at(m, s * .8, .62 - k * .52, .012), (.42, .43, .42), 'metal', bevel=.006)
    lid(frame((POST - .2, 0, TOP - .16), (-.35, 0, -1), (0, 1, 0)), .4)
    # The desk
    d = Matrix.Translation((POST - .24, 0, -.56))
    box((.5, 1.8, .06), d, GREEN, bevel=.012), box((.4, 1.76, .48), Matrix.Translation((POST - .2, 0, -.84)), (.16, .22, .1), bevel=.012)
    q = lean(frame((POST - .07, 0, -.4), (-1, 0, .25)), 0)
    box((1.76, .26, .06), at(q, 0, 0, -.034), (.2, .27, .13), bevel=.01)
    card(at(q, -.5, 0, .0), .68, .22, 'command', (0, .03, 1, .24)), card(at(q, .52, 0, .0), .68, .22, 'toggles', (.06, .2, .9, .75)), card(at(q, .0, 0, .001), .24, .2, 'docking', group='glow')
    for y, pic, c, z in ((.66, 'page1', 'black', .0), (.24, 'page2', 'grey', 0), (-.2, 'plan', 'black', 0), (-.63, 'map', 'black', 0)):
        laptop(lean(frame((POST - .34, y, -.52), (0, 0, 1), (1, 0, 0)), rnd.uniform(-7, 7), 'Z'), pic, c)
    for s in (-1, 1):
        rung(at(m, s * .66, -.12).translation, at(m, s * .66, .28).translation, (-1, 0, 0))
    # A docking stick each side, for flying a cargo ship in by hand
    for y in (-.86, .86):
        j = Vector((POST - .46, y * .95, -.5))
        box((.12, .1, .06), j, 'dark', bevel=.01), rod(j, j + Vector((-.02, 0, .13)), .014, 'black'), ball(j + Vector((-.02, 0, .14)), .022, 'black')
    for k in range(3):
        cargo(frame((POST - .62 - .02 * k, -.6 + k * .55, FLOOR + .13), (0, 0, 1), (1, 0, 0)), (.42, .34, .24), ('cloth', (.4, .42, .4), 'cloth')[k], across=(0,), along=(), strap=WEB, label=False)


def ball_():
    """The transfer compartment: ahead is Zarya, above Poisk, below Nauka"""
    ways = globe((BALL, 0, 0), R, (((BALL, 0, 0), (1, 0, 0), .93), ((12.31, 0, 0), (0, 0, 1), .95), ((12.35, 0, 0), (0, 0, -1), .99), ((BALL, 0, .08), (-1, 0, 0), .98)), (.52, .54, .38))
    for k, (m, word) in enumerate(zip(ways, ('ЗАРЯ', 'ПОИСК', 'НАУКА'))):
        neighbour(at(m, 0, 0, -.35), .32)
        q = lean(at(m, 0, 0, .03), 0 if k == 0 else 90 if k == 1 else -90, 'Z')
        card(at(q, 0, .53, 0), .28, .07, word)

    def on_ball(x, t, out):
        r = math.sqrt(max(.04, (R - out) ** 2 - (x - BALL) ** 2))
        p = Vector((x, -r * math.cos(t), r * math.sin(t)))
        n_ = (Vector((BALL, 0, 0)) - p)
        return frame(p, n_, (1, 0, 0) if abs(n_.normalized().x) < .9 else (0, 0, 1))
    looms(on_ball, ((11.6, -.55, .75, 5), (11.62, 2.4, 3.75, 5), (12.75, -.5, .7, 3), (12.72, 2.5, 3.65, 3)))
    for x, t, c in ((12.0, 0.0, 'grey'), (12.15, .42, 'cream'), (12.1, -.42, (.3, .33, .36)), (12.0, 3.14, 'cream'), (12.15, 2.74, (.3, .33, .36)), (12.2, 3.6, 'grey')):
        q = on_ball(x, t, .06)
        box((.3, .3, .14), q, c, bevel=.014), card(at(q, .0, .05, .071), .16, .07, rnd.choice(['tag0', 'tag1', 'tag2']))
        for k in range(4):
            rod(q @ Vector((-.1 + k * .066, -.1, .07)), q @ Vector((-.1 + k * .066, -.1, .095)), .015, 'steel', 'metal', 10)
    for t in (.75, 2.4):
        q = on_ball(11.45, t, .08)
        lamp(q, .36, .08, 8, (1, .99, .94), 'cream')
    for s in (-1, 1):
        lamp(on_ball(12.7, math.pi / 2 + s * 1.0, .08), .3, .07, 5, (1, .99, .94), 'cream')
    lid(frame((11.6, .62, .42), (.35, -.8, -.45)), .34)
    for x, a, b in ((12.75, .25, .55), (12.75, 2.6, 2.9), (11.45, -.9, -.6), (11.45, 3.75, 4.05)):
        p, q = on_ball(x, a, 0), on_ball(x, b, 0)
        rung(p.translation, q.translation, on_ball(x, (a + b) / 2, 0).to_3x3() @ Vector((0, 0, 1)), out=.08)
    for x, t, name in ((12.45, .55, 'list0'), (12.4, 2.6, 'badge1'), (11.9, 1.0, 'badge3'), (11.95, 2.1, 'list3'), (12.35, -.75, 'badge0')):
        card(on_ball(x, t, .02), .17, .22 if name[0] == 'l' else .17, name)
    bag((.34, .3, .2), on_ball(11.7, -1.15, .1), 'cloth'), bag((.3, .3, .18), on_ball(11.75, 4.35, .1), (.03, .12, .42), straps=False)
    duct([(9.3, .8, -.98), (10.0, .82, -.9), (10.25, .5, -.35), (10.35, .22, -.1), (10.8, .2, -.12), (11.5, .28, -.2), (12.2, .3, -.16), (12.8, .2, -.12), (13.2, .2, -.12)], .058, (.6, .6, .57), 24, clips=(1, 5))


def build():
    floor_and_ceiling(), walls(), cabin(), aft_wall(), living(), workshop(), command_post(), ball_()


LOOKS = {'a': ((5.4, 0, .15), (0, 0, -.1)), 'b': ((6.4, 0, .15), (11, 0, -.1)), 'c': ((9.0, 0, .15), (11, 0, -.15)), 'd': ((2.7, .7, .15), (2.7, 3, .1)), 'e': ((11.2, 0, .1), (13, 0, -.1)), 'f': ((5.6, .5, .2), (4.4, -1.2, -.3)), 'h': ((8.6, .1, .2), (7.5, .1, -1.1)), 'g': ((3.0, -.3, .2), (4.7, 1.2, -.1))}
OPTIONS = {'size': 2048}
