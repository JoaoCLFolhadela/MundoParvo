"""Model one room of the inside of the station, light it, and write what src/space/inside/ shows.

Our own model, drawn after NASA's public domain photographs. The light is worked out here once, by path tracing, and
shipped as pictures: `lamps` (the station's own lights) and, where there are windows, `earth` (daylight off the Earth),
so that a phone only has to lay them over the colours.

    python -m venv venv && venv/bin/pip install bpy pillow numpy oidn tbb
    venv/bin/python scripts/iss-inside/build.py ROOM WORK_DIR [--draft | --look [LETTERS]]

ROOM is a file in rooms/. The painted sheets must be in WORK_DIR's parent first (atlas.py). --look renders quick
pictures of the model instead of painting its light. run.sh does everything.
"""
import importlib
import os
import sys

sys.path.insert(0, os.path.dirname(__file__))
name, out, *flags = sys.argv[1:]
os.makedirs(out, exist_ok=True)

import atlas  # noqa: E402

atlas.DIR = os.path.dirname(os.path.abspath(out))
import kit  # noqa: E402

room = importlib.import_module(f'rooms.{name}')
room.build()
options = dict(room.OPTIONS)
if '--draft' in flags:
    options |= {'size': 1024, 'samples': 24}
if '--look' in flags:
    options['look'] = ''.join(flags[flags.index('--look') + 1:])
kit.write(out, room.PLACE, room.LOOKS, **options)
