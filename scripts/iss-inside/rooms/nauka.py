"""Nauka, the Russian laboratory that came last: a long square corridor of new lockers over a bright green floor.

There are few photographs of its inside. From them: cream boards, the green floor, orange looms under it. The bench, the
cabin, the toilet and the big window are aboard; where each stands along the walls is our guess.
"""
from russian import *  # noqa: F401,F403
from russian import WEB, rnd
from suits import glove

PLACE = place((0, 1.55, -23.65), (0, -1, 0), (0, 0, 1))
W = .96
X0, X1 = .74, 10.7
BALL, R = 11.85, 1.12
GREEN = (.03, .24, .09)
N = 10
STEP = (X1 - X0) / N
CREAM = (.68, .62, .48)
ORANGE = (.68, .2, .03)
CABIN, WINDOW, BENCH, TOILET = 3, 8, 4, 7       # which bay each is in; the window looks past the solar wing


def bay(k):
    return X0 + STEP * (k + .5)


def shell():
    for k in range(N):
        x = bay(k)
        for side in ('left', 'right'):
            if (side, k) in (('right', CABIN), ('left', WINDOW), ('left', BENCH), ('right', TOILET)):
                continue
            name = ('fgb', 'cabin', 'fgb', 'switches')[(k + (side == 'left') * 2) % 4]
            card(upright(side, x, 0, 0, W), STEP - .006, 2 * W, name)
        for s in (-1, 1):
            card(on('over', x, s * W / 2, 0, W), W - .006, STEP - .006, 'ivory' if (k + s) % 3 else 'ivory2')
        if k % 2 == 0:
            m = on('over', x, 0, .004, W)
            box((.3, .62, .012), m, 'white', bevel=.004), lamp(at(m, 0, 0, .014) @ Matrix.Rotation(math.pi / 2, 4, 'Z'), .54, .2, 14, (1, 1, .97), 'cream')
        if k != 5:
            m = on('deck', x, 0, 0, W)
            box((2 * W - .02, STEP - .012, .02), at(m, 0, 0, -.01), GREEN, bevel=.004)
            for px in (-.86, -.3, .3, .86):
                for py in (-.42, .42):
                    rod(m @ Vector((px, py, .0)), m @ Vector((px, py, .008)), .016, 'steel', 'metal', 12)
    for side in SIDES:
        for a, b in {'deck': ((X0 - .1, bay(5) - STEP / 2 - .02), (bay(5) + STEP / 2 + .02, X1 + .1)), 'over': ((X0 - .1, X1 + .1),),
                     'left': ((X0 - .1, bay(WINDOW) - STEP / 2), (bay(WINDOW) + STEP / 2, X1 + .1)), 'right': ((X0 - .1, bay(CABIN) - STEP / 2), (bay(CABIN) + STEP / 2, X1 + .1))}[side]:
            box((2 * W + .1, b - a, .04), on(side, (a + b) / 2, 0, -.06, W), 'dark', bevel=0)
    for sy in (-1, 1):
        for sz in (-1, 1):
            m = frame(((X0 + X1) / 2, sy * (W - .02), sz * (W - .02)), (0, -sy, -sz), (1, 0, 0))
            box((.09, X1 - X0, .03), m, CREAM if sz > 0 else GREEN, bevel=.008)


def under_the_floor():
    """A green board is off, and everything beneath is wrapped in orange"""
    x = bay(5)
    m = on('deck', x, 0, -.4, W)
    box((2 * W, STEP, .02), m, 'dark', bevel=0), card(at(m, 0, 0, .012), 1.9, STEP - .02, 'loom', turns=1)
    for s in (-1, 1):
        box((2 * W, .02, .4), at(m, 0, s * STEP / 2, .2), (.3, .3, .28), bevel=0), box((.02, STEP, .4), at(m, s * W, 0, .2), (.3, .3, .28), bevel=0)
    b = at(m, -.5, .1, .18)
    rod(b @ Vector((0, 0, -.1)), b @ Vector((0, 0, .1)), .2, 'grey', 'metal', 36), disc(at(b, 0, 0, .101), .15, 'black')
    box((.5, .4, .22), at(m, .6, -.14, .14), (.12, .12, .13), bevel=.012)
    for k in range(13):
        y = -.85 + k * .14
        hose([at(m, y, -STEP / 2, .2).translation, at(m, y + rnd.uniform(-.1, .1), -.2, .28 + rnd.uniform(-.05, .06)).translation, at(m, y + rnd.uniform(-.14, .14), .2, .24 + rnd.uniform(-.05, .08)).translation, at(m, y, STEP / 2, .2).translation], rnd.choice([.012, .02, .03]), rnd.choice([ORANGE, ORANGE, 'white', 'black', 'steel']), sides=8, steps=6)
    for s in (-1, 1):
        hose([at(m, -.9 + j * .3, s * .38 + .03 * math.sin(j * 2), .33).translation for j in range(7)], .03, ORANGE, sides=9, steps=5)
    p = lean(upright('left', x, -.38, .1, W), -8)
    box((.94, .84, .02), p, GREEN, bevel=.006)


def corners():
    # Up from Zvezda
    m = frame((.42, 0, 0), (1, 0, 0))
    n = 48
    out_ = []
    for k in range(n):
        t = 2 * math.pi * k / n
        c, s = math.cos(t), math.sin(t)
        q = 1.05 * W / max(abs(c), abs(s))
        out_.append(m @ Vector((q * c, q * s, .34)))
    around = lambda r, z: [m @ Vector((r * math.cos(2 * math.pi * k / n), r * math.sin(2 * math.pi * k / n), z)) for k in range(n)]
    skin([out_, around(.84, .16), around(.66, .04), around(.5, .0), around(.41, 0)], CREAM, smooth=True)
    roundway(m, .41, .44)
    neighbour(at(m, 0, 0, -.38), .32), card(at(m, 0, .56, .012), .36, .09, 'ЗВЕЗДА')
    # The ball at the far end, with Prichal beyond
    ways = globe((BALL, 0, 0), R, (((BALL, 0, 0), (1, 0, 0), .86),), (.62, .57, .42), start=BALL - .64)
    neighbour(at(ways[0], 0, 0, -.35), .32), card(at(ways[0], 0, .55, .03), .32, .08, 'ПРИЧАЛ')
    rim_ = math.sqrt(R * R - .62 ** 2)
    wall_ = []
    for k in range(n):
        t = 2 * math.pi * k / n
        c, s = math.cos(t), math.sin(t)
        q = (W + .01) / max(abs(c), abs(s))
        wall_.append((Vector((X1, -q * c, q * s)), Vector((BALL - .64, -rim_ * .985 * c, rim_ * .985 * s))))
    skin([[a for a, _ in wall_], [b for _, b in wall_]], (.62, .57, .42), smooth=True)

    def on_ball(x, t, out):
        r = math.sqrt(max(.04, (R - out) ** 2 - (x - BALL) ** 2))
        p = Vector((x, -r * math.cos(t), r * math.sin(t)))
        return frame(p, Vector((BALL, 0, 0)) - p, (1, 0, 0))
    looms(on_ball, ((11.5, .3, 1.3, 5), (11.5, 1.9, 2.9, 4), (12.2, -.9, .3, 3), (12.2, 2.9, 4.0, 3), (11.6, 3.6, 5.6, 5)))
    for x, t, c in ((11.8, .1, 'grey'), (11.8, 3.05, 'cream'), (11.85, 1.57, (.3, .33, .36)), (11.8, 4.4, 'cream')):
        q = on_ball(x, t, .06)
        box((.32, .26, .14), q, c, bevel=.014), card(at(q, 0, .04, .071), .16, .07, 'tag1')
    for t in (.95, 2.2):
        lamp(on_ball(11.7, t, .09) @ Matrix.Rotation(math.pi / 2, 4, 'Z'), .36, .08, 9, (1, 1, .97), 'cream')
    lid(frame((11.35, .55, -.55), (.4, -.6, .6)), .38)


def cabin():
    x, door = bay(CABIN), .38
    m = upright('right', x, 0, 0, W)
    hole = [(p.x, p.y) for p in loop_points([(-door, -.82, 0), (door, -.82, 0), (door, .82, 0), (-door, .82, 0)], .14, 6)]
    h = STEP / 2 - .003
    skin([square(m, (h, W), .02), square(m, (door, .82), .14)], CREAM)
    around = lambda g, z: [m @ Vector((p[0] * (1 + g / door), p[1] * (1 + g / .82), z)) for p in hole]
    skin([around(.035, .002), around(.03, .016), around(0, .016), around(0, -.08)], 'grey')
    back = at(m, 0, 0, -.72)
    box((1.0, 1.84, .02), back, (.46, .5, .52), bevel=0)
    for s in (-1, 1):
        box((.02, 1.84, .72), at(m, s * .5, 0, -.38), (.56, .56, .5), bevel=0), box((1.0, .02, .72), at(m, 0, s * .92, -.38), CREAM, bevel=0)
    soft([((0, -.6, 0), (0, .46, 0), .2, .24), ((0, .58, 0), (.2, .14, .1))], (.05, .16, .2), .009, .024, 31, faces=4000, tight=5)
    made[-1].data.transform(at(back, .14, -.06, .12) @ Matrix.Diagonal((1.2, 1, .46, 1)))
    soft([((0, .58, .06), (.16, .1, .05))], 'cloth', .012, .02, 5, faces=900)
    made[-1].data.transform(at(back, .14, -.06, .12))
    box((.012, 1.0, .012), at(back, .1, -.12, .238), 'yellow', bevel=.003)
    for y in (-.4, .1):
        box((.56, .035, .012), at(back, .14, y, .235), 'grey', bevel=.004)
    lamp(at(m, 0, .86, -.36) @ Matrix.Rotation(math.pi / 2, 4, 'X'), .4, .08, 5, (1, .93, .8), 'cream')
    for k, (u, v, name) in enumerate(((-.36, .5, 'frame2'), (-.36, .2, 'frame0'), (-.35, -.1, 'list1'))):
        card(at(back, u, v, .012), .17, .21, name)


def science():
    # A bench with a sealed box to work in, its gloves hanging in
    x = bay(BENCH)
    m = upright('left', x, 0, 0, W)
    card(at(m, 0, 0, 0), STEP - .006, 2 * W, 'cabin')
    b = at(m, 0, .12, .2)
    box((.86, .52, .4), b, (.66, .67, .66), bevel=.02)
    box((.72, .3, .012), at(b, 0, .08, .2), (.1, .16, .18), bevel=.006)
    for s in (-1, 1):
        ring(at(b, s * .2, -.13, .205), .085, .012, 'steel', sides=30), disc(at(b, s * .2, -.13, .206), .085, 'black')
        # A black sleeve and the glove at its end, pushed out by the air inside
        soft([((0, 0, -.01), (0, -.012, .1), .072, .056), ((0, -.012, .1), (s * -.02, -.05, .2), .054, .042)], (.05, .05, .055), .006, .014, 7 + s, faces=900)
        made[-1].data.transform(at(b, s * .2, -.13, .2))
        glove(at(b, s * .2 - s * .02, -.19, .43) @ Matrix.Rotation(math.radians(112), 4, 'X') @ Matrix.Rotation(s * .3, 4, 'Y'), 'black', (.07, .07, .075))
    box((.94, .5, .03), lean(at(m, 0, -.3, .3), -90), 'steel', 'metal', bevel=.006)
    for k in range(5):
        q = at(m, -.36 + k * .18, -.24, .3)
        rod(q @ Vector((0, -.04, 0)), q @ Vector((0, .05 + .02 * (k % 3), 0)), .03, ((.1, .3, .42), 'steel', (.6, .35, .05), 'steel', (.12, .3, .16))[k], sides=18), rod(q @ Vector((0, .05, 0)), q @ Vector((0, .08 + .02 * (k % 3), 0)), .031, 'white', sides=18)
    # The big window, and a rail to hang on by
    x = bay(WINDOW)
    m = upright('left', x, 0, 0, W)
    h = STEP / 2 - .003
    plate(m, [(-h, -W), (h, -W), (h, W), (-h, W)], [circle(0, .1, .25)], CREAM)
    porthole(at(m, 0, .1, 0), .23, .3, strength=1.0)
    q = lean(at(m, .36, .1, .16), -70, 'Y')
    tube(q, [(.001, .025), (.22, .025), (.25, .01), (.25, -.01), (.001, -.01)], 'steel', 'metal', 40, False)
    n = m.to_3x3() @ Vector((0, 0, 1))
    rung(m @ Vector((-.34, -.36, 0)), m @ Vector((.34, -.36, 0)), n), rung(m @ Vector((-.4, -.2, 0)), m @ Vector((-.4, .42, 0)), n)
    for k in range(2):
        lens(lean(at(m, -.2 + k * .34, -.64, 0), 90 * (-1) ** k, 'Z'), .24, .05)
    # The toilet, behind its folding door
    x = bay(TOILET)
    m = upright('right', x, 0, 0, W)
    card(m, STEP - .006, 2 * W, 'ivory')
    for k in range(9):
        box((.09, 1.6, .014), at(m, -.36 + k * .09, 0, .03) @ Matrix.Rotation((-1) ** k * .5, 4, 'Y'), (.44, .5, .46), bevel=.004)
    box((.9, .05, .06), at(m, 0, .84, .03), 'grey', bevel=.008), box((.9, .05, .06), at(m, 0, -.84, .03), 'grey', bevel=.008)
    # The robot arm outside is driven from here
    m = lean(upright('right', bay(5), .1, .34, W), 14, 'Y')
    laptop(lean(m, -70), 'cam1'), arm([m @ Vector((0, -.01, -.02)), m @ Vector((.04, -.09, -.14)), m @ Vector((.02, -.14, -.33))])
    monitor(upright('right', bay(5) - .1, .56, .06, W), .42, .26, 'cam2', 'grey')
    for k in range(6):
        q = upright('right', bay(5) + .28, .66 - k * .1, .02, W)
        box((.14, .07, .03), q, ((.03, .2, .42), 'grey')[k % 2], bevel=.006)


def stores():
    for side, spots in (('left', (0, 2, 3, 6, 9)), ('right', (0, 1, 4, 6, 9))):
        n = -Vector(SIDES[side][0])
        for q, k in enumerate(spots):
            x, z = bay(k), (-.2, .25, .0, .3, -.1)[q]
            a, b = ((-.24, 0), (.24, 0)) if q % 2 else ((.34, -.24), (.34, .24))
            rung(upright(side, x + a[0], z + a[1], 0, W).translation, upright(side, x + b[0], z + b[1], 0, W).translation, n)
    blue, olive, sand = (.03, .12, .45), (.14, .17, .07), (.46, .38, .24)
    for side, k, z, size, c in (('left', 1, -.6, (.56, .46, .3), 'cloth'), ('left', 2, .5, (.5, .4, .22), blue), ('left', 6, -.62, (.56, .44, .3), sand), ('left', 9, .45, (.46, .42, .22), olive), ('left', 3, -.66, (.44, .36, .24), olive),
                                ('right', 1, .52, (.5, .4, .22), sand), ('right', 2, -.6, (.6, .5, .32), 'cloth'), ('right', 8, .5, (.52, .42, .24), 'cloth'), ('right', 9, -.6, (.52, .42, .28), blue), ('right', 0, -.64, (.4, .36, .24), ORANGE)):
        cargo(lean(upright(side, bay(k), z, size[2] / 2 + .005, W), rnd.uniform(-7, 7), 'Z'), size, c, across=(-.4, .4), along=(), strap=WEB, label=False, puff=.12)
    for side, k, dx, z, name in (('left', 1, -.1, .4, 'list0'), ('right', 1, .2, -.1, 'list2'), ('left', 6, .1, .2, 'badge2'), ('right', 4, -.2, .4, 'list3'), ('right', 6, .1, .3, 'frame1'), ('left', 7, -.2, .3, 'list1'), ('left', 7, .15, .32, 'badge0'), ('right', 9, .1, .3, 'list0')):
        card(lean(upright(side, bay(k) + dx, z, .012, W), rnd.uniform(-5, 5), 'Z'), .19, .25 if name[0] in 'lf' else .19, name)
    card(upright('left', bay(0), .5, .008, W), .4, .1, 'НАУКА')
    duct([(-.1, -.2, .1), (.3, -.24, .14), (.9, -.6, .5), (1.8, -.76, .76), (4.0, -.78, .78), (6.5, -.76, .77), (9.0, -.78, .78), (10.4, -.74, .7), (11.3, -.4, .3), (12.3, -.22, .12), (13.2, -.2, .1)], .06, (.62, .62, .59), 22, clips=(3, 5, 7))
    looms(lambda u, v, out: on('over', v, u, out, W), ((.62, 1.0, 5.4, 4), (.62, 5.6, 10.4, 4)))
    tangle(18, 1.0, 10.2, ('left', 'right'), ('white', 'white', 'dark', ORANGE), W)


def build():
    shell(), under_the_floor(), corners(), cabin(), science(), stores()


LOOKS = {'a': ((.95, 0, .1), (12, 0, -.05)), 'b': ((8.2, 0, .1), (13, 0, -.1)), 'c': ((5.0, .2, .1), (4.2, -1.2, 0)), 'd': ((8.0, -.4, .1), (9.0, 1.2, .1)), 'e': ((7.0, 0, .3), (4.6, .3, -.5)), 'f': ((5.7, -.1, .25), (5.2, .8, .05))}
OPTIONS = {}
