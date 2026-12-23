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

/** The field and the belts, centred on the Earth with the magnetic axis as it now leans on screen */
export function drawShields(g: CanvasRenderingContext2D, view: View, show: { belts: number; shield: number }) {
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

  if (show.belts) {
    g.save();
    g.rotate(above ? lean - Math.PI / 2 : lean);
    // A crescent between two field lines, pointed where it comes down towards the poles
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
        g.globalAlpha = show.belts;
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
          g.globalAlpha = show.belts * 0.75;
          g.fillRect(side * far * c ** 3 * r - 0.8, -far * c * c * Math.sin(lat) * r - 0.8, 1.6, 1.6);
        }
      }
    }
    g.restore();
  }
  g.restore();

  g.save();
  g.globalAlpha = Math.max(show.belts, show.shield);
  g.font = '600 15px "EB Garamond", serif';
  g.fillStyle = '#ffc46e';
  if (above) {
    g.textAlign = 'center';
    g.fillText('↑ To the Sun', x, 84);
  } else g.fillText('← To the Sun', 184, 41);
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
