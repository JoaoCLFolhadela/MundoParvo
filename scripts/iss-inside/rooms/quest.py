"""Quest, the airlock: a dressing room with two white suits, and past the yellow hatch the small round room that opens to space.

From photographs: the yellow-green wall round the inner hatch, the hatch's own lid stowed against the ceiling, suits on
their stands either side under tan covers, white padded hoses with yellow clips round the crew lock, its panel of
switches (UIA), and the outer hatch in the floor, on the Earth's side.
"""
from kit import *  # noqa: F401,F403
from kit import W, RACK, rnd
from suits import emu

PLACE = place((-2.1, 1.86, -4.45), (-1, 0, 0))
BAYS = [.86, 1.93]
YELLOW = 2.72        # where the yellow wall stands
LOCK = 3.0           # where the crew lock begins
FAR = 5.45
R = 1.03
HATCH = 4.62         # the way out, in the floor
SPACE = (0, 0, -1)


def dressing_room():
    rows = {'left': ['lockers', 'panel'], 'right': ['avionics', 'lockers']}
    for side, names in rows.items():
        for x, name in zip(BAYS, names):
            tracks(side, x)
            face(side, x, name, *(((0, 0, 1, .5),) if name == 'panel' else ()))
    for x in BAYS:
        face('deck', x, 'deck', (0, .333 * (x > 1), 1, .333 * (x > 1) + .333)), tracks('deck', x)
        face('over', x, 'lockers', (0, 0, 1, .5)), tracks('over', x)
    backing(.28, YELLOW + .1)
    standoffs(.3, YELLOW - .1, BAYS, [(1.0, 1.9)])
    # The white cloth round the way in from Unity
    m = bulkhead(.32, 1, 'cloth', .1, depth=.34, word='To NOD 1', lip='cloth', bolts=0, plates=False)
    neighbour(at(m, 0, 0, -.33), .5)


def yellow_wall():
    m = frame((YELLOW, 0, 0), (-1, 0, 0))
    hole, r = .56, .24
    skin([square(m, W + .06, .02, .04), square(m, hole + .13, r + .08, 0), square(m, hole + .05, r + .03, -.02)], 'mustard')
    skin([square(m, hole + .05, r + .03, -.02), square(m, hole + .05, r + .03, .025), square(m, hole + .03, r + .02, .04), square(m, hole + .012, r, .04), square(m, hole, r, .02)], 'steel', 'metal')
    skin([square(m, hole + .033, r + .02, .0405), square(m, hole + .022, r + .01, .044), square(m, hole + .012, r, .0405)], 'seal')
    skin([square(m, hole, r, .02), square(m, hole, r, -.1), square(m, hole - .04, r, -.11), square(m, hole - .04, r, -.17), square(m, hole, r, -.18)], 'white')
    skin([square(m, hole, r, -.18), [m @ Vector((R * math.cos(t), R * math.sin(t), -.3)) for t in (math.pi * 5 / 4 - math.pi / 4 + 2 * math.pi * k / 28 for k in range(28))]], 'white')
    # Slots in the frame, all the way round
    for k in range(4):
        turn = Matrix.Rotation(k * math.pi / 2, 4, 'Z')
        for q in range(6):
            box((.1, .012, .035), m @ turn @ Matrix.Translation((-.375 + q * .15, hole + .003, -.05)), 'dark', bevel=.003)
        for s in (-1, 1):
            box((.07, .1, .05), m @ turn @ Matrix.Translation((s * .42, hole + .1, .02)), 'steel', 'metal', bevel=.012)
            rod(m @ turn @ Vector((s * .42, hole + .1, .04)), m @ turn @ Vector((s * .42, hole + .1, .07)), .016, 'steel', 'metal')
    sign(at(m, -.64, .92, .055), 'CREW LOCK', .34), sign(at(m, .74, .92, .055), 'FWD', .14)
    # The hatch's lid, swung up against the ceiling
    lid = lean(on('over', YELLOW - .62, 0, .16), -9)
    skin([square(lid, (.6, .5), .2, -.02), square(lid, (.6, .5), .2, .02), square(lid, (.57, .47), .19, .035), square(lid, (.3, .2), .1, .035), square(lid, (.28, .18), .09, .02)], (.6, .6, .57))
    skin([square(lid, (.28, .18), .09, .02), square(lid, (.05, .04), .03, .02)], 'grey', fill=True)
    for s in (-1, 1):
        box((.12, .05, .05), at(lid, s * .45, -.3, .05), 'steel', 'metal', bevel=.01), box((.16, .03, .02), at(lid, s * .42, .32, .045), 'yellow', bevel=.006)
    card(at(lid, 0, .33, .038), .2, .13, 'tag0')
    for x in (-.28, .28):
        rod(lid @ Vector((x, -.44, .03)), lid @ Vector((x, .44, .03)), .01, 'steel', 'metal')
    # A strap across, hung with hooks
    strap = [Vector((YELLOW - .22, y, .8 - .05 * math.sin((y + .95) * 9))) for y in np.linspace(-.98, .98, 9)]
    hose(strap, .012, 'black', sides=6)
    for p in strap[1:-1]:
        ring(frame(p + Vector((0, 0, -.045)), (.4, 1, 0)), .032, .005, rnd.choice(['steel', 'steel', 'gold']), sides=16)


def suits():
    """On their stands, backs to the walls, turned a little to whoever comes in"""
    for s, seed in ((1, 1), (-1, 5)):
        m = frame((1.98, s * .69, .12), (-.72, -s, .04))
        flip = {'left': ((.3, .2, .04), (.45, -.06, .1), (.34, .0, .35)), 'right': ((-.3, .2, .04), (-.43, -.1, .08), (-.36, -.24, .31))}
        if s < 0:
            flip = {'left': ((.3, .2, .04), (.43, -.1, .08), (.36, -.26, .3)), 'right': ((-.3, .2, .04), (-.46, -.06, .1), (-.35, .02, .35))}
        emu(m, **flip, stripe='red' if s > 0 else None, seed=seed, knees=(.12, .06), feet=(-.04, -.12))
        # The stand
        back = m @ Matrix.Translation((0, 0, -.34))
        box((.5, .9, .05), back, 'grey', bevel=.01)
        for q in (-1, 1):
            box((.05, 1.5, .05), at(back, q * .29, -.05, .0), 'steel', 'metal', bevel=.008)
            for y in (-.42, .34):
                box((.09, .1, .12), at(back, q * .33, y, .05), 'sky', bevel=.012)
                box((.05, .06, .16), at(back, q * .33, y, .1), 'steel', 'metal', bevel=.008)


def tools():
    """Everything for a day outside: tethers, a pistol-grip drill, hooks, checklists"""
    for _ in range(26):
        c = Vector((rnd.uniform(2.1, 2.55), rnd.uniform(-.42, .42), -W + rnd.uniform(.05, .22)))
        turn = Matrix.Translation(c) @ Matrix.Rotation(rnd.uniform(0, 6), 4, 'Z') @ Matrix.Rotation(rnd.uniform(-.6, .6), 4, 'Y')
        kind = rnd.random()
        if kind < .4:
            rod(turn @ Vector((-.09, 0, 0)), turn @ Vector((.09, 0, 0)), rnd.uniform(.008, .016), rnd.choice(['steel', 'gold', 'steel']), 'metal')
            ring(turn @ Matrix.Translation((.12, 0, 0)), .03, .006, 'steel', sides=16)
        elif kind < .7:
            box((rnd.uniform(.08, .16), .05, .04), turn, rnd.choice(['steel', 'steel', 'dark']), 'metal', bevel=.008)
        else:
            box((.12, .07, .05), turn, rnd.choice(['cloth', 'dark', 'sky']), bevel=.012)
    box((.86, .02, .03), Matrix.Translation((2.3, 0, -.78)) @ Matrix.Rotation(math.pi / 2, 4, 'Z'), 'sky', bevel=.006)
    for s in (-1, 1):
        rod((2.3, s * .42, -.78), (2.3, s * .42, -W), .012, 'steel', 'metal')
    # The drill, on the left suit's stand
    m = frame((1.62, .66, -.42), (-.5, -1, .1)) @ Matrix.Rotation(-.7, 4, 'Z')
    rod(m @ Vector((-.16, 0, .05)), m @ Vector((.1, 0, .05)), .036, 'steel', 'metal', 20), rod(m @ Vector((.1, 0, .05)), m @ Vector((.27, 0, .05)), .016, 'steel', 'metal')
    box((.06, .16, .05), at(m, -.09, -.1, .05), 'sky', bevel=.012), box((.1, .06, .07), at(m, -.1, -.2, .05), 'dark', bevel=.01)
    # Left wall: patches of the crews who went out from here; right wall: a computer, a net of bags
    for k, (x, z) in enumerate(((.55, .62), (.75, .7), (.95, .6), (.62, .4), (.86, .38), (1.12, .74), (1.16, .5), (.5, .2), (1.32, .66))):
        card(upright('left', x, z, .012), .15, .15, f'badge{k % 4}')
    card(upright('left', .78, -.1, .012), .19, .26, 'notes')
    m = lean(upright('right', .84, .02, .36), 16, 'Y')
    laptop(lean(m, -70), 'page1', 'black')
    arm([m @ Vector((0, -.01, -.02)), m @ Vector((.05, -.09, -.15)), m @ Vector((.02, -.14, -.35))])
    bags([(1.0, 'right', .72, (.62, .4, .26), 'cloth'), (1.62, 'right', .76, (.5, .36, .24), 'cloth'), (.72, 'deck', .62, (.5, .44, .28), 'cloth'), (.7, 'over', -.6, (.5, .4, .22), 'dark')])
    net = upright('right', 1.28, .74, .3)
    for k in range(5):
        for s in (-1, 1):
            hose([net @ Vector((-.56 + k * .28, -s * .2, .0)), net @ Vector((-.42 + k * .28, 0, .02)), net @ Vector((-.28 + k * .28, s * .2, .0))], .006, 'white', sides=5, steps=5)
    gear('left', BAYS[0], 4, low=-.9, high=-.3), gear('right', BAYS[0], 4, low=-.9, high=-.2), gear('over', BAYS[1], 3)
    tangle(12, .5, 2.3, ('left', 'right', 'over'))
    for side in ('left', 'right'):
        handrail(upright(side, .36, -.5, .03).translation, upright(side, .36, .3, .03).translation, -Vector(SIDES[side][0]), 'sky')
    handrail((1.0, -.62, -W + .02), (1.0, .62, -W + .02), (0, 0, 1), 'sky')
    extinguisher(frame((.42, W - .02, -.62), (0, -1, 0)))
    duct([(-.1, .2, .5), (.3, .26, .56), (.8, .34, .72), (1.5, .32, .78), (2.1, .34, .72), (2.55, .36, .5), (2.85, .34, .36), (3.3, .46, .4), (3.7, .55, .34)], .078, (.75, .13, .035), clips=(3, 6))


def crew_lock():
    """A drum with everything rounded, so that no glove can catch: hoses in white padding, held by yellow clips"""
    axis = frame((LOCK, 0, 0), (1, 0, 0))
    wall = (.6, .61, .62)
    n = 48
    # The drum, but for the way out in its floor
    zs = np.linspace(0, FAR - LOCK - .1, 15)
    half = .5
    bm_loops = []
    for z in zs:
        bm_loops.append([axis @ Vector((R * math.cos(t), R * math.sin(t), z)) for t in (2 * math.pi * k / n for k in range(n))])
    import bmesh as bmesh_
    bm = bmesh_.new()
    rings = [[bm.verts.new(p) for p in loop] for loop in bm_loops]
    for one, two in zip(rings, rings[1:]):
        for k in range(n):
            quad = (one[k], one[(k + 1) % n], two[(k + 1) % n], two[k])
            c = sum((v.co for v in quad), Vector()) / 4
            if c.z < -.6 and abs(c.x - HATCH) < half + .06 and abs(c.y) < half + .06:
                continue
            bm.faces.new(quad)
    finish(bm, wall, smooth=True)
    tube(axis, [(R, FAR - LOCK - .1), (R * .97, FAR - LOCK), (R * .8, FAR - LOCK + .12), (R * .45, FAR - LOCK + .2), (.01, FAR - LOCK + .22)], wall, sides=n)
    for z in (.03, .62, 1.25, 1.85, 2.36):
        ring(at(axis, 0, 0, z), R - .008, .014, 'steel' if z < .1 else 'white', 'metal' if z < .1 else 'paint', n)
    # The wall round the way in
    end = frame((LOCK - .02, 0, 0), (1, 0, 0))
    for k in range(12):
        t = math.pi * k / 6 + .26
        d = Vector((math.cos(t), math.sin(t), 0))
        box((.02, .012, .006), at(end, *(d * .9)), 'grey', bevel=.002)
        rod(end @ (d * .97), end @ (d * .97 + Vector((0, 0, .015))), .012, 'steel', 'metal', 8)
    for t, word in ((90, 'AFT'), (0, 'STBD')):
        d = Vector((math.cos(math.radians(t)), math.sin(math.radians(t)), 0)) * .8
        sign(at(end, d.x, d.y, .012), 'To NOD 1' if t == 90 else 'CAUTION', .26) if t == 90 else card(at(end, d.x, d.y, .012), .13, .17, 'notes2')
    card(at(end, -.8, .1, .012), .13, .17, 'notes'), box((.09, .3, .06), at(end, -.78, -.28, .02), 'cloth', bevel=.02)
    # The way out: a square hatch in the floor with a round window in it
    m = Matrix.Translation((HATCH, 0, -.84))
    skin([square(m, half + .13, .16, -.25), square(m, half + .13, .16, .0), square(m, half + .1, .15, .02), square(m, half + .02, .14, .02), square(m, half, .13, -.01), square(m, half, .13, -.16)], 'white')
    skin([square(m, half + .06, .15, .0225), square(m, half + .04, .145, .026)], 'seal')
    lid = at(m, 0, 0, -.14)
    skin([square(lid, half, .13, 0), square(lid, half - .06, .12, .03), square(lid, .19, .185, .03)], 'white')
    porthole(at(lid, 0, 0, .03), .15, .06, strength=0), disc(at(lid, 0, 0, -.06), .14, 'dark')
    for k in range(4):
        q = lid @ Matrix.Rotation(k * math.pi / 2, 4, 'Z')
        box((.03, .24, .03), at(q, 0, .33, .04), 'white', bevel=.006), box((.06, .06, .05), at(q, .4, .4, .03), 'steel', 'metal', bevel=.01)
    rod(lid @ Vector((.3, -.18, .03)), lid @ Vector((.3, -.18, .1)), .03, 'yellow'), rod(lid @ Vector((.3, -.18, .09)), lid @ Vector((.3, .06, .09)), .014, 'yellow')
    sign(Matrix.Translation((HATCH - .72, 0, -.86)) @ Matrix.Rotation(-math.pi / 2, 4, 'Z'), 'EXIT', .24)

    def around(angle, x, out=.0):
        """A spot on the drum, `angle` up from the right wall over the ceiling, facing in"""
        a = math.radians(angle)
        d = Vector((0, -math.cos(a), math.sin(a)))
        return frame(Vector((x, 0, 0)) + d * (R - out), -d, (1, 0, 0))
    # Padded hoses
    for loop in ([(20, 3.15), (60, 3.3), (100, 3.25), (140, 3.4), (175, 3.75), (170, 4.2), (130, 4.5), (95, 4.4), (60, 4.7), (25, 5.0), (0, 5.2)],
                 [(200, 3.2), (188, 3.7), (196, 4.2), (186, 4.7), (170, 5.1), (130, 5.25), (90, 5.15), (50, 5.3)],
                 [(75, 3.2), (82, 3.7), (74, 4.1), (84, 4.6), (110, 4.95), (150, 4.9)]):
        pts = [around(a, x, .055).translation for a, x in loop]
        hose(pts, .034, (.76, .76, .73), sides=12, steps=9)
        for (a, x), p, q in list(zip(loop, pts, pts[1:]))[1::2]:
            tube(frame(p, q - p, (.2, .5, 1)), [(.037, -.035), (.041, -.035), (.041, .035), (.037, .035)], 'yellow', sides=14)
            box((.05, .09, .008), at(around(a, x, .01), .05, .0), 'yellow', bevel=.002)
    # The panel the suits hang from: power, water, oxygen (UIA)
    m = around(8, 3.95, .1)
    m = frame(m.translation, m.to_3x3() @ Vector((0, 0, 1)), (0, 0, 1))
    box((.86, .5, .1), m, (.66, .66, .64), bevel=.012)
    sign(at(m, 0, .19, .053), 'UIA', .16) if 'UIA' in atlas.SCREEN else None
    for i in range(9):
        for j in range(4):
            p = at(m, -.36 + i * .09, .1 - j * .085, .052)
            if (i + j) % 3:
                rod(p.translation, p @ Vector((0, 0, .022)), .014, 'black', sides=12), box((.006, .03, .012), at(p, 0, 0, .026), 'white', bevel=.002)
            else:
                box((.05, .03, .006), p, rnd.choice(['black', 'grey', 'yellow']), bevel=.002)
    for k in range(4):
        rod(m @ Vector((-.3 + k * .2, -.22, .05)), m @ Vector((-.3 + k * .2, -.22, .1)), .026, 'steel', 'metal', 16)
        hose([m @ Vector((-.3 + k * .2, -.22, .1)), m @ Vector((-.25 + k * .2, -.4, .16)), m @ Vector((-.05 + k * .2, -.46, .12)), m @ Vector((.12 + k * .16, -.42, .05))], .016, 'white', sides=8)
    for a, x in ((52, 3.95), (128, 3.95)):
        lamp(frame(around(a, x, .05).translation, around(a, x).to_3x3() @ Vector((0, 0, 1)), (0, 1, 0)) @ Matrix.Rotation(math.pi / 2, 4, 'Z'), .5, .09, 11)
    for a in (150, 215, 330):
        p, q = around(a, 3.4, .02), around(a, 4.0, .02)
        handrail(p.translation, q.translation, p.to_3x3() @ Vector((0, 0, 1)), 'yellow' if a != 150 else 'rail')
    # Seams, straps, tags and small fittings
    for a in range(0, 360, 30):
        if a != 270:
            hose([around(a + 9, x, .003).translation for x in (3.05, 4.2, 5.3)], .004, (.42, .43, .44), sides=4, steps=1)
    for _ in range(44):
        a, x = rnd.choice([rnd.uniform(-35, 215), rnd.uniform(-35, 215), rnd.uniform(215, 325)]), rnd.uniform(3.1, 5.3)
        if 225 < a < 315 and x > HATCH - .75:
            continue
        p = at(around(a, x, .006), 0, 0, 0) @ Matrix.Rotation(rnd.choice([0, math.pi / 2]), 4, 'Z')
        kind = rnd.random()
        if kind < .3:
            box((.05, rnd.uniform(.12, .3), .008), p, (.12, .09, .07), bevel=.002), ring(at(p, 0, .1, .02), .024, .005, 'steel', sides=14)
        elif kind < .55:
            card(at(p, 0, 0, .004), .1, .066, rnd.choice(['tag0', 'tag1', 'tag2']))
        elif kind < .8:
            box((rnd.uniform(.06, .14), rnd.uniform(.05, .1), .03), p, rnd.choice(['steel', 'grey', 'white', 'cloth']), bevel=.008)
            rod(p @ Vector((0, 0, .01)), p @ Vector((0, 0, .035)), .012, 'steel', 'metal', 8)
        else:
            box((.1, .03, .012), p, 'yellow', bevel=.003)
    for a, b in ((35, 95), (100, 160)):
        hose([around(a + (b - a) * k / 4, 5.0 + .08 * math.sin(k * 2), .03 + .02 * (k % 2)).translation for k in range(5)], .009, 'red' if a > 90 else 'rail', sides=6)
    # One more suit, waiting at the far end, and the soft dark bags for tools
    emu(frame((5.06, .1, .14), (-1, -.12, .1), (.0, .2, 1)), left=((.3, .2, .04), (.5, .12, .16), (.5, .36, .34)), right=((-.3, .2, .04), (-.48, .0, .12), (-.44, -.02, .4)), covered=False, seed=9, knees=(.24, .3), feet=(.0, .1))
    bag((.42, .38, .3), Matrix.Translation((3.5, .52, -.6)) @ Matrix.Rotation(.6, 4, 'X'), 'soot'), bag((.4, .34, .28), Matrix.Translation((3.4, -.45, -.68)) @ Matrix.Rotation(-.5, 4, 'X'), 'cloth')


def build():
    dressing_room(), yellow_wall(), suits(), tools(), crew_lock()


LOOKS = {'f': ((1.45, .1, .15), (2.2, -.38, .05)), 'a': ((.15, 0, .15), (3, 0, 0)), 'b': ((3.7, 0, .05), (6, 0, -.05)), 'c': ((4.5, .1, .2), (0, 0, 0)), 'd': ((1.0, .1, .2), (2.2, -1, .1)), 'e': ((3.75, 0, .5), (4.6, 0, -1))}
OPTIONS = {}
