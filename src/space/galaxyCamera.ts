import type { Vec } from './craft';
import { HOLE, LENS, eye, project } from './galaxy3d';
import { SUN_AT } from './levels';

/*
 * What we look at in our galaxy while the zoom rests at its stop. How close we are is the flight's business (`close`,
 * the log of how many times bigger); this keeps the spot under the fingers under them, wherever in the disc that is.
 */
/** As close as we come to the stars, in galaxy radii, and to the black hole, in radii of the hole: there it fills the view */
const NEAREST = 0.11;
const BRINK = 4;
/** Any nearer the middle than this and the black hole draws the camera in */
const PULL = 0.12;
/** How much of the screen's width the gas around the hole takes when we fly there by pressing its name */
const HOLE_WIDE = 0.4;
/** How close to the Sun a press on "You are here" takes us, and from where zooming on at it leads home */
const SUN_CLOSE = 2.4;

const long = (v: Vec) => Math.hypot(...v);
const mix = (a: Vec, b: Vec, k: number) => a.map((v, i) => v + (b[i] - v) * k) as Vec;

export class GalaxyCamera {
  at: Vec = [0, 0, 0];
  private goal: Vec = [0, 0, 0];
  private slow = false;
  yaw = 0;
  pitch = 0;
  /** The view: its size, the height of the picture's middle, and the galaxy's radius when we are not closer */
  private w = 1;
  private h = 1;
  private midY = 0;
  private unit = 1;

  frame(w: number, h: number, midY: number, unit: number, yaw: number, pitch: number) {
    Object.assign(this, { w, h, midY, unit, yaw, pitch });
  }

  private far(close: number) {
    return this.h / 2 / LENS / (this.unit * Math.exp(close));
  }
  private closeTo(far: number) {
    return Math.log(this.h / 2 / LENS / far / this.unit);
  }

  /** The closest a zoom can go from here */
  get limit() {
    return this.closeTo(long(this.goal) < PULL ? HOLE * BRINK : NEAREST);
  }
  /** Over the black hole, with nothing left but to fall */
  fallen(lens: number) {
    return long(this.goal) === 0 && lens > this.closeTo(HOLE * BRINK) - 0.04;
  }

  /** The spot of the disc under a point of the screen */
  private under(x: number, y: number, close: number): Vec {
    const far = this.far(close);
    const { from, right, up, forward } = eye({ at: this.goal, far, yaw: this.yaw, pitch: this.pitch });
    const [sx, sy] = [x - this.w / 2, this.midY - y].map((v) => (v / (this.h / 2)) * LENS);
    const ray = forward.map((v, i) => v + right[i] * sx + up[i] * sy) as Vec;
    const over = from[2] < 0 ? -1 : 1;
    // Near the horizon the disc runs off into the distance: no further than a few times what we look at
    const t = Math.min(far * 2.5, Math.abs(from[2]) / Math.max(0.02, -ray[2] * over));
    return [from[0] + ray[0] * t, from[1] + ray[1] * t, 0];
  }

  private head(to: Vec) {
    const far = Math.max(1, long(to) / 1.05);
    this.goal = to.map((v) => v / far) as Vec;
    this.slow = false;
  }

  /** The zoom has gone from one closeness to another, aimed at a point of the screen */
  zoomed(was: number, now: number, x: number, y: number) {
    if (now > was) {
      this.head(mix(this.goal, this.under(x, y, was), 1 - Math.exp(was - now)));
      if (long(this.goal) < PULL && this.far(now) < 0.3) this.goal = [0, 0, 0];
    } else this.head(mix([0, 0, 0], this.goal, now / was));
  }
  /** Two fingers pull the picture along */
  slide(x: number, y: number, dx: number, dy: number, close: number) {
    if (long(this.goal) < PULL && this.far(close) < 0.3) return;
    const [a, b] = [this.under(x - dx, y - dy, close), this.under(x, y, close)];
    this.head(this.goal.map((v, i) => v + a[i] - b[i]) as Vec);
  }

  /** Off to the black hole or the Sun by itself. Returns how close to go */
  glide(id: 'sgr' | 'here') {
    this.goal = id === 'sgr' ? [0, 0, 0] : [...SUN_AT];
    this.slow = true;
    return id === 'sgr' ? Math.log((HOLE_WIDE * Math.min(this.w, this.h)) / (11 * HOLE) / this.unit) : SUN_CLOSE;
  }
  /** The visitor takes over from a glide */
  hold() {
    if (this.slow) this.goal = [...this.at];
    this.slow = false;
  }
  /** Close enough to the Sun that zooming on at it leads to the planets */
  bySun(close: number) {
    return close > SUN_CLOSE - 0.01;
  }
  reset() {
    this.at = [0, 0, 0];
    this.goal = [0, 0, 0];
    this.slow = false;
  }
  tick(dt: number, still: boolean) {
    this.at = still ? [...this.goal] : mix(this.at, this.goal, 1 - Math.exp(-dt / (this.slow ? 250 : 90)));
  }

  /** Where a place in the galaxy is on screen, with the picture at a given size */
  spot(p: Vec, size: number) {
    const s = project(p, { at: this.at, far: this.h / 2 / LENS / size, yaw: this.yaw, pitch: this.pitch }, this.w, this.h);
    return s && { x: s.x, y: s.y + this.midY - this.h / 2 };
  }
}
