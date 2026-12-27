"""Spacesuits, empty and parked: the American one for Quest, the Russian Orlan for Poisk.

A suit is made round its chest: x to its left, y up, z out of its chest. `pose` moves its joints, in metres.
"""
from kit import *  # noqa: F401,F403
from kit import rnd

LINEN = (.8, .8, .775)
COVER = (.5, .36, .17)


def cuff(a, b, r, colour='steel'):
    """The metal ring at a joint, at `a`, facing towards `b`"""
    m = frame(a, Vector(b) - Vector(a), (.3, .2, 1))
    tube(m, [(r * .86, .0), (r, 0), (r * 1.04, .008), (r * 1.04, .022), (r, .03), (r * .86, .03)], colour, 'metal', 24, False)


def glove(m, palm=LINEN, tips='rubber'):
    """A hand, its fingers along y, half closed"""
    with moved(m):
        soft([((0, -.05, 0), (0, .02, 0), .042, .05), ((0, .055, 0), (.05, .055, .03))], palm, .003, .011, 3, faces=900)
        for k in range(4):
            x = -.036 + k * .024
            a, b, c = Vector((x, .09, .002)), Vector((x * 1.1, .135 - abs(k - 1.4) * .006, .02)), Vector((x * 1.1, .15 - abs(k - 1.4) * .008, .055))
            rod(a, b, .0125, palm, sides=10), rod(b, c, .012, tips, sides=10, r2=.009)
            ball(b, .0125, palm, sides=10)
        rod((.045, .02, .01), (.075, .06, .04), .014, palm, sides=10), rod((.075, .06, .04), (.07, .09, .06), .013, tips, sides=10, r2=.01)


def limb(a, b, c, r0, r1, r2):
    """Shoulder to elbow to wrist, or hip to knee to ankle, with the rolls of cloth that let it bend"""
    a, b, c = Vector(a), Vector(b), Vector(c)
    parts = [(a, b, r0, r1), (b, c, r1, r2)]
    for p, q, r, s in ((a, b, r0, r1), (b, c, r1, r2)):
        for k in (.22, .42, .62, .82):
            u = r + (s - r) * k
            parts.append((p.lerp(q, k - .035), p.lerp(q, k + .035), u * 1.07, u * 1.07))
    return parts


def emu(m, left=((.3, .2, .04), (.4, -.08, .16), (.2, -.12, .42)), right=((-.3, .2, .04), (-.4, -.08, .16), (-.2, -.12, .42)), knees=(.09, .16), feet=(-.12, -.05), covered=True, stripe=None, seed=1, hands=True):
    """The white suit NASA walks in space with, 'extravehicular mobility unit'"""
    with moved(m):
        # Body and legs
        hips = [((.12, -.48, -.02), (.15, -.82, knees[0]), (.15, -1.16, feet[0])), ((-.12, -.48, -.02), (-.15, -.82, knees[1]), (-.15, -1.16, feet[1]))]
        soft([((0, .12, 0), (.25, .2, .17)), ((0, -.1, 0), (.225, .24, .165)), ((0, -.38, -.01), (.2, .16, .16)), ((.2, .2, 0), (.12, .12, .12)), ((-.2, .2, 0), (.12, .12, .12)),
              *limb(*hips[0], .13, .105, .09), *limb(*hips[1], .13, .105, .09)], LINEN, .016, .02, seed, faces=11000)
        for h in hips:
            a, k = Vector(h[2]), Vector(h[1])
            cuff(a.lerp(k, .1), a, .088)
            soft([(a + Vector((0, -.02, .0)), a + Vector((0, -.06, .02)), .078, .075), (a + Vector((0, -.07, .07)), (.062, .05, .135))], LINEN, .004, .016, seed + 2, faces=1200)
            box((.12, .022, .27), Matrix.Translation(a + Vector((0, -.118, .065))), (.4, .42, .44), bevel=.01)
        tube(frame((0, -.27, 0), (0, 1, 0), (0, 0, 1)), [(.17, -.02), (.187, -.02), (.187, .02), (.17, .02)], 'steel', 'metal', 32, False)
        if stripe:
            for x in (.15, -.15):
                tube(frame((x, -.66, .035), (0, 1, -.2), (0, 0, 1)), [(.128, -.03), (.13, -.03), (.13, .03), (.128, .03)], stripe, sides=24)
        for arm_, s in ((left, 1), (right, -1)):
            a, b, c = (Vector(p) for p in arm_)
            soft(limb(a, b, c, .098, .085, .072), LINEN, .013, .018, seed + 4 + s, faces=4400)
            cuff(a.lerp(b, .02), b, .106), cuff(c, c + (c - b), .07)
            if hands:
                d = (c - b).normalized()
                glove(frame(c + d * .1, d.cross(Vector((s, 0, 0))), d))
        # Life support on the back, a hard box in the same cloth
        soft([(Matrix.Translation((x, y, z)), (.1, .1, .07)) for x in (-.2, 0, .2) for y in (-.26, -.1, .08, .26) for z in (-.24, -.18)] + [((x, .36, -.18), (.09, .06, .05)) for x in (-.18, 0, .18)], LINEN, .012, .022, seed + 8, faces=3000)
        for s in (-1, 1):
            disc(frame((s * .302, .16, -.21), (s, 0, 0)), .045, 'black', sides=24), ring(frame((s * .302, .16, -.21), (s, 0, 0)), .045, .005, 'steel', sides=24)
        # The box of dials on the chest
        chest = Matrix.Translation((0, .06, .2))
        # The harness that holds it all
        for x in (-.17, .17):
            hose([(x, .31, .04), (x * 1.02, .22, .165), (x * .95, .16, .19)], .014, 'grey', sides=6, steps=4)
        tube(frame((0, -.2, 0), (0, 1, 0), (0, 0, 1)), [(.198, -.02), (.205, -.018), (.205, .018), (.198, .02)], (.55, .55, .53), sides=32)
        for s in (-1, 1):
            box((.07, .1, .03), Matrix.Translation((s * .17, -.3, .11)) @ Matrix.Rotation(s * .7, 4, 'Y'), 'steel', 'metal', bevel=.008)
            ring(frame((s * .17, -.37, .125), (s * .6, 0, 1)), .028, .005, 'steel', sides=16)
        box((.33, .2, .12), chest, LINEN, bevel=.02)
        box((.3, .05, .1), at(chest, 0, .115, .01), (.5, .5, .5), bevel=.01)
        for k in range(5):
            rod(chest @ Vector((-.12 + k * .06, .14, .0)), chest @ Vector((-.12 + k * .06, .165, .0)), .014 if k % 2 else .02, 'black' if k % 2 else 'steel', sides=14)
        card(at(chest, .07, .03, .0615), .13, .08, 'stall', (.05, .3, .6, .6))
        ring(at(chest, -.09, .03, .062), .036, .006, 'steel', sides=24), disc(at(chest, -.09, .03, .062), .036, 'black', sides=24)
        for x, c in ((-.12, 'steel'), (-.04, 'blue'), (.04, 'red'), (.12, 'steel')):
            rod(chest @ Vector((x, -.06, .05)), chest @ Vector((x, -.06, .085)), .02, c, 'metal' if c == 'steel' else 'paint', 16)
        # Hoses from the chest round to the back
        hose([(-.12, .0, .29), (-.2, -.09, .3), (-.3, -.04, .1), (-.27, .02, -.1)], .02, LINEN, sides=10)
        hose([(.12, .0, .29), (.2, -.12, .3), (.3, -.08, .1), (.27, -.02, -.1)], .02, LINEN, sides=10)
        card(frame((.12, .235, .168), (.05, .3, 1)), .1, .065, 'flag7')
        card(frame((-.12, .235, .168), (-.05, .3, 1)), .08, .08, 'badge2')
        # Neck ring and helmet, under its cover or not
        tube(frame((0, .315, .02), (0, 1, .15), (0, 0, 1)), [(.13, -.01), (.158, -.01), (.158, .025), (.135, .025)], 'steel', 'metal', 32, False)
        if covered:
            soft([((0, .47, .03), (.178, .165, .19)), ((0, .36, .02), (.15, .08, .16)), ((0, .57, .01), (.13, .1, .14))], COVER, .02, .018, seed + 11, faces=3600, tight=5)
            hose([(.165 * math.cos(t), .345, .025 + .175 * math.sin(t)) for t in (2 * math.pi * k / 12 for k in range(13))], .012, COVER, sides=7, steps=3)
        else:
            ball((0, .47, .02), .165, (.06, .045, .02), 'metal', (1, 1.05, 1.08), 32)
            soft([((0, .53, -.06), (.185, .15, .17)), ((.15, .46, -.02), (.05, .13, .13)), ((-.15, .46, -.02), (.05, .13, .13))], LINEN, .004, .018, seed + 12, faces=1600)
            for s in (-1, 1):
                box((.05, .07, .12), Matrix.Translation((s * .2, .5, .04)), LINEN, bevel=.012)
                card(frame((s * .2, .5, .102), (0, 0, 1)), .035, .05, 'stall', (.4, .6, .5, .7), group='glow')
