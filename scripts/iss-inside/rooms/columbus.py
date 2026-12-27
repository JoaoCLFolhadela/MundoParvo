"""Columbus, the European laboratory: ten racks, a garden under pink light, and more cables than anywhere.

From photographs: a bare metal cone round the way in, a ceiling of pale padded cloth, a wall of bags at the far end,
Veggie with its lettuces.
"""
from kit import *  # noqa: F401,F403
from kit import W, RACK, rnd

PLACE = place((-2.15, 1.86, 10.95), (-1, 0, 0))
BAYS = [1.62 + 1.055 * k for k in range(4)]
END = 5.32
GARDEN = BAYS[1]


def shell():
    rows = {'left': ['lockers', 'express', 'drawers', 'avionics'], 'right': ['biolab', 'fluids', 'body', 'lockers'], 'deck': [('panel', (0, 0, 1, .34)), ('lockers', (0, 0, 1, .5)), ('panel', (0, .68, 1, 1)), ('deck', (0, 0, 1, .333))]}
    for side, names in rows.items():
        for x, name in zip(BAYS, names):
            tracks(side, x)
            face(side, x, *(name if isinstance(name, tuple) else (name,)))
        backing(1.05, 6.6, [side])
    # Overhead, padded cloth between the lamps
    for x in BAYS:
        quilt(on('over', x, 0, .01), 2 * W - .2, RACK, 'cloth', .2, .02)
        tracks('over', x)
        for _ in range(6):
            card(on('over', x + rnd.uniform(-.4, .4), rnd.uniform(-.7, .7), .032), .07, .05, 'bits', (.0, .87, .06, .885))
    backing(1.05, 6.6, ['over'])
    standoffs(1.05, 5.6, BAYS, [(1.3, 2.5), (3.4, 5.2)])
    m = bulkhead(1.07, 1, 'steel', .45, depth=.62, word='To NOD 2', lip='grey', plates=False, group='metal')
    neighbour(at(m, 0, 0, -.61), .5)
    sign(at(m, .5, .86, .15), 'EXIT', .22), sign(at(m, .82, .3, .1) @ Matrix.Rotation(-.5, 4, 'Y'), 'FWD', .16)


def far_end():
    """No way on: a wall hung with bags, screens and flags"""
    m = frame((6.35, 0, 0), (-1, 0, 0))
    skin([square(m, W + .06, .02, .75), square(m, .98, .1, .05), square(m, .9, .1, 0), square(m, .3, .1, 0)], 'cloth')
    skin([square(m, .3, .1, 0), [m @ Vector((0, 0, 0))] * 28], 'cloth')
    quilt(at(m, 0, 0, .004), 1.7, 1.7, 'cloth', .28, .02)
    for x, y, size, c in ((-.6, -.62, (.6, .42, .3), 'cloth'), (.02, -.66, (.56, .4, .32), 'cloth'), (.62, -.6, (.54, .44, .3), 'blue'), (-.62, -.16, (.52, .4, .28), 'blue'), (.58, -.14, (.5, .4, .26), 'cloth'), (.0, -.24, (.5, .36, .24), 'cloth'), (-.6, .3, (.5, .4, .22), 'cloth'), (.62, .32, (.46, .4, .22), 'grey')):
        bag(size, lean(at(m, x, y, size[2] / 2 + .02), rnd.uniform(-7, 7), 'Z'), c)
    for s in (-1, 1):
        q = at(m, s * .17, .36, .12)
        monitor(q, .28, .2, ('cam1', 'page2')[s > 0])
    for k, name in enumerate(('flag4', 'flag3', 'flag2', 'flag5')):
        card(at(m, -.54 + k * .36, .74, .03), .3, .195, name)
    handrail(m @ Vector((-.7, .06, .3)), m @ Vector((.7, .06, .3)), (-1, 0, 0))
    extinguisher(frame((5.6, -W + .02, .2), (0, 1, 0)))


def garden():
    """Veggie: a shelf of lettuces that grow towards the lamp, because here nothing else is up"""
    m = upright('left', GARDEN, .28)
    w, h, deep = .5, .42, .32
    lit = (1, .13, .62)
    box((w + .06, .04, deep + .04), at(m, 0, h / 2 + .02, deep / 2), 'grey', bevel=.008)
    card(at(m, 0, h / 2 - .001, deep / 2) @ Matrix.Rotation(math.pi / 2, 4, 'X'), w - .02, deep - .02, 'leds0', group='glow')
    box((w + .06, .03, deep + .04), at(m, 0, -h / 2 - .015, deep / 2), 'white', bevel=.008)
    for s in (-1, 1):
        box((.02, h, .02), at(m, s * (w / 2 + .01), 0, deep), 'steel', 'metal', bevel=.004)
        skin([[m @ Vector((s * (w / 2 + .012), -h / 2, z)) for z in (0, deep)], [m @ Vector((s * (w / 2 + .012), h / 2, z)) for z in (0, deep)]], 'white', 'glass')
    box((w, h, .01), at(m, 0, 0, .004), 'silver', bevel=0)
    light(at(m, 0, h / 2 - .02, deep / 2) @ Matrix.Rotation(math.pi / 2, 4, 'X'), w * .9, deep * .8, 5.5, lit)
    light(at(m, 0, 0, deep + .01), w, h * .8, 3, lit)
    for i in range(4):
        for j in range(2):
            p = at(m, (i - 1.5) * .118, -h / 2 + .03, .08 + j * .15) @ Matrix.Rotation(-math.pi / 2, 4, 'X')
            box((.1, .12, .035), p, 'cloth', bevel=.015)
            leaves(at(p, 0, 0, .015), 9, rnd.uniform(.075, .105), 'leaf' if (i + j) % 3 else (.32, .05, .1))
    # Some have been picked
    leaves(Matrix.Translation((GARDEN + .25, .55, .02)) @ Matrix.Rotation(1.2, 4, 'X'), 4, .06)


def kit_():
    for side, k, n in (('left', 0, 4), ('left', 2, 8), ('left', 3, 7), ('right', 0, 5), ('right', 1, 6), ('right', 2, 8), ('right', 3, 6)):
        gear(side, BAYS[k], n)
    gear('left', GARDEN, 4, low=-.9, high=-.1)
    for side, x, z, picture, turn in (('right', BAYS[1], .2, 'page2', 14), ('right', BAYS[3] - .1, .16, 'map', -10), ('left', BAYS[2] + .1, .22, 'page1', 12), ('right', BAYS[0] + .1, .45, 'cam2', -14), ('left', BAYS[3] + .2, -.1, 'page2', 10)):
        m = lean(upright(side, x, z, .34), turn, 'Y')
        laptop(lean(m, -72), picture, 'black' if turn > 0 else 'grey')
        arm([m @ Vector((0, -.01, -.02)), m @ Vector((.05, -.09, -.15)), m @ Vector((.02, -.14, -.33))])
    # Bundles of white cable from rack to rack: this room's hallmark
    for k in range(9):
        side = 'right' if k % 3 else 'left'
        x0, z0 = rnd.uniform(1.4, 4.4), rnd.uniform(-.3, .8)
        pts = [upright(side, x0 + t * .28 + rnd.uniform(-.08, .08), z0 - .12 * t + rnd.uniform(-.18, .18), rnd.uniform(.05, .22)).translation for t in range(5)]
        for q in range(2):
            hose([p + Vector((rnd.uniform(-.02, .02), rnd.uniform(-.015, .015), rnd.uniform(-.03, .03))) for p in pts], rnd.choice([.008, .011, .014]), 'cloth', sides=7, steps=8)
    tangle(26, 1.2, 5.3, ('left', 'right'), clear=[('left', GARDEN - .3, GARDEN + .3)])
    bags([(BAYS[3], 'deck', -.55, (.5, .42, .24), 'blue'), (BAYS[0] + .05, 'left', -.68, (.46, .4, .22), 'cloth')])
    for x in (BAYS[0] + .527, BAYS[2] - .527, BAYS[3] - .527):
        for side in ('left', 'right'):
            handrail(upright(side, x, -.5, .03).translation, upright(side, x, .4, .03).translation, -Vector(SIDES[side][0]))
    for x in (BAYS[1], BAYS[3]):
        handrail((x - .5, 0, W - .03), (x + .5, 0, W - .03), (0, 0, -1)), handrail((x + .53, -.55, -W + .02), (x + .53, .55, -W + .02), (0, 0, 1))
    card(upright('right', BAYS[2] + .2, .82, .012), .19, .26, 'notes'), card(upright('left', BAYS[0], .8, .012), .17, .17, 'badge0'), card(upright('left', BAYS[0] + .3, .78, .012), .19, .26, 'notes2')
    adrift((2.4, .2, -.3), 'food3', -.3)


def build():
    shell(), far_end(), garden(), kit_()


LOOKS = {'a': ((.9, 0, .1), (6, 0, 0)), 'b': ((5.1, 0, .2), (0, 0, 0)), 'c': ((2.5, -.3, .25), (2.8, 1.1, .2))}
OPTIONS = {}
