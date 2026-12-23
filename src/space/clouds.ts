import { FULL, SWAP } from './flight';

/*
 * The clouds between the map and space. Clouds are soft, so they are drawn at one pixel per point
 * even on sharp screens: a quarter of the work on a phone, with no visible difference.
 */
const TAU = Math.PI * 2;
export const ramp = (a: number, b: number, v: number) => Math.min(1, Math.max(0, (v - a) / (b - a)));
/** The same "random" numbers on every visit */
export function seeded(seed: number) {
  return () => (seed = (seed * 16807) % 2147483647) / 2147483647;
}

function sprite(size: number, paint: (g: CanvasRenderingContext2D) => void) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  paint(c.getContext('2d')!);
  return c;
}

function blob(g: CanvasRenderingContext2D, x: number, y: number, inner: number, r: number, rgb: string, alpha: number) {
  const gr = g.createRadialGradient(x, y, inner, x, y, r);
  gr.addColorStop(0, `rgba(${rgb},${alpha})`);
  gr.addColorStop(1, `rgba(${rgb},0)`);
  g.fillStyle = gr;
  g.fillRect(x - r, y - r, r * 2, r * 2);
}

export function makeClouds(canvas: HTMLCanvasElement) {
  const g = canvas.getContext('2d')!;
  let w = 0;
  let h = 0;

  const puffs = [61, 67, 73, 79].map((seed) => sprite(256, (p) => {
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
  const shade = sprite(128, (p) => blob(p, 64, 64, 8, 64, '10,18,16', 1));

  const r = seeded(7177);
  /** Close in from the edges while the bar fills */
  const gather = Array.from({ length: 30 }, (_, i) => {
    const a = i * 2.4;
    const q = Math.sqrt((i + 0.5) / 30);
    return { x: Math.cos(a) * q * 0.62, y: Math.sin(a) * q * 0.68, q, s: 0.2 + r() * 0.14, puff: puffs[i % 4], flip: i % 2 ? 1 : -1 };
  }).sort((a, b) => a.q - b.q);
  /** Left behind below as you climb out, at depth z */
  const below = Array.from({ length: 49 }, (_, i) => ({
    x: (i % 7 - 3 + (r() - 0.5) * 0.9) * 0.5,
    y: (Math.floor(i / 7) - 3 + (r() - 0.5) * 0.9) * 0.56,
    z: 0.15 + r() * 0.24,
    s: 0.13 + r() * 0.17,
    puff: puffs[(i * 5) % 4],
    flip: r() < 0.5 ? -1 : 1,
  })).sort((a, b) => a.z - b.z);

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
      if (t <= 0 || t > 0.76) return;
      // Puffs are sized by the longer side on tall phones, or they would leave gaps above and below
      const u = Math.max(w, h * 0.72);

      if (t < SWAP + 0.03) {
        const lag = ramp(FULL - 0.05, SWAP, t);
        const rush = 1 + lag * lag * 5;
        for (const shadows of [true, false]) {
          if (shadows && rush > 1.6) continue;
          for (const c of gather) {
            const a = ramp(0.01 + (1 - c.q) * 0.19, 0.14 + (1 - c.q) * 0.2, t);
            if (!a) continue;
            const m = (1 + (1 - a) * 0.7) * rush;
            const size = c.s * u * (0.8 + 0.4 * a) * Math.sqrt(rush) * 1.15;
            const x = w / 2 + c.x * w * m + Math.sin(drift / 5200 + c.q * 9) * u * 0.035 + c.flip * Math.sin(drift / 9000) * u * 0.02;
            const y = h / 2 + c.y * h * m + Math.cos(drift / 6100 + c.x * 8) * u * 0.02;
            if (shadows) {
              g.globalAlpha = a * 0.3;
              g.drawImage(shade, x - size * 0.8 + u * 0.05, y - size * 0.6 + u * 0.07, size * 1.6, size * 1.2);
            } else puff(c.puff, x, y, size, c.flip, a * 0.95 * (1 - ramp(3.5, 6, rush)));
          }
        }
      }

      if (t > SWAP - 0.01) {
        const climb = 0.37 + (t - SWAP) * 1.5;
        const height = 0.13 * Math.exp(3.2 * climb);
        const thin = 1 - ramp(0.58, 0.76, t);
        for (const c of below) {
          const d = height - c.z;
          if (d <= 0.015) continue;
          const scale = (u * 0.55) / d;
          puff(c.puff, w / 2 + c.x * scale * 0.6 + Math.sin(drift / 6000 + c.z * 40) * u * 0.02, h / 2 + c.y * scale * 0.6, c.s * scale * 1.25, c.flip, ramp(0.015, 0.1, d) * thin);
        }
      }

      // Inside the cloud: white all round with the sun behind it. Everything swaps behind this.
      const white = Math.min(ramp(FULL - 0.01, SWAP - 0.02, t), 1 - ramp(SWAP + 0.02, SWAP + 0.1, t));
      if (white > 0) {
        g.globalAlpha = white;
        g.fillStyle = '#e9f1fa';
        g.fillRect(0, 0, w, h);
        const glow = g.createRadialGradient(w / 2, h * 0.4, 0, w / 2, h * 0.4, u * (0.35 + white * 0.6));
        glow.addColorStop(0, '#fffdf2');
        glow.addColorStop(0.35, '#fffbeacc');
        glow.addColorStop(1, '#fffbea00');
        g.fillStyle = glow;
        g.fillRect(0, 0, w, h);
      }
      g.globalAlpha = 1;
    },
  };
}
