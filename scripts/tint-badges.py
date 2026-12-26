"""
Draws the higher-laurel versions of a growing badge: the same painting with its slate field turned blue
(silver), green (gold) or crimson (crowned), as the rank shields go. Writes <art>-blue/green/red.webp.

    python3 scripts/tint-badges.py            # needs pillow, numpy, scipy
Add a new growing badge's art to ARTS first. Run it again after replacing a painting.
"""
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage

ARTS = ['ten-pins', 'hundred-pins', 'cartographer', 'grand-tour', 'cover-to-cover', 'perfect',
        'know-it-all', 'creature-of-habit', 'heavens', 'craft']
FIELDS = {'blue': (38, 66, 112), 'green': (34, 82, 58), 'red': (122, 28, 24)}
DIR = Path(__file__).resolve().parent.parent / 'src/assets/badges'

for art in ARTS:
    image = np.asarray(Image.open(DIR / f'{art}.webp').convert('RGBA')).astype(float)
    rgb = image[..., :3]
    high, low = rgb.max(2), rgb.min(2)
    y, x = np.mgrid[:256, :256]
    # The slate: dark, nearly grey, inside the rim, and in patches too big to be an outline
    slate = (high < 125) & (high - low < 30) & (np.hypot(x - 127.5, y - 127.5) < 108)
    patches, count = ndimage.label(ndimage.binary_opening(slate))
    sizes = np.bincount(patches.ravel())
    keep = np.isin(patches, [i for i in range(1, count + 1) if sizes[i] > 150])
    mix = ndimage.gaussian_filter(keep.astype(float), 0.7)[..., None]
    light = (rgb.mean(2) / 60)[..., None]
    for name, colour in FIELDS.items():
        out = image.copy()
        out[..., :3] = rgb * (1 - mix) + np.clip(np.array(colour) * light, 0, 255) * mix
        Image.fromarray(out.astype(np.uint8), 'RGBA').save(DIR / f'{art}-{name}.webp', quality=88, method=6)
