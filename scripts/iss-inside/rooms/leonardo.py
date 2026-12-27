"""Leonardo, the attic: a bare metal barrel once flown up and down in the Shuttle, stacked with white bags.

From photographs: an unlined vault of aluminium with its ribs, grey frames down both sides, bags in webbing, lamps in
the lower corners, a silver duct arching over the way in, copper foil in its corners, and a corner hung with blue cloth
where the crew wash.
"""
from kit import *  # noqa: F401,F403
from kit import W, RACK, rnd

PLACE = place((6.64, 1.86, -2.35), (0, 0, 1))
BAYS = [1.35 + 1.055 * k for k in range(4)]
R = 2.02
END = 5.75
ALU = (.4, .41, .42)


def vault(x, angle, out=0.):
    """A spot on the barrel, `angle` round from the right wall over the top, facing in"""
    a = math.radians(angle)
    d = Vector((0, -math.cos(a), math.sin(a)))
    return frame(Vector((x, 0, 0)) + d * (R - out), -d, (1, 0, 0))


def barrel():
    xs = np.linspace(.55, END, 14)
    loops = [[vault(x, a).translation for a in range(8, 173, 6)] for x in xs]
    cloth(loops, ALU, group='metal')
    for x in (.62, *(b + .527 for b in BAYS), END):
        hose([vault(x, a, .02).translation for a in range(8, 173, 12)], .028, (.5, .51, .5), sides=6, steps=3)
    for a in range(20, 161, 20):
        rod(vault(.6, a, .012).translation, vault(END, a, .012).translation, .012, (.52, .47, .3), sides=6)
    for _ in range(60):
        card(at(vault(rnd.uniform(.8, 5.5), rnd.uniform(30, 150), .012), 0, 0, 0), .035, .035, 'stall', (.4, .6, .5, .7))
    # A beam full of holes at the far end, and the end itself, a shallow dome
    end = frame((END, 0, 0), (-1, 0, 0))
    tube(end, [(R, 0), (R * .96, -.03), (R * .7, -.16), (.62, -.22), (.6, -.2), (.55, -.2), (.54, -.24), (.01, -.25)], ALU, 'metal', 56)
    ring(at(end, 0, 0, -.19), .6, .02, 'steel')
    for k in range(24):
        t = math.pi * k / 12
        rod(end @ Vector((.66 * math.cos(t), .66 * math.sin(t), -.21)), end @ Vector((.66 * math.cos(t), .66 * math.sin(t), -.19)), .016, 'steel', 'metal', 8)
    for a in range(24, 157, 6):
        p = vault(END - .16, a, .12)
        p = frame(p.translation, (-1, 0, 0), p.to_3x3() @ Vector((0, 0, 1)))
        box((.215, .15, .02), p, (.36, .35, .3), bevel=.003), disc(at(p, 0, 0, .0105), .04, 'black', sides=16)


def way_in():
    """The wall one comes in by, seen on the way back"""
    m = frame((.5, 0, 0), (1, 0, 0))
    hole = .6
    # Flat round the hatch, then sloping out to the barrel, each corner straight away from the middle
    flat = [m.inverted() @ p for p in square(m, hole + .22, .28, 0, 12)]
    inner = [a.lerp(b, k / steps) for a, b in zip(flat, flat[1:] + flat[:1]) for steps in (max(1, round((b - a).length / .1)),) for k in range(steps)]
    slope = [[m @ p.lerp(Vector((p.x, p.y, 0)).normalized() * R + Vector((0, 0, .1)), t) for p in inner] for t in (1, .75, .5, .25, 0)]
    skin(slope, ALU, 'metal', smooth=True), skin([square(m, hole + .22, .28, 0, 12), square(m, hole, .2, 0, 12)], ALU, 'metal')
    rim(m, hole + .012, .5, 'grey')
    neighbour(at(m, 0, 0, -.48), .5)
    for k in range(28):
        t = 2 * math.pi * k / 28
        d = Vector((math.cos(t), math.sin(t), 0)) * (hole + .07) / max(abs(math.cos(t)), abs(math.sin(t))) ** .72
        rod(m @ d, m @ (d + Vector((0, 0, .02))), .016, 'steel', 'metal', 8)
    sign(at(m, .02, .86, .035), 'EXIT', .3)
    porthole(at(m, 0, 1.36, .05), .12, .05, strength=0), disc(at(m, 0, 1.36, .0), .115, 'dark')
    rod(m @ Vector((.42, .84, .02)), m @ Vector((.42, .84, .09)), .04, 'dark'), box((.16, .03, .02), at(m, .42, .84, .1), 'dark', bevel=.006)
    # The silver duct, arched over the hatch
    hose([m @ Vector((x, y, .3)) for x, y in ((-1.25, .92), (-.85, 1.06), (-.4, 1.14), (0, 1.16), (.4, 1.14), (.85, 1.06), (1.25, .92))], .1, (.62, .63, .63), sides=22, steps=9)
    for x, y in ((-.62, 1.1), (.0, 1.16), (.62, 1.1)):
        tube(frame(m @ Vector((x, y, .3)), m.to_3x3() @ Vector((1, -.16 * x, 0)), (0, 0, 1)), [(.1, -.03), (.108, -.03), (.108, .03), (.1, .03)], 'steel', 'metal', 26, False)
    # Copper foil, crumpled into the corners
    for sx in (-1, 1):
        for sy in (-1, 1):
            rows = []
            for i in range(17):
                row = []
                for j in range(17):
                    a, b, seed = i / 16, j / 16, sx * 3 + sy
                    edge = min(1, 6 * min(a, b, 1 - a, 1 - b))
                    ragged = noise.noise(Vector((a * 4, b * 4, seed + 9))) * .05
                    lift = .05 + .1 * abs(noise.noise(Vector((a * 3, b * 3, seed)))) + .06 * abs(noise.noise(Vector((a * 9, b * 9, seed))))
                    row.append(m @ Vector((sx * (.74 + a * .42 + ragged), sy * (.74 + b * .42 - ragged), .02 + .1 * (a + b) / 2 + lift * (.15 + .85 * edge))))
                rows.append(row)
            cloth(rows, (.5, .16, .035), group='metal')
    lamp(frame((.72, 1.1, 1.18), (.3, -1, -.9), (0, 0, 1)) @ Matrix.Rotation(math.pi / 2, 4, 'Z'), .5, .1, 10)


def frames():
    """The two sides: grey racks without their fronts"""
    for side in ('left', 'right'):
        for k, x in enumerate(BAYS):
            for s in (-1, 1):
                m = upright(side, x + s * .5, 0, -.02)
                box((.05, 2 * W + .1, .08), m, (.33, .345, .36), bevel=.006)
                for q in range(14):
                    disc(at(m, 0, -.98 + q * .15, .0405), .012, 'black', sides=8)
            for z in (-W - .02, 0, W + .02):
                box((RACK, .05, .06), upright(side, x, z, -.02), (.36, .37, .38), bevel=.006)
            for z in (-.5, .5):
                box((RACK + .04, 1.08, .02), upright(side, x, z, -.55), (.25, .26, .27), bevel=0)
            box((RACK + .04, .02, .55), upright(side, x, W + .05, -.28), (.42, .43, .43), bevel=0)
            for s in (-1, 1):
                box((.015, 2 * W + .1, .54), upright(side, x + s * .515, 0, -.28), (.3, .31, .32), bevel=0)
        # The gap between the racks and the barrel
        box((5.2, .02, 1.05), upright(side, 3.1, W + .075, -.5), (.4, .41, .41), bevel=0)
        handrail(upright(side, .82, -.75, .0).translation, upright(side, .82, .55, .0).translation, -Vector(SIDES[side][0]))


def stowage():
    white, cream = (.76, .75, .7), (.68, .64, .55)
    # Left and right: (bay, height, size, how far out)
    for side, k, z, w, h, d in (('left', 0, -.55, .94, .92, .7), ('left', 0, .5, .94, .94, .62), ('left', 1, .52, .94, .9, .86), ('left', 1, -.5, .94, .5, .66), ('left', 3, -.56, .94, .9, .75), ('left', 3, .5, .94, .92, .8),
                                ('right', 1, -.54, .94, .94, .7), ('right', 1, .5, .94, .9, .82), ('right', 2, .54, .94, .86, .7), ('right', 2, -.3, .94, .55, .62), ('right', 2, -.8, .94, .4, .7)):
        m = upright(side, BAYS[k], z, -.5 + d / 2)
        cargo(lean(m, rnd.uniform(-1.5, 1.5), 'Z'), (w, h, d), white if (k + (z > 0)) % 3 else cream, across=(-.62, 0, .62) if h > .6 else (-.5, .5), along=(-.4, .4) if h > .6 else (0,))
        # A bungee or two over each, hooked to the frames
        front = d - .5 + .03
        for v in (-.24, .22) if h > .6 else (.02,):
            tilt = rnd.uniform(-.05, .05)
            hose([upright(side, BAYS[k] + u, z + v * h + tilt * u, out).translation for u, out in ((-.5, .03), (-.475, front * .7), (-.4, front), (-.15, front + .012), (.15, front + .012), (.4, front), (.475, front * .7), (.5, .03))], .0065, 'black', sides=6, steps=4)
    # Two bays of small lockers
    x = BAYS[2]
    face('left', x, 'lockers'), gear('left', x, 3, low=-.6, high=.7)
    face('right', BAYS[0], 'lockers', (0, 0, 1, 1)), gear('right', BAYS[0], 3, low=-.5, high=.7)
    bag((.4, .5, .26), lean(upright('right', BAYS[0] - .05, .15, .14), 8, 'Z'), 'cloth')
    # The bit of a wash room: a blue curtain, towels, a hose with warm water
    x = BAYS[3]
    rows = []
    for i in range(41):
        t = i / 40
        rows.append([upright('right', x - .5 + t, z, .06 + .035 * math.sin(t * 34) * (1.1 - (z + 1) * .3)).translation for z in np.linspace(-1.0, .92, 9)])
    cloth(rows, (.03, .075, .3))
    rod(upright('right', x - .52, .95, .07).translation, upright('right', x + .52, .95, .07).translation, .012, 'steel', 'metal')
    for k, c in enumerate(((.7, .68, .6), (.12, .3, .36), (.6, .2, .12))):
        q = upright('right', x - .32 + k * .3, .52, .14)
        cloth([[q @ Vector((-.1 + i * .05, -.2 + j * .1, .012 * math.sin(i * 1.9 + j))) for j in range(5)] for i in range(5)], c)
        box((.03, .02, .02), at(q, 0, .2, .01), 'steel', 'metal', bevel=.004)
    # Overhead bags at the far end, hung across
    for y, w, h, z in ((-.52, .86, .52, 1.12), (.46, .96, .56, 1.1)):
        cargo(frame((5.1, y, z), (-1, 0, .08)), (w, h, .5), white, across=(-.6, 0, .6), along=(0,))
    for y, z, w, h, d, c in ((-.6, -.72, .8, .5, .4, cream), (.3, -.74, .84, .5, .46, white), (.62, -.24, .62, .44, .4, white), (-.62, -.22, .6, .42, .36, (.04, .1, .34)), (.5, .24, .6, .42, .3, cream)):
        cargo(lean(frame((5.42 - d / 2, y, z), (-1, 0, 0)), rnd.uniform(-4, 4), 'Z'), (w, h, d), c)
    # Lids in the floor, then a well with a quilt and bags in it
    for x in (BAYS[0], BAYS[2], BAYS[3]):
        for q in range(4):
            y = -.78 + q * .52
            m = on('deck', x, y, -.012)
            box((.5, RACK - .02, .02), m, (.66, .66, .63), bevel=.004)
            for s in (-1, 1):
                box((.1, .03, .012), at(m, 0, s * .42, .012), 'dark', bevel=.004)
            for px in (-.21, .21):
                for py in (-.46, 0, .46):
                    rod(m @ Vector((px, py, .009)), m @ Vector((px, py, .015)), .01, 'steel', 'metal', 8)
        tracks('deck', x)
    x = BAYS[1]
    box((2.2, RACK + .1, .02), on('deck', x, 0, -.32), (.3, .31, .32), bevel=0)
    for s in (-1, 1):
        box((2.2, .02, .34), on('deck', x + s * .54, 0, -.16), (.36, .37, .38), bevel=0)
    quilt(lean(on('deck', x, -.5, -.05), 4, 'Y'), 1.0, .9, 'white', .09, .02)
    cargo(on('deck', x, .3, -.13), (.5, .92, .32), white, across=(-.5, .5), along=(-.5, .5)), cargo(on('deck', x, .78, -.14), (.42, .9, .3), cream, across=(0,), along=(-.5, .5))
    for q in range(5):
        hose([on('deck', x - .5, -.9 + q * .42, .02).translation, on('deck', x, -.8 + q * .42, .035).translation, on('deck', x + .5, -.95 + q * .44, .02).translation], .006, 'black', sides=5, steps=5)
    handrail(on('deck', x - .53, -.45, .0).translation, on('deck', x - .53, .45, .0).translation, (0, 0, 1))
    # Two bags strapped overhead
    cargo(Matrix.Translation((3.9, .28, 1.83)) @ Matrix.Rotation(.3, 4, 'Z') @ Matrix.Rotation(math.pi, 4, 'X'), (.6, .44, .34), cream)
    cargo(Matrix.Translation((2.3, -.2, 1.82)) @ Matrix.Rotation(-.12, 4, 'Z') @ Matrix.Rotation(math.pi, 4, 'X'), (.8, .5, .36), white)


def lamps():
    for side in (-1, 1):
        for x in (1.88, 3.99):
            n = Vector((0, -side, .75)).normalized()
            lamp(frame((x, side * .97, -.95), n, Vector((1, 0, 0)).cross(n)), .66, .1, 14)
        lamp(frame((3.0, side * 1.25, 1.36), (0, -side, -.55), (1, 0, 0)) @ Matrix.Rotation(math.pi / 2, 4, 'Z'), .66, .1, 14)
        rod((.7, side * 1.02, -1.03), (5.3, side * 1.02, -1.03), .03, 'steel', 'metal')
    m = lean(upright('left', BAYS[2] - .1, .12, .34), -12, 'Y')
    laptop(lean(m, -72), 'page2')
    tangle(9, .9, 5.2, ('left', 'right'), colours=('cloth', 'dark'))


def build():
    barrel(), way_in(), frames(), stowage(), lamps()


LOOKS = {'a': ((.75, 0, .1), (6, 0, .1)), 'b': ((4.4, .1, .5), (0, 0, .15)), 'c': ((2.0, .3, .5), (4.6, -.9, -.1))}
OPTIONS = {}
