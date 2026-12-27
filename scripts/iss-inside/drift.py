"""The small things that float about in the rooms: python drift.py WORK_DIR public/space/inside

They move, so no light is painted on them: src/space/inside/drift.ts lights them by what is around the visitor, and says
where each one is. Every thing is a mesh called NAME-paint, with NAME-SHEET for what is painted on it.
"""
import os
import subprocess
import sys

OUT, PUBLIC = sys.argv[1:3]
sys.path.insert(0, os.path.dirname(__file__))

import atlas  # noqa: E402

atlas.DIR = os.path.abspath(OUT)
from kit import *  # noqa: E402,F401,F403
from kit import groups  # noqa: E402


def drink(word):
    m = Matrix()
    pouch(m, word, .11, .16, .035)
    rod((.02, .07, 0), (.03, .17, .01), .004, 'cloth', sides=8), box((.022, .02, .016), (.02, .076, 0), 'blue', bevel=.004)


def pen():
    m = frame((0, 0, 0), (1, 0, 0))
    tube(m, [(0, -.07), (.0044, -.0695), (.0047, -.06), (.0047, .045), (.0042, .05), (.0012, .064), (.0005, .067), (0, .067)], 'blue', sides=14)
    tube(m, [(.005, -.07), (.0052, -.069), (.0052, -.034), (.005, -.033)], 'silver', sides=14)
    box((.036, .0016, .0026), (-.052, 0, .0072), 'silver', bevel=.0006)


def spoon():
    hose([(-.1, 0, 0), (-.04, 0, .002), (.03, 0, .001), (.062, 0, -.003)], .0036, 'silver', sides=8, steps=6)
    n = 12
    rows = [[Vector((.086 + .028 * a, .019 * b * math.sqrt(max(0, 1 - a * a)), -.009 * (1 - a * a) * (1 - b * b))) for b in (2 * j / n - 1 for j in range(n + 1))] for a in (2 * i / n - 1 for i in range(n + 1))]
    cloth(rows, 'silver')


def torch():
    m = frame((0, 0, 0), (1, 0, 0))
    tube(m, [(0, -.075), (.012, -.075), (.0135, -.072), (.0135, .03), (.0195, .045), (.0205, .052), (.0205, .07), (.0185, .072), (.0175, .064), (0, .062)], 'dark', sides=20)
    tube(m, [(.0142, -.02), (.0148, -.018), (.0148, .004), (.0142, .006)], 'yellow', sides=20)
    disc(at(m, 0, 0, .066), .0172, (.9, .9, .82), sides=20), box((.018, .009, .006), (.018, 0, .015), 'red', bevel=.002)


def spanner():
    box((.13, .016, .006), (0, 0, 0), 'steel', bevel=.002)
    for x, r in ((-.075, .019), (.075, .016)):
        ring(Matrix.Translation((x, 0, 0)), r * .8, .0052, 'steel', 'paint', sides=24)


THINGS = {'drink': lambda: drink('food0'), 'soup': lambda: drink('food4'), 'pen': pen, 'spoon': spoon, 'torch': torch, 'spanner': spanner}
os.makedirs(OUT, exist_ok=True)
for o in scene.objects:
    o.select_set(False)
done = []
for name, draw in THINGS.items():
    groups.clear()
    draw()
    for group, objects in list(groups.items()):
        o = join(group, objects)
        sheet_ = group.partition('-')[2]
        o.name = o.data.name = f"{name}-{sheet_ or 'paint'}"
        if sheet_:
            o.data.color_attributes.remove(o.data.color_attributes[0])
        else:
            o.data.uv_layers.remove(o.data.uv_layers[0])
        o.select_set(False)
        done.append(o)
        print(o.name, len(o.data.polygons))
for o in done:
    o.select_set(True)
raw = os.path.join(OUT, 'drift.glb')
bpy.ops.export_scene.gltf(filepath=raw, use_selection=True, export_format='GLB', export_materials='NONE', export_vertex_color='ACTIVE', export_yup=True, export_normals=True)
subprocess.run(['npx', '--yes', '@gltf-transform/cli@4.5', 'meshopt', raw, os.path.join(PUBLIC, 'drift.glb'), '--level', 'medium'], check=True)
