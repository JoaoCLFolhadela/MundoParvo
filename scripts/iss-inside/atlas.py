"""The painted faces inside Tranquility: eight rack fronts on one sheet, plus screens and small print.

Drawn from scratch after NASA's public domain photographs of Node 3. Run by build.py.
Each cell is 1024 x 2048 px, for a rack 1.05 m wide and 2.1 m tall.
"""
import random

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

CELL = (1024, 2048)
SHEET = 4096
FACES = ['water', 'oxygen', 'avionics', 'deck', 'lockers', 'panel', 'stall', 'screens']
BOLD = '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf'
PLAIN = '/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf'

WHITE = (226, 225, 217)
DARK = (52, 54, 58)


def font(size, bold=True):
    return ImageFont.truetype(BOLD if bold else PLAIN, size)


class Face:
    def __init__(self, seed, base=WHITE):
        self.r = random.Random(seed)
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
                if np.asarray(self.im.crop((x - 12, y - 12, x + 130, y + 72))).std() < 7:
                    break
            else:
                return
            k = self.r.random()
            if k < 0.45:
                self.velcro(x, y, self.r.choice([40, 54, 90]), self.r.choice([40, 54]), self.r.choice([(196, 188, 164), (222, 218, 204), (72, 92, 140)]))
            elif k < 0.8:
                self.label(x, y, [f'NOD3-{self.r.randint(100, 999)}', f'J{self.r.randint(10, 99)} / P{self.r.randint(10, 99)}'], 112, size=14)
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
        f.text(60, y + 44, f'NOD3 AVIONICS {k + 1}', 26)
        y += h
    f.scatter(8)
    return f.done()


def deck():
    f = Face(4)
    f.panel(0, 0, 1024, 680)
    f.vent(110, 120, 800, 170, 26)
    f.text(512, 440, 'TO CUPOLA', 76, anchor='mm')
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
            f.text(x + 60, y + 66, f'NOD3O{j + 1}-{"AB"[i]}', 30)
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
    # 6: arrows and names over the doors
    for k, word in enumerate(['CUPOLA', 'UNITY', 'LEONARDO', 'BEAM']):
        x, y = (k % 2) * 512, 1784 + (k // 2) * 132
        d.rectangle([x, y, x + 512, y + 132], fill=(238, 237, 230))
        f.text(x + 256, y + 66, word, 78, (30, 34, 44), anchor='mm')
    return f.im


def sheet(path):
    out = Image.new('RGB', (SHEET, SHEET))
    for i, name in enumerate(FACES):
        out.paste(globals()[name](), ((i % 4) * CELL[0], (i // 4) * CELL[1]))
    out.save(path)


def cell(name, box=(0, 0, 1, 1)):
    """Where a face is on the sheet, as (u0, v0, u1, v1) with v upwards. `box` is a part of it in fractions, y down"""
    i = FACES.index(name)
    x, y = (i % 4) * CELL[0], (i // 4) * CELL[1]
    pad = 2
    u0, u1 = x + box[0] * CELL[0] + pad, x + box[2] * CELL[0] - pad
    top, bottom = y + box[1] * CELL[1] + pad, y + box[3] * CELL[1] - pad
    return u0 / SHEET, 1 - bottom / SHEET, u1 / SHEET, 1 - top / SHEET


SCREEN = {
    'map': (0, 0, 1, 640 / 2048), 'cam1': (0, 644 / 2048, .5, 1020 / 2048), 'cam2': (.5, 644 / 2048, 1, 1020 / 2048),
    'keys': (0, 1024 / 2048, 1, 1400 / 2048), 'pad': (0, 1400 / 2048, .5, 1784 / 2048), 'patch': (.5, 1400 / 2048, 1, 1784 / 2048),
    'CUPOLA': (0, 1784 / 2048, .5, 1916 / 2048), 'UNITY': (.5, 1784 / 2048, 1, 1916 / 2048),
    'LEONARDO': (0, 1916 / 2048, .5, 1), 'BEAM': (.5, 1916 / 2048, 1, 1),
}

if __name__ == '__main__':
    sheet('/tmp/ins/atlas.png')
