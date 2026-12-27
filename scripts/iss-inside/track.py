"""The ground under one lap of the station, as eight sharp strips for the Cupola's windows.

    python scripts/iss-inside/track.py world.topo.bathy.200407.3x21600x10800.jpg public/space/inside/track

Source: NASA Blue Marble Next Generation, July 2004 (public domain), from assets.science.nasa.gov. Each strip is 45
degrees of the lap by 11.25 degrees across, 1.2 km a pixel. The path is the one in src/space/inside/lap.ts: keep the
figures below the same in both.
"""
import sys

import numpy as np
from PIL import Image
from scipy.ndimage import map_coordinates

TILT = np.radians(51.64)
DRIFT = 92.9 / 1436.07      # how much of a turn the Earth makes in one lap
OVER = (np.radians(38.7), np.radians(-9.2))  # Lisbon, on the way up
W, H, STRIPS = 4096, 1024, 8

Image.MAX_IMAGE_PIXELS = None
image = np.asarray(Image.open(sys.argv[1]).convert('RGB'))
rows, cols = image.shape[:2]
phase0 = np.arcsin(np.sin(OVER[0]) / np.sin(TILT))
lon0 = OVER[1] - np.arctan2(np.cos(TILT) * np.sin(phase0), np.cos(phase0)) + DRIFT * phase0

for k in range(STRIPS):
    phase = (k + (np.arange(W) + .5) / W) * np.pi / 4
    across = np.radians(5.625) * (1 - 2 * (np.arange(H) + .5) / H)[:, None]   # left of the path at the top
    x, y = np.cos(across) * np.cos(phase), np.cos(across) * np.sin(phase)
    z = np.sin(across) * np.ones_like(phase)
    # The lap's plane, tilted, then the turning Earth taken off
    north = y * np.sin(TILT) + z * np.cos(TILT)
    flat = y * np.cos(TILT) - z * np.sin(TILT)
    lon = np.arctan2(flat, x) + lon0 - DRIFT * phase
    lat = np.arcsin(north.clip(-1, 1))
    at = [(.5 - lat / np.pi) * rows - .5, ((lon / (2 * np.pi) + .5) % 1) * cols - .5]
    out = np.stack([map_coordinates(image[..., c], at, order=1, mode='grid-wrap', output='float32') for c in range(3)], -1)
    Image.fromarray(out.clip(0, 255).astype('uint8')).save(f'{sys.argv[2]}/{k}.jpg', quality=80, progressive=True)
    print(k, flush=True)
