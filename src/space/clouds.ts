import { SWAP } from './flight';

/*
 * The clouds between the map and space. Clouds are soft, so they are drawn at one pixel per point
 * even on sharp screens: a quarter of the work on a phone, with no visible difference.
 *
 * You are rising backwards, looking down. Each cloud comes into view as you rise past its height: huge and misty from
 * beyond the edges, then smaller and closer to the middle the further below it falls. Near ones move fast, far ones slowly.
 */
const TAU = Math.PI * 2;
export const ramp = (a: number, b: number, v: number) => Math.min(1, Math.max(0, (v - a) / (b - a)));
/** The same "random" numbers on every visit */
export function seeded(seed: number) {
  return () => (seed = (seed * 16807) % 2147483647) / 2147483647;
}

export function sprite(size: number, paint: (g: CanvasRenderingContext2D) => void) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  paint(c.getContext('2d')!);
  return c;
}

export function blob(g: CanvasRenderingContext2D, x: number, y: number, inner: number, r: number, rgb: string, alpha: number) {
  const gr = g.createRadialGradient(x, y, inner, x, y, r);
  gr.addColorStop(0, `rgba(${rgb},${alpha})`);
  gr.addColorStop(1, `rgba(${rgb},0)`);
  g.fillStyle = gr;
  g.fillRect(x - r, y - r, r * 2, r * 2);
}

/** The four shapes of cloud */
export function cloudPuffs() {
  return [61, 67, 73, 79].map((seed) => sprite(256, (p) => {
    const r = seeded(seed * 991);
    const lumps = Array.from({ length: 24 }, () => {
      const a = r() * TAU;
      const q = Math.sqrt(r());
      return [128 + Math.cos(a) * q * 80, 132 + Math.sin(a) * q * 36 - r() * 14, 16 + r() * 28];
    });
    // The blue-grey underside first, then the white tops
    for (const [dy, rgb] of [[12, '158,184,220'], [0, '250,252,255']] as const) {
      for (const [x, y, q] of lumps) blob(p, x, y + dy, q * 0.3, q, rgb, 0.85);
    }
  }));
}

/** How far inside the cloud you are at this point of the trip: 1 where all is white */
export const whiteOut = (t: number) => Math.min(ramp(SWAP - 0.07, SWAP - 0.015, t), 1 - ramp(SWAP + 0.01, SWAP + 0.06, t));

export function makeClouds(canvas: HTMLCanvasElement) {
  const g = canvas.getContext('2d')!;
  let w = 0;
  let h = 0;

  const puffs = cloudPuffs();
  const r = seeded(7177);
  /** How fast you rise: the height doubles every 0.19 of the trip */
  const RISE = 3.6;
  const LAST = SWAP - 0.05;
  const deck = Array.from({ length: 92 }, (_, i) => {
    // The trip's moment at which you pass this cloud
    const at = i < 78 ? -0.08 + (LAST + 0.08) * (i / 77) ** 0.85 : LAST - 0.05 + ((i - 77) / 14) * 0.14;
    const a = i * 2.4 + r() * 0.5;
    // The first ones keep to the sides, so the map is covered from its edges inwards
    // The last ones too: they frame the Earth as it folds
    const frame = i >= 78;
    const wide = frame ? 0.95 + 0.4 * r() : 0.35 + 0.75 * r() + 0.6 * (1 - ramp(0, 0.16, at));
    return { at, frame, x: Math.cos(a) * wide, y: Math.sin(a) * wide, s: 0.42 + r() * 0.3, puff: puffs[i % 4], flip: r() < 0.5 ? -1 : 1, sway: r() * TAU };
  }).reverse();
  const wisp = sprite(128, (p) => blob(p, 64, 64, 4, 64, '150,182,226', 0.8));
  /** Wisps that race past inside the cloud */
  const wisps = Array.from({ length: 16 }, (_, i) => ({ at: SWAP - 0.1 + (i / 15) * 0.1, a: i * 2.4, q: 0.2 + r() * 0.3, s: 0.14 + r() * 0.12 }));

  const puff = (img: HTMLCanvasElement, x: number, y: number, size: number, flip: number, alpha: number) => {
    if (alpha <= 0 || x + size < 0 || x - size > w || y + size < 0 || y - size > h) return;
    g.globalAlpha = alpha;
    g.setTransform(flip, 0, 0, 1, x, y);
    g.drawImage(img, -size, -size * 0.8, size * 2, size * 1.6);
    g.setTransform(1, 0, 0, 1, 0, 0);
  };

  return {
    resize(width: number, height: number) {
      w = canvas.width = Math.round(width);
      h = canvas.height = Math.round(height);
    },
    /** t is the trip (see Flight); `drift` is milliseconds of wind */
    draw(t: number, drift: number) {
      g.globalAlpha = 1;
      g.clearRect(0, 0, w, h);
      if (t <= 0 || t > 0.72) return;
      // Clouds are sized by the longer side on tall phones, or they would leave gaps above and below
      const u = Math.max(w, h * 0.72);
      const thin = 1 - ramp(0.56, 0.72, t);

      // Furthest below first, so near clouds slide over far ones
      const seen = deck.filter((c) => c.at < t).reverse();
      for (const c of seen) {
        const below = Math.exp(RISE * (t - c.at)) - 1;
        // Misty when right in front of you, solid a moment later. On the way out they melt before they reach the Earth
        const alpha = ramp(0.1, 0.42, below) * (1 - (c.frame ? ramp(0.9, 1.8, below) : ramp(SWAP, SWAP + 0.09, t))) * thin;
        const x = w / 2 + (c.x * w * 0.62) / below + Math.sin(drift / 5200 + c.sway) * u * 0.02;
        const y = h / 2 + (c.y * h * 0.62) / below + Math.cos(drift / 6100 + c.sway) * u * 0.012;
        puff(c.puff, x, y, (c.s * u) / (below + 0.12), c.flip, alpha * 0.96);
      }

      // Inside the cloud: white all round with the sun behind it. Everything swaps behind this.
      const white = whiteOut(t);
      if (white <= 0) return;
      g.globalAlpha = white;
      g.fillStyle = '#e9f1fa';
      g.fillRect(0, 0, w, h);
      const glow = g.createRadialGradient(w / 2, h * 0.45, 0, w / 2, h * 0.45, u * (0.35 + white * 0.5));
      glow.addColorStop(0, '#fffdf2');
      glow.addColorStop(0.35, '#fffbeacc');
      glow.addColorStop(1, '#fffbea00');
      g.fillStyle = glow;
      g.fillRect(0, 0, w, h);
      for (const c of wisps) {
        const below = Math.exp(RISE * 3 * (t - c.at)) - 1;
        if (below <= 0) continue;
        const d = c.q / below;
        const size = (c.s * u) / (below + 0.15);
        g.globalAlpha = white * ramp(0.1, 0.4, below) * (1 - ramp(1.5, 3.5, below)) * 0.6;
        // Stretched along the way it moves
        const [cos, sin] = [Math.cos(c.a), Math.sin(c.a)];
        g.setTransform(cos * 2.4, sin * 2.4, -sin * 0.8, cos * 0.8, w / 2 + cos * d * w, h / 2 + sin * d * h);
        g.drawImage(wisp, -size, -size, size * 2, size * 2);
        g.setTransform(1, 0, 0, 1, 0, 0);
      }
      g.globalAlpha = 1;
    },
  };
}
