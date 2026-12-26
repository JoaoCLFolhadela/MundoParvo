import type { Vec } from './craft';
import { HOLE, LENS, eye, makeGalaxy, project, type Camera } from './galaxy3d';
import { SUN_AT } from './levels';

/* The 3D Milky Way by itself (galaxy.html), to try it before it goes into the game. */
const canvas = document.querySelector<HTMLCanvasElement>('#view')!;
const names = document.querySelector<HTMLDivElement>('#names')!;
const note = document.querySelector<HTMLDivElement>('#note')!;
const speed = document.querySelector<HTMLSpanElement>('#speed')!;
const tour = document.querySelector<HTMLButtonElement>('#tour')!;

const galaxy = makeGalaxy(canvas)!;
if (!galaxy) note.textContent = 'This device can’t draw the 3D galaxy.';

let w = 0;
let h = 0;
/** Far enough to see it all */
const whole = () => Math.max(2.1, (1.12 / LENS) * (h / w));
const resize = () => {
  w = window.innerWidth;
  h = window.innerHeight;
  galaxy?.resize(w, h);
};
window.addEventListener('resize', resize);
resize();

const start = (): Camera => ({ at: [0, 0, 0], far: whole(), yaw: 0.5, pitch: w < h ? 1.05 : 0.8 });
/** As close as we go */
const CLOSEST = HOLE * 11;
/** Where the view is going, and where it is: it eases after */
let goal = start();
const now: Camera = { ...goal, at: [...goal.at], far: goal.far * 1.6 };

/** A spot on an arm by its distance from the middle, matching OURS in cosmos.ts */
const SUN_WAY = Math.atan2(SUN_AT[1], SUN_AT[0]);
const WIND = Math.tan((14 * Math.PI) / 180);
const BAR = SUN_WAY - (27 * Math.PI) / 180;
const onArm = (a: number, from: number, q: number): Vec => {
  const t = a + Math.log(q / from) / WIND;
  return [Math.cos(t) * q, Math.sin(t) * q, 0];
};
const NAMES: { name: string; at: Vec; about: string; key?: boolean }[] = [
  { name: 'You are here', at: SUN_AT, key: true, about: 'The Sun, 26,900 light years from the centre. All the stars you can pick out by eye at night lie close around this dot.' },
  { name: 'Black hole', at: [0, 0, 0], key: true, about: 'Sagittarius A*, 4.3 million Suns, in the middle of the bar of old stars.' },
  { name: 'Perseus Arm', at: onArm(BAR + Math.PI, 0.3, 0.83), about: 'One of the two great arms, outside us.' },
  { name: 'Scutum–Centaurus Arm', at: onArm(BAR, 0.3, 0.55), about: 'The other great arm, starting at the near end of the bar.' },
];
/** Set while flying down to the black hole, which goes slower than other moves */
let diving = false;
const fall = () => {
  stopTour();
  diving = true;
  note.textContent = 'Sagittarius A*, as heavy as 4.3 million Suns. We know it is there because stars whip around it, one of them in just 16 years. Drag to look around it.';
  goal = { at: [0, 0, 0], far: Math.max(CLOSEST * 1.8, Math.min(0.043, (HOLE * 9) / (LENS * (w / h)))), yaw: goal.yaw, pitch: 0.16 };
};
const marks = NAMES.map((n) => {
  const b = document.createElement('button');
  b.className = n.key ? 'mark key' : 'mark';
  b.innerHTML = '<i></i><span></span>';
  b.querySelector('span')!.textContent = n.name;
  b.addEventListener('click', () => {
    if (n.name === 'Black hole') return fall();
    stopTour();
    diving = false;
    note.textContent = n.about;
    goal = { ...goal, at: [...n.at], far: n.key && n.name === 'You are here' ? 0.45 : 0.9, pitch: Math.min(goal.pitch, 0.6) };
  });
  names.append(b);
  return { ...n, b };
});

/** Up the Perseus arm, low over the stars, and round */
let touring = 0;
const stopTour = () => {
  if (!touring) return;
  touring = 0;
  tour.textContent = 'Fly along an arm';
  // Keep looking from where the tour left us
  goal = { ...now, at: [...now.at] };
};
const tourAt = (s: number): Camera => {
  const q = 0.34 + 0.62 * (s % 1);
  const [p, ahead] = [onArm(BAR + Math.PI, 0.3, q), onArm(BAR + Math.PI, 0.3, q + 0.04)];
  const yaw = Math.atan2(ahead[0] - p[0], ahead[1] - p[1]);
  return { at: [p[0], p[1], 0], far: 0.2, yaw, pitch: 0.22 };
};
tour.addEventListener('click', () => {
  if (touring) return stopTour();
  diving = false;
  touring = performance.now();
  note.textContent = 'Along the Perseus Arm. Touch anywhere to take over.';
  tour.textContent = 'Stop';
});
document.querySelector('#hole')!.addEventListener('click', fall);
document.querySelector('#whole')!.addEventListener('click', () => {
  stopTour();
  note.textContent = '';
  diving = false;
  goal = { ...start(), yaw: goal.yaw };
});
document.querySelector('#side')!.addEventListener('click', () => {
  stopTour();
  diving = false;
  note.textContent = 'From the side: a thin disc with a bulge in the middle and a lane of dust across it.';
  goal = { ...start(), yaw: goal.yaw, pitch: 0.04, far: whole() * 0.85 };
});

/** Moves what we look at across the disc's plane, by screen pixels */
const slide = (dx: number, dy: number) => {
  const { right, up } = eye(goal);
  const per = (goal.far * LENS * 2) / h;
  goal.at = goal.at.map((v, i) => Math.max(-1.2, Math.min(1.2, v + (-dx * right[i] + dy * up[i]) * per))) as Vec;
};
/** Closer by a factor, towards the point under (x, y), so that any arm can be flown into */
const zoom = (by: number, x = w / 2, y = h / 2) => {
  diving = false;
  // Over the middle we can go all the way down to the black hole; elsewhere we stop among the stars
  const middle = Math.hypot(...goal.at) < 0.12;
  const far = Math.max(middle ? CLOSEST : Math.min(0.07, goal.far), Math.min(whole() * 1.5, goal.far * by));
  if (middle && far < 0.3) {
    goal.at = [0, 0, 0];
    goal.far = far;
    return;
  }
  const k = 1 - far / goal.far;
  if (k > 0) slide((w / 2 - x) * k, (h / 2 - y) * k);
  // Drawing back brings the middle of the galaxy back to the middle
  else goal.at = goal.at.map((v) => v * Math.max(0, 1 + k * 0.6)) as Vec;
  goal.far = far;
};

const fingers = new Map<number, { x: number; y: number }>();
canvas.addEventListener('pointerdown', (e) => {
  stopTour();
  fingers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  canvas.setPointerCapture(e.pointerId);
});
canvas.addEventListener('pointermove', (e) => {
  const was = fingers.get(e.pointerId);
  if (!was) return;
  const next = { x: e.clientX, y: e.clientY };
  if (fingers.size === 1) {
    goal.yaw += ((next.x - was.x) / w) * 3.5;
    goal.pitch = Math.max(-1.5, Math.min(1.5, goal.pitch + ((next.y - was.y) / h) * 3.5));
  } else {
    const other = [...fingers].find(([id]) => id !== e.pointerId)![1];
    const [a, b] = [Math.hypot(was.x - other.x, was.y - other.y), Math.hypot(next.x - other.x, next.y - other.y)];
    const [mx, my] = [(next.x + other.x) / 2, (next.y + other.y) / 2];
    if (a > 10 && b > 10) zoom(a / b, mx, my);
    slide((next.x - was.x) / 2, (next.y - was.y) / 2);
  }
  fingers.set(e.pointerId, next);
});
for (const type of ['pointerup', 'pointercancel'] as const) canvas.addEventListener(type, (e) => fingers.delete(e.pointerId));
canvas.addEventListener('wheel', (e) => {
  e.preventDefault();
  stopTour();
  zoom(Math.exp(e.deltaY * (e.ctrlKey ? 0.01 : 0.0012)), e.clientX, e.clientY);
}, { passive: false });
document.addEventListener('gesturestart', (e) => e.preventDefault());
document.querySelector('#in')!.addEventListener('click', () => { stopTour(); zoom(0.7); });
document.querySelector('#out')!.addEventListener('click', () => { stopTour(); zoom(1.4); });

let last = performance.now();
let frames = 0;
let since = last;
const frame = (t: number) => {
  requestAnimationFrame(frame);
  const dt = Math.min(50, t - last);
  last = t;
  const want = touring ? tourAt((t - touring) / 40000) : goal;
  const k = 1 - Math.exp(-dt / (touring ? 500 : 130));
  const slow = diving ? 1 - Math.exp(-dt / 800) : k;
  now.at = now.at.map((v, i) => v + (want.at[i] - v) * (diving ? 1 - Math.exp(-dt / 250) : k)) as Vec;
  now.far *= (want.far / now.far) ** slow;
  const round = want.yaw - now.yaw;
  now.yaw += (touring ? Math.atan2(Math.sin(round), Math.cos(round)) : round) * k;
  now.pitch += (want.pitch - now.pitch) * k;
  galaxy.draw(now, t / 1000);
  for (const m of marks) {
    const p = project(m.at, now, w, h);
    // Arm names only while the arm is seen as a whole
    const on = now.far > 0.05 && p && p.x > 0 && p.x < w && p.y > 0 && p.y < h && (m.key || (now.far > 0.7 && Math.abs(now.pitch) > 0.3));
    m.b.style.display = on ? '' : 'none';
    m.b.style.opacity = String(Math.min(1, (now.far - 0.05) / 0.1));
    if (on) m.b.style.transform = `translate(${p.x}px, ${p.y}px)`;
  }
  frames++;
  if (t - since > 1000) {
    speed.textContent = `${Math.round((frames * 1000) / (t - since))} frames a second`;
    frames = 0;
    since = t;
  }
};
if (galaxy) requestAnimationFrame(frame);
