"""The cloth of the spacesuits, painted from nothing: python cloth.py WORK_DIR writes sheet-suit.png there.

It holds only light and dark: folds, seams and stitches, on white. The colour of a suit is laid over it
at the corners of its mesh (suits.py), so one sheet does for all of them. A patch goes once round a limb, or round half
the body, and meets itself there; around it, the folds go on for PAD pixels.
"""
import os
import sys

import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageOps

SIZE = 2048
PAD = 60
# Where each patch is, in pixels: left, top, right, bottom
PATCHES = {'arm': (0, 0, 1024, 880), 'leg': (0, 880, 1024, 2048), 'body': (1024, 0, 2048, 1024), 'pack': (1024, 1024, 1600, 2048),
           'plain': (1600, 1024, 2048, 1472), 'glove': (1600, 1472, 2048, 1760), 'front': (1600, 1760, 2048, 2048)}


def where(patch, u, v, pad=PAD):
    """A place on a patch, u across and v down from 0 to 1, as the sheet has it: v upwards"""
    x0, y0, x1, y1 = PATCHES[patch]
    return (x0 + pad + u * (x1 - x0 - 2 * pad)) / SIZE, 1 - (y0 + 6 + v * (y1 - y0 - 12)) / SIZE


def blur(a, r):
    """A soft average, going round at the sides"""
    for axis, mode in ((1, 'wrap'), (0, 'edge')):
        k = np.exp(-(np.arange(-int(r * 2.5) - 1, int(r * 2.5) + 2) / r) ** 2 / 2)
        k /= k.sum()
        n = len(k) // 2
        wide = np.pad(a, [(n, n) if i == axis else (0, 0) for i in (0, 1)], mode=mode)
        a = np.apply_along_axis(np.convolve, axis, wide, k, 'valid')
    return a


class Cloth:
    """A height for every pixel, w round and h along, to be lit from above"""

    def __init__(self, w, h, seed):
        self.w, self.h, self.r = w, h, np.random.default_rng(seed)
        self.high = np.zeros((h, w), 'f')
        self.dark = np.ones((h, w), 'f')

    def fold(self, x, y, long, thick, up, turn=0., bend=0.):
        """One fold, its middle at x, y: a crest with a steep side and a slack one, that dies away at both ends"""
        n = int(long * .62 + thick * 5)
        yy, xx = np.mgrid[-n:n + 1, -n:n + 1].astype('f')
        a = xx * np.cos(turn) + yy * np.sin(turn)
        d = -xx * np.sin(turn) + yy * np.cos(turn) - bend * (a / long) ** 2 * long
        thin = thick * (1.15 - .5 * np.minimum(1, np.abs(a) / long * 2))
        shape = np.where(d < 0, np.exp(-(d / thin / 1.7) ** 2), np.exp(-(d / thin / .8) ** 2)) * np.clip(1 - (2 * a / long) ** 2, 0, 1) ** .8 * up
        rows = np.arange(-n, n + 1) + int(y)
        ok = (rows >= 0) & (rows < self.h)
        columns = (np.arange(-n, n + 1) + int(x)) % self.w
        np.add.at(self.high, (rows[ok][:, None], columns[None]), shape[ok])

    def folds(self, count, y0, y1, long, thick, up, turn=.12, bend=.12, middle=None, spread=.2):
        """Many of them between the rows y0 and y1, given in fractions; `middle` gathers them round one side of the limb"""
        r = self.r
        for _ in range(count):
            x = r.uniform(0, 1) if middle is None else r.normal(r.choice(np.atleast_1d(middle)), spread)
            self.fold(x * self.w, r.uniform(y0, y1) * self.h, r.uniform(*long) * self.w, r.uniform(*thick), r.uniform(*up) * r.choice((1, 1, -.7)), r.normal(0, turn), r.normal(0, bend))

    def grain(self, wide, tall, up):
        """Fine wrinkles, longer one way than the other"""
        a = self.r.standard_normal((self.h, self.w)).astype('f')
        fx, fy = np.fft.rfftfreq(self.w), np.fft.fftfreq(self.h)
        a = np.fft.irfft2(np.fft.rfft2(a) * np.exp(-2 * np.pi ** 2 * ((fx * wide) ** 2 + (fy[:, None] * tall) ** 2)), (self.h, self.w))
        self.high += (1 - np.minimum(1, np.abs(a / a.std()) * .9)) ** 2 * up

    def seam(self, y, x=None, pucker=1., stitches=2):
        """Sewn round at the row y, or down at the column x: a groove that pulls the cloth about it, and its stitches"""
        r = self.r
        along = np.arange(self.w if x is None else self.h)
        line = (y * self.h if x is None else x * self.w) + 2.2 * np.sin(along / along.size * 2 * np.pi * 2 + r.uniform(0, 6))
        other = np.arange(self.h if x is None else self.w)[:, None]
        d = other - line[None]
        puffs = np.interp(along, np.linspace(0, along.size, 48), np.r_[(p := r.uniform(.3, 1, 47)), p[0]])
        pull = np.exp(-(np.abs(d) - 11) ** 2 / 90) * puffs * 5 * pucker - np.exp(-(d / 3.2) ** 2) * 5
        dark = 1 - .26 * np.exp(-(d / 1.5) ** 2)
        for k in range(stitches):
            off = (k * 2 - stitches + 1) * 7.5 if stitches > 1 else 7.5
            dark *= 1 - .3 * np.exp(-((d - off) / 1.3) ** 2) * (along % 11 < 7)[None]
        if x is None:
            self.high += pull
            self.dark *= dark
        else:
            self.high += pull.T
            self.dark *= dark.T

    def light(self, strength=1.):
        """The cloth as seen: lit from above, darker in its folds"""
        a = blur(self.high, 1.1)
        down, across = np.gradient(np.pad(a, 1, 'wrap'))
        down, across = down[1:-1, 1:-1], across[1:-1, 1:-1]
        nz = 1 / np.sqrt(1 + (down * .55) ** 2 + (across * .55) ** 2)
        lit = (.62 + down * .55 * .62 * 1 + across * .55 * .2) * nz / .62
        deep = np.clip((blur(a, 13) - a) / 9, 0, 1) + np.clip((blur(a, 34) - a) / 16, 0, 1) * .6
        shade = 1 + (np.clip(lit, .25, 1.35) - 1) * .5 * strength - deep * .3 * strength
        shade = np.clip(shade, .2, 1.12)
        # The threads that stop a tear, a few millimetres apart
        y, x = np.mgrid[0:self.h, 0:self.w]
        shade *= (1 - .035 * ((x % 8) == 0) - .035 * ((y % 8) == 0)) * (1 + self.r.standard_normal(shade.shape) * .012)
        shade *= self.dark
        # White cloth is blue in the shade, and a little brown where it is sewn
        cool, brown = np.clip((1 - shade) * 1.6, 0, 1)[..., None], np.clip((1 - self.dark) * 2, 0, 1)[..., None]
        tone = np.array([1, .992, .972]) * (1 - cool) + np.array([.94, .985, 1.06]) * cool
        return np.clip(.955 * shade[..., None] * (tone * (1 - brown) + np.array([1, .95, .86]) * brown), 0, 1)


def arm(w, h):
    c = Cloth(w, h, 3)
    # The shoulder, a cap of stiff cloth over the bearing; the elbow; the lower arm, which ends in a wide cuff
    c.folds(26, .02, .24, (.18, .45), (7, 14), (5, 11), .5, .3)
    c.folds(34, .3, .5, (.2, .55), (5, 10), (6, 13), .1, .16)
    c.folds(46, .46, .68, (.22, .6), (5, 9), (8, 16), .08, .18, (.25, .7), .16)
    c.folds(24, .68, .9, (.2, .45), (6, 12), (4, 9), .5, .3)
    c.grain(16, 5, 1.2), c.grain(5, 3, .8)
    for y, p in ((.27, 1), (.45, .8), (.7, 1), (.915, 1.2)):
        c.seam(y, pucker=p)
    c.seam(0, .5, .6)
    return c.light(.78)


def leg(w, h):
    c = Cloth(w, h, 5)
    c.folds(26, .02, .3, (.2, .5), (8, 15), (5, 11), .45, .3)
    c.folds(34, .3, .43, (.2, .5), (5, 10), (6, 12), .12, .16)
    c.folds(50, .42, .62, (.24, .62), (5, 10), (8, 16), .07, .18, (.25, .75), .17)
    c.folds(26, .62, .8, (.2, .45), (6, 13), (5, 10), .45, .3)
    c.folds(22, .8, .97, (.15, .4), (5, 10), (4, 9), .3, .3)
    c.grain(18, 6, 1.2), c.grain(5, 3, .8)
    for y, p in ((.29, 1.1), (.43, .8), (.62, .8), (.8, 1.2)):
        c.seam(y, pucker=p)
    c.seam(0, .5, .6)
    return c.light(.78)


def body(w, h):
    """Half way round: its sides are under the arms"""
    c = Cloth(w, h, 8)
    c.folds(30, .0, .42, (.12, .35), (8, 16), (4, 9), .7, .3)
    c.folds(34, .4, .62, (.18, .5), (6, 12), (6, 13), .12, .2)
    c.folds(34, .62, .98, (.16, .45), (7, 14), (5, 11), .4, .3)
    c.grain(18, 7, 1.2), c.grain(5, 4, .8)
    for y, p in ((.4, 1), (.6, 1.2)):
        c.seam(y, pucker=p)
    c.seam(0, .5, .7), c.seam(0, .02, .7)
    return c.light()


def pack(w, h):
    """The cover of the life support: flat, sewn all round, a pocket below"""
    c = Cloth(w, h, 11)
    c.folds(40, 0, 1, (.12, .4), (6, 13), (2, 6), 1.2, .3)
    c.grain(16, 12, 0.9), c.grain(5, 5, .8)
    for y in (.06, .3, .7, .93):
        c.seam(y, pucker=1.1)
    for x in (.12, .88):
        c.seam(0, x, 1.1)
    return c.light(.9)


def plain(w, h):
    c = Cloth(w, h, 14)
    c.folds(30, 0, 1, (.15, .5), (6, 13), (3, 8), 1.1, .3)
    c.grain(14, 9, 1.0), c.grain(5, 4, .8)
    c.seam(.5), c.seam(0, .5)
    return c.light(.9)


def glove(w, h):
    c = Cloth(w, h, 17)
    c.folds(70, 0, 1, (.08, .3), (3, 6), (3, 7), .25, .3)
    c.grain(9, 3, 1.0)
    for y in (.16, .55):
        c.seam(y, stitches=1)
    return c.light()


def front():
    """The box on the chest: a display, warnings and switches. Its words are backwards, as one reads them in a mirror on the wrist"""
    k = 4
    x0, y0, x1, y1 = PATCHES['front']
    im = Image.new('RGB', ((x1 - x0) * k, (y1 - y0) * k), (52, 57, 66))
    d = ImageDraw.Draw(im)
    bold = lambda s: ImageFont.truetype('/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf', s * k)  # noqa: E731
    box = lambda a, b, c, e, fill, line=None, r=4, wide=2: d.rounded_rectangle([a * k, b * k, c * k, e * k], r * k, fill=fill, outline=line, width=wide * k)  # noqa: E731

    def text(x, y, s, size, fill=(235, 236, 232)):
        w, h = int(bold(size).getlength(s)) + 4, size * k * 2
        word = Image.new('L', (w, h))
        ImageDraw.Draw(word).text((w / 2, h / 2), s, 255, bold(size), 'mm')
        im.paste(fill, (x * k - w // 2, y * k - h // 2), ImageOps.mirror(word))
    # The display
    box(20, 18, 292, 88, (12, 14, 16), (150, 154, 158), 7)
    text(156, 54, 'SOP P  5900', 32, (255, 92, 40))
    # Switches in their rows, each with its name
    for i, (name, c) in enumerate((('FAN', (236, 236, 232)), ('COMM', (242, 196, 40)), ('LAMP', (236, 236, 232)))):
        x = 60 + i * 96
        box(x - 40, 104, x + 40, 178, (34, 37, 43), (120, 126, 134), 5), text(x, 119, name, 15)
        box(x - 11, 130, x + 11, 170, c, (16, 16, 18), 4)
    # Warnings in yellow and black, and a strip of colours for the hoses
    for i in range(14):
        a = 312 + i * 20
        d.polygon([(q * k, r * k) for q, r in ((a, 18), (a + 10, 18), (a - 2, 42), (a - 12, 42))], fill=(240, 190, 30))
    box(290, 14, 314, 46, (52, 57, 66), r=0), box(430, 14, 448, 46, (52, 57, 66), r=0)
    box(314, 54, 430, 112, (206, 34, 30), (236, 236, 232), 5), text(372, 74, 'PURGE', 18), text(372, 96, 'OPEN / SHUT', 13)
    box(314, 122, 430, 178, (30, 92, 190), (236, 236, 232), 5), text(372, 142, 'WATER', 18), text(372, 163, 'ON   OFF', 13)
    # Oxygen: a dial from off to outside
    box(20, 194, 428, 272, (222, 222, 214), (90, 92, 96), 6)
    for i, word in enumerate(('OFF', 'IV', 'PRESS', 'EVA')):
        x = 74 + i * 100
        text(x, 220, word, 19, (30, 32, 36)), box(x - 30, 238, x + 30, 260, ((60, 62, 66), (240, 190, 30), (30, 92, 190), (206, 34, 30))[i], r=4)
    return np.asarray(im.resize((x1 - x0, y1 - y0), Image.LANCZOS), 'f') / 255


def draw(path):
    sheet = np.ones((SIZE, SIZE, 3), 'f') * .9
    for name, (x0, y0, x1, y1) in PATCHES.items():
        if name == 'front':
            sheet[y0:y1, x0:x1] = front()
            continue
        w, h = x1 - x0 - 2 * PAD, y1 - y0
        a = globals()[name](w, h)
        sheet[y0:y1, x0:x1] = np.concatenate([a[:, -PAD:], a, a[:, :PAD]], 1)
    Image.fromarray((sheet * 255 + .5).astype('uint8')).save(path)


if __name__ == '__main__':
    draw(os.path.join(sys.argv[1], 'sheet-suit.png'))
