import { useEffect, useRef } from 'react';
import landMask from '../assets/land-mask.png';

/** Sea and land, from the lit middle outwards: the same colours as the logo's drawing. */
const LOOKS = {
  ivory: { sea: ['#1b3a68', '#122a4e', '#0a1830'], land: ['#dccfb0', '#cdbf9f', '#9c8f74'] },
  moonlight: { sea: ['#123560', '#0c2446', '#06122a'], land: ['#d3e2f2', '#bfd2e6', '#8299b4'] },
};
type Look = keyof typeof LOOKS;

const RAD = Math.PI / 180;
/** The logo's view: over Europe and Africa, leaning at Earth's own tilt. */
const HOME = { lon: 8, lat: 26, tilt: 23.4 };
/** It drifts this many degrees each way, there and back in this many seconds. */
const REACH = 22;
const PERIOD = 40;
/** Fine for a disc this small, which moves a pixel or two a second. */
const TICK_MS = 80;
/** A press sends it once round, fast at first and easing to rest */
const SPIN_MS = 1800;

/** The land mask is a flat map, one pixel to a degree. */
const W = 360;
const H = 180;
let mask: Promise<Uint8Array> | undefined;
const loadMask = () => (mask ??= new Promise((done) => {
  const im = new Image();
  im.onload = () => {
    const c = Object.assign(document.createElement('canvas'), { width: W, height: H });
    const g = c.getContext('2d')!;
    g.drawImage(im, 0, 0);
    const { data } = g.getImageData(0, 0, W, H);
    done(Uint8Array.from({ length: W * H }, (_, i) => data[i * 4]));
  };
  im.src = landMask;
}));

/** One size of disc: where each pixel looks on the flat map never changes, only the longitude added to it. */
function makeDisc(canvas: HTMLCanvasElement, look: Look, land: Uint8Array) {
  const n = canvas.width, r = n / 2, g = canvas.getContext('2d')!;
  const [sp, cp, st, ct] = [Math.sin(HOME.lat * RAD), Math.cos(HOME.lat * RAD), Math.sin(HOME.tilt * RAD), Math.cos(HOME.tilt * RAD)];
  const paint = (stops: string[]) => {
    const shade = g.createRadialGradient(r * 1.24, r * 0.72, 0, r * 1.24, r * 0.72, r * 1.44);
    stops.forEach((s, i) => shade.addColorStop([0, 0.6, 1][i], s));
    g.fillStyle = shade;
    g.fillRect(0, 0, n, n);
    return g.getImageData(0, 0, n, n).data;
  };
  const seaLit = paint(LOOKS[look].sea), landLit = paint(LOOKS[look].land);
  const pixels: { at: number; row: number; col: number; edge: number }[] = [];
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const X = (i + 0.5 - r) / r, Y = (r - j - 0.5) / r, h = Math.hypot(X, Y);
    if (h >= 1) continue;
    const x = X * ct - Y * st, y = X * st + Y * ct, z = Math.sqrt(1 - h * h);
    pixels.push({
      at: (j * n + i) * 4,
      row: Math.min(H - 1.001, Math.max(0, (0.5 - Math.asin(y * cp + z * sp) / Math.PI) * H - 0.5)),
      col: (Math.atan2(x, z * cp - y * sp) / (2 * Math.PI) + 0.5) * W - 0.5,
      edge: Math.min(1, (1 - h) * r) * 255,
    });
  }
  const out = g.createImageData(n, n), px = out.data;
  return (lon: number) => {
    for (const p of pixels) {
      const u = p.col + lon + 2 * W, u0 = Math.floor(u), fu = u - u0, a = u0 % W, b = (a + 1) % W;
      const v0 = Math.floor(p.row), fv = p.row - v0, up = v0 * W, down = up + W;
      const isLand = ((land[up + a] * (1 - fu) + land[up + b] * fu) * (1 - fv) + (land[down + a] * (1 - fu) + land[down + b] * fu) * fv) / 255;
      for (let k = p.at; k < p.at + 3; k++) px[k] = seaLit[k] + (landLit[k] - seaLit[k]) * isLand;
      px[p.at + 3] = p.edge;
    }
    g.putImageData(out, 0, 0);
  };
}

/** The Earth in the logo, swaying gently so Europe and Africa never leave. It lies over the logo's own still Earth,
 *  which is what shows before this has loaded and for anyone who asked for less motion. */
export function SwayingEarth({ look, still = false }: { look: Look; still?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || still || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let timer = 0, frame = 0, gone = false, press: (() => void) | undefined;
    loadMask().then((land) => {
      if (gone) return;
      let draw: ReturnType<typeof makeDisc> | undefined;
      let spunAt = -Infinity;
      const tick = () => {
        const size = Math.round(canvas.offsetWidth * window.devicePixelRatio);
        if (!size) return;
        if (!draw || size !== canvas.width) {
          canvas.width = canvas.height = size;
          draw = makeDisc(canvas, look, land);
        }
        // One clock for every logo on the page, so they never disagree
        const now = performance.now(), left = 1 - Math.min(1, (now - spunAt) / SPIN_MS);
        draw(HOME.lon - REACH * Math.sin((now / 1000 / PERIOD) * 2 * Math.PI) - 360 * (1 - left ** 3));
      };
      const whirl = () => {
        tick();
        if (performance.now() - spunAt < SPIN_MS) frame = requestAnimationFrame(whirl);
      };
      press = () => {
        if (performance.now() - spunAt < SPIN_MS) return;
        spunAt = performance.now();
        whirl();
      };
      canvas.addEventListener('pointerdown', press);
      tick();
      timer = window.setInterval(tick, TICK_MS);
    });
    return () => {
      gone = true;
      window.clearInterval(timer);
      cancelAnimationFrame(frame);
      if (press) canvas.removeEventListener('pointerdown', press);
    };
  }, [look, still]);
  return <canvas ref={ref} className="swaying-earth" width={0} height={0} aria-hidden />;
}
