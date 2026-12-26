import { seeded } from '../clouds';

/*
 * What can't be seen: the magnetic field and the radiation it holds, drawn as a slice through the Earth with the Sun
 * off to one side, to scale; and the auroras where the field leads down into the air.
 */
const DEG = Math.PI / 180;
const TAU = Math.PI * 2;
/** The northern geomagnetic pole (World Magnetic Model, 2025) */
const POLE = [-72.76 * DEG, 80.85 * DEG];

export interface View {
  w: number;
  h: number;
  x: number;
  y: number;
  radius: number;
  /** The longitude facing us and how far we look down, in radians */
  lon: number;
  tilt: number;
  seconds: number;
}

type V = [number, number, number];
/** A spot over the Earth as seen on screen: x right, y up, z towards us, 1 = the Earth's radius */
export function see(view: View, lon: number, lat: number, high = 1): V {
  const l = lon - view.lon;
  const [x, y, z] = [Math.cos(lat) * Math.sin(l) * high, Math.sin(lat) * high, Math.cos(lat) * Math.cos(l) * high];
  return [x, y * Math.cos(view.tilt) - z * Math.sin(view.tilt), y * Math.sin(view.tilt) + z * Math.cos(view.tilt)];
}

/** Where the Sun lies: to the left, or above on a tall screen */
export const sunAbove = (w: number, h: number) => h > w * 1.15;

/** The shield and the belts, centred on the Earth with the magnetic axis as it now leans on screen */
export function drawShields(g: CanvasRenderingContext2D, view: View, show: { belts: number; shield: number }, close: number) {
  const { x, y, radius: r, seconds, w, h } = view;
  const [nx, ny] = see(view, POLE[0], POLE[1]);
  const lean = Math.atan2(nx, ny);
  const above = sunAbove(w, h);
  const reach = Math.hypot(w, h) / r;

  g.save();
  // Everything here passes behind the Earth
  g.beginPath();
  g.rect(0, 0, w, h);
  g.arc(x, y, r, 0, TAU);
  g.clip('evenodd');
  g.translate(x, y);
  // From here on "left" is towards the Sun
  if (above) g.rotate(Math.PI / 2);

  if (show.shield) {
    g.globalAlpha = show.shield;
    // The edge of the shield: 10 Earth radii towards the Sun, flaring back into the tail
    const edge = (scale: number) => {
      g.beginPath();
      for (let a = -150; a <= 150; a += 3) {
        const c = a * DEG;
        const far = scale * (2 / (1 + Math.cos(c))) ** 0.58;
        const px = -Math.cos(c) * far * r;
        const py = Math.sin(c) * far * r;
        if (a === -150) g.moveTo(px, py);
        else g.lineTo(px, py);
      }
    };
    edge(10);
    g.fillStyle = 'rgba(60,140,255,.07)';
    g.fill();
    g.strokeStyle = 'rgba(85,230,230,.75)';
    g.lineWidth = 1.6;
    g.stroke();
    edge(13.5);
    g.setLineDash([3, 7]);
    g.strokeStyle = 'rgba(255,196,110,.5)';
    g.stroke();
    g.setLineDash([]);

    // Field lines: a magnet's, squashed by day and drawn out by night
    const turned = above ? lean - Math.PI / 2 : lean;
    const [cos, sin] = [Math.cos(turned), Math.sin(turned)];
    g.strokeStyle = 'rgba(110,190,255,.55)';
    g.lineWidth = 1;
    for (const side of [1, -1]) {
      for (const out of [1.8, 2.8, 4, 5.5, 7.5]) {
        g.beginPath();
        for (let lat = -90; lat <= 90; lat += 3) {
          const far = out * Math.cos(lat * DEG) ** 2;
          const ax = side * far * Math.cos(lat * DEG) * r;
          const ay = -far * Math.sin(lat * DEG) * r;
          // Leaned with the magnet, then squashed on the Sun's side and drawn out on the other
          const across = ax * cos - ay * sin;
          const px = across * (across < 0 ? 1 - 0.018 * far : 1 + 0.09 * far);
          const py = ax * sin + ay * cos;
          if (lat === -90) g.moveTo(px, py);
          else g.lineTo(px, py);
        }
        g.stroke();
      }
    }

    // The wind from the Sun, parting round the shield
    const random = seeded(5);
    g.fillStyle = '#ffc46e';
    for (let i = 0; i < 220; i++) {
      const lane = (random() - 0.5) * reach * 1.4;
      const along = ((random() * reach + seconds * 3.2) % reach) - reach / 2;
      const nose = 14 - (lane * lane) / 40;
      // Inside the bow shock it is pushed aside
      const push = Math.max(0, along + nose) * 0.55;
      const aside = Math.abs(lane) < 15 ? Math.sign(lane) * (push * (1 - Math.abs(lane) / 15)) : 0;
      g.globalAlpha = show.shield * (0.4 + random() * 0.5);
      g.fillRect(along * r, (lane + aside) * r, 6, 1.8);
    }
  }

  // Up close the belts are a slice, which reads at a glance; further out, with the Moon, the whole rings
  if (show.belts && close > 0) sliceBelts(g, view, show.belts * close, above ? lean - Math.PI / 2 : lean);
  g.restore();

  if (show.belts && close < 1) drawBelts(g, view, show.belts * (1 - close));
  if (show.shield) drawSun(g, view, show.shield);
}

/**
 * Where the wind comes from. The Sun is 109 times as wide as the Earth, far too big to fit, so only the edge of it
 * shows at the side of the screen: a curve so wide that it is nearly straight.
 */
function drawSun(g: CanvasRenderingContext2D, { y, x, w, h }: View, shown: number) {
  const above = sunAbove(w, h);
  const across = above ? w : h;
  const radius = across * 1.1;
  /** How far it reaches into the screen */
  const reach = above ? 58 : Math.min(72, w * 0.06);
  const [sx, sy] = above ? [x, reach - radius] : [reach - radius, y];
  g.save();
  g.globalAlpha = shown;
  const glow = g.createRadialGradient(sx, sy, radius - reach, sx, sy, radius + 54);
  const edge = reach / (reach + 54);
  glow.addColorStop(0, '#fff6da');
  glow.addColorStop(edge * 0.8, '#ffd27a');
  glow.addColorStop(edge, '#ff9f3c');
  glow.addColorStop(edge + 0.03, 'rgba(255,160,65,.42)');
  glow.addColorStop(1, 'rgba(255,150,60,0)');
  g.fillStyle = glow;
  g.beginPath();
  g.arc(sx, sy, radius + 54, 0, TAU);
  g.fill();
  g.font = '600 15px "EB Garamond", serif';
  g.fillStyle = '#ffdfa8';
  g.textAlign = above ? 'center' : 'left';
  if (above) g.fillText('The Sun and its wind', sx, reach + 74);
  else {
    g.fillText('The Sun', reach + 14, sy - 4);
    g.fillText('and its wind', reach + 14, sy + 14);
  }
  g.restore();
}

/** The belts cut through, one crescent each side between two field lines. Drawn about the Earth's middle, leaned by `lean` */
function sliceBelts(g: CanvasRenderingContext2D, { radius: r, seconds }: View, shown: number, lean: number) {
  g.save();
  g.rotate(lean);
  // Pointed where it comes down towards the poles
  const shell = (side: number, far: number, back: boolean) => {
    // As high in latitude as the line goes before it reaches the air
    const end = Math.acos(Math.sqrt(1.05 / far));
    for (let i = 0; i <= 24; i++) {
      const lat = (back ? 1 - i / 12 : i / 12 - 1) * end;
      const c = Math.cos(lat);
      g.lineTo(side * far * c ** 3 * r, -far * c * c * Math.sin(lat) * r);
    }
  };
  const random = seeded(23);
  for (const [from, to, rgb, dot] of [[1.2, 2.9, '255,110,90', '#ffb0a0'], [3.6, 7, '185,125,255', '#dcc2ff']] as const) {
    for (const side of [1, -1]) {
      g.globalAlpha = shown;
      g.fillStyle = `rgba(${rgb},.052)`;
      // Thickest in the middle, fading out at both edges
      for (let step = 0; step < 9; step++) {
        const inset = ((to - from) / 2) * (step / 10);
        g.beginPath();
        shell(side, from + inset, false);
        shell(side, to - inset, true);
        g.closePath();
        g.fill();
      }
      g.fillStyle = dot;
      for (let i = 0; i < 130; i++) {
        // Trapped particles bounce from north to south and back
        const lat = 34 * DEG * Math.sin(random() * TAU + seconds * (0.7 + random() * 0.8));
        const far = from + (to - from) * (0.15 + random() * 0.7);
        const c = Math.cos(lat);
        g.globalAlpha = shown * 0.75;
        g.fillRect(side * far * c ** 3 * r - 0.8, -far * c * c * Math.sin(lat) * r - 0.8, 1.6, 1.6);
      }
    }
  }
  g.restore();
}

/**
 * The two belts as they are: rings round the magnetic axis, seen from wherever we have turned to. Each is drawn as
 * the field lines that hold it, all the way round, and the particles bouncing and drifting along them.
 */
function drawBelts(g: CanvasRenderingContext2D, view: View, shown: number) {
  const { x, y, radius: r, seconds } = view;
  // The magnet's own three directions, as seen
  const axis = see(view, POLE[0], POLE[1]);
  const east = see(view, POLE[0] + Math.PI / 2, 0);
  const south = see(view, POLE[0], POLE[1] - Math.PI / 2);
  /** A place on the field line that crosses the magnetic equator `far` out, at a latitude and a turn round the axis */
  const at = (far: number, lat: number, round: number) => {
    const c = Math.cos(lat);
    const [out, up] = [far * c * c * c, far * c * c * Math.sin(lat)];
    const [a, b] = [Math.cos(round) * out, Math.sin(round) * out];
    const p = [0, 1, 2].map((i) => east[i] * a + south[i] * b + axis[i] * up);
    return { sx: x + p[0] * r, sy: y - p[1] * r, z: p[2], hidden: p[2] < 0 && p[0] * p[0] + p[1] * p[1] < 1 };
  };
  g.save();
  g.lineWidth = Math.max(1, Math.min(2.4, r / 40));
  const random = seeded(23);
  for (const [from, to, rgb, dot, count] of [[1.3, 2.6, '255,110,90', '#ffb0a0', 420], [3.8, 6.6, '185,125,255', '#dcc2ff', 900]] as const) {
    g.strokeStyle = `rgb(${rgb})`;
    for (const far of [from, (from + to) / 2, to]) {
      // As high in latitude as the line goes before it reaches the air
      const end = Math.acos(Math.sqrt(1.05 / far));
      for (let k = 0; k < 24; k++) {
        const round = (k / 24) * TAU;
        const middle = at(far, 0, round);
        g.globalAlpha = shown * (middle.z < 0 ? 0.16 : 0.36);
        g.beginPath();
        let pen = false;
        for (let i = 0; i <= 20; i++) {
          const p = at(far, (i / 10 - 1) * end, round);
          if (p.hidden) pen = false;
          else if (pen) g.lineTo(p.sx, p.sy);
          else {
            g.moveTo(p.sx, p.sy);
            pen = true;
          }
        }
        g.stroke();
      }
    }
    g.fillStyle = dot;
    for (let i = 0; i < count; i++) {
      // Trapped particles bounce from north to south and back, and drift slowly round
      const lat = 34 * DEG * Math.sin(random() * TAU + seconds * (0.7 + random() * 0.8));
      const far = from + (to - from) * (0.1 + random() * 0.8);
      const p = at(far, lat, random() * TAU + seconds * 0.06 * (from < 2 ? -1 : 1));
      if (p.hidden) continue;
      g.globalAlpha = shown * (p.z < 0 ? 0.35 : 0.8);
      g.fillRect(p.sx - 1, p.sy - 1, 2, 2);
    }
  }
  g.restore();
}

/** Two rings of light about 23 degrees from the magnetic poles */
export function drawAurora(g: CanvasRenderingContext2D, view: View, shown: number) {
  const { x, y, radius: r, seconds } = view;
  const [plon, plat] = POLE;
  g.save();
  g.globalCompositeOperation = 'lighter';
  g.lineCap = 'round';
  for (const side of [1, -1]) {
    const lat0 = plat * side;
    const lon0 = side > 0 ? plon : plon + Math.PI;
    for (let i = 0; i < 200; i++) {
      const b = (i / 200) * TAU;
      // The curtain ripples in and out and brightens in patches
      const ripple = Math.sin(b * 7 + seconds * 0.9) * 0.6 + Math.sin(b * 17 - seconds * 1.7) * 0.4;
      const d = (23 + ripple * 2) * DEG;
      const lat = Math.asin(Math.sin(lat0) * Math.cos(d) + Math.cos(lat0) * Math.sin(d) * Math.cos(b));
      const lon = lon0 + Math.atan2(Math.sin(b) * Math.sin(d) * Math.cos(lat0), Math.cos(d) - Math.sin(lat0) * Math.sin(lat));
      const tall = 1.05 + 0.035 * (1 + Math.sin(b * 11 + seconds * 2.3));
      const foot = see(view, lon, lat, 1.008);
      const top = see(view, lon, lat, tall);
      if (foot[2] < 0 && Math.hypot(top[0], top[1]) < 1) continue;
      const ray = g.createLinearGradient(x + foot[0] * r, y - foot[1] * r, x + top[0] * r, y - top[1] * r);
      ray.addColorStop(0, 'rgba(90,255,150,.75)');
      ray.addColorStop(0.55, 'rgba(70,230,140,.4)');
      ray.addColorStop(1, 'rgba(255,80,110,0)');
      g.strokeStyle = ray;
      g.lineWidth = Math.max(1, r * 0.022);
      g.globalAlpha = shown * (foot[2] < 0 ? 0.45 : 0.8) * (0.65 + 0.35 * Math.sin(b * 5 - seconds));
      g.beginPath();
      g.moveTo(x + foot[0] * r, y - foot[1] * r);
      g.lineTo(x + top[0] * r, y - top[1] * r);
      g.stroke();
    }
  }
  g.restore();
}
