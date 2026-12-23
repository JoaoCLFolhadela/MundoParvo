import { blob, ramp, seeded, sprite } from './clouds';
import type { Vec } from './craft';
import { BELT, LEVELS, MILKY_WAY_AT, PLANETS, SUN_AT, moonAngle, planetAngle } from './levels';

/*
 * Everything between the Earth and the oldest light, drawn on one 2D canvas. It is one endless zoom out: while a level
 * shrinks to a dot, the next one shrinks into view around that same dot, starting far too big for the screen.
 * Directions are real (planets where they are today, galaxies where they lie in the sky); sizes and distances are
 * squeezed so everything fits. The small stars and specks are only there for the look.
 */
const TAU = Math.PI * 2;
/** How many times smaller everything gets on the way to each level */
const SHRINK = [1, 400, 300, 11, 50, 14];
/** The last part of the last leg doesn't shrink: there the ball of light opens into a map */
export const OPENS = 0.62;
/** Where the level before sits in each level's picture */
const ANCHORS: Vec[] = [[0, 0, 0], [0, 0, 0], SUN_AT, MILKY_WAY_AT, [0, 0, 0], [0, 0, 0]];
/** The Moon goes round at 60 times the Earth's radius: this one is to scale */
const MOON_AT = 60.3;
const smooth = (t: number) => t * t * (3 - 2 * t);

export interface Spot { x: number; y: number; hidden: boolean; gap?: number }

export interface Outlook {
  w: number;
  h: number;
  x: number;
  y: number;
  /** Half the width of a level's picture, and the Earth's radius as it leaves its own level */
  unit: number;
  earth: number;
  /** How far out: 0 the Earth, 1 the Solar System and so on */
  deep: number;
  /** Which way we look: turned round, and how steeply down, in radians */
  yaw: number;
  pitch: number;
}

/** How big a level is drawn at a given depth: 1 at its own stop */
export function sizeAt(level: number, deep: number) {
  if (deep > level) return SHRINK[level + 1] ** -(level === 4 ? Math.min(1, (deep - level) / OPENS) : deep - level);
  return SHRINK[level] ** (level === 5 ? Math.max(0, 1 - (deep - 4) / OPENS) : level - deep);
}

/** A spiral galaxy from straight above: a bright middle, winding arms, blue young stars and dark gaps */
function* spiral(size: number, seed: number, arms: number, winding: number, bar: number, core: string): Generator<void, HTMLCanvasElement> {
  const picture = sprite(size, () => {});
  const g = picture.getContext('2d')!;
  const r = seeded(seed);
  const c = size / 2;
  const bell = () => (r() + r() + r() - 1.5) / 1.5;
  const soft = (rgb: string) => sprite(32, (p) => blob(p, 16, 16, 0, 16, rgb, 1));
  const [blue, warm, pink] = [soft('96,150,255'), soft(core), soft('255,130,180')];
  g.globalCompositeOperation = 'lighter';
  blob(g, c, c, 0, c * 0.95, '60,100,200', 0.2);
  const along = (i: number) => {
    const q = 0.14 + 0.82 * r() ** 0.8;
    const a = Math.log(q / 0.14) / winding + (i % arms) * (TAU / arms) + bell() * (0.34 - q * 0.12);
    return [c + Math.cos(a) * q * c * 0.98, c + Math.sin(a) * q * c * 0.98, q];
  };
  const n = size * size * 0.016;
  for (let i = 0; i < n * 0.07; i++) {
    const [x, y, q] = along(i);
    const s = size * (0.02 + r() * 0.035);
    g.globalAlpha = 0.13 * (1.15 - q);
    g.drawImage(q < 0.3 ? warm : blue, x - s, y - s, s * 2, s * 2);
    if (i % 300 === 299) yield;
  }
  for (let i = 0; i < n; i++) {
    const [x, y, q] = along(i);
    const s = size * (0.0009 + r() ** 4 * 0.0024);
    g.globalAlpha = (0.25 + r() * 0.75) * (1.1 - q * 0.75);
    g.fillStyle = r() < 0.25 ? '#ffe6c4' : r() < 0.5 ? '#ffffff' : '#a9c8ff';
    g.fillRect(x, y, s, s);
    if (i % 2000 === 1999) yield;
  }
  for (let i = 0; i < 46; i++) {
    const [x, y] = along(i);
    const s = size * (0.004 + r() * 0.006);
    g.globalAlpha = 0.55;
    g.drawImage(pink, x - s, y - s, s * 2, s * 2);
  }
  // The bar of older, yellower stars across the middle
  g.globalAlpha = 1;
  g.translate(c, c);
  g.scale(1, 1 - bar * 0.55);
  blob(g, 0, 0, 0, c * 0.3, core, 0.75);
  blob(g, 0, 0, 0, c * 0.13, '255,246,226', 0.95);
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
  for (const c of LEVELS[4].places) {
    if (c.id === 'milky-way') continue;
    for (let i = 0; i < 70; i++) {
      const o = away();
      const q = 0.07 * r() ** 1.6;
      specks.push({ at: c.at.map((v, j) => v + o[j] * q) as Vec, size: 0.8 + r() ** 3 * 1.6, bright: 0.7 + r() * 0.3, hue: r() });
    }
  }
  return specks;
}

const COLOURS = ['#ffe1bd', '#ffffff', '#cfe0ff', '#8fb6ff'];

export function makeCosmos(canvas: HTMLCanvasElement) {
  const g = canvas.getContext('2d')!;
  let dpr = 1;
  const today = Date.now();
  const planets = PLANETS.map((p) => {
    const a = planetAngle(p, today);
    return { ...p, at: [Math.cos(a) * p.r, Math.sin(a) * p.r, 0] as Vec };
  });
  ANCHORS[1] = planets[2].at;
  const moon = moonAngle(today);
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
  const deepGalaxies = Array.from({ length: 1500 }, () => {
    const q = 0.07 + 0.92 * r() ** 0.6;
    return { at: away().map((v) => v * q) as Vec, size: 0.6 + r() * 0.7, bright: 0.2 + r() * 0.5, hue: r() };
  });
  const sunGlow = sprite(256, (p) => { blob(p, 128, 128, 0, 128, '255,170,70', 0.4); blob(p, 128, 128, 0, 62, '255,214,140', 0.9); });
  const haze = sprite(32, (p) => blob(p, 16, 16, 0, 16, '70,120,255', 0.5));
  const smudge = sprite(48, (p) => { blob(p, 24, 24, 0, 24, '150,180,255', 0.45); blob(p, 24, 24, 0, 9, '255,244,226', 0.9); });

  // The heavy pictures are made a little each frame while we look at the Earth, so nothing stutters on the way
  let galaxies: { ours: HTMLCanvasElement; andromeda: HTMLCanvasElement; triangulum: HTMLCanvasElement } | null = null;
  let web: Speck[] | null = null;
  const work = (function* () {
    const ours = yield* spiral(1024, 71, 4, 0.235, 0.75, '255,206,140');
    const andromeda = yield* spiral(512, 83, 2, 0.17, 0.2, '255,214,160');
    galaxies = { ours, andromeda, triangulum: yield* spiral(256, 97, 3, 0.4, 0, '210,220,255') };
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
    draw(o: Outlook): { spots: Map<string, Spot>; earth: { x: number; y: number; size: number } } {
      const { w, h, unit, deep } = o;
      const spots = new Map<string, Spot>();
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.clearRect(0, 0, w, h);
      const [cy, sy, cp, sp] = [Math.cos(o.yaw), Math.sin(o.yaw), Math.cos(o.pitch), Math.sin(o.pitch)];
      /** Right, down and towards us */
      const view = ([x, y, z]: Vec): Vec => {
        const back = x * sy + y * cy;
        return [x * cy - y * sy, -(back * sp + z * cp), z * sp - back * cp];
      };
      const anchor = (level: number) => {
        const [x, y] = view(ANCHORS[level]);
        const g = level ? smooth(ramp(level - 1, level, deep)) : 1;
        return [o.x + x * unit * g, o.y + y * unit * g, x * unit, y * unit];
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
      if (deep > 4) specks(deepGalaxies, place(5), ramp(4.05, 4.4, deep) * (1 - ramp(4.5, 4.66, deep)));

      while (deep > 1.35 && !galaxies) work.next();
      while (deep > 3 && !web) work.next();
      if (deep > 3 && web) {
        const at = place(4);
        const shown = ramp(3.03, 3.3, deep) * (1 - ramp(4.42, 4.6, deep));
        specks(web, at, shown, 0, 0.42);
        // A faint haze strings the threads together
        for (let i = 0; i < web.length; i += 4) {
          const [x, y, z] = view(web[i].at);
          const lit = 1 - (z / 0.42) ** 2;
          if (lit > 0) glow(haze, at.x + x * unit * at.k, at.y + y * unit * at.k, Math.min(8, unit * 0.03) * at.k ** 0.6, shown * lit * web[i].bright * 0.55);
        }
        specks(nearGalaxies, at, shown);
        for (const c of LEVELS[4].places) {
          const [x, y] = view(c.at);
          glow(smudge, at.x + x * unit * at.k, at.y + y * unit * at.k, unit * 0.09 * at.k ** 0.5, shown * 0.6);
        }
      }

      if (deep > 2 && deep < 4 && galaxies) {
        const at = place(3);
        const u = unit * at.k;
        const shown = ramp(2.15, 2.6, deep) * (1 - ramp(3.55, 3.9, deep));
        for (const d of dwarfs) {
          const [x, y] = view(d.at);
          glow(smudge, at.x + x * u, at.y + y * u, d.size * Math.min(4, 1 + at.k * 0.4) * at.k ** 0.2, shown * d.bright);
        }
        const [, andromeda, triangulum] = LEVELS[3].places.map((p) => view(p.at));
        const ours = (u / SHRINK[3]) * 1.35;
        disc(galaxies.andromeda, at.x + andromeda[0] * u, at.y + andromeda[1] * u, ours * 1.75, shown, [0.75, 0.56, -0.2, 0.27]);
        disc(galaxies.triangulum, at.x + triangulum[0] * u, at.y + triangulum[1] * u, ours * 0.8, shown, [0.9, -0.3, 0.2, 0.62]);
      }

      if (deep > 1 && deep < 4 && galaxies) {
        const at = place(2);
        // Past its own level our galaxy rides on in the next one, a little bigger than it should be, to be seen at all
        const out = deep > 3;
        const middle = out ? place(3) : at;
        const [x, y] = out ? view(MILKY_WAY_AT).map((v, i) => v * unit * middle.k + (i ? middle.y : middle.x)) : [at.x, at.y];
        const size = out ? (unit / SHRINK[3]) * middle.k : unit * at.k;
        const grown = size * (1 + 0.35 * ramp(2.4, 3, deep));
        disc(galaxies.ours, x, y, grown, ramp(1.3, 1.75, deep) * (1 - ramp(3.55, 3.9, deep)));
      }
      if (deep > 1 && deep < 2.6) {
        const at = place(2);
        const [sx, , ,] = SUN_AT;
        const [x, y] = view(SUN_AT);
        const u = unit * at.k;
        const middle = { x: at.x + x * u, y: at.y + y * u, k: at.k * Math.abs(sx) };
        specks(nearStars, middle, ramp(1.12, 1.4, deep) * (1 - ramp(1.7, 2, deep)), 0.2);
      }

      const earth = { x: o.x, y: o.y, size: 1 };
      if (deep < 2) {
        const at = place(1);
        const u = unit * at.k;
        const shown = ramp(0.2, 0.55, deep) * (1 - ramp(1.3, 1.62, deep));
        const scale = Math.max(0.8, Math.min(1.35, unit / 240)) * (at.k > 1 ? Math.min(3, at.k ** 0.35) : at.k ** 0.7);
        if (shown > 0) {
          g.strokeStyle = '#55e6e6';
          g.lineWidth = 1;
          for (const p of planets) {
            if (p.r * u > 3000) continue;
            g.globalAlpha = shown * 0.26;
            g.beginPath();
            g.ellipse(at.x, at.y, p.r * u, p.r * u * sp, 0, 0, TAU);
            g.stroke();
          }
          specks(belt, at, shown * 0.8, 0.3);
        }
        const sun = shown > 0 ? shown : 0;
        // Far off, the Sun is one star among many
        const star = Math.max(sun, ramp(0.2, 0.55, deep) * (1 - ramp(1.75, 2, deep)));
        const things = planets.map((p) => ({ p, v: view(p.at) }));
        const drawSun = () => {
          glow(sunGlow, at.x, at.y, Math.max(5, 34 * scale), star);
          g.globalAlpha = star;
          g.fillStyle = '#fff3d6';
          g.beginPath();
          g.arc(at.x, at.y, Math.max(1, 8.5 * scale), 0, TAU);
          g.fill();
        };
        things.sort((a, b) => a.v[2] - b.v[2]);
        let lit = false;
        for (const { p, v } of things) {
          if (!lit && v[2] > 0) { drawSun(); lit = true; }
          const [x, y] = [at.x + v[0] * u, at.y + v[1] * u];
          const size = p.size * scale;
          spots.set(p.id, { x, y, hidden: false, gap: size * (p.id === 'saturn' ? 1.9 : 1) + 4 });
          if (shown > 0 && x > -40 && x < w + 40 && y > -40 && y < h + 40) ball(g, x, y, size, p, Math.atan2(at.y - y, at.x - x), shown);
        }
        if (!lit) drawSun();
        spots.set('sun', { x: at.x, y: at.y, hidden: false, gap: 12 * scale });
        const [vx, vy] = view(LEVELS[1].places[1].at);
        spots.set('voyager', { x: at.x + vx * u, y: at.y + vy * u, hidden: false });

        if (deep < 1) {
          const [ex, ey] = anchor(1);
          Object.assign(earth, { x: ex, y: ey, size: sizeAt(0, deep) });
          // The Moon's path drifts in from outside, then closes round the Earth
          const lunar = ramp(0.22, 0.4, deep) * (1 - ramp(0.78, 0.93, deep));
          if (lunar > 0) {
            const q = o.earth * earth.size * MOON_AT;
            const [mx, my] = view([Math.cos(moon), Math.sin(moon), 0]);
            g.globalAlpha = lunar * 0.4;
            g.strokeStyle = '#cfe0ff';
            g.lineWidth = 1;
            g.beginPath();
            g.ellipse(ex, ey, q, q * sp, 0, 0, TAU);
            g.stroke();
            const size = Math.max(1.6, o.earth * earth.size * 0.27);
            ball(g, ex + mx * q, ey + my * q, size, { id: 'moon', colour: '#cfd3da' }, Math.atan2(at.y - ey, at.x - ex), lunar);
            g.globalAlpha = lunar;
            g.fillStyle = '#e6f0ff';
            g.font = '600 16px "EB Garamond", Georgia, serif';
            g.fillText('Moon', ex + mx * q + size + 6, ey + my * q + 5);
          }
        }
      }

      const level = Math.round(deep);
      if (level > 1) {
        const at = place(level);
        for (const p of LEVELS[level].places) {
          const [x, y] = view(p.at);
          const size = level === 3 ? (p.id === 'andromeda' ? 1.7 : p.id === 'triangulum' ? 0.9 : 1.3) * (unit / SHRINK[3]) : 0;
          spots.set(p.id, { x: at.x + x * unit * at.k, y: at.y + y * unit * at.k, hidden: false, gap: size ? size + 5 : undefined });
        }
      }
      g.globalAlpha = 1;
      return { spots, earth };
    },
  };
}

/** A small planet, lit from where the Sun is */
function ball(g: CanvasRenderingContext2D, x: number, y: number, size: number, p: { id: string; colour: string }, sun: number, alpha: number) {
  g.globalAlpha = alpha;
  const ring = (from: number, to: number) => {
    g.strokeStyle = '#cdbb8c';
    g.lineWidth = size * 0.42;
    g.beginPath();
    g.ellipse(x, y, size * 1.85, size * 0.62, -0.32, from, to);
    g.stroke();
  };
  if (p.id === 'saturn') ring(Math.PI, TAU);
  g.fillStyle = p.colour;
  g.beginPath();
  g.arc(x, y, size, 0, TAU);
  g.fill();
  if (p.id === 'jupiter' && size > 4) {
    g.save();
    g.clip();
    g.fillStyle = '#a9714c';
    for (const [at, thick] of [[-0.42, 0.24], [0.2, 0.26], [0.66, 0.14]]) g.fillRect(x - size, y + at * size, size * 2, thick * size);
    g.restore();
  }
  const shade = g.createRadialGradient(x + Math.cos(sun) * size * 0.7, y + Math.sin(sun) * size * 0.7, size * 0.3, x, y, size * 1.5);
  shade.addColorStop(0, 'rgba(255,255,255,.25)');
  shade.addColorStop(0.4, 'rgba(4,6,13,0)');
  shade.addColorStop(1, 'rgba(4,6,13,.85)');
  g.fillStyle = shade;
  g.beginPath();
  g.arc(x, y, size, 0, TAU);
  g.fill();
  if (p.id === 'saturn') ring(0, Math.PI);
}
