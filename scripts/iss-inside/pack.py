"""Clean a room's baked light of its grain and write the pictures the page loads: python pack.py ROOM WORK_DIR public/space/inside
With `sheets` for a room, the painted faces instead.

Light is kept as the square root of its strength over 4 (LIGHT_TOP in src/space/inside/insideViewer.ts).
"""
import os
import sys

import bpy
import numpy as np
from PIL import Image

ROOM, OUT, PUBLIC = sys.argv[1:4]
try:
    import oidn  # pip install oidn tbb, with tbb's folder in LD_LIBRARY_PATH
except (ImportError, OSError):
    oidn = None


def clean(a):
    if oidn is None:
        return a
    a = np.ascontiguousarray(a, dtype=np.float32)
    out = np.zeros_like(a)
    device = oidn.NewDevice()
    oidn.CommitDevice(device)
    f = oidn.NewFilter(device, 'RT')
    oidn.SetSharedFilterImage(f, 'color', a, oidn.FORMAT_FLOAT3, a.shape[1], a.shape[0])
    oidn.SetSharedFilterImage(f, 'output', out, oidn.FORMAT_FLOAT3, a.shape[1], a.shape[0])
    oidn.CommitFilter(f)
    oidn.ExecuteFilter(f)
    print('oidn', oidn.GetDeviceError(device))
    return out


if ROOM == 'sheets':
    for file in os.listdir(OUT):
        if not (file.startswith('sheet-') and file.endswith('.png')):
            continue
        sheet = Image.open(os.path.join(OUT, file)).convert('RGB')
        sheet.save(f'{PUBLIC}/{file[:-4]}.webp', quality=82, method=6)
        sheet.resize((sheet.width // 2, sheet.height // 2), Image.LANCZOS).save(f'{PUBLIC}/{file[:-4]}-small.webp', quality=84, method=6)
    sys.exit()

for name in ('lamps', 'earth'):
    exr = os.path.join(OUT, f'{name}.exr')
    if not os.path.exists(exr):
        continue
    image = bpy.data.images.load(exr)
    w, h = image.size
    px = np.empty(w * h * 4, 'f')
    image.pixels.foreach_get(px)
    a = clean(np.sqrt((px.reshape(h, w, 4)[::-1, :, :3] / 4).clip(0, 1)))
    print(name, 'mean', a.mean(), 'peak', np.percentile(a, [50, 90, 99, 99.9]))
    Image.fromarray((a.clip(0, 1) * 255 + .5).astype('uint8')).save(f'{PUBLIC}/{ROOM}-{name}.webp', quality=88, method=6)
