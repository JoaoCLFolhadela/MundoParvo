import { blob, ramp, seeded, sprite } from './clouds';
import type { Vec } from './craft';
import { CLOSE_LIGHT, type Shape, type Triple } from './ball';
import { WORLDS, moonOf, type Focus, type Moon } from './bodies';
import { BELT, LEVELS, MAGELLANIC, MILKY_WAY_AT, PLANETS, SUN_AT, moonAngle, planetAngle } from './levels';

/*
 * Everything between the Earth and the oldest light, drawn on one 2D canvas. It is one endless zoom out: while a level
 * shrinks to a dot, the next one shrinks into view around that same dot, starting far too big for the screen.
 * Directions are real (planets where they are today, galaxies where they lie in the sky); sizes and distances are
 * squeezed so everything fits. The small stars and specks are only there for the look.
 */
const TAU = Math.PI * 2;
/** How many times smaller everything gets on the way to each level. The first depends on what we are close to (see draw) */
const SHRINK = [1, 5, 90, 300, 11, 50, 14];
/** The last part of the last leg doesn't shrink: there the ball of light opens into a map */
export const OPENS = 0.68;
/** Where the level before sits in each level's picture. The first two are the moon and planet we are zooming towards */
const ANCHORS: Vec[] = [[0, 0, 0], [0, 0, 0], [0, 0, 0], SUN_AT, MILKY_WAY_AT, [0, 0, 0], [0, 0, 0]];
const smooth = (t: number) => t * t * (3 - 2 * t);

export interface Spot { x: number; y: number; hidden: boolean; gap?: number }
/** A galaxy's middle on screen, its radius there, and how strongly it shows */
export interface Placed { x: number; y: number; size: number; shown: number; /** The spot of it in the middle of the view */ at: Vec }

export interface Outlook {
  /** A landing place to be turned towards us */
  seek?: string | null;
  w: number;
  h: number;
  x: number;
  y: number;
  /** Half the width of a level's picture, and the Earth's radius as it leaves its own level */
  unit: number;
  earth: number;
  /** How many times closer than usual we are looking. Already in `unit` and `earth` */
  lens: number;
  /** How far out: 0 the Earth, 1 the Solar System and so on */
  deep: number;
  focus: Focus;
  /** Seconds that moons and spinning planets have been moving */
  seconds: number;
  /** Which way we look: turned round, and how steeply down, in radians */
  yaw: number;
  pitch: number;
  /** Our galaxy is drawn in three dimensions by someone else (galaxy3d.ts): only say where it goes */
  solid?: boolean;
  /** The spot of our galaxy that is looked at, while we are at it */
  pan?: Vec;
  /** Below 1 when the Earth is drawn back to make room for its shield: our Moon shrinks with it, though not as much */
  moonSize?: number;
}

const DEG = Math.PI / 180;
const add = (a: Vec, b: Vec, by: number): Vec => [a[0] + b[0] * by, a[1] + b[1] * by, a[2] + b[2] * by];
const turned = (x: Vec, y: Vec, a: number): Vec => add(x.map((v) => v * Math.cos(a)) as Vec, y, Math.sin(a));

/** How big a level is drawn at a given depth: 1 at its own stop */
export function sizeAt(level: number, deep: number) {
  if (deep > level) return SHRINK[level + 1] ** -(level === 5 ? Math.min(1, (deep - level) / OPENS) : deep - level);
  return SHRINK[level] ** (level === 6 ? Math.max(0, 1 - (deep - 5) / OPENS) : level - deep);
}

/** One arm: the angle and distance it starts from, how far out it reaches, how tightly it winds, and how strong and wide it is */
export interface Arm { a: number; from: number; to: number; wind: number; strong: number; wide: number }
export interface Galaxy { seed: number; arms: Arm[]; core: string; /** Half the length of the bar of old stars, and its angle */ bar?: [number, number]; middle: number }

const SUN_WAY = Math.atan2(SUN_AT[1], SUN_AT[0]);
const BAR = SUN_WAY - 27 * DEG;
const WIND = Math.tan(14 * DEG);
const armAt = (far: number, from: number) => SUN_WAY + Math.log(from / far) / WIND;
/*
 * Our galaxy as mapped from the inside: a thick bar whose near end lies 27 degrees from the line to the Sun, two great arms
 * from its ends (Scutum-Centaurus and Perseus), fainter ones between, and the Sun on a small spur (NASA/JPL PIA10748).
 */
export const OURS: Galaxy = {
  seed: 71, core: '255,204,140', bar: [0.3, BAR], middle: 0.12,
  arms: [
    { a: BAR, from: 0.3, to: 0.98, wind: WIND, strong: 1, wide: 0.3 },
    { a: BAR + Math.PI, from: 0.3, to: 0.98, wind: WIND, strong: 1, wide: 0.3 },
    { a: armAt(0.49, 0.33), from: 0.33, to: 0.92, wind: WIND, strong: 0.5, wide: 0.24 },
    { a: armAt(0.49, 0.33) + Math.PI, from: 0.33, to: 0.92, wind: WIND, strong: 0.5, wide: 0.24 },
    { a: armAt(0.616, 0.545), from: 0.545, to: 0.7, wind: WIND, strong: 0.12, wide: 0.08 },
  ],
};
/** Andromeda: tightly wound, with a bright ring of young stars */
const ANDROMEDA: Galaxy = {
  seed: 83, core: '255,214,165', middle: 0.2,
  arms: [
    { a: 0, from: 0.2, to: 0.95, wind: 0.14, strong: 0.7, wide: 0.3 }, { a: Math.PI, from: 0.2, to: 0.95, wind: 0.14, strong: 0.7, wide: 0.3 },
    { a: 0, from: 0.44, to: 0.5, wind: 0.02, strong: 0.9, wide: 0.3 },
  ],
};
/** Triangulum: small, blue and ragged, with hardly any middle */
const TRIANGULUM: Galaxy = {
  seed: 97, core: '215,225,255', middle: 0.05,
  arms: [0, 1, 2, 3, 4].map((i) => ({ a: i * 1.3, from: 0.08 + 0.05 * i, to: 0.8 + 0.04 * i, wind: 0.42, strong: i < 2 ? 1 : 0.5, wide: 0.5 })),
};

/** A spiral galaxy from straight above, painted in small steps. Its single stars go on `grain`, where one is given. */
function* spiral(size: number, { seed, arms, core, bar, middle }: Galaxy, grain?: HTMLCanvasElement): Generator<void, HTMLCanvasElement> {
  const picture = sprite(size, () => {});
  const g = picture.getContext('2d')!;
  const r = seeded(seed);
  const c = size / 2;
  const bell = () => (r() + r() + r() - 1.5) / 1.5;
  const soft = (rgb: string) => sprite(32, (p) => blob(p, 16, 16, 0, 16, rgb, 1));
  const [blue, warm, pink, dust] = [soft('104,150,240'), soft(core), soft('255,130,180'), soft('0,0,0')];
  const total = arms.reduce((sum, a) => sum + a.strong, 0);
  /** A spot on one of the arms: `off` shifts it sideways, for the dust along the inner edge */
  const along = (off = 0): [number, number, number] => {
    let pick = r() * total;
    const arm = arms.find((a) => (pick -= a.strong) <= 0) ?? arms[0];
    const q = arm.from + (arm.to - arm.from) * r() ** 0.85;
    const a = arm.a + Math.log(q / arm.from) / arm.wind + (bell() * arm.wide + off) * (0.6 + 0.25 / q) + bell() * 0.05;
    const far = q + bell() * 0.02;
    return [c + Math.cos(a) * far * c * 0.98, c + Math.sin(a) * far * c * 0.98, q];
  };
  g.globalCompositeOperation = 'lighter';
  blob(g, c, c, 0, c * 0.98, '84,112,186', 0.5);
  blob(g, c, c, 0, c * 0.62, core, 0.3);
  const n = size * size * 0.017;
  for (let i = 0; i < n * 0.09; i++) {
    const [x, y, q] = along();
    const s = size * (0.012 + r() ** 2 * 0.05);
    g.globalAlpha = 0.085 * (1.25 - q);
    // Old yellow stars further in, young blue ones further out
    g.drawImage(r() > q * 2.4 - 0.45 ? warm : blue, x - s, y - s, s * 2, s * 2);
    if (i % 300 === 299) yield;
  }
  // Dark lanes of dust along the inner edges
  g.globalCompositeOperation = 'destination-out';
  for (let i = 0; i < n * 0.03; i++) {
    const [x, y, q] = along(0.2);
    const s = size * (0.006 + r() * 0.014);
    g.globalAlpha = 0.16 * (1.1 - q * 0.6);
    g.drawImage(dust, x - s, y - s, s * 2, s * 2);
    if (i % 300 === 299) yield;
  }
  g.globalCompositeOperation = 'lighter';
  const dots = grain ? grain.getContext('2d')! : g;
  dots.globalCompositeOperation = 'lighter';
  for (let i = 0; i < n; i++) {
    // Two stars in five are scattered between the arms
    let [x, y, q] = along();
    if (i % 5 < 2) {
      q = Math.sqrt(r()) * 0.95;
      const a = r() * TAU;
      [x, y] = [c + Math.cos(a) * q * c, c + Math.sin(a) * q * c];
    }
    const s = size * (0.0009 + r() ** 4 * 0.0024);
    dots.globalAlpha = (0.2 + r() * 0.7) * (1.1 - q * 0.75);
    dots.fillStyle = r() < 0.25 ? '#ffe6c4' : r() < 0.5 ? '#ffffff' : '#a9c8ff';
    dots.fillRect(x, y, s, s);
    if (i % 2000 === 1999) yield;
  }
  for (let i = 0; i < 60; i++) {
    const [x, y] = along();
    const s = size * (0.003 + r() * 0.006);
    g.globalAlpha = 0.5;
    g.drawImage(pink, x - s, y - s, s * 2, s * 2);
  }
  // The older, yellower stars in the middle
  g.globalAlpha = 1;
  g.translate(c, c);
  if (bar) {
    g.save();
    g.rotate(bar[1]);
    g.scale(1, 0.34);
    blob(g, 0, 0, c * bar[0] * 0.3, c * bar[0] * 1.35, core, 0.85);
    g.restore();
  }
  blob(g, 0, 0, 0, c * middle * 2, core, 0.55);
  blob(g, 0, 0, 0, c * middle, '255,246,226', 0.9);
  return picture;
}

const r = seeded(4409);
const away = (flat = 1): Vec => {
  const z = r() * 2 - 1;
  const a = r() * TAU;
  const q = Math.sqrt(1 - z * z);
  return [Math.cos(a) * q, Math.sin(a) * q, z * flat];
};
/** Specks at every distance from a middle, so that some are always passing by however far in we are */
const swarm = (n: number, from: number, flat: number) => Array.from({ length: n }, () => {
  const far = from ** r();
  return { at: away(flat).map((v) => v * far) as Vec, size: 0.7 + r() ** 3 * 1.3, bright: 0.35 + r() * 0.65, hue: r() };
});

/** The threads galaxies gather in: the walls and edges between big empty bubbles */
interface Speck { at: Vec; size: number; bright: number; hue: number }
function* makeWeb(): Generator<void, Speck[]> {
  const bubbles = Array.from({ length: 44 }, () => away().map((v) => v * 1.7 * r() ** (1 / 3)) as Vec);
  const specks: Speck[] = [];
  for (let i = 0; i < 7000; i++) {
    if (i % 350 === 349) yield;
    let p = away().map((v) => v * 1.5 * r() ** 0.45) as Vec;
    const near = bubbles.map((b) => ({ b, d: Math.hypot(p[0] - b[0], p[1] - b[1], p[2] - b[2]) })).sort((a, b) => a.d - b.d);
    // Pushed out of the bubble onto the wall it shares with the next one, and on towards the edge shared with a third
    for (const [k, how] of [[1, 0.95], [2, r() ** 0.45]] as const) {
      const [a, b] = [near[0].b, near[k].b];
      const n = b.map((v, j) => v - a[j]);
      const len = Math.hypot(...n);
      const off = p.reduce((s, v, j) => s + (v - (a[j] + b[j]) / 2) * n[j], 0) / len;
      p = p.map((v, j) => v - (n[j] / len) * off * how) as Vec;
    }
    // Thinning out at the edge, where the picture stops and the galaxies don't
    const dim = 1 - ramp(0.75, 1.5, Math.hypot(...p));
    specks.push({ at: p, size: 0.8 + r() ** 4 * 1.8, bright: (0.4 + r() * 0.6) * dim, hue: r() });
  }
  for (const c of LEVELS[5].places) {
    if (c.id === 'milky-way') continue;
    for (let i = 0; i < 70; i++) {
      const o = away();
      const q = 0.07 * r() ** 1.6;
      specks.push({ at: c.at.map((v, j) => v + o[j] * q) as Vec, size: 0.8 + r() ** 3 * 1.6, bright: 0.7 + r() * 0.3, hue: r() });
    }
  }
  return specks;
}

const cross = (a: Vec, b: Vec): Vec => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
/** How fast a planet turns here: quick ones faster than slow ones, though not by as much as in reality */
/** How much bigger planets are drawn in the Solar System than their listed size, all alike, so their surfaces can be made out */
const DOTS = 1.3;
/** The same angle, told the short way round */
/** Seen from far off, Saturn leans aside instead of towards us, so its rings don't look like a target */
const aside = (id: string) => (WORLDS[id].rings === 'saturn' ? 1.9 : 0);
const wrap = (a: number) => a - TAU * Math.round(a / TAU);
const spinOf = (hours: number) => Math.sign(hours) * 0.035 * Math.sqrt(10 / Math.abs(hours));

const COLOURS = ['#ffe1bd', '#ffffff', '#cfe0ff', '#8fb6ff', '#ffc48a', '#ff9160', '#d9553d'];

export function makeCosmos(canvas: HTMLCanvasElement) {
  const g = canvas.getContext('2d')!;
  let dpr = 1;
  const today = Date.now();
  const planets = PLANETS.map((p) => {
    const a = planetAngle(p, today);
    return { ...p, at: [Math.cos(a) * p.r, Math.sin(a) * p.r, 0] as Vec };
  });
  const lunar = moonAngle(today);
  /** Which planet's spin was last set, and where from: it first shows its best side */
  let shownPlanet = '';
  let spun = 0;
  /** Which way round its axis leans */
  let leans: [number, number] = [1, 0];
  /** How each planet stood when last drawn: its turn about its axis, and which way it leaned */
  const stood = new Map<string, [number, number]>();
  let lastCourse = 'earth null';
  const slack: Vec[] = [[0, 0, 0], [0, 0, 0]];
  let slackSize = 1;
  const belt = Array.from({ length: 380 }, () => {
    const a = r() * TAU;
    const q = BELT[0] + (BELT[1] - BELT[0]) * (r() + r()) / 2;
    return { at: [Math.cos(a) * q, Math.sin(a) * q, (r() - 0.5) * 0.02] as Vec, size: 0.8 + r() * 0.7, bright: 0.3 + r() * 0.5, hue: 0.1 };
  });
  const nearStars = swarm(520, 1 / 300, 0.3);
  const dwarfs = Array.from({ length: 42 }, (_, i) => {
    const o = away();
    const q = 0.12 + r() * 0.4;
    const by = i % 5 === 0 ? [0, 0, 0] : i % 2 ? MILKY_WAY_AT : MILKY_WAY_AT.map((v) => -v);
    return { at: o.map((v, j) => v * q + by[j]) as Vec, size: 1.6 + r() * 2.6, bright: 0.25 + r() * 0.4 };
  });
  const nearGalaxies = swarm(420, 1 / 60, 1);
  // The further a galaxy, the redder and dimmer it looks, down to the glow of the oldest light behind them all
  const deepGalaxies = Array.from({ length: 4200 }, () => {
    const q = 0.03 + 0.96 * r() ** 0.7;
    const red = q + (r() - 0.5) * 0.25;
    return { at: away().map((v) => v * q) as Vec, size: 0.8 + r() ** 3 * 1.3, bright: (0.5 + r() * 0.8) * (1.05 - 0.6 * q), hue: red < 0.3 ? r() * 0.99 : red < 0.55 ? 1 : red < 0.8 ? 1.25 : 1.5 };
  });
  const sunGlow = sprite(256, (p) => { blob(p, 128, 128, 0, 128, '255,170,70', 0.4); blob(p, 128, 128, 0, 62, '255,214,140', 0.9); });
  const haze = sprite(32, (p) => blob(p, 16, 16, 0, 16, '70,120,255', 0.5));
  const smudge = sprite(48, (p) => { blob(p, 24, 24, 0, 24, '150,180,255', 0.45); blob(p, 24, 24, 0, 9, '255,244,226', 0.9); });

  // The heavy pictures are made a little each frame while we look at the Earth, so nothing stutters on the way
  let galaxies: { ours: HTMLCanvasElement; /** Our galaxy's single stars, apart */ grain: HTMLCanvasElement; andromeda: HTMLCanvasElement; triangulum: HTMLCanvasElement } | null = null;
  let web: Speck[] | null = null;
  const work = (function* () {
    const grain = sprite(1024, () => {});
    const ours = yield* spiral(1024, OURS, grain);
    const andromeda = yield* spiral(512, ANDROMEDA);
    galaxies = { ours, grain, andromeda, triangulum: yield* spiral(256, TRIANGULUM) };
    web = yield* makeWeb();
  })();

  return {
    resize(w: number, h: number) {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    },
    /** One small step of getting the far places ready */
    prepare() {
      if (!web) work.next();
    },
    /** The middle of a level's picture on screen, measured from the middle of the view, and its size */
    draw(o: Outlook): { spots: Map<string, Spot>; earth: { x: number; y: number; size: number; shown: number; under: boolean; light?: Triple }; shapes: Shape[]; galaxy?: Placed; /** The yaw and pitch that face the place sought */ face?: [number, number] } {
      const { w, h, unit, deep } = o;
      const spots = new Map<string, Spot>();
      let face: [number, number] | undefined;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.clearRect(0, 0, w, h);
      const [cy, sy, cp, sp] = [Math.cos(o.yaw), Math.sin(o.yaw), Math.cos(o.pitch), Math.sin(o.pitch)];
      /** Right, down and towards us */
      const view = ([x, y, z]: Vec): Vec => {
        const back = x * sy + y * cy;
        return [x * cy - y * sy, -(back * sp + z * cp), z * sp - back * cp];
      };
      /** Arriving, we see a planet's best side, leaning towards us and a little aside, which opens Saturn's rings.
       * The Earth's plane stays as it is, since its Moon stands where it really is today */
      const arrival = (id: string) => {
        const leaning: [number, number] = WORLDS[id].lean ? [0.5 * cy - 0.87 * sy, -0.5 * sy - 0.87 * cy] : [1, 0];
        const about = Math.atan2(leaning[1], leaning[0]);
        return { about, turn: Math.atan2(-cy, -sy) - WORLDS[id].face * DEG - about };
      };
      /** A planet's own directions: its axis, and two at right angles to it that its moons go round in */
      const axes = (id: string, [c, s]: [number, number]) => {
        const lean = WORLDS[id].lean * DEG;
        return {
          pole: [Math.sin(lean) * c, Math.sin(lean) * s, Math.cos(lean)] as Vec,
          across: [Math.cos(lean) * c, Math.cos(lean) * s, -Math.sin(lean)] as Vec,
          side: [-s, c, 0] as Vec,
        };
      };
      const here = o.focus.planet;
      if (shownPlanet !== here) {
        shownPlanet = here;
        const { about, turn } = arrival(here);
        leans = [Math.cos(about), Math.sin(about)];
        spun = turn - o.seconds * spinOf(WORLDS[here].hours);
      }
      // It comes round to the way it stands up close as we get near
      const off = aside(here) * ramp(1.15, 1.9, deep);
      const about = Math.atan2(leans[1], leans[0]) + off;
      const { pole: poleOf, across, side } = axes(here, [Math.cos(about), Math.sin(about)]);
      const moonAt = (m: Moon) => turned(across, side, m.id === 'moon' ? lunar : m.start + (o.seconds * 0.16) / m.days).map((v) => v * m.far * WORLDS[o.focus.planet].r) as Vec;
      const up = (v: Vec): Triple => { const [x, y, z] = view(v); return [x, -y, z]; };
      const facing = (pole: Vec, x: Vec, y: Vec, spin: number) => ({ pole: up(pole), east: up(turned(x, y, spin)), side: up(turned(y, x.map((v) => -v) as Vec, spin)) });
      const close = moonOf(o.focus);
      const targets: Vec[] = [close ? moonAt(close) : [0, 0, 0], planets.find((p) => p.id === o.focus.planet)?.at ?? [0, 0, 0]];
      // Changing course while already moving slides over in a few frames rather than jumping
      const course = `${o.focus.planet} ${o.focus.moon}`;
      const turnedTo = course !== lastCourse;
      lastCourse = course;
      targets.forEach((to, i) => {
        slack[i] = turnedTo ? add(ANCHORS[i + 1], to, -1) : slack[i].map((v) => v * 0.75) as Vec;
        ANCHORS[i + 1] = add(to, slack[i], 1);
      });
      // Saturn needs room for its rings
      const wanted = (o.earth * (!close && WORLDS[o.focus.planet].rings === 'saturn' ? 0.62 : 1)) / ((close?.size ?? 1) * WORLDS[o.focus.planet].r * unit);
      slackSize = turnedTo ? SHRINK[1] / wanted : slackSize ** 0.75;
      SHRINK[1] = wanted * slackSize;
      const anchor = (level: number) => {
        const [x, y] = view(level === 3 && o.pan ? add(ANCHORS[3], o.pan, -1) : ANCHORS[level]);
        const [dx, dy] = view(ANCHORS[level]);
        const g = level ? smooth(ramp(level - 1, level, deep)) : 1;
        return [o.x + x * unit * g, o.y + y * unit * g, dx * unit, dy * unit];
      };
      /** Where a level's middle is, and its size, as things stand */
      const place = (level: number) => {
        const k = sizeAt(level, deep);
        if (deep > level) {
          const [x, y] = anchor(level + 1);
          return { x, y, k };
        }
        const [x, y, dx, dy] = anchor(level);
        return { x: x - dx * k, y: y - dy * k, k };
      };
      const specks = (all: Speck[], at: { x: number; y: number; k: number }, alpha: number, depth = 0.4, slab = 0) => {
        if (alpha <= 0) return;
        const u = unit * at.k;
        for (const s of all) {
          const [x, y, z] = view(s.at);
          const [px, py] = [at.x + x * u, at.y + y * u];
          if (px < 0 || py < 0 || px > w || py > h) continue;
          // A slab shows only what lies about as far away as the middle, or the threads in front of each other would blur into fog
          const depths = slab ? Math.max(0.1, 1 - (z / slab) ** 2) : 1 - depth + depth * Math.max(-1, Math.min(1, z));
          g.globalAlpha = Math.min(1, alpha * s.bright * depths);
          g.fillStyle = COLOURS[Math.floor(s.hue * 4)];
          g.fillRect(px - s.size / 2, py - s.size / 2, s.size, s.size);
        }
      };
      const glow = (img: HTMLCanvasElement, x: number, y: number, size: number, alpha: number) => {
        if (alpha <= 0) return;
        g.globalAlpha = Math.min(1, alpha);
        g.drawImage(img, x - size, y - size, size * 2, size * 2);
      };
      /** A flat disc of a galaxy lying in the level's plane, or tipped its own way */
      const disc = (img: HTMLCanvasElement, x: number, y: number, size: number, alpha: number, m = [cy, -sy * sp, -sy, -cy * sp]) => {
        if (alpha <= 0 || size < 0.5) return;
        g.globalAlpha = alpha;
        g.setTransform(dpr * m[0], dpr * m[1], dpr * m[2], dpr * m[3], dpr * x, dpr * y);
        g.drawImage(img, -size, -size, size * 2, size * 2);
        g.setTransform(dpr, 0, 0, dpr, 0, 0);
      };

      // The very far: specks filling the ball that ends in the oldest light
      if (deep > 5) specks(deepGalaxies, place(6), ramp(5.02, 5.25, deep) * (1 - ramp(5.56, 5.72, deep)));

      while (deep > 2.35 && !galaxies) work.next();
      while (deep > 4 && !web) work.next();
      if (deep > 4 && web) {
        const at = place(5);
        const shown = ramp(4.03, 4.3, deep) * (1 - ramp(5.5, 5.68, deep));
        specks(web, at, shown, 0, 0.42);
        // A faint haze strings the threads together
        for (let i = 0; i < web.length; i += 4) {
          const [x, y, z] = view(web[i].at);
          const lit = 1 - (z / 0.42) ** 2;
          if (lit > 0) glow(haze, at.x + x * unit * at.k, at.y + y * unit * at.k, Math.min(8, unit * 0.03) * at.k ** 0.6, shown * lit * web[i].bright * 0.55);
        }
        specks(nearGalaxies, at, shown);
        for (const c of LEVELS[5].places) {
          const [x, y] = view(c.at);
          glow(smudge, at.x + x * unit * at.k, at.y + y * unit * at.k, unit * 0.09 * at.k ** 0.5, shown * 0.6);
        }
      }

      if (deep > 3 && deep < 5 && galaxies) {
        const at = place(4);
        const u = unit * at.k;
        const shown = ramp(3.15, 3.6, deep) * (1 - ramp(4.55, 4.9, deep));
        for (const d of dwarfs) {
          const [x, y] = view(d.at);
          glow(smudge, at.x + x * u, at.y + y * u, d.size * Math.min(4, 1 + at.k * 0.4) * at.k ** 0.2, shown * d.bright);
        }
        const [andromeda, triangulum] = LEVELS[4].places.slice(2).map((p) => view(p.at));
        for (const [i, c] of MAGELLANIC.entries()) {
          const [x, y] = view(add(MILKY_WAY_AT, c, 1));
          glow(smudge, at.x + x * u, at.y + y * u, (unit / SHRINK[4]) * at.k * (i ? 0.2 : 0.3), shown);
        }
        const ours = (u / SHRINK[4]) * 1.35;
        disc(galaxies.andromeda, at.x + andromeda[0] * u, at.y + andromeda[1] * u, ours * 1.75, shown, [0.75, 0.56, -0.2, 0.27]);
        disc(galaxies.triangulum, at.x + triangulum[0] * u, at.y + triangulum[1] * u, ours * 0.7, shown, [0.9, -0.3, 0.2, 0.62]);
      }

      /** Where our galaxy stands: past its own level it rides on in the next one, a little bigger than it should be, to be seen at all */
      let galaxy: Placed | undefined;
      if (o.solid && deep > 2 && deep < 5) {
        const at = place(3);
        const out = deep > 4;
        const middle = out ? place(4) : at;
        const [x, y] = out ? view(MILKY_WAY_AT).map((v, i) => v * unit * middle.k + (i ? middle.y : middle.x)) : [at.x, at.y];
        const size = (out ? (unit / SHRINK[4]) * middle.k : unit * at.k) * (1 + 0.35 * ramp(3.4, 4, deep));
        // The Sun slides to the middle as we go in to it
        const left = smooth(ramp(2, 3, deep)) * (unit / size);
        const spot = deep > 3 ? [0, 0, 0] as Vec : add(SUN_AT, add(SUN_AT, o.pan ?? [0, 0, 0], -1), -left);
        galaxy = { x, y, size, at: spot, shown: ramp(2.3, 2.75, deep) * (1 - ramp(4.55, 4.9, deep)) };
      }
      if (!o.solid && deep > 2 && deep < 5 && galaxies) {
        const at = place(3);
        // Past its own level our galaxy rides on in the next one, a little bigger than it should be, to be seen at all
        const out = deep > 4;
        const middle = out ? place(4) : at;
        const [x, y] = out ? view(MILKY_WAY_AT).map((v, i) => v * unit * middle.k + (i ? middle.y : middle.x)) : [at.x, at.y];
        const size = out ? (unit / SHRINK[4]) * middle.k : unit * at.k;
        const grown = size * (1 + 0.35 * ramp(3.4, 4, deep));
        const lit = ramp(2.3, 2.75, deep) * (1 - ramp(4.55, 4.9, deep));
        disc(galaxies.ours, x, y, grown, lit);
        // On the way in the picture is stretched many times over, and each of its stars would be a big square:
        // they only come out once the galaxy is near its own size
        g.globalCompositeOperation = 'lighter';
        disc(galaxies.grain, x, y, grown, lit * (1 - ramp(2.5, 6, (grown * 2 * dpr) / galaxies.grain.width)));
        g.globalCompositeOperation = 'source-over';
      }
      if (deep > 2 && deep < 3.6) {
        const at = place(3);
        const [sx, , ,] = SUN_AT;
        const [x, y] = view(SUN_AT);
        const u = unit * at.k;
        const middle = { x: at.x + x * u, y: at.y + y * u, k: at.k * Math.abs(sx) };
        specks(nearStars, middle, ramp(2.12, 2.4, deep) * (1 - ramp(2.7, 3, deep)), 0.2);
      }

      /** The sunlight on a planet: from the usual place up close, from where the Sun really is out among the others.
       * It is tipped our way a little, so that no planet is all night */
      const lightOn = (id: string): Triple => {
        const [x, y, z] = up((planets.find((p) => p.id === id)?.at ?? [1, 0, 0]).map((v) => -v) as Vec);
        const from = Math.hypot(x, y, z);
        const k = ramp(1.2, 1.9, deep);
        const mixed = [x / from, y / from, z / from + 1.1].map((v, i) => CLOSE_LIGHT[i] * (1 - k) + v * k);
        const length = Math.hypot(...mixed) || 1;
        return mixed.map((v) => v / length) as Triple;
      };
      const shapes: Shape[] = [];
      const world = WORLDS[o.focus.planet];
      const earth = { x: o.x, y: o.y, size: 1, shown: o.focus.planet === 'earth' ? 1 : 0, under: false, light: undefined as Triple | undefined };
      let size = 0;
      if (deep < 3) {
        const at = place(2);
        const u = unit * at.k;
        const shown = ramp(1.2, 1.55, deep) * (1 - ramp(2.3, 2.62, deep));
        const scale = Math.max(0.8, Math.min(1.35, unit / o.lens / 240)) * o.lens ** 0.4 * (at.k > 1 ? Math.min(3, at.k ** 0.35) : at.k ** 0.7);
        if (shown > 0) {
          g.strokeStyle = '#55e6e6';
          g.lineWidth = 1;
          for (const p of planets) {
            if (p.r * u > 3000) continue;
            g.globalAlpha = shown * 0.26;
            g.beginPath();
            // Seen from below (sp < 0) the orbit is the same oval; canvas refuses a negative radius
            g.ellipse(at.x, at.y, p.r * u, p.r * u * Math.abs(sp), 0, 0, TAU);
            g.stroke();
          }
          specks(belt, at, shown * 0.8, 0.3);
        }
        const sun = shown > 0 ? shown : 0;
        // Far off, the Sun is one star among many
        const star = Math.max(sun, ramp(1.2, 1.55, deep) * (1 - ramp(2.75, 3, deep)));
        const things = planets.map((p) => ({ p, v: view(p.at) }));
        const fromSun = here === 'sun' && deep < 2;
        /** The Sun's radius here, as a disc among the planets */
        const sunDot = Math.max(1, 18 * scale);
        // While we are at it, it is drawn below as a ball, and hides what goes round behind it
        const sunBall = fromSun ? Math.cbrt((world.r * place(1).k * unit) ** 3 + (deep > 1 ? sunDot : 0) ** 3) : 0;
        if (fromSun) size = sunDot;
        const drawSun = () => {
          if (fromSun) return;
          glow(sunGlow, at.x, at.y, Math.max(5, 52 * scale), star);
          g.globalAlpha = star;
          g.fillStyle = '#fff3d6';
          g.beginPath();
          g.arc(at.x, at.y, sunDot, 0, TAU);
          g.fill();
        };
        things.sort((a, b) => a.v[2] - b.v[2]);
        let lit = false;
        for (const { p, v } of things) {
          if (!lit && v[2] > 0) { drawSun(); lit = true; }
          const [x, y] = [at.x + v[0] * u, at.y + v[1] * u];
          const dot = p.size * scale * DOTS;
          if (p.id === o.focus.planet) size = dot;
          if (v[2] < 0 && Math.hypot(v[0], v[1]) * u < sunBall) { spots.set(p.id, { x, y, hidden: true }); continue; }
          spots.set(p.id, { x, y, hidden: false, gap: dot * (p.id === 'saturn' ? 2.1 : 1) + 4 });
          // The one we are at is drawn below, with its moons, until it has shrunk to its place among the others
          if (p.id === here && deep < 2) continue;
          // The Earth is always the same globe (see globe.ts), so it never changes on the way
          if (p.id === 'earth') Object.assign(earth, { x, y, size: dot / o.earth, shown, light: lightOn('earth') });
          else if (shown > 0) {
            // It turns smoothly from how we left it to how we would find it
            const to = arrival(p.id);
            const [turn, about] = [to.turn - aside(p.id), to.about + aside(p.id)].map((v, i) => v + wrap((stood.get(p.id)?.[i] ?? v) - v) * 0.9);
            stood.set(p.id, [turn, about]);
            const at3 = axes(p.id, [Math.cos(about), Math.sin(about)]);
            shapes.push({ look: WORLDS[p.id], x: x - w / 2, y: y - h / 2, radius: dot, shown, light: lightOn(p.id), ...facing(at3.pole, at3.across, at3.side, turn) });
          }
        }
        if (!lit) drawSun();
        spots.set('sun', { x: at.x, y: at.y, hidden: false, gap: 21 * scale });
        const [vx, vy] = view(LEVELS[2].places[1].at);
        spots.set('voyager', { x: at.x + vx * u, y: at.y + vy * u, hidden: false });
      }

      if (deep < 2) {
        // The planet we are at, with its moons and the spacecraft around it
        const at = place(1);
        const u = unit * at.k;
        const radius = Math.cbrt((world.r * u) ** 3 + (deep > 1 ? size : 0) ** 3);
        // Close to a moon that is behind its planet, the planet steps aside
        const inWay = close && view(moonAt(close))[2] < 0 ? ramp(0.3, 0.8, deep) : 1;
        const isEarth = o.focus.planet === 'earth';
        // At the Earth itself the spacecraft are close by, and the Moon is not
        const near = (1 - ramp(1.25, 1.55, deep)) * (isEarth && !close ? ramp(0.05, 0.3, deep) : 1);
        const turn = spun + o.seconds * spinOf(world.hours) - off;
        stood.set(here, [turn, about]);
        const light = lightOn(here);
        if (isEarth) Object.assign(earth, { x: at.x, y: at.y, size: radius / o.earth, shown: inWay, light });
        else {
          const ball: Shape = { look: world, x: at.x - w / 2, y: at.y - h / 2, radius, shown: inWay, light, ...facing(poleOf, across, side, turn) };
          if (world.glows) {
            ball.pale = smooth(ramp(1.35, 1.95, deep));
            // Its own crown of light takes over from the plain glow it has among the planets
            glow(sunGlow, at.x, at.y, radius * 2.9, ball.pale);
            // The planets between us and it stay in front of it
            shapes.unshift(ball);
          } else shapes.push(ball);
        }
        for (const m of world.moons) {
          const to = moonAt(m);
          const [x, y, z] = view(to);
          const [px, py] = [at.x + x * u, at.y + y * u];
          const q = m.size * world.r * u * (isEarth ? o.moonSize ?? 1 : 1);
          g.strokeStyle = '#cfe0ff';
          g.lineWidth = 1;
          g.globalAlpha = 0.28 * near * ramp(0.2, 0.7, deep);
          if (g.globalAlpha > 0.004) {
            g.beginPath();
            for (let i = 0; i <= 120; i++) {
              const [ox, oy] = view(turned(across, side, (i / 120) * TAU));
              g.lineTo(at.x + ox * m.far * world.r * u, at.y + oy * m.far * world.r * u);
            }
            g.stroke();
          }
          const behind = z < 0 && Math.hypot(x, y) < world.r * (isEarth ? (o.moonSize ?? 1) ** 2 : 1);
          spots.set(m.id, { x: px, y: py, hidden: behind, gap: q + 5 });
          // A moon always turns the same side to its planet
          const inward = to.map((v) => -v / (m.far * world.r)) as Vec;
          const shape = { look: m, x: px - w / 2, y: py - h / 2, radius: Math.max(0.8, q), shown: near, light, ...facing(poleOf, inward, cross(poleOf, inward), 0) };
          // Behind the planet, or in front of it. The Earth is drawn on its own, over or under its Moon
          if (z < 0) shapes.unshift(shape);
          else shapes.push(shape);
          if (isEarth) earth.under = z > 0;
        }
        for (const p of world.probes) {
          // Webb goes round the Sun with us, always on our night side; the others round their planet
          const sunward = planets.find((q) => q.id === 'earth')!.at;
          const way = p.id === 'webb' ? sunward.map((v) => v / Math.hypot(...sunward)) as Vec : turned(across, side, p.start + o.seconds * 0.02);
          const [x, y, z] = view(way.map((v) => v * p.far * world.r) as Vec);
          spots.set(p.id, { x: at.x + x * u, y: at.y + y * u, hidden: z < 0 && Math.hypot(x, y) < world.r });
        }
        // Landers and rovers, on the ground of what we are close to
        const m = moonOf(o.focus);
        const ground = shapes.find((s) => s.look === (m ?? world));
        if (ground && deep < 0.5) {
          for (const site of (m ?? world).sites ?? []) {
            const [la, lo] = [site.lat * DEG, site.lon * DEG];
            const [x, y, z] = [0, 1, 2].map((i) => Math.cos(la) * Math.cos(lo) * ground.east[i] + Math.cos(la) * Math.sin(lo) * ground.side[i] + Math.sin(la) * ground.pole[i]);
            spots.set(site.id, { x: w / 2 + ground.x + x * ground.radius, y: h / 2 + ground.y - y * ground.radius, hidden: z < 0.08 });
            if (site.id === o.seek) {
              // Back from the screen's directions to the planet's
              const [up, back] = [y * cp + z * sp, y * sp - z * cp];
              face = [Math.atan2(-(x * cy + back * sy), -(back * cy - x * sy)), Math.asin(Math.max(-1, Math.min(1, up)))];
            }
          }
        }
      }

      const level = Math.round(deep);
      if (level > 2) {
        const at = place(level);
        for (const p of LEVELS[level].places) {
          const [x, y] = view(p.at);
          const size = level === 4 ? (p.id === 'andromeda' ? 1.7 : p.id === 'triangulum' ? 0.9 : p.id === 'magellanic' ? 0.25 : 1.3) * (unit / SHRINK[4]) : 0;
          spots.set(p.id, { x: at.x + x * unit * at.k, y: at.y + y * unit * at.k, hidden: false, gap: size ? size + 5 : undefined });
        }
      }
      g.globalAlpha = 1;
      return { spots, earth, shapes, galaxy, face };
    },
  };
}
