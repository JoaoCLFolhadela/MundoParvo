"""Prichal, the last room: a ball with six round ways out and nothing to hold but the rails.

No photograph of its inside was found. The ball, its size and its six hatches are known; the rest follows Zvezda's own ball.
"""
from russian import *  # noqa: F401,F403
from russian import rnd

PLACE = place((0, -11.6, -23.7), (0, -1, 0), (0, 0, 1))
C, R = 1.82, 1.62
CREAM = (.66, .62, .5)


def spot(lat, lon, out=0.):
    """On the ball: `lat` from the way in to the far end, `lon` round from the right over the top"""
    a, b = math.radians(lat), math.radians(lon)
    d = Vector((-math.cos(a), -math.sin(a) * math.cos(b), math.sin(a) * math.sin(b)))
    return frame(Vector((C, 0, 0)) + d * (R - out), -d, (1, 0, 0) if 12 < lat < 168 else (0, 0, 1))


def build():
    c = Vector((C, 0, 0))
    dirs = [(-1, 0, 0), (1, 0, 0), (0, 1, 0), (0, -1, 0), (0, 0, 1), (0, 0, -1)]
    ways = globe(c, R, [(c, d, 1.5) for d in dirs], CREAM, sides=96)
    for k, m in enumerate(ways):
        if k:
            lid(at(m, 0, 0, -.12), .4)
            card(at(m, 0, .54, .03), .24, .06, 'ВЫХОД' if k == 1 else 'ЛЮК')
        else:
            neighbour(at(m, 0, 0, -.36), .32), card(at(m, 0, .55, .03), .3, .075, 'НАУКА')
        ring(at(m, 0, 0, .16), .72, .014, 'yellow', 'paint', 60)
        for q in range(6):
            p = spin(m, math.pi * q / 3 + .3, .72, .16)
            rod(p.translation, p @ Vector((0, .05, -.12)), .01, 'yellow')
        for q in range(8):
            p = spin(m, math.pi * q / 4 + .1, .57, .03)
            if q % 2:
                box((.1, .05, .05), p, 'steel', 'metal', bevel=.008)
    # Seams of its shell, and small fittings along them
    for lon in (45, 135, 225, 315):
        hose([spot(lat, lon, .002).translation for lat in range(24, 157, 12)], .006, (.36, .34, .28), sides=5, steps=2)
        for lat in (30, 78, 90, 102, 150):
            q = spot(lat, lon + rnd.choice([-3, 3]), .02)
            box((rnd.uniform(.07, .14), .07, .04), q, rnd.choice(['steel', 'grey', 'cream']), bevel=.008)
    for lat in (54.7, 125.3):
        hose([spot(lat, lon, .002).translation for lon in range(0, 361, 12)], .006, (.36, .34, .28), sides=5, steps=2)
    # In the eight corners between the hatches: a lamp, boxes, looms
    i = 0
    for lat in (54.7, 125.3):
        for lon in (45, 135, 225, 315):
            i += 1
            q = spot(lat, lon, .07) @ Matrix.Rotation(rnd.uniform(-.2, .2), 4, 'Z')
            if i % 2:
                box((.5, .3, .03), at(q, 0, 0, -.03), 'white', bevel=.006), lamp(q, .4, .16, 17, (1, 1, .96), 'cream')
            else:
                box((.42, .3, .16), q, ((.3, .33, .36), 'grey', 'cream', (.4, .42, .4))[i // 2 - 1], bevel=.016), card(at(q, 0, .06, .081), .2, .08, 'tag0')
                for k in range(5):
                    rod(q @ Vector((-.15 + k * .075, -.1, .08)), q @ Vector((-.15 + k * .075, -.1, .105)), .016, 'steel', 'metal', 10)
    for lat in (27, 90, 153):
        for part in range(4):
            if lat == 90:
                start, stop = part * 90 + 32, part * 90 + 58
            else:
                start, stop = part * 90 + 8, part * 90 + 82
            for q in range(4):
                hose([spot(lat + 1.4 * q + math.sin(j + q), start + (stop - start) * j / 6, .03).translation for j in range(7)], rnd.choice([.01, .014, .018]), rnd.choice(['white', (.6, .24, .05), 'dark', 'steel']), sides=8, steps=4)
    for lat, a, b in ((45, 78, 102), (45, 258, 282), (135, 78, 102), (135, -12, 12), (45, -12, 12), (45, 168, 192), (135, 168, 192), (135, 258, 282)):
        p, q = spot(lat, a, 0), spot(lat, b, 0)
        rung(p.translation, q.translation, spot(lat, (a + b) / 2).to_3x3() @ Vector((0, 0, 1)), out=.09)
    bag((.42, .36, .24), spot(66, 250, .13), 'cloth'), bag((.4, .34, .22), spot(118, 70, .12), (.03, .12, .45), straps=False)
    card(spot(62, 120, .03), .2, .26, 'list0'), card(spot(112, 38, .03), .17, .17, 'badge3')
    duct([(-.1, -.2, .1), (.3, -.22, .12), (.7, -.5, .3), (1.1, -.86, .62), (1.8, -1.02, .92), (2.5, -.84, .7)], .055, (.62, .62, .59), 24, clips=(2, 4), mouth=True)


LOOKS = {'a': ((.45, 0, .05), (4, 0, 0)), 'b': ((2.4, .2, .3), (.3, -.3, -.1))}
OPTIONS = {}
