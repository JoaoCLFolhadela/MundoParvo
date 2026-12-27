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


def glove(m, palm=LINEN, tips=(.13, .14, .16)):
    """A hand, its fingers along y, half closed"""
    with moved(m):
        hand, ends = [((0, -.06, 0), (0, .03, 0), .042, .047), ((0, .05, 0), (.052, .042, .027)), ((.03, .01, .008), (.066, .05, .032), .019, .017)], []
        fingers = [([(x, .075, .0), (x * 1.32, .118 - abs(x + .008) * .25, .012), (x * 1.46, .143 - abs(x + .008) * .35, .045)], .0145) for x in (-.042, -.014, .014, .041)]
        for (a, b, c), r in [*fingers, ([(.05, .03, .02), (.074, .062, .042), (.077, .092, .062)], .0155)]:
            a, b, c = Vector(a), Vector(b), Vector(c)
            hand += [(a, b, r, r), (b, c, r, r * .92)]
            ends.append((b.lerp(c, .66), c + (c - b) * .04, r * 1.05, r * .97))
        soft(hand, palm, .0016, .0036, 3, faces=2000), soft(ends, tips, .0, .0036, 4, faces=600)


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


def orlan(m, left=((.29, .19, .03), (.4, -.08, .16), (.2, -.14, .4)), right=((-.29, .19, .03), (-.4, -.08, .16), (-.2, -.14, .4)), knees=(.1, .17), feet=(-.08, -.02), band='red', hooded=False, seed=21, gloves=True):
    """The Russian suit, one hard chest with a door in its back that one climbs in by. Red bands or blue tell two of them apart"""
    linen = (.7, .655, .55)
    c_ = {'red': (.62, .05, .03), 'blue': (.03, .14, .52)}[band]
    with moved(m):
        hips = [((.115, -.46, -.02), (.15, -.8, knees[0]), (.15, -1.12, feet[0])), ((-.115, -.46, -.02), (-.15, -.8, knees[1]), (-.15, -1.12, feet[1]))]
        soft([((0, .12, 0), (.255, .22, .185)), ((0, -.1, 0), (.24, .24, .175)), ((0, -.36, -.01), (.205, .16, .165)), ((.2, .19, 0), (.12, .12, .12)), ((-.2, .19, 0), (.12, .12, .12)),
              *limb(*hips[0], .135, .11, .095), *limb(*hips[1], .135, .11, .095)], linen, .02, .02, seed, faces=11000, tight=9)
        for h in hips:
            a, k = Vector(h[2]), Vector(h[1])
            soft([(a.lerp(k, .1), a + Vector((0, -.06, .02)), .092, .085), (a + Vector((0, -.07, .07)), (.066, .055, .14))], linen, .008, .016, seed + 2, faces=1400)
            box((.125, .02, .28), Matrix.Translation(a + Vector((0, -.122, .065))), 'dark', bevel=.01)
            for t in (.3, .72):
                p = Vector(h[0]).lerp(k, t)
                d = (k - Vector(h[0])).normalized()
                tube(frame(p, d, (0, 0, 1)), [(.147, -.02), (.151, -.018), (.151, .018), (.147, .02)], c_, sides=24)
            p = k.lerp(a, .5)
            tube(frame(p, (a - k).normalized(), (0, 0, 1)), [(.118, -.018), (.122, -.016), (.122, .016), (.118, .018)], c_, sides=24)
        for arm_, s in ((left, 1), (right, -1)):
            a, b, c = (Vector(p) for p in arm_)
            soft(limb(a, b, c, .102, .09, .074), linen, .016, .018, seed + 4 + s, faces=4400, tight=9)
            for p, q, r in ((a.lerp(b, .55), b - a, .104), (b.lerp(c, .55), c - b, .092)):
                tube(frame(p, q, (.3, .2, 1)), [(r, -.024), (r + .005, -.022), (r + .005, .022), (r, .024)], c_, sides=22)
            cuff(c, c + (c - b), .072)
            if gloves:
                d = (c - b).normalized()
                glove(frame(c + d * .1, d.cross(Vector((s, 0, 0))), d), linen, (.3, .29, .27))
        # The door on its back is the life support
        soft([(Matrix.Translation((x, y, -.24)), (.12, .12, .09)) for x in (-.16, .0, .16) for y in (-.3, -.12, .08, .26)] + [((x, .4, -.2), (.1, .07, .07)) for x in (-.14, 0, .14)], linen, .012, .022, seed + 8, faces=3000)
        # The chest: a small panel, valves, hoses in red and blue
        chest = Matrix.Translation((.04, .04, .2))
        box((.22, .15, .06), chest, (.62, .62, .6), bevel=.012)
        for k in range(4):
            rod(chest @ Vector((-.075 + k * .05, .035, .03)), chest @ Vector((-.075 + k * .05, .035, .05)), .013, 'black', sides=12)
        box((.12, .03, .006), at(chest, 0, -.03, .032), 'black', bevel=.002)
        box((.16, .11, .05), Matrix.Translation((-.17, -.06, .19)), linen, bevel=.015)
        for x, y, c in ((-.14, .13, 'steel'), (.17, .15, 'steel'), (.0, -.12, 'rail')):
            rod((x, y, .15), (x, y, .23), .024, c, 'metal' if c == 'steel' else 'paint', 16)
        hose([(-.14, .13, .22), (-.22, .02, .3), (-.24, -.16, .26), (-.2, -.24, .12)], .017, (.62, .05, .03), sides=8)
        hose([(.17, .15, .22), (.25, .04, .3), (.26, -.14, .25), (.21, -.24, .12)], .017, (.03, .14, .52), sides=8)
        # Harness across
        for s in (-1, 1):
            hose([(s * .2, .3, .06), (s * .15, .14, .195), (s * .03, -.12, .195), (-s * .1, -.3, .17), (-s * .17, -.4, .12)], .013, c_, sides=5, steps=5)
        tube(frame((0, -.24, 0), (0, 1, 0), (0, 0, 1)), [(.23, -.022), (.236, -.02), (.236, .02), (.23, .022)], c_, sides=32)
        card(frame((-.11, .235, .185), (-.05, .3, 1)), .085, .055, 'flag1')
        # A round helmet, fixed to the chest, with a second small window on top
        if hooded:
            soft([((0, .47, .03), (.185, .17, .19)), ((0, .36, .02), (.16, .08, .16))], (.11, .12, .13), .016, .02, seed + 11, faces=3400, tight=5)
        else:
            ball((0, .46, .035), .158, (.045, .05, .055), 'metal', (1, 1.04, 1.04), 32)
            soft([((0, .47, -.06), (.185, .175, .13)), ((.155, .45, -.01), (.045, .14, .1)), ((-.155, .45, -.01), (.045, .14, .1))], linen, .008, .018, seed + 12, faces=2200)
            ring(frame((0, .46, .045), (0, .12, 1)), .158, .012, 'steel', sides=36)
            for s in (-1, 1):
                box((.05, .06, .1), Matrix.Translation((s * .19, .52, .03)), 'steel', 'metal', bevel=.01)
