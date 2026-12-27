"""Tranquility (Node 3) and the Cupola under it: life support, the toilet, the machines to exercise on, and the windows.

Astronauts' photographs show the oxygen maker beside the air cleaner on the aft wall, and the way down to the Cupola,
the store room Leonardo ahead and BEAM behind at the far end. The rest of the kit is real, arranged to be seen.
"""
from kit import *  # noqa: F401,F403
from kit import W, RACK, rnd, scene

CUPOLA = 4.3    # where the way down to the Cupola is
BAY = (.62, 1.68)  # where the two rows of racks begin
PLACE = place((2.34, 1.86, -4.45), (1, 0, 0))


def shell():
    first, second = (b + RACK / 2 for b in BAY)
    face('left', first, 'oxygen'), face('left', second, 'air')
    face('over', first, 'avionics'), face('over', second, 'lockers')
    face('deck', first, 'water'), face('deck', second, 'panel')
    for side in SIDES:
        for x in (first, second):
            tracks(side, x)
        backing((BAY[0] + RACK) if side == 'right' else .42, 5.9 if side == 'over' else 2.78, [side])
    standoffs(.35, 5.85, (1.13, 2.19, 3.2, 5.45), [(.75, 2.55)])
    plates = (2.74, 5.86)
    doorway('deck', CUPOLA, .66, .46, plates, 'To CUP', lining='grey')
    m = doorway('right', CUPOLA, .64, 1.03, plates, 'To PMM')
    neighbour(at(m, 0, 0, -1.02), .5)
    m = doorway('left', CUPOLA, .56, 1.03, plates, 'To BEAM')
    neighbour(at(m, 0, 0, -1.02), .45, .12)
    for k in range(3):
        x0, x1 = plates
        card(on('over', x0 + (k + .5) * (x1 - x0) / 3), 2 * W - .1, (x1 - x0) / 3 - .02, ['panel', 'lockers', 'panel'][k], [(0, 0, 1, .34), (0, .25, 1, .75), (0, .68, 1, 1)][k])


def ends():
    """Unity through its open hatch at one end; at the other, the hatch to the small Bishop airlock, kept shut"""
    m = bulkhead(.56, 1, slope=.02, depth=.8, word=None)
    sign(at(m, 0, .8, .014), 'To NOD 1', .44)
    for s in (-1, 1):
        handrail(m @ Vector((s * .82, -.4, .01)), m @ Vector((s * .82, .4, .01)), (1, 0, 0))
        for k in (-1, 1):
            card(at(m, s * .86, k * .86, .012), .34, .34, 'panel', (0, .345, .5, .68) if s == k else (.5, .345, 1, .68))
    neighbour(at(m, 0, 0, -.79), .5)
    m = bulkhead(5.86, -1, slope=.76, depth=.35, shut=True, lining='grey')
    for s in (-1, 1):
        lamp(frame((6.2, s * .9, .55), (-.8, -s, 0), (0, 0, 1)), .5, .09)


def cupola_way():
    """From the doorway in the deck down to the Cupola's ring"""
    hole = .66 - .062
    top = square(Matrix.Translation((CUPOLA, 0, -W)) @ Matrix(((0, 1, 0, 0), (-1, 0, 0, 0), (0, 0, 1, 0), (0, 0, 0, 1))), hole, .2, -.46)
    top = sorted(top, key=lambda p: math.atan2(p.y, p.x - CUPOLA))
    angles = [math.atan2(p.y, p.x - CUPOLA) for p in top]
    circle = lambda r, z: [Vector((CUPOLA + r * math.cos(a), r * math.sin(a), z)) for a in angles]  # noqa: E731
    skin([top, circle(.74, -W - .5), circle(1.04, -W - .53), circle(1.3, -W - .53)], 'dark', flip=True)


# ---------------------------------------------------------------- the Cupola

RIM, SILL, FLOOR = -1.62, -2.42, -3.04     # its ring, where its windows begin, and the round window
WIDE, NARROW = 1.06, .6                    # its six corners at the sill and at the floor


def corner(k, r, z):
    a = math.radians(60 * k + 30)
    return Vector((CUPOLA + r * math.cos(a), r * math.sin(a), z))


def cupola():
    # The ring: six flat walls hung with kit
    for k in range(6):
        a, b, c, d = corner(k, WIDE, SILL), corner(k + 1, WIDE, SILL), corner(k + 1, WIDE + .02, RIM), corner(k, WIDE + .02, RIM)
        skin([[a, b], [d, c]], 'dark')
        inward = Vector((CUPOLA, 0, 0)) - (a + b) / 2
        inward.z = 0
        inward.normalize()
        m = frame((a + b + c + d) / 4 + inward * .012, inward)
        box((.98, .1, .03), m @ Matrix.Translation((0, -.31, 0)), 'soot', bevel=.006)
        box((.98, .06, .04), m @ Matrix.Translation((0, .34, 0)), 'dark', bevel=.006)
        for j in range(4):
            wide = .2
            box((wide, .42 + .04 * (j % 2), .03), m @ Matrix.Translation(((j - 1.5) * .235, .015, 0)), rnd.choice(['soot', 'dark', 'black']), bevel=.008)
            if (k * 4 + j) % 4 == 1:
                box((.05, .05, .004), m @ Matrix.Translation(((j - 1.5) * .235, -.1, .0165)), 'cream', bevel=0)
        for j in range(9):
            rod(m @ Vector(((j - 4) * .115, -.31, .012)), m @ Vector(((j - 4) * .115, -.31, .022)), .009, 'steel', 'metal', 8)
        # A window, its frame stepping outwards in three ledges with their seals
        p, q, r, s = corner(k, WIDE, SILL), corner(k + 1, WIDE, SILL), corner(k + 1, NARROW, FLOOR), corner(k, NARROW, FLOOR)
        centre = (p + q + r + s) / 4
        n = (q - p).cross(s - p).normalized()
        if n.dot(Vector((CUPOLA, 0, SILL + .3)) - centre) < 0:
            n = -n
        quad = [p, q, r, s]

        def inset(by, deep, round_):
            """The window's outline, `by` metres in from the edges and `deep` metres out from the wall"""
            out = []
            for i in range(4):
                here, before, after = quad[i], quad[i - 1], quad[(i + 1) % 4]
                u, v = (before - here).normalized(), (after - here).normalized()
                out.append(here + (u + v) * (by / math.sin(u.angle(v))) - n * deep)
            return loop_points(out, round_, 5)
        flip = (q - p).cross(r - q).dot(n) < 0
        skin([inset(0, 0, .001), inset(.05, 0, .05), inset(.056, -.012, .05), inset(.085, -.012, .06), inset(.09, .012, .06)], 'soot', flip=flip)
        skin([inset(.09, .012, .06), inset(.092, .035, .06)], 'steel', 'metal', flip=flip)
        skin([inset(.092, .035, .06), inset(.1, .036, .06), inset(.102, .05, .06)], 'seal', flip=flip)
        skin([inset(.102, .05, .06), inset(.112, .052, .06), inset(.114, .085, .06), inset(.124, .087, .06), inset(.126, .15, .06)], 'dark', flip=flip)
        pane = inset(.115, .06, .06)
        skin([[p_.lerp(centre - n * .06, .999) for p_ in pane], pane], 'white', 'glass', flip=not flip, fill=False)
        ledge = inset(.07, -.014, .055)
        for i in range(0, len(ledge), 2):
            rod(ledge[i], ledge[i] + n * .006, .007, 'steel', 'metal', 6)
        # The strut between two windows, with its rail
        top, foot = corner(k, WIDE - .015, SILL + .02), corner(k, NARROW - .012, FLOOR + .01)
        inwards = Vector((CUPOLA, 0, 0)) - Vector((top.x, top.y, 0))
        inwards = (inwards.normalized() + Vector((0, 0, .72))).normalized()
        box((.085, (top - foot).length, .03), frame((top + foot) / 2, inwards, top - foot), 'dark', bevel=.01)
        if k % 2 == 0:
            handrail(top.lerp(foot, .12) + inwards * .012, top.lerp(foot, .8) + inwards * .012, inwards)
        else:
            hose([top + inwards * .03, top.lerp(foot, .3) + inwards * .05, top.lerp(foot, .7) + inwards * .03, foot + inwards * .03], .009, 'cloth', sides=6)
        box((.03, .012, .05), frame(centre.lerp((p + q) / 2, .82) + n * .02, n), 'orange', bevel=.003)
    # The plate at the bottom, and the round window in it
    angles = [2 * math.pi * i / 48 for i in range(48)]

    def hexagon(r, z):
        """The plate's outline met by a ray at each angle"""
        apothem = r * math.cos(math.pi / 6)
        out = []
        for a in angles:
            off = (a - math.radians(60 * round(math.degrees(a) / 60)))
            out.append(Vector((CUPOLA + apothem / math.cos(off) * math.cos(a), apothem / math.cos(off) * math.sin(a), z)))
        return out
    circle = lambda r, z: [Vector((CUPOLA + r * math.cos(a), r * math.sin(a), z)) for a in angles]  # noqa: E731
    skin([hexagon(NARROW, FLOOR), circle(.475, FLOOR), circle(.47, FLOOR + .014), circle(.435, FLOOR + .014), circle(.43, FLOOR - .01)], 'soot')
    skin([circle(.43, FLOOR - .01), circle(.428, FLOOR - .03)], 'steel', 'metal')
    skin([circle(.428, FLOOR - .03), circle(.42, FLOOR - .032), circle(.42, FLOOR - .045)], 'seal')
    skin([circle(.42, FLOOR - .045), circle(.41, FLOOR - .047), circle(.41, FLOOR - .08), circle(.4, FLOOR - .082), circle(.4, FLOOR - .16)], 'dark')
    skin([circle(.001, FLOOR - .07), circle(.41, FLOOR - .07)], 'white', 'glass')
    for i in range(24):
        a = 2 * math.pi * i / 24
        at = Vector((CUPOLA + .452 * math.cos(a), .452 * math.sin(a), FLOOR + .014))
        rod(at, at + Vector((0, 0, .006)), .008, 'steel', 'metal', 6)
    cupola_kit()


def wall_spot(k, across, z, out=.05):
    """A spot on the Cupola's ring, by wall: its z faces inwards and its y is up"""
    a, b = corner(k, WIDE, z), corner(k + 1, WIDE, z)
    mid = (a + b) / 2
    inward = (Vector((CUPOLA, 0, z)) - mid).normalized()
    return frame(mid + (b - a).normalized() * across + inward * out, inward)


def cupola_kit():
    # The place from which the arm is flown: two camera pictures, a laptop, a keypad and two hand controllers
    for k, across, picture, w in ((0, -.02, 'cam1', .36), (5, .02, 'cam2', .36)):
        m = wall_spot(k, across, -1.98, .13) @ Matrix.Rotation(math.radians(-14), 4, 'X')
        box((w + .05, w * .73 + .05, .05), m, 'black', bevel=.012)
        card(m @ Matrix.Translation((0, 0, .0265)), w, w * .73, picture, group='glow')
        rod(m @ Vector((0, 0, -.02)), m @ Vector((0, 0, -.14)), .025, 'steel', 'metal')
    m = wall_spot(1, .05, -2.12, .24) @ Matrix.Rotation(math.radians(-62), 4, 'X')
    laptop(m)
    arm([m @ Vector((0, .0, -.02)), m @ Vector((.02, .1, -.13)), wall_spot(1, 0, -1.9, .02).translation])
    m = wall_spot(4, -.04, -2.12, .16) @ Matrix.Rotation(math.radians(-42), 4, 'X')
    box((.36, .28, .06), m, 'cloth', bevel=.02)
    card(m @ Matrix.Translation((-.02, .01, .032)), .28, .21, 'pad', group='glow')
    for k, across in ((0, -.4), (5, .4)):
        m = wall_spot(k, across, -2.2, .1)
        box((.12, .16, .12), m, 'grey', bevel=.015)
        rod(m @ Vector((0, 0, .05)), m @ Vector((0, .01, .15)), .012, 'steel', 'metal')
        rod(m @ Vector((0, -.045, .15)), m @ Vector((0, .06, .16)), .02, 'rubber')
    # A camera floating on its strap, its long lens to the glass
    m = Matrix.Translation((CUPOLA - .42, .36, -2.16)) @ Matrix.Rotation(math.radians(24), 4, 'Y') @ Matrix.Rotation(math.radians(38), 4, 'X') @ Matrix.Rotation(.5, 4, 'Z')
    box((.15, .11, .075), m, 'black', bevel=.018)
    box((.06, .05, .05), m @ Matrix.Translation((0, .07, 0)), 'black', bevel=.012)
    rod(m @ Vector((0, 0, -.03)), m @ Vector((0, 0, -.13)), .037, 'black', sides=20)
    rod(m @ Vector((0, 0, -.12)), m @ Vector((0, 0, -.24)), .046, 'soot', sides=20)
    rod(m @ Vector((0, 0, -.14)), m @ Vector((0, 0, -.155)), .0475, 'cloth', sides=20)
    rod(m @ Vector((0, 0, -.235)), m @ Vector((0, 0, -.243)), .04, 'teal', sides=20)
    hose([m @ Vector((-.075, .03, 0)), m @ Vector((-.2, .14, .06)), m @ Vector((-.1, .3, .12)), m @ Vector((.1, .27, .08)), m @ Vector((.075, .03, 0))], .006, 'yellow', sides=5)
    # White cloth ducts and loose cables round the ring, blue rails above the sill
    for k in (2, 3):
        a, b = wall_spot(k, -.42, -1.78, .1).translation, wall_spot(k, .42, -1.78, .1).translation
        hose([a, a.lerp(b, .3) + Vector((0, 0, -.03)), a.lerp(b, .7) + Vector((0, 0, .02)), b], .05, 'cloth', ribs=22, sides=18)
        m = wall_spot(k, 0, -2.3, .03)
        handrail(m @ Vector((-.36, 0, 0)), m @ Vector((.36, 0, 0)), m.to_3x3() @ Vector((0, 0, 1)))
    for i in range(9):
        k = rnd.randrange(6)
        a = wall_spot(k, rnd.uniform(-.4, .4), rnd.uniform(-1.75, -1.95), .04).translation
        b = wall_spot(k + rnd.choice([0, 1]), rnd.uniform(-.4, .4), rnd.uniform(-1.8, -2.3), .04).translation
        wire(a, b, .05, rnd.choice(['cloth', 'dark', 'yellow', 'rail', 'green']))
    m = wall_spot(3, .2, -2.06, .035)
    card(m, .19, .14, 'patch')
    bag((.24, .17, .1), wall_spot(2, -.18, -2.06, .09), 'cream', straps=False)
    # A small light over the workstation
    light = bpy.data.lights.new('cupola', 'AREA')
    light.size, light.energy, light.color = .3, .9, (.8, .9, 1)
    obj = bpy.data.objects.new('cupola', light)
    obj.location = (CUPOLA + .3, 0, -1.66)
    scene.collection.objects.link(obj)


# ---------------------------------------------------------------- what is in Tranquility

def toilet():
    """The compartment: a stall set back in the wall, its curtain drawn aside"""
    x, half = BAY[0] + RACK / 2, RACK / 2
    back = W + .82
    y0 = W
    for s in (-1, 1):
        m = frame((x + s * (half - .01), (y0 + back) / 2, 0), (-s, 0, 0))
        card(m, back - y0, 2 * W - .1, 'stall', (.05, 0, .6, 1))
        box((back - y0, 2 * W, .03), m @ Matrix.Translation((0, 0, -.02)), 'white', bevel=0)
    m = frame((x, back, 0), (0, -1, 0))
    card(m, RACK - .02, 2 * W - .1, 'stall')
    box((RACK, 2 * W, .03), m @ Matrix.Translation((0, 0, -.02)), 'white', bevel=0)
    for z, n in ((-W + .05, 1), (W - .05, -1)):
        box((RACK, back - y0, .04), (x, (y0 + back) / 2, z), 'grey' if n > 0 else 'white', bevel=0)
    lamp(frame((x, y0 + .4, W - .09), (0, 0, -1), (0, 1, 0)), .5, .09)
    # The can, the seat lid, and its hoses
    cx, cy, base = x + .08, back - .3, -W + .07
    rod((cx, cy, base), (cx, cy, base + .05), .2, 'steel', 'metal', 32)
    rod((cx, cy, base + .05), (cx, cy, base + .33), .175, 'steel', 'metal', 32)
    rod((cx, cy, base + .33), (cx, cy, base + .46), .175, 'steel', 'metal', 32, r2=.13)
    ring(Matrix.Translation((cx, cy, base + .06)), .19, .014, 'steel'), ring(Matrix.Translation((cx, cy, base + .33)), .177, .01, 'steel')
    for k in range(8):
        a = k * math.pi / 4
        box((.03, .02, .06), Matrix.Translation((cx + .2 * math.cos(a), cy + .2 * math.sin(a), base + .06)) @ Matrix.Rotation(a, 4, 'Z'), 'dark', bevel=.004)
    box((.29, .34, .05), (cx, cy, base + .485), 'white', bevel=.02, segments=3)
    box((.25, .29, .03), (cx, cy, base + .52), 'white', bevel=.013, segments=3)
    box((.06, .02, .015), (cx, cy - .165, base + .515), 'steel', 'metal', bevel=.004)
    hose([(cx - .13, cy, base + .44), (cx - .3, cy + .02, base + .5), (cx - .38, cy + .1, base + .8), (cx - .36, cy + .2, base + 1.1), (cx - .3, cy + .25, base + 1.3)], .034, 'cream', ribs=60, sides=14)
    # The funnel and its hose, on its clip
    hose([(cx + .36, back - .06, base + .3), (cx + .33, back - .16, base + .55), (cx + .28, back - .2, base + .8), (cx + .24, back - .12, base + 1.05)], .018, 'cream', ribs=80, sides=10)
    rod((cx + .24, back - .12, base + 1.05), (cx + .2, back - .15, base + 1.17), .018, 'yellow', sides=20, r2=.045)
    for sx in (-1, 1):
        a = Vector((cx + sx * .19, cy - .02, base + .1))
        b = Vector((x + sx * (half - .05), cy - .3, base + .62))
        rod(a, b, .006, 'black')
        handrail((x + sx * (half - .012), back - .62, -.35), (x + sx * (half - .012), back - .62, .35), (-sx, 0, 0))
    bag((.26, .34, .14), frame((x - half + .1, y0 + .42, .42), (1, 0, 0)), 'lime', straps=False)
    bag((.24, .3, .12), frame((x + half - .1, y0 + .36, .5), (-1, 0, 0)), 'blue')
    for k in range(3):
        rod((x + .3, back - .06, .02 + k * .13), (x + .42, back - .06, .02 + k * .13), .055, 'cloth', sides=18)
    # The curtain, bunched to one side
    folds, tall = 36, 8
    edge = [Vector((x + half - .03 - .0062 * k, W - .02 + .035 * math.sin(k * 1.35) + .01 * math.sin(k * .5), 0)) for k in range(folds)]
    bm = bmesh.new()
    grid = [[bm.verts.new((p.x - .02 * math.sin(j * .6 + i * .2), p.y + .012 * math.sin(j * .9 + i * .35), -W + .12 + (2 * W - .24) * j / tall)) for j in range(tall + 1)] for i, p in enumerate(edge)]
    for one, two in zip(grid, grid[1:]):
        for j in range(tall):
            bm.faces.new((one[j], two[j], two[j + 1], one[j + 1]))
    finish(bm, 'blue', smooth=True)
    rod((x - half + .02, W - .02, W - .11), (x + half - .02, W - .02, W - .11), .01, 'steel', 'metal')


def treadmill():
    """The running belt, on the wall: up here a wall will do for a floor"""
    x = BAY[1] + RACK / 2
    m = upright('right', x, 0)
    box((RACK - .02, 2 * W - .12, .04), m @ Matrix.Translation((0, 0, -.07)), 'white', bevel=0)
    for s in (-1, 1):
        box((.2, 2 * W - .14, .13), m @ Matrix.Translation((s * (RACK / 2 - .11), 0, -.02)), 'white', bevel=.02)
        box((.05, 1.5, .02), m @ Matrix.Translation((s * (RACK / 2 - .23), 0, .05)), 'black', bevel=.006)
        for y in (-.72, .72):
            hook = m @ Vector((s * (RACK / 2 - .11), y, .05))
            ring(m @ Matrix.Translation((s * (RACK / 2 - .11), y, .06)), .028, .007, 'steel', sides=20)
            # The bungees that hold the runner down
            hose([hook, m @ Vector((s * .3, y * .7, .22)), m @ Vector((s * .22, y * .3, .36)), m @ Vector((s * .16, 0, .42))], .0055, 'red', sides=6)
    box((.5, 1.5, .03), m @ Matrix.Translation((0, 0, .015)), 'rubber', bevel=.012)
    for k in range(29):
        box((.48, .008, .004), m @ Matrix.Translation((0, (k - 14) * .05, .031)), 'dark', bevel=0)
    # The harness, floating where its last runner left it
    for s in (-1, 1):
        hose([m @ Vector((s * .16, 0, .42)), m @ Vector((s * .17, .16, .47)), m @ Vector((s * .1, .33, .46)), m @ Vector((s * .05, .4, .4))], .013, 'blue', sides=8)
    ring(m @ Matrix.Translation((0, 0, .42)) @ Matrix.Rotation(math.pi / 2, 4, 'X') @ Matrix.Scale(.8, 4, (0, 1, 0)), .16, .018, 'blue', 'paint')
    # Its screen
    sm = m @ Matrix.Translation((0, .88, .22)) @ Matrix.Rotation(math.radians(58), 4, 'X')
    box((.4, .27, .04), sm, 'black', bevel=.012)
    card(sm @ Matrix.Translation((0, 0, .0215)), .36, .225, 'map', group='glow')
    arm([sm @ Vector((0, 0, -.02)), m @ Vector((.1, .95, .12)), m @ Vector((.2, .98, .0))])


def lifter():
    """The weight machine: a perforated platform, two posts with the vacuum cylinders, and a bar"""
    x = 5.42
    z = -W + .1
    box((.78, 1.02, .05), (x, 0, z), 'gold', bevel=.01)
    for i in range(13):
        for j in range(17):
            disc(Matrix.Translation((x - .33 + i * .055, -.44 + j * .055, z + .0258)), .0085, 'black', sides=8)
    for s in (-1, 1):
        box((.08, .07, 1.3), (x + .34, s * .57, z + .62), 'rail', bevel=.012)
        for k in range(12):
            box((.082, .03, .006), (x + .34, s * .57, z + .15 + k * .09), 'cloth', bevel=0)
        rod((x + .36, s * .42, z + .12), (x + .36, s * .42, z + .84), .075, 'steel', 'metal', 28)
        rod((x + .36, s * .42, z + .84), (x + .36, s * .42, z + .9), .06, 'dark', sides=24)
        ring(Matrix.Translation((x + .36, s * .42, z + .2)), .076, .008, 'dark', 'paint')
        ring(Matrix.Translation((x + .36, s * .42, z + .76)), .076, .008, 'dark', 'paint')
        # The arms that carry the bar
        rod((x + .34, s * .57, z + .95), (x - .16, s * .57, z + .72), .026, 'dark')
        box((.1, .1, .1), (x + .34, s * .57, z + .95), 'dark', bevel=.02)
        rod((x - .16, s * .57, z + .72), (x - .16, s * .46, z + .72), .03, 'steel', 'metal')
    rod((x - .16, -.75, z + .72), (x - .16, .75, z + .72), .016, 'steel', 'metal', 16)
    for s in (-1, 1):
        rod((x - .16, s * .2, z + .72), (x - .16, s * .36, z + .72), .02, 'rubber', sides=16)
    box((.12, 1.06, .1), (x + .36, 0, z + 1.24), 'gold', bevel=.015)
    sm = frame((x + .28, 0, z + 1.42), (-1, 0, .1))
    box((.3, .2, .03), sm, 'black', bevel=.01)
    card(sm @ Matrix.Translation((0, 0, .016)), .27, .17, 'cam1', group='glow')
    # The bench folded against its side
    box((.24, .06, .9), (x - .02, .82, z + .55), 'blue', bevel=.025)


def clutter():
    """Bags, laptops, cables and the big orange duct"""
    laptop(frame((2.72, .72, .28), (-.35, -.8, .5), (0, .4, .9)))
    arm([(2.72, .74, .27), (2.78, .92, .1), (2.76, 1.04, .1)])
    laptop(frame((.98, -.62, -.52), (.1, .7, .75), (0, -.7, .7)), 'cam2')
    arm([(.98, -.64, -.54), (.9, -.84, -.62), (.8, -1.02, -.6)])
    for x, y, z, n, size, colour in (
        (3.12, -.93, .52, (0, 1, 0), (.46, .4, .24), 'cloth'), (3.15, -.92, -.02, (0, 1, 0), (.5, .42, .26), 'cloth'),
        (3.1, -.94, -.55, (0, 1, 0), (.44, .36, .22), 'blue'), (5.5, -.92, .5, (0, 1, 0), (.5, .46, .26), 'cloth'),
        (5.48, .93, .62, (0, -1, 0), (.46, .4, .24), 'cloth'), (3.1, .94, -.5, (0, -1, 0), (.5, .4, .24), 'cloth'),
        (3.3, .35, .95, (0, 0, -1), (.5, .4, .22), 'cloth'), (3.32, -.3, .95, (0, 0, -1), (.52, .42, .22), 'cloth'),
        (5.2, .3, .95, (0, 0, -1), (.5, .44, .22), 'blue'), (5.35, -.35, .95, (0, 0, -1), (.46, .42, .22), 'cloth'),
    ):
        bag(size, frame((x, y, z), n, (1, 0, 0) if n[2] else (0, 0, 1)) @ Matrix.Rotation(rnd.uniform(-.1, .1), 4, 'Z'), colour)
    # The duct that carries fresh air from Unity to the rooms beyond
    duct([(-.24, .27, .38), (.5, .28, .4), (1.4, .5, .62), (2.4, .7, .74), (3.4, .7, .66), (4.05, .74, .5), (4.25, 1.2, .3), (4.27, 2.1, .28)], clips=(1, 3))
    tangle(8, .7, 2.7, ('left', 'over')), tangle(14, 2.8, 5.8, clear=[('left', 3.6, 5), ('right', 3.6, 5)])
    # Rails on the walls
    handrail((2.7, -W, -.75), (2.7, -W, .75), (0, 1, 0))
    handrail((2.72, -.7, W), (2.72, .7, W), (0, 0, -1))
    handrail((1.65, W - .01, -.6), (1.65, W - .01, .6), (0, -1, 0))
    handrail((5.0, W, .2), (5.0, W, .9), (0, -1, 0))
    handrail((1.65, -.6, W), (1.65, .6, W), (0, 0, -1))
    # A fire extinguisher, a breathing mask in its box, and two drinks adrift
    rod((2.88, .98, -.1), (2.88, .98, .28), .055, 'red', sides=24)
    rod((2.88, .98, .28), (2.88, .98, .33), .02, 'dark')
    box((.12, .03, .03), (2.88, .96, .34), 'dark', bevel=.006)
    box((.24, .1, .3), (5.52, -1.0, -.2), 'blue', bevel=.03)
    adrift((2.3, .1, -.42), 'food7', -.4), adrift((3.6, -.42, .3), 'food2', .5)
    m = frame((4.3, 0, W - .004), (0, 0, -1), (1, 0, 0))
    card(m @ Matrix.Translation((0, 0, .01)), .3, .22, 'patch')


def build():
    shell(), ends(), cupola_way(), cupola()
    # Drawn on the aft wall, turned round on to the forward one
    x = BAY[0] + RACK / 2
    with moved(Matrix.Translation((x, 0, 0)) @ Matrix.Rotation(math.pi, 4, 'Z') @ Matrix.Translation((-x, 0, 0))):
        toilet()
    treadmill(), lifter(), clutter()


LOOKS = {
    'a': ((.9, 0, .1), (6, 0, -.15)), 'b': ((5.0, .1, .2), (0, 0, -.1)), 'c': ((CUPOLA - .2, 0, -1.75), (CUPOLA + .05, 0, -3)),
    'd': ((1.2, .75, .1), (1.2, -2, -.35)), 'e': ((CUPOLA - .55, 0, -2.0), (CUPOLA + 1, 0, -2.3)), 'f': ((3.2, .3, 0), (4.6, -.2, -1.0)), 'g': ((4.2, .5, 0), (4.35, -2, 0)),
}
# The hull, only here to keep the daylight out: everything but the windows
OPTIONS = {'size': 2048, 'sky': True, 'hull': [
    ((9.6, 4.6, .1), (2.2, 0, 1.25)), ((9.6, .1, 4), (2.2, 2.25, -.2)), ((9.6, .1, 4), (2.2, -2.25, -.2)), ((.1, 4.6, 4), (-.3, 0, -.2)), ((.1, 4.6, 4), (7.05, 0, -.2)),
    ((CUPOLA - 1.15 + 2.6, 4.6, .1), ((CUPOLA - 1.15 - 2.6) / 2, 0, -1.72)), ((6.95 - CUPOLA - 1.15, 4.6, .1), ((6.95 + CUPOLA + 1.15) / 2, 0, -1.72)),
    ((2.4, 1.1, .1), (CUPOLA, 1.7, -1.72)), ((2.4, 1.1, .1), (CUPOLA, -1.7, -1.72)),
]}
