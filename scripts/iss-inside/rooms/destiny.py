"""Destiny, the American laboratory: 24 racks round a corridor, and the best window on board in its floor.

From photographs: blue bulkheads at both ends, flags over the forward hatch, the ship's bell beside it. The window is in
the third floor bay from the front.
"""
from kit import *  # noqa: F401,F403
from kit import W, RACK, rnd

PLACE = place((0, 1.86, -2.45), (0, 0, 1))
BAYS = [1.88 + 1.055 * k for k in range(6)]
END = 9.05
WINDOW = BAYS[3]
DEEP = 2.1          # how far down the pane is


def shell():
    rows = {
        'left': ['avionics', 'express', 'express', 'robotics', 'express', 'freezer'],
        'right': ['lockers', 'express', 'avionics', 'fire', 'glovebox', 'panel'],
        'over': ['lockers', 'panel', 'avionics', 'lockers', 'express', 'lockers'],
        'deck': [('panel', (0, 0, 1, .34)), ('lockers', (0, 0, 1, .5)), ('deck', (0, .333, 1, .666)), None, ('panel', (0, .68, 1, 1)), ('deck', (0, .666, 1, 1))],
    }
    for side, names in rows.items():
        for x, name in zip(BAYS, names):
            tracks(side, x)
            if name:
                face(side, x, *(name if isinstance(name, tuple) else (name,)))
        if side == 'deck':
            backing(1.3, WINDOW - RACK / 2, [side]), backing(WINDOW + RACK / 2, 7.75, [side])
        else:
            backing(1.3, 7.75, [side])
    standoffs(1.28, 7.78, [BAYS[0], *(b for b in BAYS[1:])], [(1.5, 3.2), (5.8, 7.5)])
    m = bulkhead(1.3, 1, 'bulkhead', .5, depth=.8, word='To NOD 1')
    neighbour(at(m, 0, 0, -.79), .5)
    sign(at(m, 0, -.86, .1), 'AFT', .2)
    m = bulkhead(7.75, -1, 'bulkhead', .5, depth=.8, word='To NOD 2')
    neighbour(at(m, 0, 0, -.79), .5)
    sign(at(m, -.5, .86, .12), 'EXIT', .24)
    for k in range(8):
        card(at(m, -.84 + k * .24, 1.0, .29), .21, .136, f'flag{k}')
    return m


def window():
    """The bay in the floor that is an observatory: a well with a round pane at its foot, and a camera on its rail"""
    m = on('deck', WINDOW)
    wide, long = .5, .47
    for s in (-1, 1):
        box((2 * W - .06, RACK / 2 - long, .03), at(m, 0, s * (long + (RACK / 2 - long) / 2), -.012), 'white', bevel=.006)
        box((W - .03 - wide, 2 * long, .03), at(m, s * (wide + (W - .03 - wide) / 2), 0, -.012), 'white', bevel=.006)
        handrail(m @ Vector((s * (wide + .07), -.36, .003)), m @ Vector((s * (wide + .07), .36, .003)), (0, 0, 1))
    sign(at(m, .82, 0, .006) @ Matrix.Rotation(-math.pi / 2, 4, 'Z'), 'WINDOW', .3)
    skin([square(m, (wide, long), .06, .003), square(m, (wide, long), .06, -.05), square(m, (wide - .02, long - .02), .06, -.07), square(m, (wide - .04, long - .04), .08, -(DEEP - W) + .12), square(m, (.36, .36), .1, -(DEEP - W) + .02)], 'soot')
    pane = at(m, 0, 0, -(DEEP - W))
    n = 48
    ring_ = lambda r, z: [pane @ Vector((r * math.cos(a), r * math.sin(a), z)) for a in (2 * math.pi * k / n + math.pi / 4 for k in range(n))]  # noqa: E731
    skin([square(m, (.36, .36), .1, -(DEEP - W) + .02), square(m, (.33, .33), .3299, -(DEEP - W) + .02)], 'dark')
    skin([ring_(.33, .02), ring_(.3, .03), ring_(.285, .03), ring_(.28, .0)], 'steel', 'metal')
    skin([ring_(.28, .0), ring_(.27, -.004), ring_(.268, -.05), ring_(.258, -.052), ring_(.256, -.14)], 'dark')
    skin([ring_(.001, -.02), ring_(.27, -.02)], 'white', 'glass')
    for k in range(16):
        a = 2 * math.pi * k / 16
        rod(pane @ Vector((.31 * math.cos(a), .31 * math.sin(a), .026)), pane @ Vector((.31 * math.cos(a), .31 * math.sin(a), .036)), .009, 'steel', 'metal', 8)
    daylight(at(pane, 0, 0, -.1), .48, .48, 1.1)
    # The camera, looking down
    for s in (-1, 1):
        box((.03, .8, .05), at(m, s * .3, 0, -.42), 'steel', 'metal', bevel=.006)
    box((.64, .05, .05), at(m, 0, .26, -.4), 'steel', 'metal', bevel=.006)
    c = at(m, .06, .2, -.42) @ Matrix.Rotation(math.pi, 4, 'X') @ Matrix.Rotation(math.radians(8), 4, 'Y')
    box((.15, .11, .08), c, 'black', bevel=.016)
    rod(c @ Vector((0, 0, .03)), c @ Vector((0, 0, .2)), .042, 'black', sides=20), rod(c @ Vector((0, 0, .19)), c @ Vector((0, 0, .3)), .055, 'soot', sides=20)
    hose([c @ Vector((.07, .02, 0)), m @ Vector((.3, .3, -.25)), m @ Vector((.44, .38, -.06)), m @ Vector((.56, .34, .02)), m @ Vector((.7, .3, .01))], .007, 'cloth', sides=6)


def robotics():
    """Three screens and two hand controllers in front of their rack"""
    m = upright('left', BAYS[3], 0)
    for k, picture in enumerate(('cam1', 'map', 'cam2')):
        s = at(m, (k - 1) * .325, .52, .16) @ Matrix.Rotation(math.radians((1 - k) * 14), 4, 'Y')
        monitor(s, .29, .22, picture)
        rod(s @ Vector((0, -.05, -.04)), m @ Vector(((k - 1) * .3, .45, .0)), .018, 'steel', 'metal')
    d = lean(at(m, 0, .08, .2), -38)
    box((.8, .24, .04), d, 'grey', bevel=.01)
    card(at(d, -.17, 0, .0205), .36, .2, 'keys'), card(at(d, .22, 0, .0205), .3, .2, 'pad', group='glow')
    for s in (-1, 1):
        c = at(m, s * .34, -.18, .1)
        box((.14, .2, .16), c, 'grey', bevel=.015)
        rod(c @ Vector((0, .02, .08)), c @ Vector((0, .05, .19)), .014, 'steel', 'metal')
        if s > 0:
            soft([(c @ Vector((0, -.03, .19)), c @ Vector((0, .1, .2)), .024, .02)], 'rubber', .002, .008, faces=400)
        else:
            ball(c @ Matrix.Translation((0, .05, .2)), .032, 'rubber')
    handrail(m @ Vector((-.46, -.42, .01)), m @ Vector((.46, -.42, .01)), m.to_3x3() @ Vector((0, 0, 1)))


def flames():
    """The rack where things are burnt, standing open: its chamber among the plumbing"""
    m = upright('right', BAYS[3], 0)
    o = lambda x, y, z=0.: m @ Vector(((x - 512) / 1024 * RACK, (1024 - y) / 2048 * (2 * W - .1), z))  # noqa: E731
    outline = [(190, 350), (834, 350), (1004, 520), (1004, 1270), (834, 1440), (190, 1440), (20, 1270), (20, 520)]
    middle = (512, 895)
    grow = lambda s, z: [o(middle[0] + (x - middle[0]) * s, middle[1] + (y - middle[1]) * s, z) for x, y in outline[::-1]]  # noqa: E731
    skin([grow(1.02, .002), grow(1.02, .05), grow(.97, .06), grow(.93, .055), grow(.93, .002)], 'silver', 'metal')
    a, b = o(735, 1090, .06), o(735, 470, .06)
    rod(a, b, .15, 'silver', 'metal', 32)
    for y in (540, 720, 900, 1040):
        ring(frame(o(735, y, .06), (0, 0, 1), (1, 0, 0)), .152, .012, 'steel')
    for k in range(8):
        t = 2 * math.pi * k / 8
        ball(o(735, 470, .06) + Vector((.1 * math.cos(t), .1 * math.sin(t), .005)), .014, 'steel', 'metal', sides=8)
    for x, y, w, h, d, c in ((140, 640, .13, .17, .1, 'dark'), (290, 560, .12, .1, .13, 'gold'), (420, 700, .13, .2, .09, 'grey'), (180, 1000, .16, .15, .12, 'white'), (400, 1080, .18, .13, .1, 'dark'), (900, 640, .08, .16, .12, 'black'), (560, 1250, .15, .12, .1, 'grey'), (300, 1280, .14, .1, .1, 'gold')):
        box((w, h, d), frame(o(x, y, d / 2), m.to_3x3() @ Vector((0, 0, 1))), c, bevel=.008)
    for k in range(9):
        p = [o(rnd.uniform(90, 560), rnd.uniform(480, 1320), .1 + .04 * rnd.random()) for _ in range(4)]
        hose(p, rnd.choice([.007, .01, .013]), rnd.choice(['black', 'cloth', 'steel', 'rail']), sides=7, steps=8)
    for k in range(5):
        rod(o(620 + k * 60, 1220, .03), o(620 + k * 60, 1220, .11), .02, ('teal', 'steel', 'red', 'steel', 'teal')[k], 'metal' if k % 2 else 'paint', 14)


def gloves():
    """The glovebox: its two gauntlets, sucked outwards by the pressure"""
    m = upright('right', BAYS[4], 0)
    y = (1024 - 1150) / 2048 * (2 * W - .1)
    for s in (-1, 1):
        c = at(m, s * 212 / 1024 * RACK, y, 0)
        ring(c, .135, .018, 'steel')
        soft([(c @ Vector((0, 0, .02)), c @ Vector((s * .01, -.02, .16)), .1, .075), (c @ Vector((s * .01, -.02, .16)), c @ Vector((s * .02, -.06, .26)), .07, .045), (c @ Vector((s * .02, -.06, .26)), c @ Vector((s * .02, -.1, .33)), .048, .035),
              *((c @ Vector((s * .02 + q * .022, -.1, .32)), c @ Vector((s * .02 + q * .03, -.17, .36 - abs(q) * .01)), .013, .011) for q in (-1.5, -.5, .5, 1.5)), (c @ Vector((s * -.02, -.07, .28)), c @ Vector((s * -.075, -.1, .33)), .016, .012)],
             'cloth', .006, .012, seed=s + 2, faces=3500)
    skin([[m @ Vector((x, z, .012)) for x, z in ((-.38, .02), (.38, .02), (.38, .66), (-.38, .66))][i:i + 2] for i in (0,)] + [[m @ Vector((-.38, .66, .012)), m @ Vector((.38, .66, .012))]], 'white', 'glass')
    box((.86, .03, .05), at(m, 0, .69, .02), 'steel', 'metal', bevel=.006), box((.86, .03, .05), at(m, 0, -.02, .02), 'steel', 'metal', bevel=.006)


def bell(m):
    """The ship's bell, rung when a crew comes or goes. `m` is on the wall, y up"""
    box((.12, .17, .02), m, (.25, .12, .05), bevel=.005)
    arm_ = [m @ Vector((0, .05, .01)), m @ Vector((0, .07, .13))]
    rod(*arm_, .008, 'gold', 'metal')
    b = Matrix.Translation(m @ Vector((0, .055, .12)))
    tube(b, [(.004, 0), (.03, -.004), (.042, -.03), (.047, -.07), (.056, -.1), (.075, -.122), (.078, -.13), (.07, -.13), (.05, -.1), (.04, -.04)], (.75, .5, .16), 'metal', 32)
    ball(b @ Matrix.Translation((0, 0, -.125)), .014, 'gold', 'metal', sides=10)
    hose([b @ Vector((0, 0, -.135)), b @ Vector((.01, .01, -.19)), b @ Vector((-.01, .02, -.25))], .006, 'cloth', sides=6)


def kit_():
    for side, k, n in (('left', 0, 4), ('left', 1, 7), ('left', 2, 8), ('left', 4, 8), ('left', 5, 3), ('right', 1, 7), ('right', 2, 5), ('right', 5, 5), ('over', 1, 4), ('over', 4, 5)):
        gear(side, BAYS[k], n)
    gear('left', BAYS[3], 2, low=-.95, high=-.55)
    for side, x, z, picture, turn in (('left', BAYS[1] + .1, .25, 'page1', -14), ('left', BAYS[4] - .1, .2, 'map', 12), ('right', BAYS[2] + .05, .3, 'page2', 10), ('right', BAYS[1] - .2, .12, 'cam1', -12), ('right', BAYS[5], .22, 'page1', 8)):
        m = lean(at(upright(side, x, z, .3), 0, 0, 0), turn, 'Y')
        laptop(lean(m, -72), picture)
        arm([m @ Vector((0, -.01, -.02)), m @ Vector((.05, -.09, -.13)), m @ Vector((.02, -.14, -.29))])
    bags([(BAYS[0], 'over', .4, (.48, .4, .22), 'cloth'), (BAYS[0], 'over', -.35, (.5, .4, .22), 'blue'), (BAYS[3], 'over', .1, (.5, .42, .24), 'cloth'), (BAYS[5], 'over', -.5, (.46, .4, .22), 'cloth'), (BAYS[5] - .1, 'over', .45, (.5, .4, .2), 'cloth'),
          (BAYS[0], 'right', -.6, (.5, .42, .24), 'cloth'), (BAYS[0] + .05, 'right', .0, (.42, .36, .2), 'blue'), (BAYS[5] + .1, 'right', -.7, (.44, .3, .2), 'cloth')])
    extinguisher(upright('right', 1.42, .3, .02))
    bell(upright('right', 7.62, .5, .02))
    # Rails, notes and patches
    for side in ('left', 'right'):
        for x in (BAYS[0] + .527, BAYS[2] - .527, BAYS[4] - .527, BAYS[5] - .527):
            handrail(upright(side, x, -.55, .03).translation, upright(side, x, .35, .03).translation, -Vector(SIDES[side][0]))
    for x in (BAYS[1] + .527, BAYS[4] + .527):
        handrail((x, -.6, W - .02), (x, .6, W - .02), (0, 0, -1)), handrail((x, -.55, -W + .02), (x, .55, -W + .02), (0, 0, 1))
    for k, (side, x, z) in enumerate((('left', BAYS[0], .75), ('left', BAYS[5] + .2, .8), ('right', BAYS[5] - .15, .78), ('right', BAYS[0] + .2, .72))):
        card(upright(side, x, z, .012), .18, .18, f'badge{k}'), card(upright(side, x + .28, z - .06, .012), .19, .26, ('notes', 'notes2')[k % 2])
    duct([(8.8, -.36, .36), (8.2, -.4, .4), (7.7, -.62, .62), (7.0, -.78, .8), (5.6, -.8, .82), (4.4, -.8, .8), (3.8, -.74, .84), (3.6, -.6, .96)], .06, 'cloth', 40, clips=(2, 4))
    tangle(44, 1.35, 7.7), adrift((3.4, .15, -.2), 'food6', .4)
    # A crew member's socks and a pen, let go of
    rod((5.9, .3, .12), (6.02, .27, .17), .006, 'rail', sides=8)


def build():
    shell(), window(), robotics(), flames(), gloves(), kit_()


LOOKS = {
    'a': ((1.2, 0, .1), (6, 0, 0)), 'b': ((7.4, .1, .2), (2, 0, -.1)), 'c': ((4.0, .2, .3), (5.2, -.8, 0)), 'd': ((6.2, -.4, .3), (5.0, .8, .1)), 'e': ((WINDOW, .1, -.2), (WINDOW, 0, -2), (1, 0, 0)), 'f': ((6.2, .2, .1), (8.2, -.4, .2)),
}
OPTIONS = {'size': 2048}
