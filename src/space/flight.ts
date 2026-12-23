/**
 * The trip between the map and space, as one number: 0 is the whole map, 1 is the Earth in space, and
 * up to FAR the Earth keeps shrinking. Zooming (pinch or scroll) moves it.
 * Until the bar is full nothing is decided: let go and it drains back. Inside the clouds the trip carries itself.
 * Past them the fingers hold it, folding and unfolding the map; let go and it finishes in the direction it was going,
 * so nobody is left hanging halfway.
 */
export const FULL = 0.35;
/** Where the clouds are thickest: the map and space swap places behind them here */
export const SWAP = 0.43;
/** As far out as this level goes */
export const FAR = 1.5;
/** Out of the clouds: from here on the fingers are in charge */
const CLEAR = 0.52;
/** Zooming in from space below this heads home */
const TURN_BACK = 0.86;

const LET_GO_MS = 1000;
const DRAIN_MS = 5000;
const OUT_MS = 6500;
const HOME_MS = 4200;
/** The bar can't fill faster than this, so one flick of a trackpad never throws anyone into space */
const FILL_PER_MS = FULL / 1100;

export class Flight {
  /** Where the zoom wants to be, and where the picture is: it eases after the zoom */
  goal = 0;
  t = 0;
  heading: 'out' | 'home' | null = null;
  /** Two fingers are on the screen */
  touching = false;
  /** Space is loaded and drawn once: until then the bar waits just short of full */
  ready = false;
  /** 0–1, how much of space has loaded */
  loaded = 0;
  /** Space could not be shown: the zoom is ignored from here on */
  failed = false;
  readonly still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  private idle = 0;
  private wanted = 0;

  get active() {
    return this.goal > 0 || this.t > 0 || this.wanted > 0;
  }

  /** Zooming out is positive. */
  push(d: number) {
    if (this.failed) return;
    this.idle = 0;
    if (this.t < FULL && !this.heading) {
      this.wanted = Math.max(0, Math.min(FULL, this.wanted + d));
      return;
    }
    this.goal = Math.max(0, Math.min(FAR, this.goal + d));
    if (d > 0) this.heading = this.goal < 1 ? 'out' : null;
    else if (this.goal < TURN_BACK) this.heading = 'home';
  }

  home() {
    this.heading = 'home';
  }

  /** Back to the map at once: space failed to load, or the graphics were lost. */
  abort() {
    this.failed = true;
    this.goal = this.t = this.wanted = 0;
    this.heading = null;
  }

  tick(dt: number) {
    this.idle += dt;
    const held = this.t > CLEAR && (this.touching || this.idle < 160);
    if (this.heading === 'out') {
      if (!held && this.goal < 1) this.goal = Math.min(1, this.goal + dt / OUT_MS);
    } else if (this.heading === 'home') {
      if (!held) this.goal = Math.max(0, this.goal - (dt / HOME_MS) * (this.t > 1 ? 2 : 1));
    }
    else if (this.t >= FULL) {
      if (this.goal < 1 && !this.touching && this.idle > 300) this.goal = Math.min(1, this.goal + dt / HOME_MS);
    } else {
      // Zoomed all the way: the bar fills to the end even if the fingers have left
      const committed = this.wanted >= FULL;
      if (!committed && !this.touching && this.idle > LET_GO_MS) this.wanted = Math.max(0, this.wanted - dt / DRAIN_MS);
      const step = FILL_PER_MS * dt;
      this.goal += Math.max(-step, Math.min(step, this.wanted - this.goal));
    }

    if (this.still && this.heading) this.goal = this.t = this.heading === 'out' ? 1 : 0;
    this.t += (this.goal - this.t) * (1 - Math.exp(-dt / 90));
    if (Math.abs(this.goal - this.t) < 0.0006) this.t = this.goal;

    if (!this.heading && this.t <= FULL && this.t > FULL - 0.004 && this.ready) {
      this.goal = this.t = FULL;
      this.heading = 'out';
    }
    if (!this.ready) this.t = Math.min(this.t, FULL - 0.002);
    if (this.t >= 1 && this.heading === 'out') this.heading = null;
    if (this.t === 0 && this.goal === 0 && this.heading === 'home') {
      this.heading = null;
      this.wanted = 0;
    }
  }

  /** How full the bar is: never ahead of what has really loaded */
  get bar() {
    return Math.min(this.t / (FULL - 0.004), this.ready ? 1 : 0.15 + this.loaded * 0.8);
  }
}
