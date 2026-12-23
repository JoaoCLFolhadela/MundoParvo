import { FAMOUS, type Orbit, type Vec } from './craft';

export interface Look {
  w: number;
  h: number;
  x: number;
  y: number;
  radius: number;
  /** How far we have turned round the Earth, and looked down on it, in radians */
  turn: number;
  tilt: number;
  seconds: number;
  /** 0–1, fading in on arrival */
  shown: number;
}

export interface Spot { x: number; y: number; hidden: boolean }

/** The drawn part of what circles the Earth: glow, orbits and dots. Names are buttons (see SpaceView). */
export function makeOrbits(canvas: HTMLCanvasElement) {
  const g = canvas.getContext('2d')!;
  let dpr = 1;
  return {
    resize(w: number, h: number) {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    },
    /** Draws a frame and says where each famous craft now is, in FAMOUS order. */
    draw(look: Look, swarms: { orbits: Orbit[]; colour: string; size: number }[], picked: string | null): Spot[] {
      const { w, h, x, y, radius, turn, tilt, seconds, shown } = look;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.clearRect(0, 0, w, h);
      if (!shown) return [];
      const [ct, st, cl, sl] = [Math.cos(turn), Math.sin(turn), Math.cos(tilt), Math.sin(tilt)];
      const view = ([a, b, c]: Vec): Vec => {
        const u = a * ct - c * st;
        const v = c * ct + a * st;
        return [u, b * cl - v * sl, b * sl + v * cl];
      };

      const glow = g.createRadialGradient(x, y, radius * 0.99, x, y, radius * 1.22);
      glow.addColorStop(0, 'rgba(90,170,255,.55)');
      glow.addColorStop(0.35, 'rgba(75,134,255,.2)');
      glow.addColorStop(1, 'rgba(75,134,255,0)');
      g.globalAlpha = shown;
      g.fillStyle = glow;
      g.beginPath();
      g.arc(x, y, radius * 1.22, 0, Math.PI * 2);
      g.arc(x, y, radius * 0.995, 0, Math.PI * 2, true);
      g.fill();

      for (const { orbits, colour, size } of swarms) {
        g.fillStyle = colour;
        for (const o of orbits) {
          const a = o.start + seconds * o.speed;
          const [c, s] = [Math.cos(a) * o.r, Math.sin(a) * o.r];
          const [px, py, pz] = view([o.p[0] * c + o.q[0] * s, o.p[1] * c + o.q[1] * s, o.p[2] * c + o.q[2] * s]);
          if (pz < 0 && px * px + py * py < 1) continue;
          g.globalAlpha = shown * (pz < 0 ? 0.4 : 0.9);
          g.fillRect(x + px * radius - size / 2, y - py * radius - size / 2, size, size);
        }
      }

      const spots = FAMOUS.map(({ id, orbit: o }) => {
        const p = view(o.p);
        const q = view(o.q);
        const at = (a: number) => {
          const [c, s] = [Math.cos(a) * o.r, Math.sin(a) * o.r];
          return [p[0] * c + q[0] * s, p[1] * c + q[1] * s, p[2] * c + q[2] * s];
        };
        // The far side of the orbit is fainter, and gone where the Earth is in the way
        g.strokeStyle = '#55e6e6';
        g.lineWidth = id === picked ? 1.8 : 1.1;
        for (const near of [false, true]) {
          g.globalAlpha = shown * (near ? 0.5 : 0.2) * (id === picked ? 1.8 : 1);
          g.beginPath();
          let pen = false;
          for (let i = 0; i <= 180; i++) {
            const [px, py, pz] = at((i / 180) * Math.PI * 2);
            const draw = near ? pz >= 0 : pz < 0 && px * px + py * py > 1;
            if (draw && pen) g.lineTo(x + px * radius, y - py * radius);
            else if (draw) g.moveTo(x + px * radius, y - py * radius);
            pen = draw;
          }
          g.stroke();
        }
        const [px, py, pz] = at(o.start + seconds * o.speed);
        return { x: x + px * radius, y: y - py * radius, hidden: pz < 0 && px * px + py * py < 1.02 };
      });
      g.globalAlpha = 1;
      return spots;
    },
  };
}

/** A still sky, drawn once. */
export function drawStars(canvas: HTMLCanvasElement, w: number, h: number, random: () => number) {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  const g = canvas.getContext('2d')!;
  g.scale(dpr, dpr);
  for (let i = 0; i < Math.min(420, (w * h) / 1900); i++) {
    g.globalAlpha = 0.15 + random() ** 2 * 0.75;
    g.fillStyle = random() < 0.2 ? '#9fd8ff' : '#eef5ff';
    g.beginPath();
    g.arc(random() * w, random() * h, 0.25 + random() ** 3 * 1.1, 0, Math.PI * 2);
    g.fill();
  }
}
