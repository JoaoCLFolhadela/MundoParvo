"""The painted faces inside the station: rack fronts, control panels, screens, signs and small print, eight to a sheet.

Drawn from scratch after NASA's public domain photographs: python atlas.py WORK_DIR writes the sheets there.
Each cell is 1024 x 2048 px, for a rack 1.02 m wide and 2.05 m tall.
"""
import os
import random
import sys

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

CELL = (1024, 2048)
SHEET = 4096
SHEETS = {
    'us': ['water', 'oxygen', 'avionics', 'deck', 'lockers', 'panel', 'stall', 'screens'],
    'lab': ['express', 'fire', 'glovebox', 'robotics', 'galley', 'air', 'signs', 'bits'],
    'sci': ['biolab', 'fluids', 'drawers', 'body', 'cells', 'flow', 'freezer', 'console'],
    'ru': ['fgb', 'boards', 'switches', 'cabin', 'command', 'hold', 'stickers', 'machine'],
}
DIR = '.'
BOLD = '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf'
PLAIN = '/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf'

WHITE = (226, 225, 217)
DARK = (52, 54, 58)


def font(size, bold=True):
    return ImageFont.truetype(BOLD if bold else PLAIN, size)


class Face:
    def __init__(self, seed, base=WHITE, tag='ISS'):
        self.r = random.Random(seed)
        self.tag = tag
        self.im = Image.new('RGB', CELL, base)
        self.d = ImageDraw.Draw(self.im)

    def screw(self, x, y, s=7):
        self.d.ellipse([x - s, y - s, x + s, y + s], fill=(150, 150, 146), outline=(92, 92, 90))
        self.d.line([x - s + 3, y, x + s - 3, y], fill=(80, 80, 80), width=2)

    def panel(self, x0, y0, x1, y1, fill=WHITE, screws=True, gap=5):
        """A plate with a dark seam, a lit upper edge and screws along its rim"""
        d = self.d
        d.rounded_rectangle([x0, y0, x1, y1], 14, fill=(70, 70, 68))
        d.rounded_rectangle([x0 + gap, y0 + gap, x1 - gap, y1 - gap], 11, fill=fill)
        light = tuple(min(255, c + 16) for c in fill)
        d.line([x0 + 16, y0 + gap + 2, x1 - 16, y0 + gap + 2], fill=light, width=3)
        if screws:
            nx = max(1, round((x1 - x0) / 190))
            ny = max(1, round((y1 - y0) / 190))
            for i in range(nx + 1):
                x = x0 + 24 + (x1 - x0 - 48) * i / nx
                self.screw(x, y0 + 24), self.screw(x, y1 - 24)
            for i in range(1, ny):
                y = y0 + 24 + (y1 - y0 - 48) * i / ny
                self.screw(x0 + 24, y), self.screw(x1 - 24, y)

    def text(self, x, y, words, size=22, fill=(40, 40, 42), bold=True, anchor='la'):
        self.d.text((x, y), words, font=font(size, bold), fill=fill, anchor=anchor)

    def label(self, x, y, lines, w=150, fill=(247, 247, 243), ink=(30, 30, 32), size=17):
        h = 12 + len(lines) * (size + 5)
        self.d.rectangle([x, y, x + w, y + h], fill=fill, outline=(170, 170, 165))
        for i, line in enumerate(lines):
            self.text(x + 8, y + 6 + i * (size + 5), line, size, ink)

    def hazard(self, x, y, w, h):
        tile = Image.new('RGB', (int(w), int(h)), (236, 186, 40))
        t = ImageDraw.Draw(tile)
        for k in range(-int(h), int(w), 36):
            t.polygon([(k, h), (k + 18, h), (k + 18 + h, 0), (k + h, 0)], fill=(30, 30, 30))
        self.im.paste(tile, (int(x), int(y)))

    def velcro(self, x, y, w=54, h=54, fill=(196, 188, 164)):
        self.d.rectangle([x, y, x + w, y + h], fill=fill)
        for _ in range(int(w * h / 14)):
            px, py = x + self.r.random() * w, y + self.r.random() * h
            k = self.r.randint(-22, 14)
            self.d.point([px, py], fill=tuple(max(0, c + k) for c in fill))

    def vent(self, x, y, w, h, step=22):
        self.d.rounded_rectangle([x, y, x + w, y + h], 10, fill=(150, 152, 146), outline=(90, 90, 88), width=3)
        for j in range(int((h - 20) / step)):
            for i in range(int((w - 20) / step)):
                a, b = x + 14 + i * step, y + 14 + j * step
                self.d.rounded_rectangle([a, b, a + step - 7, b + step - 7], 3, fill=(38, 40, 40))

    def fan(self, x, y, r):
        """A round outlet, slits set in a sunburst"""
        self.d.ellipse([x - r, y - r, x + r, y + r], fill=(214, 213, 206), outline=(120, 120, 116), width=3)
        for ring, count in ((0.8, 26), (0.52, 18), (0.26, 9)):
            for i in range(count):
                a = 2 * np.pi * i / count
                c, s = np.cos(a), np.sin(a)
                self.d.line([x + r * (ring - 0.1) * c, y + r * (ring - 0.1) * s, x + r * (ring + 0.1) * c, y + r * (ring + 0.1) * s], fill=(36, 36, 36), width=max(3, int(r * 0.06)))

    def plug(self, x, y, r=26, ring=(120, 122, 124)):
        self.d.ellipse([x - r, y - r, x + r, y + r], fill=ring, outline=(60, 60, 60), width=3)
        self.d.ellipse([x - r * .66, y - r * .66, x + r * .66, y + r * .66], fill=(34, 34, 36))
        for i in range(7):
            a = i * 2 * np.pi / 7
            px, py = x + np.cos(a) * r * .38, y + np.sin(a) * r * .38
            self.d.ellipse([px - 3, py - 3, px + 3, py + 3], fill=(200, 180, 110))

    def scatter(self, n):
        """The small print and velcro that thirty years of living leaves on every wall"""
        for _ in range(n):
            # Only where the wall is bare
            for _ in range(40):
                x, y = self.r.randint(50, 830), self.r.randint(50, 1930)
                bare = np.asarray(self.im.crop((x - 12, y - 12, x + 130, y + 72)))
                if bare.std() < 7 and bare.mean() > 130:
                    break
            else:
                return
            k = self.r.random()
            if k < 0.45:
                self.velcro(x, y, self.r.choice([40, 54, 90]), self.r.choice([40, 54]), self.r.choice([(196, 188, 164), (222, 218, 204), (72, 92, 140)]))
            elif k < 0.8:
                self.label(x, y, [f'{self.tag}-{self.r.randint(100, 999)}', f'J{self.r.randint(10, 99)} / P{self.r.randint(10, 99)}'], 112, size=14)
            else:
                self.d.rectangle([x, y, x + 70, y + 46], fill=(240, 200, 60), outline=(120, 90, 10))
                self.text(x + 35, y + 23, 'CAUTION', 13, anchor='mm')

    def done(self):
        grain = np.random.default_rng(self.r.randint(0, 9999)).normal(0, 1, (CELL[1] // 128, CELL[0] // 128))
        soft = np.asarray(Image.fromarray((grain * 24 + 128).clip(0, 255).astype('uint8')).resize(CELL, Image.BICUBIC), dtype='int16') - 128
        out = np.asarray(self.im, dtype='int16') + (soft[..., None] // 9)
        return Image.fromarray(out.clip(0, 255).astype('uint8'))


def water():
    f = Face(1)
    f.panel(0, 0, 1024, 330)
    f.text(70, 70, 'WATER RECOVERY SYSTEM', 46)
    f.text(70, 126, 'RACK 2   NOD3F1', 30, (90, 90, 92))
    f.vent(700, 190, 260, 100)
    f.panel(0, 330, 640, 1000)
    f.d.ellipse([110, 440, 530, 860], fill=(168, 170, 170), outline=(84, 84, 84), width=6)
    f.d.ellipse([160, 490, 480, 810], fill=(190, 192, 192), outline=(110, 110, 110), width=4)
    for i in range(12):
        a = i * np.pi / 6
        f.screw(320 + 185 * np.cos(a), 650 + 185 * np.sin(a), 11)
    f.text(320, 650, 'DISTILLATION', 28, anchor='mm')
    f.text(320, 684, 'ASSEMBLY', 28, anchor='mm')
    f.panel(640, 330, 1024, 1000, (206, 206, 200))
    for i in range(3):
        for j in range(4):
            f.plug(730 + i * 95, 450 + j * 110, 34, [(120, 122, 124), (70, 110, 70), (150, 140, 90)][(i + j) % 3])
    f.panel(0, 1000, 1024, 1480)
    f.d.rounded_rectangle([90, 1090, 470, 1390], 12, fill=(30, 34, 40))
    for i, (word, col) in enumerate([('PROCESS', (90, 230, 120)), ('TANK 62%', (90, 220, 230)), ('PUMP OK', (90, 230, 120)), ('FILTER 41 D', (240, 200, 90))]):
        f.text(120, 1120 + i * 62, word, 40, col)
    f.hazard(560, 1090, 380, 44)
    f.label(560, 1160, ['POTABLE WATER', 'DO NOT DISCONNECT', 'WHILE PUMP IS RUNNING'], 330, size=24)
    f.panel(0, 1480, 520, 2048)
    f.panel(520, 1480, 1024, 2048, (212, 211, 204))
    f.fan(770, 1760, 150)
    f.label(80, 1580, ['BRINE FILTER', 'SPARE'], 220, (236, 196, 62), size=28)
    f.scatter(9)
    return f.done()


def oxygen():
    f = Face(2)
    f.panel(0, 0, 1024, 420, (214, 214, 208))
    f.text(70, 70, 'OXYGEN GENERATION SYSTEM', 44)
    f.text(70, 126, 'NOD3A2', 30, (90, 90, 92))
    f.vent(80, 220, 860, 130)
    f.panel(0, 420, 700, 1240)
    f.d.rounded_rectangle([90, 520, 610, 1140], 30, fill=(180, 181, 178), outline=(90, 90, 90), width=6)
    f.d.rounded_rectangle([140, 570, 560, 1090], 20, fill=(202, 202, 198), outline=(120, 120, 120), width=3)
    f.text(350, 780, 'O₂', 150, (58, 96, 156), anchor='mm')
    f.text(350, 900, 'CELL STACK', 34, anchor='mm')
    f.hazard(140, 1040, 420, 40)
    f.panel(700, 420, 1024, 1240, (200, 200, 196))
    for j in range(6):
        f.plug(862, 510 + j * 125, 44, [(70, 110, 70), (120, 122, 124), (90, 110, 150)][j % 3])
    f.panel(0, 1240, 1024, 1640)
    f.d.rounded_rectangle([90, 1320, 420, 1560], 10, fill=(28, 32, 36))
    f.text(115, 1345, 'STANDBY', 40, (240, 200, 90))
    f.text(115, 1405, 'O₂  5.4 KG/D', 34, (90, 220, 230))
    f.text(115, 1460, 'H₂ VENT OPEN', 34, (90, 230, 120))
    f.fan(760, 1440, 140)
    f.panel(0, 1640, 1024, 2048)
    f.scatter(11)
    return f.done()


def avionics():
    f = Face(3, (208, 207, 200))
    y = 0
    for k, h in enumerate([300, 260, 340, 260, 420, 468]):
        f.panel(0, y, 1024, y + h, [(214, 213, 206), (190, 191, 188), (222, 221, 213)][k % 3])
        if k % 2 == 0:
            for i in range(8):
                f.plug(110 + i * 115, y + h * 0.62, 34, [(120, 122, 124), (70, 110, 70), (150, 140, 90)][i % 3])
        else:
            f.vent(80, y + 60, 560, h - 120)
            for i in range(4):
                f.d.ellipse([720 + i * 60, y + h / 2 - 12, 744 + i * 60, y + h / 2 + 12], fill=[(90, 230, 120), (90, 230, 120), (240, 180, 60), (60, 70, 60)][i])
        f.text(60, y + 44, f'AVIONICS {k + 1}', 26)
        y += h
    f.scatter(8)
    return f.done()


def deck():
    f = Face(4)
    f.panel(0, 0, 1024, 680)
    f.vent(110, 120, 800, 170, 26)
    f.fan(512, 470, 120)
    f.panel(0, 680, 1024, 1360, (220, 219, 211))
    f.panel(0, 1360, 1024, 2048)
    f.vent(110, 1760, 800, 170, 26)
    f.text(512, 1560, 'DECK', 66, (120, 120, 120), anchor='mm')
    f.scatter(16)
    return f.done()


def lockers():
    f = Face(5)
    for j in range(4):
        for i in range(2):
            x, y = i * 512, j * 512
            f.panel(x, y, x + 512, y + 512, (224, 223, 215) if (i + j) % 2 else (216, 215, 208))
            f.d.rounded_rectangle([x + 186, y + 400, x + 326, y + 440], 16, fill=(96, 98, 100))
            f.text(x + 60, y + 66, f'{"ABCD"[j]}{i + 1}', 30)
            f.label(x + 60, y + 130, [['FOOD', 'WIPES', 'TOWELS', 'SPARES', 'CLOTHES', 'BATTERIES', 'TAPE', 'FILTERS'][j * 2 + i], 'STOWAGE'], 200, size=28)
    f.scatter(10)
    return f.done()


def panel():
    f = Face(6)
    f.panel(0, 0, 1024, 700)
    f.panel(0, 700, 512, 1400, (218, 217, 210))
    f.panel(512, 700, 1024, 1400)
    f.panel(0, 1400, 1024, 2048, (222, 221, 214))
    f.fan(770, 1050, 130)
    f.vent(90, 1560, 380, 260)
    f.hazard(620, 560, 300, 36)
    f.scatter(20)
    return f.done()


def stall():
    f = Face(7, (232, 231, 224))
    f.panel(0, 0, 1024, 1024, (232, 231, 224))
    f.panel(0, 1024, 1024, 2048, (228, 227, 219))
    f.label(120, 160, ['BEFORE USE', '1  FAN ON', '2  CHECK LIGHT', '3  AIM WELL'], 420, size=44)
    f.label(620, 180, ['WHC', 'NOD3A1'], 240, (240, 200, 60), size=40)
    f.scatter(14)
    return f.done()


def screens():
    """Laptop and arm-control pictures, a keyboard, a lit keypad, and the marks that go on doors"""
    f = Face(8, (24, 25, 28))
    d = f.d
    # 0: the map every laptop on board shows, with the path over the ground
    d.rectangle([0, 0, 1024, 640], fill=(20, 52, 96))
    earth = Image.open('public/earth/day-small.jpg').convert('RGB').resize((1024, 512))
    f.im.paste(earth, (0, 64))
    path = [(x, 320 + 147 * np.sin(x / 1024 * 2 * np.pi * 1.07 + 0.6)) for x in range(0, 1024, 6)]
    d.line(path, fill=(255, 220, 90), width=5)
    d.ellipse([430, 150, 470, 190], outline=(255, 90, 70), width=6)
    d.rectangle([0, 0, 1024, 60], fill=(18, 26, 40)), d.rectangle([0, 580, 1024, 640], fill=(18, 26, 40))
    f.text(20, 14, 'WORLD MAP', 30, (190, 220, 240)), f.text(1000, 14, 'GMT 361 / 10:42', 30, (255, 220, 90), anchor='ra')
    # 1 and 2: the arm's cameras
    for k, x in enumerate((0, 512)):
        d.rectangle([x + 4, 644, x + 508, 1020], fill=(8, 20, 34))
        d.pieslice([x - 200, 800, x + 700, 1700], 180, 360, fill=(46, 104, 160))
        d.line([x + 80, 1000, x + 220, 820, x + 380, 780 + k * 40], fill=(226, 224, 214), width=26, joint='curve')
        d.ellipse([x + 200, 800, x + 244, 844], fill=(160, 160, 156))
        d.line([x + 256, 660, x + 256, 1004], fill=(120, 255, 160), width=2), d.line([x + 20, 832, x + 492, 832], fill=(120, 255, 160), width=2)
        f.text(x + 24, 660, f'CAM {k + 1}', 30, (120, 255, 160))
    # 3: keyboard
    d.rectangle([0, 1024, 1024, 1400], fill=(26, 27, 30))
    for j in range(5):
        for i in range(14):
            d.rounded_rectangle([20 + i * 70, 1040 + j * 58, 82 + i * 70, 1090 + j * 58], 8, fill=(48, 50, 54))
    d.rounded_rectangle([380, 1340, 640, 1394], 8, fill=(58, 60, 64))
    # 4: keypad with lit keys
    d.rectangle([0, 1400, 512, 1784], fill=(58, 60, 62))
    for j in range(5):
        for i in range(7):
            lit = (i * 3 + j * 5) % 4 != 0
            d.rounded_rectangle([24 + i * 68, 1420 + j * 70, 78 + i * 68, 1474 + j * 70], 8, fill=(226, 244, 206) if lit else (90, 110, 100))
    # 5: a crew patch of our own: the parvo, a small world with a ring
    d.rectangle([512, 1400, 1024, 1784], fill=(226, 225, 217))
    d.ellipse([610, 1430, 926, 1746], fill=(20, 40, 84), outline=(214, 170, 70), width=14)
    d.ellipse([700, 1520, 836, 1656], fill=(74, 140, 180))
    d.arc([640, 1540, 896, 1640], 0, 360, fill=(240, 220, 160), width=8)
    # 6: two pages of a laptop's own work
    for x, bars in ((0, 9), (512, 5)):
        d.rectangle([x + 4, 1788, x + 508, 2044], fill=(236, 238, 240))
        d.rectangle([x + 4, 1788, x + 508, 1816], fill=(40, 70, 120))
        for k in range(bars):
            d.rectangle([x + 24, 1836 + k * 22, x + 24 + f.r.randint(140, 440), 1846 + k * 22], fill=(120, 130, 140))
    d.line([(540 + k * 8, 2010 - 40 * abs(np.sin(k * .21)) - f.r.random() * 14) for k in range(56)], fill=(200, 60, 40), width=4)
    return f.im


# ---------------------------------------------------------------- the laboratories

def locker(f, x0, y0, x1, y1, kind, name):
    """One of the boxes an EXPRESS rack holds"""
    d = f.d
    f.panel(x0, y0, x1, y1, [(214, 213, 206), (196, 197, 194), (206, 208, 208), (222, 220, 210)][kind % 4])
    w, h = x1 - x0, y1 - y0
    f.label(x0 + 34, y0 + 40, [name], 24 + 15 * len(name), size=22)
    if kind == 0:
        d.rounded_rectangle([x0 + 40, y0 + 96, x1 - 40, y1 - 40], 12, fill=(150, 152, 150), outline=(80, 80, 80), width=4)
        d.rounded_rectangle([x0 + w / 2 - 60, y1 - 86, x0 + w / 2 + 60, y1 - 58], 12, fill=(40, 42, 44))
    elif kind == 1:
        f.fan(x0 + w * .28, y0 + h * .62, h * .24)
        d.rounded_rectangle([x0 + w * .52, y0 + h * .42, x1 - 40, y0 + h * .7], 8, fill=(20, 34, 40))
        f.text(x0 + w * .55, y0 + h * .48, f'{f.r.randint(18, 37)}.{f.r.randint(0, 9)} C', 34, (90, 230, 160))
        for i in range(5):
            f.plug(x0 + w * .55 + i * 42, y0 + h * .82, 17)
    elif kind == 2:
        for i in range(4):
            f.plug(x0 + 70 + i * (w - 140) / 3, y0 + h * .5, 26, [(120, 122, 124), (70, 110, 70), (150, 140, 90)][i % 3])
        for i in range(6):
            d.rectangle([x0 + 60 + i * (w - 120) / 6, y1 - 70, x0 + 90 + i * (w - 120) / 6, y1 - 40], fill=(34, 36, 38))
        f.hazard(x0 + w * .55, y0 + 44, w * .36, 26)
    else:
        f.vent(x0 + 44, y0 + 100, w - 88, h * .36)
        d.ellipse([x1 - 90, y1 - 80, x1 - 60, y1 - 50], fill=(90, 230, 120)), d.ellipse([x1 - 140, y1 - 80, x1 - 110, y1 - 50], fill=(240, 180, 60))
        f.label(x0 + 44, y1 - 84, ['DO NOT COVER'], 190, (240, 200, 60), size=20)


def express():
    f = Face(11, tag='LAB1')
    f.panel(0, 0, 1024, 190, (206, 206, 200))
    f.text(54, 46, 'EXPRESS RACK', 46), f.text(54, 106, 'LAB1', 30, (90, 90, 92))
    for i in range(7):
        f.plug(480 + i * 74, 100, 27, [(120, 122, 124), (70, 110, 70), (150, 140, 90)][i % 3])
    names = ['PLANTS 2', 'CELLS', 'CRYSTAL', 'BIOREACTOR', 'PUMPS', 'SAMPLES', 'FOAM', 'POWER']
    for j in range(4):
        for i in range(2):
            locker(f, i * 512, 190 + j * 340, i * 512 + 512, 530 + j * 340, (i * 3 + j * 2 + i * j) % 4, names[j * 2 + i])
    for j in range(2):
        f.panel(0, 1550 + j * 170, 1024, 1720 + j * 170, (200, 201, 198))
        for i in (0, 1):
            f.d.rounded_rectangle([150 + i * 460, 1606 + j * 170, 410 + i * 460, 1646 + j * 170], 14, fill=(50, 52, 54))
        f.text(512, 1626 + j * 170, f'DRAWER {j + 1}', 24, anchor='mm')
    f.panel(0, 1890, 1024, 2048, (190, 191, 188))
    f.vent(80, 1930, 860, 80)
    f.scatter(7)
    return f.done()


def machinery(f, box, n, seed):
    """Dark boxes, pipes and cables behind an open door"""
    d, r = f.d, random.Random(seed)
    x0, y0, x1, y1 = box
    d.rectangle(box, fill=(48, 46, 42))
    for _ in range(n):
        w, h = r.randint(50, 190), r.randint(40, 150)
        x, y = r.randint(x0, int(x1 - w)), r.randint(y0, int(y1 - h))
        c = r.choice([(34, 36, 40), (176, 172, 160), (120, 122, 120), (190, 160, 90), (66, 78, 96), (150, 148, 140)])
        d.rounded_rectangle([x, y, x + w, y + h], 6, fill=c, outline=(20, 20, 20), width=3)
        d.line([x + 6, y + 4, x + w - 6, y + 4], fill=tuple(min(255, v + 40) for v in c), width=3)
        if r.random() < .5:
            d.rectangle([x + 10, y + 14, x + min(w - 8, 60), y + 34], fill=(240, 240, 236))
    for _ in range(n // 2):
        a = [(r.randint(x0, x1), r.randint(y0, y1)) for _ in range(4)]
        pts = [tuple(sum(c * v[k] for c, v in zip(((1 - t) ** 3, 3 * t * (1 - t) ** 2, 3 * t * t * (1 - t), t ** 3), a)) for k in (0, 1)) for t in np.linspace(0, 1, 24)]
        d.line(pts, fill=r.choice([(24, 24, 26), (220, 218, 208), (30, 90, 170), (180, 120, 40)]), width=r.randint(5, 13), joint='curve')


def fire():
    f = Face(12, tag='LAB1')
    f.panel(0, 0, 1024, 330, (204, 204, 198))
    f.text(54, 40, 'COMBUSTION INTEGRATED RACK', 40)
    for i in range(14):
        f.d.rounded_rectangle([60 + i * 66, 170, 104 + i * 66, 270], 6, fill=(54, 56, 58)), f.d.rectangle([74 + i * 66, 186, 90 + i * 66, 222], fill=(210, 208, 200))
    machinery(f, (40, 370, 984, 1420), 46, 3)
    # The chamber in the middle, and the rim of its open door
    d = f.d
    for k, c in enumerate([(170, 166, 150), (196, 192, 178), (214, 210, 198), (200, 196, 182), (172, 168, 154)]):
        d.rectangle([590 + k * 56, 470, 646 + k * 56, 1080], fill=c)
    for y in (560, 760, 960):
        d.rectangle([570, y, 890, y + 34], fill=(150, 152, 150), outline=(70, 70, 70), width=3)
    f.label(640, 640, ['CHAMBER'], 160, (120, 200, 150), size=26)
    for cut in ([(0, 330), (190, 330), (0, 520)], [(1024, 330), (834, 330), (1024, 520)], [(0, 1460), (190, 1460), (0, 1270)], [(1024, 1460), (834, 1460), (1024, 1270)]):
        d.polygon(cut, fill=(206, 206, 200))
    d.line([(190, 350), (834, 350), (1004, 520), (1004, 1270), (834, 1440), (190, 1440), (20, 1270), (20, 520), (190, 350)], fill=(40, 40, 42), width=44, joint='curve')
    d.line([(190, 350), (834, 350), (1004, 520), (1004, 1270), (834, 1440), (190, 1440), (20, 1270), (20, 520), (190, 350)], fill=(224, 223, 216), width=22, joint='curve')
    f.panel(0, 1460, 1024, 1690, (168, 170, 168))
    f.label(50, 1490, ['POWER DISTRIBUTION'], 360, (30, 34, 38), (240, 240, 236), 26)
    for i in range(12):
        f.d.rounded_rectangle([60 + i * 76, 1560, 112 + i * 76, 1660], 6, fill=(44, 46, 48)), f.plug(86 + i * 76, 1590, 14)
    f.panel(0, 1690, 1024, 2048)
    f.vent(90, 1790, 840, 150)
    f.scatter(5)
    return f.done()


def glovebox():
    f = Face(13, tag='LAB1')
    f.panel(0, 0, 1024, 260, (206, 206, 200))
    f.text(54, 50, 'MICROGRAVITY SCIENCE GLOVEBOX', 38)
    f.vent(620, 110, 340, 100)
    d = f.d
    f.panel(0, 260, 1024, 1330, (188, 189, 186))
    d.rounded_rectangle([80, 330, 944, 1040], 40, fill=(70, 72, 74))
    d.rounded_rectangle([110, 360, 914, 1010], 26, fill=(196, 200, 196))
    machinery(f, (240, 520, 790, 960), 12, 8)
    d.rectangle([140, 392, 884, 420], fill=(250, 250, 240))
    d.line([140, 980, 420, 380], fill=(226, 230, 228), width=14), d.line([200, 980, 480, 380], fill=(214, 220, 218), width=6)
    for x in (300, 724):
        for r, c in ((150, (120, 122, 122)), (128, (60, 62, 64)), (110, (216, 214, 204))):
            d.ellipse([x - r, 1150 - r, x + r, 1150 + r], fill=c)
        for k in range(5):
            d.arc([x - 90 + k * 14, 1070 + k * 12, x + 90 - k * 14, 1230 - k * 12], 200, 520, fill=(180, 178, 168), width=6)
    f.panel(0, 1330, 620, 2048)
    f.panel(620, 1330, 1024, 2048, (200, 201, 198))
    d.rounded_rectangle([80, 1420, 540, 1660], 12, fill=(26, 32, 38))
    for i, (word, col) in enumerate([('AIR  FLOW OK', (90, 230, 120)), ('DOOR LOCKED', (240, 200, 90)), ('LIGHT 1000 LX', (90, 220, 230))]):
        f.text(110, 1444 + i * 66, word, 44, col)
    f.vent(90, 1740, 440, 210)
    for i in range(3):
        for j in range(6):
            f.plug(710 + i * 110, 1420 + j * 102, 33, [(120, 122, 124), (70, 110, 70), (150, 140, 90)][(i + j) % 3])
    f.scatter(5)
    return f.done()


def robotics():
    f = Face(14, (188, 189, 186), 'LAB1')
    d = f.d
    f.panel(0, 0, 1024, 300, (204, 204, 198))
    f.text(54, 50, 'ROBOTICS WORKSTATION', 46), f.vent(54, 140, 900, 100)
    f.panel(0, 300, 1024, 1000, (64, 66, 70))
    for k in range(3):
        d.rounded_rectangle([30 + k * 330, 360, 334 + k * 330, 700], 12, fill=(18, 19, 21), outline=(110, 112, 114), width=5)
    for i in range(16):
        d.rounded_rectangle([50 + i * 59, 770, 92 + i * 59, 830], 6, fill=(190, 192, 188) if i % 5 else (200, 70, 50))
        d.rounded_rectangle([50 + i * 59, 870, 92 + i * 59, 930], 6, fill=(150, 200, 150) if i % 4 == 1 else (120, 122, 124))
    f.panel(0, 1000, 1024, 1480, (200, 201, 198))
    for i in range(8):
        f.plug(110 + i * 115, 1110, 36, [(120, 122, 124), (70, 110, 70), (150, 140, 90)][i % 3])
        d.rounded_rectangle([86 + i * 115, 1230, 134 + i * 115, 1330], 8, fill=(46, 48, 50)), d.rectangle([100 + i * 115, 1246, 120 + i * 115, 1280], fill=(220, 218, 210))
    f.hazard(60, 1400, 420, 34)
    f.panel(0, 1480, 1024, 2048)
    f.label(90, 1580, ['CANADARM2', 'CHECK CLEARANCE', 'BEFORE MOVING'], 420, size=40)
    f.vent(90, 1810, 840, 150)
    f.scatter(4)
    return f.done()


def galley():
    f = Face(15, tag='NOD1')
    d = f.d
    f.panel(0, 0, 1024, 170, (224, 223, 216))
    f.label(40, 50, ['NOD1P4'], 190, size=40), f.text(290, 40, 'GALLEY', 92, (30, 30, 32))
    f.panel(0, 170, 1024, 420, (196, 197, 194))
    for i in range(9):
        f.plug(90 + i * 104, 260, 30, [(120, 122, 124), (70, 110, 70), (150, 140, 90)][i % 3])
    d.line([40, 372, 984, 372], fill=(200, 60, 50), width=12), d.line([40, 392, 984, 392], fill=(236, 234, 226), width=12)
    # Two small fridges, the water tap, the food warmer
    for j in range(2):
        y = 420 + j * 420
        f.panel(0, y, 600, y + 420, (206, 207, 203))
        d.rounded_rectangle([60, y + 50, 540, y + 370], 26, fill=(222, 222, 216), outline=(110, 110, 108), width=6)
        f.label(90, y + 80, [f'FRIDGE {j + 1}', 'KEEP SHUT'], 260, size=30)
        d.ellipse([430, y + 210, 510, y + 290], fill=(150, 152, 150), outline=(80, 80, 80), width=5)
        f.hazard(90, y + 310, 210, 34)
    f.panel(600, 420, 1024, 1260, (188, 189, 186))
    f.text(812, 480, 'WATER', 48, anchor='mm')
    for i, (word, col) in enumerate((('HOT', (206, 70, 50)), ('WARM', (200, 140, 60)))):
        d.rounded_rectangle([650, 540 + i * 160, 974, 670 + i * 160], 18, fill=(230, 229, 222), outline=(100, 100, 100), width=4)
        f.text(812, 605 + i * 160, word, 60, col, anchor='mm')
    d.rounded_rectangle([700, 890, 924, 1000], 10, fill=(20, 30, 36)), f.text(812, 945, '75 ml', 60, (90, 230, 160), anchor='mm')
    d.rounded_rectangle([720, 1040, 904, 1220], 20, fill=(46, 48, 50)), d.ellipse([782, 1090, 842, 1150], fill=(170, 172, 170))
    f.panel(0, 1260, 1024, 1640, (150, 152, 152))
    f.text(80, 1310, 'FOOD WARMER', 48, (240, 240, 236)), d.rounded_rectangle([80, 1400, 944, 1580], 16, fill=(120, 122, 122), outline=(60, 60, 60), width=5)
    d.rounded_rectangle([430, 1470, 594, 1510], 18, fill=(30, 30, 32))
    f.panel(0, 1640, 512, 2048), f.panel(512, 1640, 1024, 2048, (214, 213, 206))
    f.label(70, 1730, ['COFFEE', 'TEA', 'COCOA'], 230, size=44), f.label(590, 1730, ['SAUCES', 'SALT WATER'], 300, size=44)
    f.scatter(5)
    return f.done()


def air():
    f = Face(16, tag='NOD3')
    f.panel(0, 0, 1024, 300, (222, 221, 213))
    f.label(60, 60, ['NOD3A4'], 190, size=40), f.label(520, 60, ['ARS'], 120, size=40)
    f.d.rectangle([520, 150, 940, 200], fill=(226, 140, 50)), f.text(730, 175, 'KEEP INLET CLEAR', 32, anchor='mm')
    f.panel(0, 300, 512, 1160, (216, 215, 208)), f.panel(512, 300, 1024, 1160)
    f.fan(256, 700, 190), f.vent(600, 420, 330, 420)
    f.text(768, 950, 'CO₂', 110, (58, 96, 156), anchor='mm'), f.text(768, 1040, 'REMOVAL', 40, anchor='mm')
    f.panel(0, 1160, 1024, 1500, (204, 204, 198))
    f.d.rounded_rectangle([80, 1230, 520, 1430], 10, fill=(26, 32, 38))
    f.text(110, 1256, 'CO₂  2.1 mmHg', 46, (90, 230, 120)), f.text(110, 1336, 'BED 2 HEATING', 46, (240, 200, 90))
    for i in range(4):
        f.plug(620 + i * 95, 1330, 34, [(120, 122, 124), (70, 110, 70)][i % 2])
    f.panel(0, 1500, 1024, 2048)
    f.scatter(14)
    return f.done()


SIGNS = ['To NOD 1', 'To LAB', 'To NOD 2', 'To NOD 3', 'To COL', 'To JEM', 'To A/L', 'To PMM', 'To BEAM', 'To CUP', 'To FGB', 'To PMA 2', 'To JLP', 'EXIT',
         'OVHD', 'DECK', 'FWD', 'AFT', 'PORT', 'STBD', 'CREW LOCK', 'SLEEPING', 'NOD2P5', 'NOD2S5', 'NOD2O5', 'NOD2D5', 'GALLEY', 'WINDOW', 'TRASH', 'FRAGILE']


def signs():
    """What hangs over the hatches and on the walls, two across"""
    f = Face(17, (238, 237, 230))
    for k, word in enumerate(SIGNS):
        x, y = (k % 2) * 512, (k // 2) * 132
        blue, red = word in ('OVHD', 'DECK', 'FWD', 'AFT', 'PORT', 'STBD'), word == 'EXIT'
        f.d.rectangle([x, y, x + 512, y + 132], fill=(36, 74, 150) if blue else (250, 249, 244))
        if red:
            for q in range(-3, 16):
                f.d.polygon([(x + q * 40, y + 132), (x + q * 40 + 18, y + 132), (x + q * 40 + 78, y), (x + q * 40 + 60, y)], fill=(206, 60, 50))
            f.d.rectangle([x + 130, y + 24, x + 382, y + 108], fill=(250, 249, 244))
        f.text(x + 256, y + 68, word, 84 if len(word) < 9 else 70, (244, 244, 240) if blue else (190, 40, 36) if red else (28, 30, 36), anchor='mm')
    return f.im


def bits():
    """Small things to stick about: a speed limit, food, notes, flags, patches, a drawing from home"""
    f = Face(18, (238, 237, 230))
    d = f.d
    # 0: speed limit
    d.rounded_rectangle([10, 10, 400, 502], 24, fill=(238, 190, 40), outline=(30, 30, 30), width=14)
    f.text(205, 90, 'SPEED', 88, anchor='mm'), f.text(205, 190, 'LIMIT', 88, anchor='mm')
    f.text(205, 330, '28 000', 108, anchor='mm'), f.text(205, 440, 'km/h', 80, anchor='mm')
    # 1: procedures, clipped together
    for k in range(2):
        x = 420 + k * 302
        d.rectangle([x, 10, x + 290, 400], fill=(248, 248, 244), outline=(200, 200, 196), width=3)
        for j in range(13):
            d.rectangle([x + 24, 70 + j * 24, x + 24 + f.r.randint(90, 240), 78 + j * 24], fill=(120, 122, 126))
        d.rectangle([x + 24, 28, x + 180, 48], fill=(40, 60, 110))
    # 2: food pouches in rows
    names = ['COFFEE', 'SHRIMP', 'RICE', 'CURRY', 'MANGO', 'SOUP', 'BEEF', 'TEA', 'NUTS', 'PASTA', 'COCOA', 'BEANS']
    for k, word in enumerate(names):
        x, y = (k % 6) * 170, 520 + (k // 6) * 190
        d.rounded_rectangle([x + 4, y + 4, x + 164, y + 184], 14, fill=f.r.choice([(196, 192, 182), (214, 206, 180), (180, 184, 186)]), outline=(130, 128, 122), width=4)
        d.rectangle([x + 20, y + 50, x + 148, y + 120], fill=(250, 250, 246)), f.text(x + 84, y + 85, word, 27, anchor='mm')
        d.ellipse([x + 70, y + 136, x + 98, y + 164], fill=[(200, 60, 50), (50, 120, 70), (40, 80, 160), (220, 170, 40)][k % 4])
    # 3: the partners' flags that are nothing but stripes and a disc
    def flag(k, stripes, down=False, disc=None):
        x, y, w, h = (k % 4) * 256 + 8, 912 + (k // 4) * 168, 240, 156
        for i, c in enumerate(stripes):
            d.rectangle([x, y + h * i // len(stripes), x + w, y + h * (i + 1) // len(stripes)] if not down else [x + w * i // len(stripes), y, x + w * (i + 1) // len(stripes), y + h], fill=c)
        if disc:
            d.ellipse([x + w / 2 - 46, y + h / 2 - 46, x + w / 2 + 46, y + h / 2 + 46], fill=disc)
        d.rectangle([x, y, x + w, y + h], outline=(150, 150, 146), width=2)
    flag(0, [(250, 250, 250)], disc=(188, 0, 45))
    flag(1, [(250, 250, 250), (0, 57, 166), (213, 43, 30)])
    flag(2, [(0, 146, 70), (250, 250, 250), (206, 43, 55)], True)
    flag(3, [(0, 38, 84), (250, 250, 250), (237, 41, 57)], True)
    flag(4, [(20, 20, 20), (221, 0, 0), (255, 206, 0)])
    flag(5, [(20, 20, 20), (253, 218, 36), (239, 51, 64)], True)
    flag(6, [(174, 28, 40), (250, 250, 250), (33, 70, 139)])
    flag(7, [(178, 34, 52), (250, 250, 250)] * 6 + [(178, 34, 52)])
    d.rectangle([3 * 256 + 8, 912 + 168, 3 * 256 + 104, 912 + 168 + 84], fill=(60, 59, 110))
    for i in range(9):
        for j in range(6 if i % 2 == 0 else 5):
            px, py = 3 * 256 + 16 + j * 16 + (i % 2) * 8, 912 + 168 + 8 + i * 8.4
            d.ellipse([px - 2, py - 2, px + 2, py + 2], fill=(250, 250, 250))
    # 4: patches of missions that never were
    for k in range(4):
        x, y = k * 256 + 128, 1376
        a, b, c = [((20, 40, 84), (214, 170, 70), (74, 140, 180)), ((120, 30, 36), (236, 234, 226), (230, 180, 60)), ((30, 90, 70), (230, 200, 90), (240, 240, 236)), ((60, 40, 110), (120, 200, 230), (240, 150, 60))][k]
        d.ellipse([x - 112, y - 112, x + 112, y + 112], fill=a, outline=b, width=12)
        d.ellipse([x - 40, y - 20, x + 60, y + 80], fill=c), d.polygon([(x - 60, y + 40), (x + 10, y - 80), (x + 24, y - 66), (x - 30, y + 50)], fill=b)
        for _ in range(9):
            px, py = x + f.r.randint(-70, 70), y - f.r.randint(10, 80)
            d.ellipse([px - 3, py - 3, px + 3, py + 3], fill=(250, 250, 240))
    # 5: tags of a storage bag, and a child's drawing of a house
    for k in range(3):
        x = k * 230
        d.rectangle([x + 8, 1510, x + 222, 1660], fill=(250, 250, 246), outline=(160, 160, 156), width=3)
        f.text(x + 24, 1524, ['1.0 CTB', '2.0 CTB', 'M-02'][k], 38), f.text(x + 24, 1572, ['CLOTHES', 'FOOD', 'SPARES'][k], 30, (90, 90, 92))
        for j in range(26):
            d.rectangle([x + 24 + j * 7, 1616, x + 24 + j * 7 + f.r.randint(1, 5), 1648], fill=(20, 20, 20))
    d.rectangle([700, 1510, 1016, 1740], fill=(252, 250, 240), outline=(180, 178, 170), width=4)
    d.rectangle([800, 1620, 910, 1710], outline=(190, 60, 50), width=7), d.line([(790, 1624), (855, 1560), (920, 1624)], fill=(190, 60, 50), width=7)
    d.ellipse([950, 1530, 996, 1576], outline=(230, 170, 40), width=7), d.line([720, 1712, 1000, 1712], fill=(60, 140, 70), width=8)
    # 6: rows of small lights: pink for the plants, white, amber
    for k, (back, dot) in enumerate((((250, 60, 190), (255, 180, 240)), ((250, 250, 244), (255, 255, 255)), ((250, 180, 60), (255, 230, 150)))):
        d.rectangle([k * 230 + 8, 1674, k * 230 + 222, 1750], fill=back)
        for i in range(12):
            for j in range(4):
                d.ellipse([k * 230 + 16 + i * 17, 1680 + j * 18, k * 230 + 26 + i * 17, 1690 + j * 18], fill=dot)
    # 7: a wall of straps and velcro, and quilting for the bags
    d.rectangle([0, 1760, 1024, 2048], fill=(206, 200, 184))
    for x in range(0, 1024, 64):
        d.line([x, 1760, x, 2048], fill=(186, 180, 164), width=3)
    for y in range(1760, 2048, 64):
        d.line([0, y, 1024, y], fill=(186, 180, 164), width=3)
    return f.im


def knobs(f, box, nx, ny, kinds=3):
    """A field of connectors, switches and dials"""
    x0, y0, x1, y1 = box
    for i in range(nx):
        for j in range(ny):
            x, y = x0 + (x1 - x0) * (i + .5) / nx, y0 + (y1 - y0) * (j + .5) / ny
            k = f.r.randrange(kinds + 2)
            s = min((x1 - x0) / nx, (y1 - y0) / ny) * .36
            if k < 2:
                f.plug(x, y, s, f.r.choice([(120, 122, 124), (70, 110, 70), (150, 140, 90)]))
            elif k == 2:
                f.d.rounded_rectangle([x - s * .6, y - s, x + s * .6, y + s], 6, fill=(44, 46, 48)), f.d.rectangle([x - s * .3, y - s * .7, x + s * .3, y], fill=(214, 212, 204))
            elif k == 3:
                f.d.ellipse([x - s, y - s, x + s, y + s], fill=(214, 213, 206), outline=(90, 90, 88), width=3), f.d.line([x, y, x + s * .7, y - s * .6], fill=(30, 30, 30), width=5)
            else:
                f.label(x - s, y - s * .5, [f'J{f.r.randint(10, 99)}'], s * 2, size=max(12, int(s * .7)))


def window_box(f, box, inside, bars=2):
    """A little window with a lit chamber behind it"""
    x0, y0, x1, y1 = box
    f.d.rounded_rectangle(box, 24, fill=(90, 92, 94), outline=(50, 52, 54), width=5)
    f.d.rounded_rectangle([x0 + 22, y0 + 22, x1 - 22, y1 - 22], 14, fill=inside)
    for k in range(bars):
        a = x0 + (x1 - x0) * (.2 + .3 * k)
        f.d.line([a, y1 - 26, a + (y1 - y0) * .35, y0 + 26], fill=tuple(min(255, c + 22) for c in inside), width=12)


def biolab():
    f = Face(21, (220, 220, 214), 'COL1')
    f.panel(0, 0, 1024, 170)
    f.text(54, 54, 'BIOLAB', 70), f.label(700, 50, ['COL1'], 130, size=34)
    f.panel(0, 170, 620, 860, (206, 207, 203))
    f.d.ellipse([70, 260, 550, 740], fill=(150, 153, 154), outline=(70, 70, 70), width=8), f.d.ellipse([130, 320, 490, 680], fill=(196, 198, 198), outline=(110, 110, 110), width=5)
    f.text(310, 500, 'INCUBATOR', 40, anchor='mm'), f.text(310, 790, '36.9 C', 46, (30, 110, 70), anchor='mm')
    f.panel(620, 170, 1024, 860), knobs(f, (650, 210, 990, 820), 3, 6)
    f.panel(0, 860, 1024, 1480, (196, 198, 196))
    window_box(f, (60, 920, 964, 1300), (120, 132, 136), 3)
    for x in (300, 724):
        f.d.ellipse([x - 86, 1180, x + 86, 1352], fill=(60, 62, 64), outline=(130, 132, 132), width=10)
    f.text(512, 1424, 'BIOGLOVEBOX', 36, anchor='mm')
    f.panel(0, 1480, 512, 2048), f.panel(512, 1480, 1024, 2048, (208, 209, 205))
    f.label(60, 1560, ['COOL  +4 C'], 220, size=36), f.label(572, 1560, ['FREEZE  -20 C'], 290, size=36)
    f.vent(80, 1760, 350, 200), f.vent(590, 1760, 350, 200)
    f.scatter(6)
    return f.done()


def fluids():
    f = Face(22, (222, 221, 214), 'COL1')
    f.panel(0, 0, 1024, 240), f.text(54, 60, 'FLUID SCIENCE LABORATORY', 48), f.vent(54, 140, 900, 70)
    f.panel(0, 240, 512, 1150, (212, 212, 206)), f.panel(512, 240, 1024, 1150, (200, 202, 200))
    for y in (430, 870):
        for r, c in ((180, (96, 98, 100)), (156, (210, 210, 204)), (120, (60, 74, 90)), (84, (100, 160, 190)), (34, (200, 230, 236))):
            f.d.ellipse([256 - r, y - r, 256 + r, y + r], fill=c)
    knobs(f, (560, 300, 980, 760), 4, 5)
    f.d.rounded_rectangle([570, 800, 966, 1080], 12, fill=(20, 32, 44))
    for k in range(7):
        f.d.arc([640 + k * 14, 830 + k * 14, 900 - k * 14, 1050 - k * 14], 0, 360, fill=(80, 200 - k * 12, 220), width=5)
    f.panel(0, 1150, 1024, 1560), knobs(f, (50, 1210, 980, 1520), 10, 3)
    f.panel(0, 1560, 1024, 2048, (206, 207, 203))
    f.vent(90, 1660, 840, 260)
    f.scatter(6)
    return f.done()


def drawers():
    f = Face(23, (222, 221, 214), 'COL1')
    f.panel(0, 0, 1024, 200), f.text(54, 66, 'EUROPEAN DRAWER RACK', 48), knobs(f, (760, 40, 1000, 160), 3, 1)
    for j in range(4):
        for i in range(2):
            locker(f, i * 512, 200 + j * 330, i * 512 + 512, 530 + j * 330, (i + j * 3 + 1) % 4, ['PROTEINS', 'KUBIK', 'EML', 'OPTICS', 'MAGNETS', 'SPARE', 'VIDEO', 'STORAGE'][j * 2 + i])
    f.panel(0, 1520, 1024, 1800, (196, 198, 196)), knobs(f, (50, 1560, 980, 1770), 10, 2)
    f.panel(0, 1800, 1024, 2048), f.vent(90, 1860, 840, 130)
    f.scatter(5)
    return f.done()


def body():
    f = Face(24, (222, 221, 214), 'COL1')
    f.panel(0, 0, 1024, 200), f.text(54, 60, 'HUMAN RESEARCH FACILITY', 48)
    f.panel(0, 200, 1024, 760, (72, 74, 78))
    f.d.rounded_rectangle([80, 260, 620, 700], 14, fill=(14, 26, 24))
    for k in range(4):
        base = 330 + k * 100
        pts = []
        for x in range(100, 600, 4):
            t = (x + k * 31) % 120
            pts.append((x, base - (56 if 40 < t < 47 else -16 if 47 <= t < 52 else 8 * np.sin(t / 14))))
        f.d.line(pts, fill=[(90, 230, 120), (90, 220, 230), (240, 200, 90), (240, 110, 90)][k], width=5)
    knobs(f, (660, 250, 980, 710), 3, 4)
    for j in range(2):
        for i in range(2):
            locker(f, i * 512, 760 + j * 330, i * 512 + 512, 1090 + j * 330, [1, 2, 3, 0][j * 2 + i], ['ULTRASOUND', 'CENTRIFUGE', 'BLOOD KITS', 'SCALE'][j * 2 + i])
    f.panel(0, 1420, 1024, 2048), f.vent(80, 1820, 860, 140), f.hazard(80, 1500, 300, 30)
    f.scatter(12)
    return f.done()


def cells():
    f = Face(25, (228, 227, 220), 'JPM1')
    f.panel(0, 0, 1024, 180), f.text(54, 46, 'SAIBO', 76), f.text(330, 66, 'CELL BIOLOGY', 42, (90, 90, 92))
    f.panel(0, 180, 1024, 900, (212, 213, 208)), window_box(f, (60, 250, 964, 700), (150, 168, 170), 3)
    for x in (300, 724):
        f.d.ellipse([x - 92, 610, x + 92, 794], fill=(60, 62, 64), outline=(130, 132, 132), width=10)
    f.text(512, 850, 'CLEAN BENCH', 40, anchor='mm')
    f.panel(0, 900, 512, 1500), f.panel(512, 900, 1024, 1500, (208, 209, 205))
    window_box(f, (60, 980, 452, 1300), (190, 176, 130), 1), f.text(256, 1390, '37.0 C   5% CO₂', 40, (30, 110, 70), anchor='mm')
    knobs(f, (550, 950, 990, 1450), 4, 5)
    f.panel(0, 1500, 1024, 2048), f.vent(90, 1600, 840, 130), f.vent(90, 1780, 840, 130)
    f.scatter(6)
    return f.done()


def flow():
    f = Face(26, (228, 227, 220), 'JPM1')
    f.panel(0, 0, 1024, 180), f.text(54, 46, 'RYUTAI', 76), f.text(370, 66, 'FLUIDS & CRYSTALS', 42, (90, 90, 92))
    for j in range(3):
        for i in range(2):
            locker(f, i * 512, 180 + j * 400, i * 512 + 512, 580 + j * 400, (i * 2 + j + 1) % 4, ['CRYSTALS', 'IMAGES', 'FLOW', 'PROTEINS', 'FROST', 'OPTICS'][j * 2 + i])
    f.panel(0, 1380, 1024, 1700, (200, 202, 200)), knobs(f, (50, 1430, 980, 1650), 9, 2)
    f.panel(0, 1700, 1024, 2048), f.vent(90, 1790, 840, 170)
    f.scatter(4)
    return f.done()


def freezer():
    f = Face(27, (226, 226, 220), 'JPM1')
    f.panel(0, 0, 1024, 170), f.text(54, 46, 'MELFI', 76), f.text(330, 66, '-80 C LABORATORY FREEZER', 38, (90, 90, 92))
    for j in range(2):
        for i in range(2):
            x, y = i * 512, 170 + j * 500
            f.panel(x, y, x + 512, y + 500, (210, 211, 207))
            for r, c in ((200, (120, 122, 122)), (180, (226, 226, 220)), (60, (150, 152, 152)), (30, (60, 62, 64))):
                f.d.ellipse([x + 256 - r, y + 250 - r, x + 256 + r, y + 250 + r], fill=c)
            f.d.rounded_rectangle([x + 110, y + 236, x + 402, y + 264], 12, fill=(40, 90, 160))
            f.text(x + 256, y + 380, str(j * 2 + i + 1), 60, (90, 90, 92), anchor='mm')
    f.panel(0, 1170, 1024, 1500, (72, 74, 78))
    f.d.rounded_rectangle([70, 1220, 600, 1450], 12, fill=(16, 24, 30))
    for k, t in enumerate(('-79.8 C', '-81.2 C', '+2.1 C')):
        f.text(100, 1236 + k * 70, f'{k + 1}   {t}', 48, (90, 230, 160))
    knobs(f, (640, 1210, 990, 1460), 3, 2)
    f.panel(0, 1500, 1024, 2048), f.vent(90, 1600, 840, 330)
    f.scatter(4)
    return f.done()


def console():
    f = Face(28, (206, 207, 203), 'JPM1')
    f.panel(0, 0, 1024, 170, (226, 226, 220)), f.text(54, 56, 'ROBOT ARM CONSOLE', 56)
    f.panel(0, 170, 1024, 860, (66, 68, 72))
    for k in range(2):
        f.d.rounded_rectangle([40 + k * 480, 220, 500 + k * 480, 560], 14, fill=(16, 17, 19), outline=(110, 112, 114), width=6)
    knobs(f, (40, 600, 990, 830), 12, 2)
    f.panel(0, 860, 1024, 1300, (190, 192, 190)), knobs(f, (50, 900, 980, 1260), 9, 3)
    f.panel(0, 1300, 512, 2048), f.panel(512, 1300, 1024, 2048)
    f.label(70, 1380, ['KIBO', 'AIRLOCK', 'CLOSE THE', 'INNER DOOR', 'FIRST'], 370, (240, 200, 60), size=52), f.vent(600, 1420, 330, 480)
    f.scatter(6)
    return f.done()


# ---------------------------------------------------------------- the Russian side

IVORY = (222, 208, 172)


class Ru(Face):
    def latch(self, x, y, s=24):
        """The square quarter-turn catch on every Russian panel"""
        self.d.rounded_rectangle([x - s, y - s, x + s, y + s], 4, fill=(120, 122, 116), outline=(70, 70, 66), width=3)
        self.d.ellipse([x - s * .6, y - s * .6, x + s * .6, y + s * .6], fill=(170, 172, 166), outline=(60, 60, 58), width=2)
        self.d.line([x - s * .4, y, x + s * .4, y], fill=(40, 40, 40), width=5)

    def board(self, x0, y0, x1, y1, fill=IVORY, number=None, seam=(120, 108, 84)):
        d = self.d
        d.rectangle([x0, y0, x1, y1], fill=seam)
        d.rounded_rectangle([x0 + 5, y0 + 5, x1 - 5, y1 - 5], 10, fill=fill)
        d.rounded_rectangle([x0 + 14, y0 + 14, x1 - 14, y1 - 14], 8, outline=tuple(min(255, c + 12) for c in fill), width=3)
        for x in (x0 + 54, x1 - 54):
            for y in (y0 + 54, y1 - 54):
                self.latch(x, y)
        if number:
            cx, cy = (x0 + x1) / 2, y0 + 70
            d.rectangle([cx - 46, cy - 28, cx + 46, cy + 28], fill=(120, 120, 112), outline=(60, 60, 58), width=2)
            self.text(cx, cy, str(number), 40, (30, 30, 28), anchor='mm')

    def bank(self, x0, y0, nx, ny, step=64, body=(142, 170, 190)):
        """A blue-grey box of toggle switches and lamps"""
        d = self.d
        d.rounded_rectangle([x0, y0, x0 + nx * step + 24, y0 + ny * step + 24], 8, fill=body, outline=(70, 88, 100), width=4)
        for i in range(nx):
            for j in range(ny):
                x, y = x0 + 12 + (i + .5) * step, y0 + 12 + (j + .5) * step
                k = self.r.random()
                if k < .55:
                    d.ellipse([x - 11, y - 11, x + 11, y + 11], fill=(196, 198, 194), outline=(50, 60, 66), width=3), d.line([x, y, x, y - 18], fill=(236, 236, 232), width=7)
                elif k < .8:
                    c = self.r.choice([(226, 60, 50), (240, 190, 60), (90, 200, 110), (240, 240, 230)])
                    d.rounded_rectangle([x - 17, y - 11, x + 17, y + 11], 3, fill=c, outline=(50, 60, 66), width=2)
                else:
                    d.ellipse([x - 17, y - 17, x + 17, y + 17], fill=(52, 60, 66)), d.line([x, y, x + 9, y - 11], fill=(236, 236, 232), width=4)
                d.line([x - 16, y + 24, x + 16, y + 24], fill=(60, 74, 84), width=3)

    def grille(self, x, y, w, h, colour=(168, 70, 60)):
        self.d.rounded_rectangle([x, y, x + w, y + h], 6, fill=(170, 172, 166), outline=(80, 80, 76), width=4)
        for i in range(int((w - 30) / 16)):
            self.d.rectangle([x + 16 + i * 16, y + 14, x + 25 + i * 16, y + h - 14], fill=colour)

    def bare(self, n, words=('ВЕРХ', 'НЕ ЗАКРЫВАТЬ', 'БЛОК 12', 'РЕЗЕРВ', 'ФИЛЬТР')):
        for _ in range(n):
            for _ in range(40):
                x, y = self.r.randint(40, 800), self.r.randint(40, 1950)
                if np.asarray(self.im.crop((x - 10, y - 10, x + 190, y + 60))).std() < 7:
                    break
            else:
                return
            if self.r.random() < .5:
                self.label(x, y, [self.r.choice(words)], 150, size=17)
            else:
                self.velcro(x, y, 60, 40, self.r.choice([(214, 206, 180), (180, 150, 100), (240, 236, 224)]))


def fgb():
    """Zarya: cloth-covered locker doors, all numbered"""
    f = Ru(31, IVORY)
    y = 0
    for j, h in enumerate([560, 460, 560, 468]):
        cuts = [0, 512, 1024] if j % 2 == 0 else [0, 350, 1024]
        for i in range(2):
            f.board(cuts[i], y, cuts[i + 1], y + h, [(224, 212, 178), (218, 204, 168), (228, 216, 184)][(i + j) % 3], 301 + j * 2 + i)
        y += h
    f.d.rectangle([90, 1130, 200, 1190], fill=(150, 152, 146)), f.d.rectangle([700, 700, 860, 730], fill=(170, 120, 50))
    f.bare(14)
    return f.done()


def boards():
    """Floors and ceilings: Zarya's lilac boards, Zvezda's green carpet, plain ivory, Rassvet's orange"""
    f = Ru(32, IVORY)
    for k in range(2):
        f.board(0, k * 256, 1024, k * 256 + 256, (188, 166, 164), seam=(120, 104, 104))
    f.d.rectangle([0, 512, 1024, 1024], fill=(104, 118, 66))
    noise_ = np.random.default_rng(4).integers(-12, 12, (512, 1024, 1))
    carpet = np.asarray(f.im.crop((0, 512, 1024, 1024)), dtype='int16') + noise_
    f.im.paste(Image.fromarray(carpet.clip(0, 255).astype('uint8')), (0, 512))
    for x in (0, 512):
        f.d.rectangle([x + 3, 515, x + 509, 1021], outline=(74, 84, 48), width=6)
        for q in ((60, 572), (452, 572), (60, 964), (452, 964)):
            f.latch(x + q[0], q[1], 18)
    f.board(0, 1024, 512, 1536, (226, 216, 190)), f.board(512, 1024, 1024, 1536, (216, 204, 172))
    for k in range(4):
        f.board(k * 256, 1536, k * 256 + 256, 2048, (206, 146, 92), seam=(130, 90, 54))
    f.bare(5)
    return f.done()


def switches():
    """Zvezda: panels of toggles and warning lights"""
    f = Ru(33, (208, 200, 168))
    f.board(0, 0, 1024, 420, (214, 206, 174)), f.bank(130, 110, 8, 4), f.bank(690, 110, 3, 4, body=(160, 184, 176))
    f.board(0, 420, 620, 1080, (208, 200, 168), 119), f.bank(130, 560, 5, 6)
    f.board(620, 420, 1024, 1080, (214, 206, 174)), f.grille(700, 560, 250, 170), f.bank(700, 780, 3, 3)
    f.board(0, 1080, 1024, 1500, (206, 198, 166), 120)
    f.d.rounded_rectangle([120, 1220, 560, 1420], 10, fill=(60, 66, 66), outline=(120, 122, 116), width=5)
    for k in range(5):
        f.d.ellipse([140 + k * 82, 1270, 206 + k * 82, 1336], fill=(230, 228, 214), outline=(30, 30, 30), width=5), f.d.line([173 + k * 82, 1303, 190 + k * 82, 1284], fill=(200, 40, 30), width=5)
    f.bank(640, 1210, 4, 3, body=(188, 160, 120))
    f.board(0, 1500, 512, 2048, (214, 206, 174), 121), f.board(512, 1500, 1024, 2048, (208, 200, 168), 122)
    f.grille(620, 1680, 300, 200)
    f.bare(8)
    return f.done()


def cabin():
    """Zvezda: plain walls, a strip of grilles along the top"""
    f = Ru(34, (212, 204, 174))
    f.board(0, 0, 1024, 300, (216, 208, 178)), f.grille(110, 100, 330, 130, (196, 130, 50)), f.grille(580, 100, 330, 130, (196, 130, 50))
    f.board(0, 300, 420, 1240, (210, 202, 170), 211), f.board(420, 300, 1024, 1240, (218, 210, 182), 212)
    f.board(0, 1240, 640, 2048, (214, 206, 174), 213), f.board(640, 1240, 1024, 2048, (206, 198, 166), 214)
    f.d.rectangle([500, 760, 640, 800], fill=(180, 60, 50)), f.text(570, 780, 'ОГОНЬ', 26, (250, 250, 240), anchor='mm')
    f.bare(18)
    return f.done()


def command():
    """The command post: warning lamps, a clock, the docking screen, and the pictures its laptops show"""
    f = Ru(35, (124, 136, 92))
    d = f.d
    f.board(0, 0, 1024, 520, (126, 138, 94), seam=(70, 78, 50))
    for i in range(8):
        for j in range(3):
            c = (226, 60, 50) if (i, j) == (1, 0) else (240, 190, 60) if (i + j) % 7 == 0 else (92, 98, 88) if (i * 3 + j) % 4 else (90, 200, 110)
            d.rounded_rectangle([120 + i * 98, 120 + j * 66, 206 + i * 98, 176 + j * 66], 5, fill=c, outline=(40, 44, 34), width=4)
    d.rounded_rectangle([380, 340, 650, 440], 8, fill=(20, 20, 20)), f.text(515, 390, '10:42:07', 58, (250, 90, 60), anchor='mm')
    # The docking view: a cross on the target ahead, over the curve of the Earth
    d.rectangle([0, 520, 1024, 1120], fill=(14, 18, 24)), d.pieslice([-300, 860, 1324, 2500], 180, 360, fill=(58, 84, 110))
    d.rectangle([0, 1120, 1024, 1140], fill=(14, 18, 24))
    d.rectangle([420, 720, 604, 900], fill=(150, 152, 150)), d.ellipse([450, 748, 574, 872], fill=(60, 62, 64)), d.rectangle([200, 780, 420, 830], fill=(90, 96, 120)), d.rectangle([604, 780, 824, 830], fill=(90, 96, 120))
    d.line([512, 540, 512, 1110], fill=(230, 232, 230), width=4), d.line([20, 812, 1004, 812], fill=(230, 232, 230), width=4)
    for q in range(-4, 5):
        d.line([512 + q * 110, 796, 512 + q * 110, 828], fill=(230, 232, 230), width=4)
    f.text(30, 540, 'ТОРУ', 44, (230, 232, 230)), f.text(994, 540, '142 м', 44, (230, 232, 230), anchor='ra'), f.text(30, 1056, '0.31 м/с', 44, (230, 232, 230))
    d.rectangle([0, 1140, 1024, 2048], fill=(208, 200, 168))
    # A table of the day's plan, and a map of the pass
    d.rectangle([0, 1140, 512, 1500], fill=(238, 240, 236)), d.rectangle([0, 1140, 512, 1180], fill=(40, 90, 150)), f.text(16, 1144, 'ПЛАН НА ДЕНЬ', 28, (250, 250, 250))
    for j in range(9):
        f.text(16, 1194 + j * 33, f'{7 + j}:{(j * 25) % 60:02d}', 22, (60, 60, 60)), d.rectangle([100, 1200 + j * 33, 100 + f.r.randint(120, 390), 1216 + j * 33], fill=[(150, 190, 220), (190, 210, 170), (230, 200, 150)][j % 3])
    d.rectangle([512, 1140, 1024, 1500], fill=(16, 40, 60))
    for k in range(6):
        d.line([(512 + x, 1320 + 110 * np.sin(x / 512 * 6.28 + k * .5)) for x in range(0, 512, 8)], fill=(90, 220, 130) if k == 0 else (30, 90, 90), width=5 if k == 0 else 2)
    f.board(0, 1500, 1024, 2048, (208, 200, 168)), f.bank(120, 1620, 11, 4)
    return f.done()


def hold():
    """Rassvet: tall ivory lockers with white straps"""
    f = Ru(36, (230, 212, 172))
    for i in range(2):
        for j in range(2):
            f.board(i * 512, j * 1024, i * 512 + 512, j * 1024 + 1024, [(232, 214, 174), (226, 206, 164)][(i + j) % 2], 404 + i + j * 2, (170, 146, 104))
            for x in (150, 362):
                a = i * 512 + x
                f.d.line([a, j * 1024 + 170, a + (26 if x < 200 else -26), j * 1024 + 900], fill=(244, 243, 238), width=22)
                for y in (170, 900):
                    f.d.rounded_rectangle([a - 20 + (0 if y < 500 else 26 if x < 200 else -26), j * 1024 + y - 26, a + 20 + (0 if y < 500 else 26 if x < 200 else -26), j * 1024 + y + 26], 6, fill=(70, 72, 72))
    f.bare(6)
    return f.done()


def stickers():
    """Signs, tins, maps and pictures of the Russian side"""
    f = Ru(37, (240, 238, 230))
    d = f.d
    for k, word in enumerate(('ЗВЕЗДА', 'ЗАРЯ', 'НАУКА', 'ПОИСК', 'РАССВЕТ', 'ПРИЧАЛ', 'ВЫХОД', 'БЛОК 800А', 'ОГНЕТУШИТЕЛЬ', 'ПОТОЛОК', 'ПОЛ', 'ЛЮК')):
        x, y = (k % 2) * 512, (k // 2) * 128
        d.rectangle([x, y, x + 512, y + 128], fill=(206, 60, 50) if word in ('ВЫХОД', 'ОГНЕТУШИТЕЛЬ') else (150, 152, 146) if word.startswith('БЛОК') else (244, 242, 234))
        f.text(x + 256, y + 66, word, 60 if len(word) > 9 else 84, (250, 250, 246) if word in ('ВЫХОД', 'ОГНЕТУШИТЕЛЬ') else (30, 32, 36), anchor='mm')
    # Framed pictures: a rocket on its pad, a man in a round helmet, a moon over a field, the station
    for k in range(4):
        x, y = k * 256 + 8, 776
        d.rectangle([x, y, x + 240, y + 300], fill=(110, 78, 46)), d.rectangle([x + 14, y + 14, x + 226, y + 286], fill=[(150, 180, 206), (196, 190, 176), (30, 40, 70), (20, 28, 48)][k])
        c = x + 120
        if k == 0:
            d.rectangle([x + 14, y + 220, x + 226, y + 286], fill=(150, 130, 90)), d.polygon([(c - 22, y + 230), (c - 14, y + 90), (c, y + 50), (c + 14, y + 90), (c + 22, y + 230)], fill=(236, 236, 230)), d.rectangle([c - 44, y + 100, c - 36, y + 230], fill=(90, 90, 90))
        elif k == 1:
            d.ellipse([c - 74, y + 60, c + 74, y + 208], fill=(240, 240, 236), outline=(120, 120, 120), width=5), d.ellipse([c - 46, y + 84, c + 46, y + 190], fill=(204, 172, 146)), d.polygon([(c - 90, y + 286), (c - 60, y + 204), (c + 60, y + 204), (c + 90, y + 286)], fill=(220, 120, 50))
            d.arc([c - 24, y + 130, c + 24, y + 170], 20, 160, fill=(120, 60, 50), width=5), d.ellipse([c - 24, y + 122, c - 14, y + 132], fill=(40, 40, 40)), d.ellipse([c + 14, y + 122, c + 24, y + 132], fill=(40, 40, 40))
        elif k == 2:
            d.ellipse([c + 10, y + 50, c + 70, y + 110], fill=(240, 236, 210)), d.polygon([(x + 14, y + 286), (x + 14, y + 210), (c, y + 180), (x + 226, y + 220), (x + 226, y + 286)], fill=(40, 70, 40))
        else:
            d.rectangle([c - 16, y + 80, c + 16, y + 230], fill=(210, 210, 206)), d.rectangle([c - 90, y + 130, c - 20, y + 156], fill=(196, 140, 60)), d.rectangle([c + 20, y + 130, c + 90, y + 156], fill=(196, 140, 60))
    # Tins, packets and tubes
    for k, word in enumerate(('БОРЩ', 'ТВОРОГ', 'СУДАК', 'ЧАЙ', 'ХЛЕБ', 'СОК')):
        x = k * 170 + 6
        c = [(170, 50, 50), (220, 220, 214), (60, 110, 160), (60, 120, 70), (190, 150, 90), (226, 140, 40)][k]
        d.rounded_rectangle([x, 1100, x + 158, 1250], 12, fill=c, outline=(90, 90, 88), width=4), d.rectangle([x + 12, 1144, x + 146, 1200], fill=(250, 250, 244)), f.text(x + 79, 1172, word, 32, anchor='mm')
    # Notes and lists
    for k in range(4):
        x = k * 256 + 8
        d.rectangle([x, 1270, x + 240, 1580], fill=(250, 249, 242), outline=(180, 178, 170), width=3)
        for j in range(11):
            d.rectangle([x + 22, 1306 + j * 23, x + 22 + f.r.randint(60, 190), 1313 + j * 23], fill=(110, 112, 116))
    # Red cloth of the galley table's boxes, webbing, and brass tape
    d.rectangle([0, 1600, 512, 2048], fill=(62, 18, 24))
    for i in range(7):
        for j in range(6):
            d.rectangle([24 + i * 70, 1624 + j * 70, 56 + i * 70, 1656 + j * 70], fill=(226, 222, 210))
    d.rectangle([512, 1600, 1024, 1820], fill=(196, 140, 60))
    for x in range(512, 1024, 18):
        d.line([x, 1600, x, 1820], fill=(170, 116, 44), width=4)
    d.rectangle([512, 1820, 1024, 2048], fill=(118, 152, 128))
    return f.im


def machine():
    """Under the boards: pumps, looms and grey boxes"""
    f = Ru(38, (70, 72, 70))
    machinery(f, (0, 0, 1024, 1360), 70, 12)
    d = f.d
    for k in range(9):
        a = [(f.r.randint(0, 1024), f.r.randint(0, 1360)) for _ in range(4)]
        d.line([tuple(sum(c * v[q] for c, v in zip(((1 - t) ** 3, 3 * t * (1 - t) ** 2, 3 * t * t * (1 - t), t ** 3), a)) for q in (0, 1)) for t in np.linspace(0, 1, 30)], fill=(206, 110, 40), width=20, joint='curve')
    f.panel(0, 1360, 1024, 2048, (150, 154, 152))
    f.text(512, 1520, 'БЛОК 800А', 96, (40, 42, 42), anchor='mm')
    d.rectangle([460, 1620, 560, 1680], fill=(30, 32, 34)), f.vent(100, 1760, 820, 200, 26)
    return f.done()


# ---------------------------------------------------------------- the sheets, and where things are on them

def path(sheet):
    return os.path.join(DIR, f'sheet-{sheet}.png')


def draw(name):
    out = Image.new('RGB', (SHEET, SHEET))
    for i, face in enumerate(SHEETS[name]):
        out.paste(globals()[face](), ((i % 4) * CELL[0], (i // 4) * CELL[1]))
    out.save(path(name))


def sheet_of(face):
    return next(s for s, faces in SHEETS.items() if face in faces)


def cell(name, box=(0, 0, 1, 1)):
    """Where a face is on its sheet, as (u0, v0, u1, v1) with v upwards. `box` is a part of it in fractions, y down"""
    i = SHEETS[sheet_of(name)].index(name) if name not in SCREEN else 0
    if name in SCREEN:
        return cell(*SCREEN[name])
    x, y = (i % 4) * CELL[0], (i // 4) * CELL[1]
    pad = 2
    u0, u1 = x + box[0] * CELL[0] + pad, x + box[2] * CELL[0] - pad
    top, bottom = y + box[1] * CELL[1] + pad, y + box[3] * CELL[1] - pad
    return u0 / SHEET, 1 - bottom / SHEET, u1 / SHEET, 1 - top / SHEET


def _part(face, x0, y0, x1, y1):
    return face, (x0 / CELL[0], y0 / CELL[1], x1 / CELL[0], y1 / CELL[1])


# Parts of a cell that have a name of their own
SCREEN = {
    'map': _part('screens', 0, 0, 1024, 640), 'cam1': _part('screens', 0, 644, 512, 1020), 'cam2': _part('screens', 512, 644, 1024, 1020),
    'keys': _part('screens', 0, 1024, 1024, 1400), 'pad': _part('screens', 0, 1400, 512, 1784), 'patch': _part('screens', 512, 1400, 1024, 1784),
    'page1': _part('screens', 4, 1788, 508, 2044), 'page2': _part('screens', 516, 1788, 1020, 2044),
    **{word: _part('signs', (k % 2) * 512, (k // 2) * 132, (k % 2) * 512 + 512, (k // 2) * 132 + 132) for k, word in enumerate(SIGNS)},
    'speed': _part('bits', 6, 6, 404, 506), 'notes': _part('bits', 420, 10, 710, 400), 'notes2': _part('bits', 722, 10, 1012, 400),
    **{f'food{k}': _part('bits', (k % 6) * 170 + 4, 524 + (k // 6) * 190, (k % 6) * 170 + 164, 704 + (k // 6) * 190) for k in range(12)}, 'foods': _part('bits', 0, 520, 1020, 896),
    **{f'flag{k}': _part('bits', (k % 4) * 256 + 8, 912 + (k // 4) * 168, (k % 4) * 256 + 248, 1068 + (k // 4) * 168) for k in range(8)},
    **{f'badge{k}': _part('bits', k * 256 + 12, 1260, k * 256 + 244, 1492) for k in range(4)},
    **{f'tag{k}': _part('bits', k * 230 + 8, 1510, k * 230 + 222, 1660) for k in range(3)}, **{f'leds{k}': _part('bits', k * 230 + 10, 1676, k * 230 + 220, 1748) for k in range(3)}, 'drawing': _part('bits', 700, 1510, 1016, 1740), 'weave': _part('bits', 0, 1760, 1024, 2048),
    **{word: _part('stickers', (k % 2) * 512, (k // 2) * 128, (k % 2) * 512 + 512, (k // 2) * 128 + 128) for k, word in enumerate(('ЗВЕЗДА', 'ЗАРЯ', 'НАУКА', 'ПОИСК', 'РАССВЕТ', 'ПРИЧАЛ', 'ВЫХОД', 'БЛОК', 'ОГНЕТУШИТЕЛЬ', 'ПОТОЛОК', 'ПОЛ', 'ЛЮК'))},
    **{f'frame{k}': _part('stickers', k * 256 + 8, 776, k * 256 + 248, 1076) for k in range(4)}, **{f'tin{k}': _part('stickers', k * 170 + 6, 1100, k * 170 + 164, 1250) for k in range(6)},
    **{f'list{k}': _part('stickers', k * 256 + 8, 1270, k * 256 + 248, 1580) for k in range(4)}, 'plaid': _part('stickers', 0, 1600, 512, 2048), 'webbing': _part('stickers', 512, 1600, 1024, 1820),
    'lilac': _part('boards', 0, 0, 1024, 256), 'carpet': _part('boards', 0, 512, 512, 1024), 'ivory': _part('boards', 0, 1024, 512, 1536), 'ivory2': _part('boards', 512, 1024, 1024, 1536), 'ochre': _part('boards', 0, 1536, 1024, 2048),
    'warnings': _part('command', 0, 0, 1024, 520), 'docking': _part('command', 0, 520, 1024, 1120), 'plan': _part('command', 0, 1140, 512, 1500), 'track': _part('command', 512, 1140, 1024, 1500), 'toggles': _part('command', 0, 1500, 1024, 2048),
    'loom': _part('machine', 0, 0, 1024, 1360), 'block': _part('machine', 0, 1360, 1024, 2048),
}

if __name__ == '__main__':
    DIR = sys.argv[1]
    for which in sys.argv[2:] or SHEETS:
        draw(which)
