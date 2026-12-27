"""Kibo, the Japanese laboratory and the largest room of all, with its own airlock and two round windows at the far end.

From photographs: a blue bulkhead with small flags round the way in, the airlock low in the end wall with its door swung
to the side and its table run out, the arm's console near it.
"""
from kit import *  # noqa: F401,F403
from kit import W, RACK, rnd

PLACE = place((2.15, 1.86, 10.95), (1, 0, 0))
BAYS = [1.62 + 1.055 * k for k in range(8)]
STORE = 7.3         # the hatch overhead, to the store room on the roof
WALL = 10.55        # the end wall
LOCK = (0, -.33, .56)       # the airlock: across, up, radius
PANES = [(-.62, .6, .25), (.62, .6, .25)]


def shell():
    rows = {
        'left': ['cells', 'flow', 'express', 'lockers', 'freezer', 'express', 'lockers', 'console'],
        'right': ['lockers', 'express', 'freezer', 'flow', 'express', 'avionics', 'cells', 'lockers'],
        'over': ['panel', 'lockers', 'avionics', 'panel', 'lockers', None, None, 'lockers'],
        'deck': [('panel', (0, 0, 1, .34)), ('lockers', (0, 0, 1, .5)), ('deck', (0, 0, 1, .333)), ('panel', (0, .68, 1, 1)), ('lockers', (0, .5, 1, 1)), ('panel', (0, 0, 1, .34)), ('deck', (0, .333, 1, .666)), ('panel', (0, .68, 1, 1))],
    }
    for side, names in rows.items():
        for x, name in zip(BAYS, names):
            if name:
                tracks(side, x)
                face(side, x, *(name if isinstance(name, tuple) else (name,)))
        if side == 'over':
            backing(1.05, 6.36, [side]), backing(8.45, 10.7, [side])
        else:
            backing(1.05, 10.7, [side])
    # The last stretch, before the airlock
    for side, part in (('left', (0, .345, 1, .68)), ('right', (0, .68, 1, 1)), ('deck', (0, 0, 1, .34)), ('over', (0, .68, 1, 1))):
        card(on(side, 10.02), 2 * W - .1, .94, 'panel', part, 1 if side in ('left', 'right') else 0)
    plates = (6.38, 8.46)
    m = doorway('over', STORE, .62, 1.0, plates, 'To JLP')
    neighbour(at(m, 0, 0, -.99), .5)
    standoffs(1.05, 10.5, [BAYS[0], BAYS[1], BAYS[2], BAYS[3], BAYS[4], BAYS[5] + .1, BAYS[7] - .1, 9.95], [(1.3, 3.1), (4.3, 6.2), (7.2, 9.2)])
    m = bulkhead(1.07, 1, 'bulkhead', .4, depth=.67, word='To NOD 2')
    neighbour(at(m, 0, 0, -.66), .5)
    sign(at(m, .56, .86, .14), 'EXIT', .22)
    for k in range(8):
        card(at(m, -.84 + k * .24, 1.0, .29), .21, .136, f'flag{k}')


def end_wall():
    m = frame((WALL, 0, 0), (-1, 0, 0))
    h = .98
    skin([square(m, W + .06, .02, .22), square(m, h, .06, 0)], 'white')
    outline = [tuple((m.inverted() @ p).xy) for p in square(m, h, .06, 0)]
    holes = [circle(*LOCK), *(circle(*p) for p in PANES)]
    plate(m, outline, holes, 'white')
    for x, y, r in PANES:
        porthole(at(m, x, y), r, .3, strength=.5)
        # The cover, swung aside
        c = at(m, x * 1.0, y, .03) @ Matrix.Translation((math.copysign(r + .06, x), 0, 0)) @ Matrix.Rotation(-math.copysign(math.radians(80), x), 4, 'Y') @ Matrix.Translation((math.copysign(r, x), 0, 0))
        tube(c, [(.001, .02), (r * .8, .02), (r, .012), (r, -.012), (r * .8, -.02), (.001, -.02)], 'silver', 'metal', 36, smooth=False)
    # The airlock: its ring, the dark chamber behind, and the outer door
    a = at(m, LOCK[0], LOCK[1])
    r = LOCK[2]
    tube(a, [(r + .16, .0), (r + .16, .07), (r + .13, .1), (r + .02, .1), (r, .08), (r, -.02)], 'white', sides=56, smooth=False)
    tube(a, [(r + .005, .082), (r - .01, .085), (r - .012, .06)], 'seal', sides=56)
    for k in range(20):
        t = 2 * math.pi * k / 20
        d = Vector(((r + .085) * math.cos(t), (r + .085) * math.sin(t), .1))
        box((.05, .07, .02), a @ Matrix.Translation(d) @ Matrix.Rotation(t, 4, 'Z'), 'yellow' if k % 5 == 0 else 'steel', 'paint' if k % 5 == 0 else 'metal', bevel=.004)
    tube(a, [(r, -.02), (r + .06, -.06), (r + .06, -1.5), (r - .05, -1.55), (.001, -1.55)], (.2, .2, .19), sides=40, smooth=False)
    for k in range(5):
        tube(a, [(r + .06, -.2 - .28 * k), (r + .02, -.2 - .28 * k), (r + .02, -.24 - .28 * k), (r + .06, -.24 - .28 * k)], 'grey', sides=40, smooth=False)
    door_ = at(a, 0, 0, -1.5)
    ring(door_, .34, .03, 'steel'), tube(door_, [(.001, .02), (.1, .02), (.12, 0)], 'steel', 'metal', 24)
    for k in range(6):
        t = math.pi * k / 3
        rod(door_ @ Vector((.12 * math.cos(t), .12 * math.sin(t), .01)), door_ @ Vector((.5 * math.cos(t), .5 * math.sin(t), .01)), .016, 'steel', 'metal')
    light(at(a, 0, .4, -.6) @ Matrix.Rotation(math.pi / 2, 4, 'X'), .3, .1, 1.6, (.8, .9, 1))
    # The inner door on its hinge, a small window in its middle
    hinge = at(a, r + .14, 0, .12) @ Matrix.Rotation(math.radians(-104), 4, 'Y') @ Matrix.Translation((-r - .04, 0, 0))
    tube(hinge, [(r + .03, -.05), (r + .03, 0), (r - .02, .03), (r - .1, .035), (r - .13, .015), (.16, .05), (.14, .06), (.1, .06), (.1, .04)], 'silver', 'metal', 48, smooth=False)
    tube(hinge, [(r + .03, -.05), (r - .02, -.06), (.12, -.09), (.1, -.09), (.1, .04)], 'white', sides=48, smooth=False)
    disc(at(hinge, 0, 0, .0), .1, (.1, .14, .2))
    for k in range(6):
        t = math.pi * k / 3 + .3
        box((r - .3, .05, .035), hinge @ Matrix.Rotation(t, 4, 'Z') @ Matrix.Translation(((r - .3) / 2 + .18, 0, .03)), 'grey', 'metal', bevel=.008)
    box((.14, .1, .08), at(a, r + .14, 0, .1), 'steel', 'metal', bevel=.012)
    # The table that slides out through it, with small satellites waiting in their launcher
    t = at(a, 0, -.18, .02)
    for s in (-1, 1):
        box((.05, .06, 2.2), at(t, s * .26, -.02, -.25), 'silver', 'metal', bevel=.008)
        for k in range(12):
            disc(at(t, s * .26, .011, -1.2 + k * .17) @ Matrix.Rotation(-math.pi / 2, 4, 'X'), .011, 'black', sides=10)
    box((.6, .03, .85), at(t, 0, .02, .4), 'silver', 'metal', bevel=.006)
    box((.46, .3, .62), at(t, 0, .19, .4), 'gold', bevel=.012)
    for i in range(2):
        for j in range(2):
            q = at(t, (i - .5) * .21, .13 + j * .13, .712)
            box((.18, .11, .02), q, 'dark', bevel=.004)
            for k in range(3):
                box((.05, .09, .004), at(q, (k - 1) * .056, 0, .011), (.03, .05, .18), bevel=0)
    for s in (-1, 1):
        rod(t @ Vector((s * .26, .02, .82)), t @ Vector((s * .26, .22, .82)), .012, 'yellow'), rod(t @ Vector((s * .26, .22, .82)), t @ Vector((s * .26, .22, .6)), .012, 'yellow')
    card(at(a, -.86, .34, .012), .22, .06, 'EXIT')


def console_():
    m = upright('left', BAYS[7], 0)
    for k, picture in enumerate(('cam1', 'cam2')):
        monitor(lean(at(m, (k - .5) * .5, .62, .05), 3), .44, .33, picture)
    d = lean(at(m, 0, .02, .16), -32)
    box((.86, .3, .04), d, 'grey', bevel=.01)
    card(at(d, -.18, .0, .0205), .4, .22, 'keys'), card(at(d, .25, .0, .0205), .28, .22, 'pad', group='glow')
    for s in (-1, 1):
        c = at(m, s * .32, -.3, .1)
        box((.15, .16, .18), c, 'white', bevel=.015)
        rod(c @ Vector((0, 0, .09)), c @ Vector((0, .02, .2)), .013, 'steel', 'metal'), ball(c @ Matrix.Translation((0, .02, .22)), .032, 'rubber')


def kit_():
    for side, k, n in (('left', 0, 4), ('left', 1, 6), ('left', 2, 8), ('left', 4, 3), ('left', 5, 7), ('right', 1, 8), ('right', 2, 3), ('right', 3, 6), ('right', 4, 7), ('right', 5, 6), ('right', 6, 4), ('over', 2, 3)):
        gear(side, BAYS[k], n)
    for side, x, z, picture, turn, c in (('left', BAYS[2], .2, 'page1', -14, 'black'), ('left', BAYS[5] - .1, .24, 'map', 12, 'black'), ('right', BAYS[3] + .05, .3, 'page2', 10, 'grey'), ('right', BAYS[1] - .2, .12, 'map', -12, 'black'), ('right', BAYS[5], .22, 'page1', 8, 'black'), ('left', BAYS[0] + .2, .1, 'page2', 12, 'black'), ('right', BAYS[7] + .2, .3, 'cam1', -14, 'black')):
        m = lean(upright(side, x, z, .32), turn, 'Y')
        laptop(lean(m, -72), picture, c)
        arm([m @ Vector((0, -.01, -.02)), m @ Vector((.05, -.09, -.14)), m @ Vector((.02, -.14, -.31))])
    bags([(BAYS[3], 'left', -.62, (.52, .44, .26), 'cloth'), (BAYS[3] - .03, 'left', .0, (.5, .42, .24), 'cloth'), (BAYS[3] + .02, 'left', .6, (.5, .4, .24), 'blue'), (BAYS[6], 'left', -.6, (.5, .44, .24), 'cloth'), (BAYS[6], 'left', .1, (.5, .4, .24), 'cloth'),
          (BAYS[0], 'right', -.6, (.5, .42, .24), 'blue'), (BAYS[0], 'right', .1, (.46, .4, .22), 'cloth'), (BAYS[7], 'right', -.5, (.5, .42, .24), 'cloth'),
          (BAYS[1], 'over', .4, (.5, .42, .22), 'cloth'), (BAYS[1], 'over', -.4, (.5, .42, .22), 'cloth'), (BAYS[4], 'over', .1, (.52, .44, .24), 'cloth'), (BAYS[7], 'over', .45, (.5, .42, .22), 'cloth'), (BAYS[7], 'over', -.4, (.5, .42, .22), 'cloth')])
    pockets(upright('left', BAYS[6] + .05, .66, .01), .7, .42)
    extinguisher(upright('right', 6.92, .35, .03))
    for x in [b + .527 for b in BAYS[:7]]:
        for side in ('left', 'right'):
            if (x > 5) != (side == 'left') or x < 3:
                handrail(upright(side, x, -.5, .03).translation, upright(side, x, .4, .03).translation, -Vector(SIDES[side][0]))
    for x in (BAYS[1] + .527, BAYS[3] + .527, BAYS[5] + .4, BAYS[7] + .3):
        handrail((x, -.6, -W + .02), (x, .6, -W + .02), (0, 0, 1))
    for x in (BAYS[2] + .527, BAYS[3] + .527):
        handrail((x, -.6, W - .02), (x, .6, W - .02), (0, 0, -1))
    for k, (side, x, z) in enumerate((('right', BAYS[0] + .1, .8), ('left', BAYS[4] - .1, .84), ('right', BAYS[7] + .1, .78), ('left', BAYS[3] - .3, .86))):
        card(upright(side, x, z, .012), .16, .16, f'badge{k}'), card(upright(side, x + .26, z - .05, .012), .19, .26, ('notes', 'notes2')[k % 2])
    duct([(0, .36, .36), (.6, .4, .4), (1.1, .56, .6), (2.0, .74, .84), (4, .76, .86), (6, .76, .84), (6.9, .6, .82), (7.2, .3, .95), (7.25, .3, 2.0)], .06, 'cloth', 40, clips=(2, 4, 5))
    tangle(56, 1.2, 10.2, ('left', 'right', 'left', 'right', 'over'), clear=[('over', 6.3, 8.4)])
    adrift((3.9, -.25, -.3), 'food1', .3), adrift((8.7, .3, .25), 'food9', -.5)


def build():
    shell(), end_wall(), console_(), kit_()


LOOKS = {'a': ((1.2, 0, .1), (8, 0, 0)), 'b': ((8.4, -.2, .2), (10.6, .1, -.05)), 'c': ((6.0, .1, .1), (0, 0, 0)), 'd': ((8.6, -.5, .2), (9.0, 1.0, .1))}
OPTIONS = {'size': 2048}
