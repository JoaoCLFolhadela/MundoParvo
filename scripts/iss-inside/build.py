"""Model the inside of Tranquility and the Cupola, light it, and write what src/space/inside/ shows.

Our own model, drawn after NASA's public domain photographs. The light is worked out here once, by path tracing,
and shipped as two pictures: `lamps` (the station's own lights) and `earth` (daylight off the Earth through the
Cupola), so that a phone only has to lay them over the colours.

    python -m venv venv && venv/bin/pip install bpy pillow numpy
    venv/bin/python scripts/iss-inside/build.py OUT_DIR [--draft]

Frame: metres, x to port, -y forward, z away from the Earth. three.js reads that as x to port, y up, z forward,
the frame of src/space/iss.ts. The origin is on Tranquility's axis at the hatch to Unity; the Cupola is at x = CUPOLA.
The kit is real; just where each piece hangs is arranged so that everything can be seen.
"""
import math
import os
import random
import sys

import bpy  # first: it brings the next one along
import bmesh
import numpy as np
from mathutils import Matrix, Vector, noise

sys.path.insert(0, os.path.dirname(__file__))
import atlas  # noqa: E402

OUT = sys.argv[1]
DRAFT = '--draft' in sys.argv
LIGHTMAP = 1024 if DRAFT else 2048
SAMPLES = 24 if DRAFT else 64   # pack.py takes the grain out

W = 1.07        # half the width of the corridor
CUPOLA = 4.3    # where the way down to the Cupola is
rnd = random.Random(4)

COLOURS = {
    'white': (.78, .775, .74), 'cloth': (.74, .72, .66), 'cream': (.62, .55, .42), 'grey': (.42, .43, .43),
    'steel': (.55, .56, .56), 'dark': (.09, .095, .1), 'black': (.028, .029, .032), 'soot': (.05, .05, .054),
    'rail': (.03, .16, .52), 'blue': (.04, .1, .4), 'gold': (.62, .4, .1), 'green': (.07, .24, .12),
    'orange': (.72, .17, .05), 'red': (.55, .04, .04), 'yellow': (.8, .55, .06), 'seal': (.3, .09, .05),
    'lime': (.45, .62, .08), 'rubber': (.05, .05, .05), 'teal': (.05, .3, .34),
}

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
groups = {'paint': [], 'metal': [], 'faces': [], 'glow': [], 'glass': []}


# ---------------------------------------------------------------- pieces

def finish(bm, colour, group='paint', at=None, smooth=False, uv=None):
    """Turn a bmesh into an object of one colour, in one of the groups that become one mesh each"""
    if at is not None:
        bm.transform(at)
    for face in bm.faces:
        face.smooth = smooth
    layer = bm.loops.layers.uv.get('UVMap') or bm.loops.layers.uv.new('UVMap')
    if uv is None:
        for face in bm.faces:
            for loop in face.loops:
                loop[layer].uv = (0, 0)
    mesh = bpy.data.meshes.new('piece')
    bm.to_mesh(mesh)
    bm.free()
    attr = mesh.color_attributes.new('Color', 'FLOAT_COLOR', 'CORNER')
    c = COLOURS[colour] if isinstance(colour, str) else colour
    attr.data.foreach_set('color', np.tile(np.array([*c, 1], 'f'), len(mesh.loops)))
    obj = bpy.data.objects.new('piece', mesh)
    scene.collection.objects.link(obj)
    groups[group].append(obj)
    return obj


def frame(origin, normal, up=(0, 0, 1)):
    """A matrix whose z is `normal` and whose y is as near `up` as can be"""
    n = Vector(normal).normalized()
    u = Vector(up)
    u = (u - n * u.dot(n)).normalized()
    r = u.cross(n)
    m = Matrix((r, u, n)).transposed().to_4x4()
    m.translation = Vector(origin)
    return m


def box(size, at, colour, group='paint', bevel=.008, turn=None, segments=2):
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1)
    bmesh.ops.scale(bm, vec=size, verts=bm.verts)
    b = min(bevel, min(size) * .45)
    if b > .001:
        bmesh.ops.bevel(bm, geom=bm.edges[:], offset=b, segments=segments, affect='EDGES', profile=.5)
    m = at if isinstance(at, Matrix) else Matrix.Translation(Vector(at)) @ (turn or Matrix())
    return finish(bm, colour, group, m)


def rod(a, b, r, colour, group='paint', sides=12, r2=None, caps=True):
    a, b = Vector(a), Vector(b)
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=caps, segments=sides, radius1=r, radius2=r if r2 is None else r2, depth=(b - a).length)
    m = (b - a).to_track_quat('Z', 'Y').to_matrix().to_4x4()
    m.translation = (a + b) / 2
    obj = finish(bm, colour, group, m, smooth=True)
    for p in obj.data.polygons:
        p.use_smooth = len(p.vertices) == 4
    return obj


def hose(points, r, colour, ribs=0, sides=8, steps=10):
    """A bent tube through the points; `ribs` a metre makes it a bellows"""
    pts = [Vector(p) for p in points]
    pts = [pts[0] * 2 - pts[1], *pts, pts[-1] * 2 - pts[-2]]
    path = []
    for i in range(1, len(pts) - 2):
        p0, p1, p2, p3 = pts[i - 1:i + 3]
        for k in range(steps):
            t = k / steps
            path.append(.5 * (2 * p1 + (p2 - p0) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (3 * p1 - p0 - 3 * p2 + p3) * t ** 3))
    path.append(pts[-2])
    if ribs:
        fine, length = [], 0
        for a, b in zip(path, path[1:]):
            n = max(1, round((b - a).length * ribs * 2))
            fine += [a.lerp(b, k / n) for k in range(n)]
        path = [*fine, path[-1]]
    bm = bmesh.new()
    side = None
    rings = []
    for i, p in enumerate(path):
        ahead = (path[min(i + 1, len(path) - 1)] - path[max(i - 1, 0)]).normalized()
        side = ahead.orthogonal().normalized() if side is None else (side - ahead * side.dot(ahead)).normalized()
        other = ahead.cross(side)
        rr = r * (1 + (.12 if i % 2 else -.05)) if ribs else r
        rings.append([bm.verts.new(p + (side * math.cos(a) + other * math.sin(a)) * rr) for a in (2 * math.pi * k / sides for k in range(sides))])
    for one, two in zip(rings, rings[1:]):
        for k in range(sides):
            bm.faces.new((one[k], one[(k + 1) % sides], two[(k + 1) % sides], two[k]))
    return finish(bm, colour, 'paint', smooth=not ribs)


def card(m, w, h, name, part=(0, 0, 1, 1), turns=0, group='faces', lift=0.):
    """A painted face, w by h metres, facing the z of `m`"""
    u0, v0, u1, v1 = atlas.cell(name, part)
    bm = bmesh.new()
    vs = [bm.verts.new((x * w / 2, y * h / 2, lift)) for x, y in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
    face = bm.faces.new(vs)
    layer = bm.loops.layers.uv.new('UVMap')
    corners = [(u0, v0), (u1, v0), (u1, v1), (u0, v1)]
    for k, loop in enumerate(face.loops):
        loop[layer].uv = corners[(k + turns) % 4]
    return finish(bm, (1, 1, 1), group, m, uv=True)


def bag(size, m, colour='cloth', straps=True, puff=.12):
    """A soft storage bag, bulging and a little crumpled"""
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=2)
    bmesh.ops.subdivide_edges(bm, edges=bm.edges[:], cuts=6, use_grid_fill=True)
    seed = Vector((rnd.random() * 90, rnd.random() * 90, 0))
    half = Vector(size) / 2
    for v in bm.verts:
        c = v.co.copy()
        soft = Vector(c[i] * (1 - .10 * (c[(i + 1) % 3] ** 4 + c[(i + 2) % 3] ** 4) / 2) for i in range(3))
        soft += Vector(c[i] * puff * (1 - c[(i + 1) % 3] ** 2) * (1 - c[(i + 2) % 3] ** 2) for i in range(3))
        crumple = noise.noise(c * 2.3 + seed) * .05 + noise.noise(c * 5.1 + seed) * .025
        v.co = Vector(soft[i] * half[i] for i in range(3)) * (1 + crumple)
    finish(bm, colour, 'paint', m, smooth=True)
    if straps:
        for x in (-.24, .24):
            s = Vector(size)
            box((.035, s.y * 1.05, s.z * (1 + puff) + .012), m @ Matrix.Translation((x * s.x, 0, 0)), 'grey' if colour == 'cloth' else 'dark', bevel=.004)
        card(m @ Matrix.Translation((0, -size[1] * .28, size[2] * (.5 + puff / 2) + .012)), .16, .1, 'lockers', (.06, .06, .5, .1))


def loop_points(corners, r, n=6):
    """Points round a polygon whose corners are rounded: always n + 1 a corner, so that two loops can be joined"""
    out = []
    k = len(corners)
    for i in range(k):
        p, a, b = Vector(corners[i]), Vector(corners[i - 1]), Vector(corners[(i + 1) % k])
        da, db = (a - p).normalized(), (b - p).normalized()
        half = da.angle(db) / 2
        reach = r / math.tan(half)
        centre = p + (da + db).normalized() * (r / math.sin(half))
        start, end = p + da * reach - centre, p + db * reach - centre
        turn = start.rotation_difference(end)
        for j in range(n + 1):
            q = start.copy()
            q.rotate(turn.to_matrix().to_quaternion().slerp(turn, 1) if j == n else type(turn)().slerp(turn, j / n))
            out.append(centre + q)
    return out


def skin(loops, colour, group='paint', flip=False, smooth=False, fill=False):
    """Join loops of the same count into a surface"""
    bm = bmesh.new()
    rings = [[bm.verts.new(p) for p in loop] for loop in loops]
    for one, two in zip(rings, rings[1:]):
        n = len(one)
        for k in range(n if n > 2 else 1):
            quad = (one[k], one[(k + 1) % n], two[(k + 1) % n], two[k])
            bm.faces.new(quad[::-1] if flip else quad)
    if fill:
        bm.faces.new(rings[-1][::-1] if flip else rings[-1])
    return finish(bm, colour, group, smooth=smooth)


def square(m, half, r, z=0., n=6):
    h = half if isinstance(half, tuple) else (half, half)
    return [m @ p for p in loop_points([(-h[0], -h[1], z), (h[0], -h[1], z), (h[0], h[1], z), (-h[0], h[1], z)], r, n)]


def handrail(a, b, normal, colour='rail'):
    """A blue rail on two feet"""
    a, b, n = Vector(a), Vector(b), Vector(normal).normalized()
    along = (b - a).normalized()
    m = frame((a + b) / 2 + n * .055, n, along)
    box((.034, (b - a).length, .016), m, colour, bevel=.007)
    for end, s in ((a, 1), (b, -1)):
        box((.05, .05, .05), frame(end + along * .03 * s + n * .026, n, along), 'steel', 'metal', bevel=.006)


def lamp(m, w=.62, h=.1):
    """One of the light bars"""
    box((w + .06, h + .05, .05), m @ Matrix.Translation((0, 0, -.012)), 'white', bevel=.012)
    card(m @ Matrix.Translation((0, 0, .016)), w, h, 'stall', (.4, .6, .5, .7), group='glow')
    light = bpy.data.lights.new('lamp', 'AREA')
    light.shape, light.size, light.size_y, light.energy, light.color = 'RECTANGLE', w, h, 11, (1, .955, .88)
    obj = bpy.data.objects.new('lamp', light)
    obj.matrix_world = m @ Matrix.Translation((0, 0, .03)) @ Matrix.Rotation(math.pi, 4, 'X')
    scene.collection.objects.link(obj)


def laptop(m, picture='map'):
    """Open, its hinge along x, the screen leaning back"""
    box((.36, .25, .022), m, 'black', bevel=.006)
    card(m @ Matrix.Translation((0, .01, .0125)), .32, .13, 'screens', atlas.SCREEN['keys'])
    lid = m @ Matrix.Translation((0, .125, .01)) @ Matrix.Rotation(math.radians(72), 4, 'X') @ Matrix.Translation((0, .125, 0))
    box((.36, .25, .012), lid, 'black', bevel=.005)
    card(lid @ Matrix.Translation((0, .004, .0075)), .33, .215, 'screens', atlas.SCREEN[picture], group='glow')


def arm(points, r=.014):
    """A jointed bracket"""
    for a, b in zip(points, points[1:]):
        rod(a, b, r, 'dark')
    for p in points:
        bm = bmesh.new()
        bmesh.ops.create_uvsphere(bm, u_segments=12, v_segments=8, radius=r * 1.9)
        finish(bm, 'steel', 'metal', Matrix.Translation(Vector(p)), smooth=True)


def wire(a, b, sag, colour, r=.006, n=3):
    a, b = Vector(a), Vector(b)
    mid = [a.lerp(b, (k + 1) / (n + 1)) + Vector((rnd.uniform(-1, 1), rnd.uniform(-1, 1), rnd.uniform(-1, 1))) * sag for k in range(n)]
    hose([a, *mid, b], r, colour, sides=5, steps=7)


# ---------------------------------------------------------------- Tranquility

# The four sides of the corridor: where they are, and which way they face
SIDES = {
    'deck': (Vector((0, 0, -W)), Vector((0, 0, 1))),
    'over': (Vector((0, 0, W)), Vector((0, 0, -1))),
    'fore': (Vector((0, -W, 0)), Vector((0, 1, 0))),
    'aft': (Vector((0, W, 0)), Vector((0, -1, 0))),
}


def on(side, x, across=0., out=0.):
    """A spot on a side: its z faces the corridor, its x runs across, its y along the module to port"""
    at, n = SIDES[side]
    run = Vector((1, 0, 0))
    sideways = run.cross(n)
    m = Matrix((sideways, run, n)).transposed().to_4x4()
    m.translation = at + Vector((x, 0, 0)) + sideways * across + n * out
    return m


def upright(side, x, across=0., out=0.):
    """The same for the two walls, with y away from the Earth"""
    at, n = SIDES[side]
    m = frame(at + Vector((x, 0, across)) + n * out, n)
    return m


BAY = (.62, 1.68)  # where the two rows of racks begin
RACK = 1.02


def racks():
    faces = {
        ('fore', 0): 'water', ('aft', 1): 'oxygen', ('fore', 1): None, ('aft', 0): None,
        ('over', 0): 'avionics', ('over', 1): 'lockers', ('deck', 0): 'panel', ('deck', 1): 'deck',
    }
    for (side, bay), name in faces.items():
        x = BAY[bay] + RACK / 2
        if name:
            if side in ('fore', 'aft'):
                m = upright(side, x)
                card(m, RACK, 2 * W - .1, name)
            else:
                m = on(side, x)
                # The words on the deck are read on the way in from Unity
                if side == 'over':
                    card(m, 2 * W - .1, RACK, name, turns=1)
                else:
                    card(m, 2 * W - .1, RACK, name, (0, 0, 1, .333))
        # The seat tracks either side, full of holes
        for s in (-1, 1):
            m = on(side, x + s * (RACK / 2 + .018), 0, .004)
            box((2 * W - .08, .034, .03), m, 'steel', 'metal', bevel=.004)
            for k in range(24):
                box((.022, .014, .004), m @ Matrix.Translation(((k - 11.5) * .084, 0, .016)), 'black', bevel=0)
    # Backing, so that no light comes through the gaps
    for side in SIDES:
        # but not across the toilet's compartment
        x0, x1 = (BAY[0] + RACK, 2.78) if side == 'aft' else (.42, 2.78)
        box((2 * W + .5, x1 - x0, .04), on(side, (x0 + x1) / 2, 0, -.05), 'dark', bevel=0)


def standoffs():
    """The four long corners, where the pipes and the light bars run"""
    for sy in (-1, 1):
        for sz in (-1, 1):
            n = Vector((0, -sy, -sz)).normalized()
            m = frame((3.1, sy * (W - .035), sz * (W - .035)), n, (1, 0, 0))
            box((.2, 5.5, .05), m, 'white', bevel=.01)
            if sz > 0:
                for x in (1.13, 2.19, 3.2, 5.45):
                    lamp(frame((x, sy * (W - .085), sz * (W - .085)), n, Vector((1, 0, 0)).cross(n)))
            else:
                handrail((.75, sy * (W - .06), sz * (W - .06)), (2.55, sy * (W - .06), sz * (W - .06)), n)
                for k, colour in enumerate(('green', 'cloth', 'dark')):
                    hose([(x, sy * (W - .05 - .03 * k), sz * (W - .1 + .03 * k) + .012 * math.sin(x * 5 + k)) for x in np.linspace(2.75, 5.9, 9)], .011, colour, sides=6, steps=4)


def port_walls():
    """The half with a doorway on each side"""
    x0, x1 = 2.74, 5.86
    mid, half = (x0 + x1) / 2, (x1 - x0) / 2
    for side, hole in (('deck', .66), ('fore', .64), ('aft', .52), ('over', None)):
        m = on(side, 0)
        if hole is None:
            for k in range(3):
                card(on('over', x0 + (k + .5) * 2 * half / 3), 2 * W - .1, 2 * half / 3 - .02, ['panel', 'lockers', 'panel'][k], [(0, 0, 1, .34), (0, .25, 1, .75), (0, .68, 1, 1)][k])
            box((2 * W + .5, 2 * half, .04), on(side, mid, 0, -.03), 'dark', bevel=0)
            continue
        # Four painted plates round the doorway, and rounded corners between
        w = W - .05
        ends = [(x0, CUPOLA - hole), (CUPOLA + hole, x1)]
        for a, b in ends:
            card(on(side, (a + b) / 2), 2 * w, b - a, 'panel', (0, 0, 1, .34) if a == x0 else (0, .68, 1, 1), 0 if a == x0 else 2)
        for s in (-1, 1):
            strip = w - hole
            card(on(side, CUPOLA, s * (hole + strip / 2)), strip, 2 * hole, 'panel', (0, .36, .24, .66))
        cm = Matrix.Translation(Vector((CUPOLA, 0, 0))) @ on(side, 0)
        depth = .46 if side == 'deck' else .5
        r = .2
        skin([square(cm, hole, .002), square(cm, hole - .012, r, .004)], 'white')
        skin([square(cm, hole - .012, r, .004), square(cm, hole - .03, r, .022), square(cm, hole - .05, r, .022), square(cm, hole - .062, r, 0),
              square(cm, hole - .062, r, -.2)], 'white', smooth=False)
        skin([square(cm, hole - .062, r, -.2), square(cm, hole - .045, r, -.2), square(cm, hole - .045, r, -.23), square(cm, hole - .062, r, -.23)], 'seal')
        skin([square(cm, hole - .062, r, -.23), square(cm, hole - .062, r, -depth)], 'cloth' if side != 'deck' else 'grey')
        if side != 'deck':
            door(cm @ Matrix.Translation((0, 0, -depth + .1)), hole - .08, 'LEONARDO' if side == 'fore' else 'BEAM')
        card(on(side, CUPOLA - hole - .13, 0, .006), .42, .108, 'screens', atlas.SCREEN['CUPOLA' if side == 'deck' else 'LEONARDO' if side == 'fore' else 'BEAM'])
        # Rails to steer by on the way through
        for s in (-1, 1):
            n = SIDES[side][1]
            a, b = on(side, CUPOLA - .34, s * (hole + .1)).translation, on(side, CUPOLA + .34, s * (hole + .1)).translation
            handrail(a, b, n)


def door(m, half, _name):
    """A shut hatch: a plate with ribs, a small round window and its crank"""
    skin([square(m, half + .02, .2, -.05), square(m, half + .02, .2, 0), square(m, half - .03, .18, .03), square(m, half - .07, .17, .012)], 'grey', 'metal')
    skin([square(m, half - .07, .17, .012), square(m, .13, .125, .0)], 'white', fill=False)
    for k in range(8):
        a = math.pi / 8 + k * math.pi / 4
        d = Vector((math.cos(a), math.sin(a), 0))
        reach = min((half - .08) / max(abs(d.x), abs(d.y)), half * 1.18)
        c = d * (.15 + reach) / 2
        box((reach - .17, .035, .04), m @ Matrix.Translation(c + Vector((0, 0, .022))) @ Matrix.Rotation(a, 4, 'Z'), 'white', bevel=.008)
    ring(m @ Matrix.Translation((0, 0, .02)), .13, .022, 'steel')
    disc(m @ Matrix.Translation((0, 0, .008)), .115, 'black')
    rod(m @ Vector((.28, -.2, .02)), m @ Vector((.28, -.2, .09)), .03, 'steel', 'metal')
    rod(m @ Vector((.28, -.2, .08)), m @ Vector((.28, .02, .08)), .013, 'yellow')


def ring(m, r, thick, colour, group='metal', sides=40):
    loops = []
    for j in range(9):
        a = 2 * math.pi * j / 8
        loops.append([m @ Vector(((r + thick * math.cos(a)) * math.cos(t), (r + thick * math.cos(a)) * math.sin(t), thick * math.sin(a))) for t in (2 * math.pi * k / sides for k in range(sides))])
    return skin(loops, colour, group, smooth=True)


def disc(m, r, colour, group='paint', sides=40):
    bm = bmesh.new()
    bm.faces.new([bm.verts.new((r * math.cos(t), r * math.sin(t), 0)) for t in (2 * math.pi * k / sides for k in range(sides))])
    return finish(bm, colour, group, m)


def ends():
    """Unity through its open hatch at one end, a shut hatch at the other"""
    # Towards Unity
    m = frame((.56, 0, 0), (1, 0, 0))
    hole = .6
    skin([square(m, W + .06, .02), square(m, hole, .2, 0)], 'white')
    skin([square(m, hole, .2, 0), square(m, hole - .025, .2, .02), square(m, hole - .05, .2, .02), square(m, hole - .06, .2, 0), square(m, hole - .06, .2, -.35)], 'white')
    skin([square(m, hole - .06, .2, -.35), square(m, hole - .035, .2, -.36), square(m, hole - .035, .2, -.42), square(m, hole - .06, .2, -.43), square(m, hole - .06, .2, -.8)], 'cloth')
    card(m @ Matrix.Translation((0, hole + .12, .004)), .44, .113, 'screens', atlas.SCREEN['UNITY'])
    for s in (-1, 1):
        handrail(m @ Vector((s * .75, -.4, 0)), m @ Vector((s * .75, .4, 0)), (1, 0, 0))
        # Plates in the corners, and one beside each rail
        for k in (-1, 1):
            card(m @ Matrix.Translation((s * .84, k * .84, .003)), .36, .36, 'panel', (0, .345, .5, .68) if s == k else (.5, .345, 1, .68))
        card(m @ Matrix.Translation((s * .9, 0, .003)), .22, 1.2, 'lockers', (.0, .0, .5, .95))
    for k in range(32):
        a = 2 * math.pi * k / 32
        d = Vector((math.cos(a), math.sin(a), 0)) * .64 / max(abs(math.cos(a)), abs(math.sin(a))) ** .72
        rod(m @ d, m @ (d + Vector((0, 0, .012))), .012, 'steel', 'metal', 8)
    # What can be seen of Unity itself
    for side, face in (('deck', 'panel'), ('over', 'lockers'), ('fore', 'avionics'), ('aft', 'lockers')):
        card(on(side, -1.25), 2 * W, 2.1, face, (0, 0, 1, .5) if side in ('deck', 'over') else (0, 0, 1, 1))
        box((2 * W + .4, 2.3, .04), on(side, -1.25, 0, -.03), 'dark', bevel=0)
    back = frame((-2.3, 0, 0), (1, 0, 0))
    skin([square(back, W + .02, .02), square(back, .56, .2, 0)], 'white')
    skin([square(back, .56, .2, 0), square(back, .5, .18, -.3)], 'grey')
    door(back @ Matrix.Translation((0, 0, -.2)), .48, 'x')
    skin([square(frame((-.24, 0, 0), (-1, 0, 0)), W + .02, .02), square(frame((-.24, 0, 0), (-1, 0, 0)), hole - .06, .2)], 'white')
    for sy in (-1, 1):
        lamp(frame((-1.25, sy * (W - .08), W - .08), (0, -sy, -1), Vector((1, 0, 0)).cross(Vector((0, -sy, -1)))))
    bag((.5, .34, .26), frame((-1.2, .75, -.3), (0, -1, 0)))
    bag((.5, .34, .3), frame((-1.5, -.78, .3), (0, 1, 0)), 'blue')

    # The far end leans in towards a hatch, as the module's own cone does
    m = frame((6.62, 0, 0), (-1, 0, 0))
    near = frame((5.86, 0, 0), (-1, 0, 0))
    skin([square(near, W + .03, .02), square(m, .86, .22, 0), square(m, .62, .2, 0)], 'white')
    skin([square(m, .62, .2, 0), square(m, .6, .2, .02), square(m, .575, .2, .02), square(m, .565, .2, 0), square(m, .565, .2, -.3)], 'grey')
    door(m @ Matrix.Translation((0, 0, -.16)), .55, 'x')
    for s in (-1, 1):
        lamp(frame((6.2, s * .9, .55), (-.8, -s, 0), (0, 0, 1)), .5, .09)


def cupola_way():
    """From the doorway in the deck down to the Cupola's ring"""
    m = Matrix.Translation((CUPOLA, 0, 0))
    n = 28
    hole = .66 - .062
    top = square(Matrix.Translation((CUPOLA, 0, -W)) @ Matrix(((0, 1, 0, 0), (-1, 0, 0, 0), (0, 0, 1, 0), (0, 0, 0, 1))), hole, .2, -.46)
    top = sorted(top, key=lambda p: math.atan2(p.y, p.x - CUPOLA))
    angles = [math.atan2(p.y, p.x - CUPOLA) for p in top]
    circle = lambda r, z: [Vector((CUPOLA + r * math.cos(a), r * math.sin(a), z)) for a in angles]  # noqa: E731
    skin([top, circle(.74, -W - .5), circle(1.04, -W - .53), circle(1.3, -W - .53)], 'dark', flip=True)
    return m, n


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
        card(m @ Matrix.Translation((0, 0, .0265)), w, w * .73, 'screens', atlas.SCREEN[picture], group='glow')
        rod(m @ Vector((0, 0, -.02)), m @ Vector((0, 0, -.14)), .025, 'steel', 'metal')
    m = wall_spot(1, .05, -2.12, .24) @ Matrix.Rotation(math.radians(-62), 4, 'X')
    laptop(m)
    arm([m @ Vector((0, .0, -.02)), m @ Vector((.02, .1, -.13)), wall_spot(1, 0, -1.9, .02).translation])
    m = wall_spot(4, -.04, -2.12, .16) @ Matrix.Rotation(math.radians(-42), 4, 'X')
    box((.36, .28, .06), m, 'cloth', bevel=.02)
    card(m @ Matrix.Translation((-.02, .01, .032)), .28, .21, 'screens', atlas.SCREEN['pad'], group='glow')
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
    card(m, .19, .14, 'screens', atlas.SCREEN['patch'])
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
    m = upright('fore', x, 0)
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
    card(sm @ Matrix.Translation((0, 0, .0215)), .36, .225, 'screens', atlas.SCREEN['map'], group='glow')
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
    card(sm @ Matrix.Translation((0, 0, .016)), .27, .17, 'screens', atlas.SCREEN['cam1'], group='glow')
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
    # The duct that carries fresh air from Unity to the far rooms
    hose([(-1.6, .3, .66), (-.5, .25, .42), (.5, .28, .4), (1.4, .5, .62), (2.4, .7, .74), (3.4, .68, .66), (4.3, .62, .78), (5.2, .66, .74), (5.9, .5, .6), (6.35, .3, .3)], .075, 'orange', ribs=34, sides=22, steps=26)
    for x, y, z in ((.5, .28, .4), (2.4, .7, .74), (4.3, .62, .78)):
        ring(frame((x, y, z), (1, .1, .1)), .083, .008, 'steel')
    for i in range(16):
        side = rnd.choice(['fore', 'aft', 'over', 'fore', 'aft'])
        a = on(side, rnd.uniform(2.6, 3.4), rnd.uniform(-.9, .9), .03).translation
        b = on(side, rnd.uniform(3.4, 5.9), rnd.choice([-.94, .94]), .05).translation
        wire(a, b, .035, rnd.choice(['cloth', 'cloth', 'dark', 'yellow', 'rail', 'green', 'cloth']), rnd.choice([.005, .007, .009]))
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
    for at, colour, a in (((2.3, .1, -.42), 'steel', .5), ((3.6, -.42, .3), 'steel', 1.4)):
        m = Matrix.Translation(at) @ Matrix.Rotation(a, 4, 'X') @ Matrix.Rotation(a * .7, 4, 'Y')
        bag((.1, .15, .035), m, colour, straps=False, puff=.5)
        rod(m @ Vector((0, .07, 0)), m @ Vector((.01, .16, .01)), .004, 'cloth', sides=6)
    m = frame((4.3, 0, W - .004), (0, 0, -1), (1, 0, 0))
    card(m @ Matrix.Translation((0, 0, .01)), .3, .22, 'screens', atlas.SCREEN['patch'])


# ---------------------------------------------------------------- light, and out to files

def material(name, face=False, metal=False, emit=0.):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    tree = m.node_tree
    bsdf = next(n for n in tree.nodes if n.type == 'BSDF_PRINCIPLED')
    bsdf.inputs['Roughness'].default_value = .35 if metal else .6
    if face:
        tex = tree.nodes.new('ShaderNodeTexImage')
        tex.image = sheet_image
        tree.links.new(tex.outputs['Color'], bsdf.inputs['Base Color'])
        if emit:
            tree.links.new(tex.outputs['Color'], bsdf.inputs['Emission Color'])
            bsdf.inputs['Emission Strength'].default_value = emit
    else:
        col = tree.nodes.new('ShaderNodeVertexColor')
        col.layer_name = 'Color'
        tree.links.new(col.outputs['Color'], bsdf.inputs['Base Color'])
    return m


def join(name, objects, mat):
    for o in bpy.context.selected_objects:
        o.select_set(False)
    for o in objects:
        o.select_set(True)
    bpy.context.view_layer.objects.active = objects[0]
    bpy.ops.object.join()
    obj = bpy.context.view_layer.objects.active
    obj.name = obj.data.name = name
    obj.data.materials.clear()
    obj.data.materials.append(mat)
    return obj


atlas.sheet(os.path.join(OUT, 'faces.png'))
sheet_image = bpy.data.images.load(os.path.join(OUT, 'faces.png'))
racks(), standoffs(), port_walls(), ends(), cupola_way(), cupola(), toilet(), treadmill(), lifter(), clutter()

meshes = {
    'paint': join('paint', groups['paint'], material('paint')),
    'metal': join('metal', groups['metal'], material('metal', metal=True)),
    'faces': join('faces', groups['faces'], material('faces', face=True)),
    'glow': join('glow', groups['glow'], material('glow', face=True, emit=1.2)),
}
glass = join('glass', groups['glass'], material('glass'))   # clear: it takes no part in the light
glass.hide_render = True
print('triangles', {k: sum(len(p.vertices) - 2 for p in o.data.polygons) for k, o in meshes.items()})

# The hull, only here to keep the daylight out: everything but the windows
hull = []
for size, at in (((9.6, 4.4, .1), (2.2, 0, 1.25)), ((9.6, .1, 4), (2.2, 2.1, -.2)), ((9.6, .1, 4), (2.2, -2.1, -.2)), ((.1, 4.4, 4), (-2.75, 0, -.2)), ((.1, 4.4, 4), (7.05, 0, -.2)),
                 ((CUPOLA - 1.15 + 2.6, 4.4, .1), ((CUPOLA - 1.15 - 2.6) / 2, 0, -1.72)), ((6.95 - CUPOLA - 1.15, 4.4, .1), ((6.95 + CUPOLA + 1.15) / 2, 0, -1.72)),
                 ((2.4, 1.0, .1), (CUPOLA, 1.6, -1.72)), ((2.4, 1.0, .1), (CUPOLA, -1.6, -1.72))):
    bpy.ops.mesh.primitive_cube_add(size=1, location=at)
    bpy.context.object.scale = size
    hull.append(bpy.context.object)

if '--look' in sys.argv:
    LIGHTMAP = 64

# A second set of places on a picture, one for every face, for the light
for o in bpy.context.selected_objects:
    o.select_set(False)
for o in meshes.values():
    o.data.uv_layers.new(name='Light')
    o.data.uv_layers.active = o.data.uv_layers['Light']
    o.select_set(True)
bpy.context.view_layer.objects.active = meshes['paint']
if '--look' not in sys.argv:
    bpy.ops.object.mode_set(mode='EDIT')
    bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.uv.smart_project(angle_limit=math.radians(60), island_margin=.001, area_weight=0, correct_aspect=False, scale_to_bounds=False)
    bpy.ops.object.mode_set(mode='OBJECT')

scene.render.engine = 'CYCLES'
scene.cycles.device = 'CPU'
scene.cycles.samples = SAMPLES
scene.cycles.max_bounces = 8
scene.cycles.diffuse_bounces = 6
scene.cycles.caustics_reflective = scene.cycles.caustics_refractive = False
scene.cycles.sample_clamp_indirect = 4

world = bpy.data.worlds.new('sky')
scene.world = world
world.use_nodes = True
tree = world.node_tree
background = next(n for n in tree.nodes if n.type == 'BACKGROUND')
background.inputs['Strength'].default_value = 0
# The Earth fills everything below its horizon, 20 degrees under the level
coords, split, ramp = tree.nodes.new('ShaderNodeTexCoord'), tree.nodes.new('ShaderNodeSeparateXYZ'), tree.nodes.new('ShaderNodeValToRGB')
tree.links.new(coords.outputs['Generated'], split.inputs[0])
tree.links.new(split.outputs['Z'], ramp.inputs[0])
ramp.color_ramp.elements[0].position, ramp.color_ramp.elements[0].color = 0, (0, 0, 0, 1)
lamps = [o for o in scene.objects if o.type == 'LIGHT']


def daylight(on_):
    """Swap the station's lamps for the Earth's glow"""
    for link in list(background.inputs['Color'].links):
        tree.links.remove(link)
    if on_:
        less = tree.nodes.new('ShaderNodeMath')
        less.operation = 'LESS_THAN'
        less.inputs[1].default_value = -.34
        tree.links.new(split.outputs['Z'], less.inputs[0])
        tree.links.new(less.outputs[0], background.inputs['Strength'])
        background.inputs['Color'].default_value = (.82, .92, 1, 1)
    else:
        for link in list(background.inputs['Strength'].links):
            tree.links.remove(link)
        background.inputs['Strength'].default_value = 0
    for o in lamps:
        o.hide_render = on_
    glow = next(n for n in meshes['glow'].data.materials[0].node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
    glow.inputs['Emission Strength'].default_value = 0 if on_ else 1.2


def look():
    """Two quick pictures of the model itself, lit both ways"""
    cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam'))
    cam.data.lens_unit, cam.data.angle, cam.data.clip_start = 'FOV', math.radians(95), .02
    scene.collection.objects.link(cam)
    scene.camera = cam
    scene.render.resolution_x, scene.render.resolution_y = 960, 600
    scene.cycles.samples, scene.cycles.use_denoising = 40, True
    scene.view_settings.view_transform = 'AgX'
    world_on = background.inputs['Strength']
    less = tree.nodes.new('ShaderNodeMath')
    less.operation, less.inputs[1].default_value = 'LESS_THAN', -.34
    tree.links.new(split.outputs['Z'], less.inputs[0]), tree.links.new(less.outputs[0], world_on)
    background.inputs['Color'].default_value = (.3, .5, .9, 1)
    for name, at, to in (('a', (.9, 0, .1), (6, 0, -.15)), ('b', (5.0, .1, .2), (0, 0, -.1)), ('c', (CUPOLA - .2, 0, -1.75), (CUPOLA + .05, 0, -3)), ('d', (1.2, -.75, .1), (1.2, 2, -.35)), ('e', (CUPOLA - .55, 0, -2.0), (CUPOLA + 1, 0, -2.3)), ('f', (3.2, .3, 0), (4.6, -.2, -1.0))):
        if '--only' in sys.argv and name not in sys.argv[sys.argv.index('--only') + 1]:
            continue
        cam.location = at
        d = Vector(to) - Vector(at)
        cam.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()
        scene.render.filepath = os.path.join(OUT, f'look-{name}.png')
        bpy.ops.render.render(write_still=True)


def bake(name):
    image = bpy.data.images.new(name, LIGHTMAP, LIGHTMAP, float_buffer=True, alpha=False)
    for o in meshes.values():
        nodes = o.data.materials[0].node_tree.nodes
        node = nodes.get('light') or nodes.new('ShaderNodeTexImage')
        node.name, node.image = 'light', image
        nodes.active = node
    bpy.ops.object.bake(type='DIFFUSE', pass_filter={'DIRECT', 'INDIRECT'}, margin=6, use_clear=True)
    image.filepath_raw, image.file_format = os.path.join(OUT, f'{name}.exr'), 'OPEN_EXR'
    image.save()


if '--look' in sys.argv:
    look()
    sys.exit()

# The painted faces keep their own colour, so their places on the sheet must be read by name
for o in meshes.values():
    for node in o.data.materials[0].node_tree.nodes:
        if node.type == 'TEX_IMAGE':
            uv = o.data.materials[0].node_tree.nodes.new('ShaderNodeUVMap')
            uv.uv_map = 'UVMap'
            o.data.materials[0].node_tree.links.new(uv.outputs[0], node.inputs[0])
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, 'inside.blend'))
for o in bpy.context.selected_objects:
    o.select_set(False)
for o in meshes.values():
    o.select_set(True)
for name, on_ in (('lamps', False), ('earth', True)):
    daylight(on_)
    bake(name)
    print('baked', name, flush=True)
# Only what the page reads goes along: a colour or a place on the sheet, and the way a shiny thing faces
glass.select_set(True)
for name in ('paint', 'metal'):
    layers = meshes[name].data.uv_layers
    layers.remove(layers['UVMap'])
for name in ('faces', 'glow'):
    colours = meshes[name].data.color_attributes
    colours.remove(colours[0])
bpy.ops.export_scene.gltf(
    filepath=os.path.join(OUT, 'inside.glb'), use_selection=True, export_format='GLB', export_materials='NONE',
    export_vertex_color='ACTIVE', export_yup=True, export_normals=True, export_tangents=False,
)
