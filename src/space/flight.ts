/**
 * The trip from the map to the edge of what can be seen, as one number: 0 is the whole map, 1 is the Earth in space,
 * and each whole number after it is the next place out (see levels.ts), up to FAR. Zooming (pinch or scroll) moves it.
 * Until the bar is full nothing is decided: let go and it drains back. Inside the clouds the trip carries itself.
 * Past them the fingers hold it, folding and unfolding the map; let go and it finishes in the direction it was going,
 * so nobody is left hanging halfway. Past the Earth it settles at the next stop in the same way.
 */
export const FULL = 0.35;
/** Where the clouds are thickest: the map and space swap places behind them here */
export const SWAP = 0.43;
/** As far out as it goes: the oldest light */
export const FAR = 7;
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
/** Past the Earth the same pinch carries further */
const DEEP_GAIN = 1.7;
/** A zoom that has been quiet this long is over */
const PAUSE_MS = 250;
/** How briskly the picture settles at a stop, per millisecond */
const SETTLE = 0.0034;
/** Let go past this much of the way and it goes on to the next stop, otherwise back */
const CARRY_ON = 0.12;
/** How fast the same zoom looks closer at a stop: two fingers keep pace with the picture */
const LENS_GAIN = 3.5;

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
  /** The stop past the Earth it is settling at, and how fast it moves there */
  private aim: number | null = null;
  private pace = 0;
  private outwards = true;
  /** Where on screen the last zoom in was aimed, or null if it came from a button */
  pointer: { x: number; y: number } | null = null;
  /** The close-up we can go down to is the Earth, with the map under it. Another planet or a moon has no map */
  grounded = true;
  private pushed = 0;
  /** A zoom never runs through the Earth: it stops there, and only after a pause can it go on, either way */
  private low = 0;
  private high = 1;
  /**
   * The first three stops can be looked at closer before the zoom moves on. `room` says how much closer (the log of
   * how many times bigger) a zoom in may go at a stop, or 0 when it is aimed at something to fly to instead
   */
  room: (stop: number) => number = () => 0;
  private close = 0;
  private lens = 0;
  private closeAt = 0;
  /** Flying in by itself, which takes its time */
  private gliding = false;
  /** Asked to fly in, so `room` need not be aimed at anything */
  diving = false;
  /** Zoomed on into the black hole until it took us */
  swallowed = false;
  /** When the bottom of the dive was reached, and how far past it the zoom has been pushed since */
  private reached = 0;
  private past = 0;

  /** How many times bigger than usual the picture is */
  get magnified() {
    return Math.exp(this.lens * Math.max(0, 1 - Math.abs(this.t - 1 - this.closeAt)));
  }

  /** Nothing closer to see at this stop */
  get closest() {
    return this.closeAt === Math.round(this.goal) - 1 && this.close > this.room(this.closeAt) - 0.001;
  }

  /** Looks closer (by > 0) or draws back within the stop we rest at. False if there is nothing left that way */
  private look(by: number) {
    if (this.swallowed) return true;
    // At the black hole there is nowhere further in: going on anyway, on purpose, falls in
    if (this.closeAt === 3 && this.close > Math.log(10) && this.close > this.room(3) - 0.001 && by > 0) {
      if (performance.now() - this.reached > 700) this.past += by;
      this.swallowed = this.past > 2.8;
      return true;
    }
    this.past = 0;
    this.gliding = false;
    // All but arrived counts as resting there
    const stop = Math.round(this.goal) - 1;
    if (stop < 0 || stop > 3 || this.heading || Math.abs(this.goal - 1 - stop) > 0.03 || Math.abs(this.goal - this.t) > 0.05) return false;
    const here = this.closeAt === stop ? this.close : 0;
    const max = by > 0 ? this.room(stop) : here;
    if (by > 0 ? here > max - 0.001 : here <= 0) return false;
    if (this.closeAt !== stop) this.lens = 0;
    this.closeAt = stop;
    this.close = Math.max(0, Math.min(max, here + by));
    if (stop === 3 && by > 0 && this.close >= max) this.reached = performance.now();
    this.goal = stop + 1;
    this.aim = null;
    this.pace = 0;
    return true;
  }

  /** All the way into what there is to see at the stop we rest at */
  dive() {
    this.diving = true;
    if (this.look(1e-6)) {
      this.close = this.room(this.closeAt);
      this.gliding = true;
      // Not there until the glide is over
      this.reached = performance.now() + 2500;
    }
    this.diving = false;
  }

  get active() {
    return this.goal > 0 || this.t > 0 || this.wanted > 0;
  }

  /** Zooming out is positive. */
  push(d: number, x: number, y: number) {
    if (this.failed || this.swallowed || !d) return;
    this.pushed = performance.now();
    this.pointer = d < 0 ? { x, y } : null;
    // The galaxy has much further to go, so each pinch carries twice as far there
    if (this.look(-d * LENS_GAIN * (Math.round(this.goal) === 4 ? 2 : 1))) {
      this.idle = 0;
      return;
    }
    if (this.goal > 1) this.low = 1;
    else if (this.goal < 1) this.high = 1;
    this.idle = 0;
    this.aim = null;
    this.pace = 0;
    this.outwards = d > 0;
    if (this.t < FULL && !this.heading) {
      this.wanted = Math.max(0, Math.min(FULL, this.wanted + d));
      return;
    }
    this.goal = Math.max(this.grounded ? this.low : 1, Math.min(this.high, this.goal + d * (this.goal >= 1 ? DEEP_GAIN : 1)));
    if (d > 0) this.heading = this.goal < 1 ? 'out' : null;
    else if (this.goal < TURN_BACK) this.heading = 'home';
  }

  home() {
    this.aim = null;
    this.close = 0;
    this.heading = 'home';
  }

  /** Straight to a stop, however far (0 is the close-up) */
  go(stop: number) {
    this.pointer = null;
    this.heading = null;
    this.idle = PAUSE_MS;
    this.aim = 1 + stop;
  }

  /** A button's step: out (1) or in (-1), through the closer views of a stop first. In from the Earth is home. */
  step(by: 1 | -1) {
    this.pointer = null;
    // Two presses from the usual view to the closest
    const stop = Math.max(0, Math.min(3, Math.round(this.goal) - 1));
    if (this.look((-by * this.room(stop)) / 2)) return;
    const to = (this.aim ?? Math.round(this.goal)) + by;
    if (to < 1) {
      if (this.grounded) this.home();
      return;
    }
    this.heading = null;
    this.idle = PAUSE_MS;
    this.aim = Math.min(FAR, to);
  }

  private settle(dt: number) {
    if (this.aim === null) {
      if (this.touching || this.idle < 160 || Number.isInteger(this.goal)) return;
      const from = Math.floor(this.goal);
      const way = this.goal - from;
      this.aim = from + ((this.outwards ? way > CARRY_ON : way > 1 - CARRY_ON) ? 1 : 0);
    }
    const left = this.aim - this.goal;
    if (this.still || (Math.abs(left) < 0.001 && Math.abs(this.pace) < 0.00002)) {
      this.goal = this.aim;
      if (this.still) this.t = this.goal;
      this.aim = null;
      this.pace = 0;
      return;
    }
    // Sets off gently and arrives gently. The last leg shows the most, so it takes its time
    const settle = this.goal > FAR - 1 ? SETTLE * 0.5 : SETTLE;
    this.pace += (left * settle * settle - 2 * settle * this.pace) * dt;
    this.goal += this.pace * dt;
  }

  /** Back to the map at once: space failed to load, or the graphics were lost. */
  abort() {
    this.failed = true;
    this.goal = this.t = this.wanted = 0;
    this.heading = null;
  }

  tick(dt: number) {
    this.idle += dt;
    if (this.goal === 1 && this.t > 0.97 && performance.now() - this.pushed > PAUSE_MS) {
      this.low = 0;
      this.high = FAR;
    }
    const held = this.t > CLEAR && (this.touching || this.idle < 160);
    if (this.heading === 'out') {
      if (!held && this.goal < 1) this.goal = Math.min(1, this.goal + dt / OUT_MS);
    } else if (this.heading === 'home') {
      // From another planet the way home first leads out, until the Earth is what lies below (see SpaceView)
      if (!this.grounded) this.goal = Math.min(3, this.goal + dt / 900);
      else if (!held) this.goal = Math.max(0, this.goal - (dt / HOME_MS) * (this.t > 1 ? 3 + 5 * (this.t - 1) : 1));
    } else if (this.goal >= 1 && this.t >= FULL) {
      this.settle(dt);
    } else if (this.t >= FULL) {
      if (this.goal < 1 && !this.touching && this.idle > 300) this.goal = Math.min(1, this.goal + dt / HOME_MS);
    } else {
      // Zoomed all the way: the bar fills to the end even if the fingers have left
      const committed = this.wanted >= FULL;
      if (!committed && !this.touching && this.idle > LET_GO_MS) this.wanted = Math.max(0, this.wanted - dt / DRAIN_MS);
      const step = FILL_PER_MS * dt;
      this.goal += Math.max(-step, Math.min(step, this.wanted - this.goal));
    }

    this.lens += (this.close - this.lens) * (this.still ? 1 : 1 - Math.exp(-dt / (this.gliding ? 800 : 90)));
    if (Math.abs(this.t - 1 - this.closeAt) >= 1) this.close = this.lens = 0;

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
