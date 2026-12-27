"""What the Russian rooms share: round hatches, striped rails, sticky straps, soft pouches"""
from kit import *  # noqa: F401,F403
from kit import rnd

IVORY = (.66, .6, .45)
OLIVE = (.13, .15, .06)
WEB = (.42, .2, .05)


def spin(m, t, r, z=0.):
    """A spot on a circle about the z of `m`, its y pointing out"""
    d = Vector((math.cos(t), math.sin(t), 0))
    return m @ Matrix.Translation(d * r + Vector((0, 0, z))) @ Matrix.Rotation(t - math.pi / 2, 4, 'Z')


def roundway(m, r=.41, depth=.5, colour='ivory', lining='ivory', bolts=16, seal=True):
    """A round way through a wall: a steel ring, its seal, and the lining. `m` faces the room"""
    tube(m, [(r + .085, 0), (r + .085, .018), (r + .05, .03), (r + .012, .03), (r, .018), (r, -.05)], 'steel', 'metal', 48, False)
    if seal:
        ring(at(m, 0, 0, .031), r + .03, .007, 'black', 'paint', 48)
    tube(m, [(r, -.05), (r, -depth)], lining, sides=48)
    for k in range(bolts):
        p = spin(m, 2 * math.pi * k / bolts, r + .068, .015)
        rod(p.translation, p @ Vector((0, 0, .02)), .011, 'steel', 'metal', 8)


def lid(m, r=.44, colour='steel', group='metal', window=False):
    """A round hatch lid, domed, its wheel in the middle. `m` faces who looks at it"""
    tube(m, [(r, -.05), (r, .0), (r - .02, .015), (r - .06, .02), (r - .08, .045), (r * .55, .085), (.2, .1), (.001, .105)], colour, group, 48)
    ring(at(m, 0, 0, .012), r - .03, .006, 'black', 'paint', 48)
    for k in range(8):
        p = spin(m, 2 * math.pi * k / 8 + .2, r - .02, .03)
        box((.06, .07, .05), p, 'steel', 'metal', bevel=.008)
    for k in range(6):
        p = spin(m, 2 * math.pi * k / 6, r * .62, .085)
        box((.018, r * .5, .02), p, 'steel', 'metal', bevel=.004)
    ring(at(m, 0, 0, .15), .1, .011, 'steel', sides=28)
    rod(m @ Vector((0, 0, .1)), m @ Vector((0, 0, .16)), .022, 'steel', 'metal')
    for k in range(3):
        q = at(m, 0, 0, .15) @ Matrix.Rotation(k * math.pi / 3, 4, 'Z')
        rod(q @ Vector((-.1, 0, 0)), q @ Vector((.1, 0, 0)), .008, 'steel', 'metal', 8)


def rung(a, b, normal, colour='rung', out=.06):
    """A rail on the Russian side: a round bar, blue-grey with yellow bands, its ends bent to the wall"""
    a, b, n = Vector(a), Vector(b), Vector(normal).normalized()
    d = (b - a).normalized()
    hose([a, a + d * .015 + n * out * .7, a + d * .05 + n * out, a.lerp(b, .5) + n * out, b - d * .05 + n * out, b - d * .015 + n * out * .7, b], .0135, colour, sides=10, steps=5)
    for s in (.2, .8):
        p = a.lerp(b, s) + n * out
        rod(p - d * .016, p + d * .016, .0148, 'yellow', sides=10)
    for p in (a, b):
        box((.05, .05, .012), frame(p + n * .006, n, d if abs(d.dot(n)) < .9 else (1, 0, 0)), 'steel', 'metal', bevel=.004)


def strap(points, wide=.035, colour=WEB, normal=None):
    """Webbing laid along points, flat to `normal`"""
    points = [Vector(p) for p in points]
    loops = []
    for i, p in enumerate(points):
        d = (points[min(i + 1, len(points) - 1)] - points[max(i - 1, 0)]).normalized()
        s = d.cross(Vector(normal)).normalized() * wide / 2
        loops.append([p - s, p + s])
    cloth(loops, colour)


def lens(m, long=.22, r=.045):
    """A camera with its lens, stuck to a wall and pointing along the y of `m`"""
    rod(m @ Vector((0, -.02, r)), m @ Vector((0, long, r)), r, 'black', sides=20), rod(m @ Vector((0, long * .7, r)), m @ Vector((0, long + .02, r)), r * 1.18, 'dark', sides=20)
    ring(at(m, 0, long * .45, r) @ Matrix.Rotation(math.pi / 2, 4, 'X'), r * 1.03, .003, 'grey', sides=18)
    if rnd.random() < .7:
        box((.15, .07, .1), at(m, 0, -.05, .05), 'black', bevel=.015), box((.05, .05, .03), at(m, 0, -.05, .115), 'black', bevel=.008)
    disc(frame(m @ Vector((0, long + .021, r)), m.to_3x3() @ Vector((0, 1, 0))), r * .9, (.02, .03, .06), 'metal', 18)


def canister(a, b, r, colour='blue', bands=('steel', 'steel')):
    """A tank strapped to the wall"""
    a, b = Vector(a), Vector(b)
    m = (b - a).to_track_quat('Z', 'Y').to_matrix().to_4x4()
    m.translation = a
    long = (b - a).length
    tube(m, [(.001, 0), (r * .7, .01), (r, .05), (r, long - .05), (r * .7, long - .01), (.001, long)], colour, sides=28)
    for k, c in enumerate(bands):
        z = long * (k + 1) / (len(bands) + 1)
        tube(at(m, 0, 0, z), [(r + .004, -.02), (r + .008, -.018), (r + .008, .018), (r + .004, .02)], c, 'metal' if c == 'steel' else 'paint', 28, False)
    rod(m @ Vector((0, 0, long - .02)), m @ Vector((0, 0, long + .04)), r * .28, 'steel', 'metal')


def net(m, w, h, bulge=.09, cell=.075, colour='white'):
    """A net holding whatever is behind it"""
    def at_(u, v):
        return m @ Vector((u * w / 2, v * h / 2, bulge * (1 - u ** 2) * (1 - v ** 2) + .012))
    nx, ny = max(2, round(w / cell)), max(2, round(h / cell))
    for i in range(-ny, nx + 1):
        for s in (1, -1):
            run = []
            for j in range(ny + 1):
                u = (i + j) / nx * 2 - 1
                if -1 <= u <= 1:
                    run.append(at_(s * u, j / ny * 2 - 1))
            if len(run) > 1:
                hose(run, .0032, colour, sides=4, steps=2)
    hose([at_(*p) for p in ((-1, -1), (1, -1), (1, 1), (-1, 1), (-1, -1))], .006, colour, sides=5, steps=6)
