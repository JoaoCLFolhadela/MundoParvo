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
export const PAUSE_MS = 250;
/** How far a zoom that ran on from the map may get ahead of the bar */
const LEAD = 0.1;
/** A zoom out that keeps coming rests at the Earth this long before it flies on */
const EARTH_HOLD_MS = 900;
/** How briskly the picture settles at a stop, per millisecond */
const SETTLE = 0.0034;
/** Let go past this much of the way and it goes on to the next stop, otherwise back */
const CARRY_ON = 0.12;
/** The climb eases for this far from each thing met on the way up, to this share of its speed */
export const LINGER_FOR = 0.04;
const LINGER_PACE = 0.3;
/** The fastest a trip to something searched for goes, in stops per millisecond, so the places in between can be seen */
const CRUISE = 0.0018;
/** How fast the same zoom looks closer at a stop: two fingers keep pace with the picture */
const LENS_GAIN = 3.5;

export class Flight {
  /** Where the zoom wants to be, and where the picture is: it eases after the zoom */
  goal = 0;
  t = 0;
  heading: 'out' | 'home' | null = null;
  /** Two fingers are on the screen */
  touching = false;
  /** This zoom ran on from the map: it must keep coming to fill the bar, so the tail of a flick drains away */
  carried = false;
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
  /** The stop to be at as soon as space is drawn, after a refresh */
  private resume: number | null = null;
  /** Where on screen the last zoom in was aimed, or null if it came from a button */
  pointer: { x: number; y: number } | null = null;
  /** The close-up we can go down to is the Earth, with the map under it. Another planet or a moon has no map */
  grounded = true;
  private pushed = 0;
  /** This same zoom out has drawn back from inside the galaxy: it ends at the whole of it, and only the next one goes on */
  private drawnBack = false;
  /** A zoom never runs straight through the Earth: it stops there. After a pause it can go on either way, and
   * one that keeps zooming out goes on by itself after a short hold */
  private low = 0;
  private high = 1;
  /** When the Earth was reached, or 0 away from it */
  private arrived = 0;
  /**
   * The first four stops can be looked at closer before the zoom moves on. `room` says how much closer (the log of
   * how many times bigger) a zoom in may go at a stop, or 0 when it is aimed at something to fly to instead
   */
  room: (stop: number) => number = () => 0;
  private close = 0;
  private lens = 0;
  private closeAt = 0;
  /** Flying in by itself, which takes its time */
  private gliding = false;
  /** On the way to something searched for */
  private cruising = false;
  /** The visitor zooms or presses a zoom button, which ends such a trip */
  onSteer: () => void = () => {};
  /** Fallen into the black hole */
  swallowed = false;
  /** How far we have zoomed on past the oldest light into the dark, 0–1. At 1 comes the ending */
  past = 0;
  eclipsed = false;
  /** This zoom began at rest at the oldest light, so it may go on past it; and it was last heading out */
  private beyond = false;
  private leaving = false;
  /**
   * In our galaxy (stop 3) a zoom goes wherever the fingers are, and never on to the planets by itself: only when
   * `homeward` says it is aimed at the Sun from close by. `onZoom` tells the camera there how the closeness changed
   */
  homeward: () => boolean = () => true;
  /** A zoom in at the Earth that is aimed at something with a view of its own goes there, and says so */
  dive: (x: number, y: number) => boolean = () => false;
  private mayDive = false;
  /** Zooming on at the very closest, with a new zoom: too close for some things, which say so here */
  burn: () => boolean = () => false;
  private mayBurn = false;
  private burnt = 0;
  /** Away in such a view: zooms are its business. And after it, the rest of that same zoom is nobody's */
  private docked = false;
  private muted = false;
  /** Heights on the way up where there is something not yet read: the climb eases past each, never stops */
  linger: number[] = [];
  /** Something met on the way up is being read: the climb waits, though a zoom still moves it */
  reading = false;
  onZoom: (was: number, now: number) => void = () => {};
  onTake: () => void = () => {};
  onSlide: (x: number, y: number, dx: number, dy: number) => void = () => {};

  private get ease() {
    return this.linger.some((at) => this.goal >= at && this.goal < at + LINGER_FOR) ? LINGER_PACE : 1;
  }

  /** How many times bigger than usual the picture is */
  get magnified() {
    return Math.exp(this.lens * Math.max(0, 1 - Math.abs(this.t - 1 - this.closeAt)));
  }

  /** Nothing closer to see at this stop */
  get closest() {
    return this.closeAt === Math.round(this.goal) - 1 && this.close > this.room(this.closeAt) - 0.001;
  }

  /** Resting at the close-up, with nothing closer to see */
  private get atClosest() {
    return !this.heading && this.closeAt === 0 && Math.abs(this.goal - 1) < 0.03 && this.close > this.room(0) - 0.001;
  }

  /** Looks closer (by > 0) or draws back within the stop we rest at. False if there is nothing left that way */
  private look(by: number) {
    if (this.swallowed) return true;
    // All but arrived counts as resting there
    const stop = Math.round(this.goal) - 1;
    if (stop < 0 || stop > 3 || this.heading || Math.abs(this.goal - 1 - stop) > 0.03 || Math.abs(this.goal - this.t) > 0.05) return false;
    if (this.gliding) {
      // The visitor takes over from where we have got to
      this.gliding = false;
      this.close = this.lens;
      this.onTake();
    }
    if (stop === 3 && by > 0 && this.homeward()) return false;
    const here = this.closeAt === stop ? this.close : 0;
    const max = by > 0 ? this.room(stop) : here;
    if (by > 0 ? here > max - 0.001 : here <= 0) return false;
    if (this.closeAt !== stop) this.lens = 0;
    this.closeAt = stop;
    this.close = Math.max(0, Math.min(max, here + by));
    if (stop === 3) this.onZoom(here, this.close);
    this.goal = stop + 1;
    this.aim = null;
    this.pace = 0;
    return true;
  }

  /** Closer by itself, at the galaxy's stop */
  glide(close: number) {
    if (this.heading || this.swallowed || Math.abs(this.goal - 4) > 0.5) return;
    if (this.closeAt !== 3) this.lens = 0;
    this.closeAt = 3;
    this.close = close;
    this.gliding = true;
    this.goal = 4;
    this.aim = null;
    this.pace = 0;
  }

  /** Two fingers moving together */
  slide(x: number, y: number, dx: number, dy: number) {
    if (this.goal === 4 && this.closeAt === 3 && this.close > 0 && !this.gliding && !this.swallowed) this.onSlide(x, y, dx, dy);
  }

  /** At the galaxy or further out, and a zoom in would run past it to the planets */
  private get stopsHere() {
    return this.goal > 3.96 && !this.homeward();
  }

  /** How close we want to be, and are, at the stop we look closer at */
  get closeness() {
    return this.closeAt === 3 ? { goal: this.close, now: this.lens } : { goal: 0, now: 0 };
  }

  resumeAt(stop: number) {
    this.resume = stop;
  }

  get active() {
    return this.resume !== null || this.goal > 0 || this.t > 0 || this.wanted > 0;
  }

  /** Zooming out is positive. */
  push(d: number, x: number, y: number) {
    if (this.failed || this.swallowed || this.eclipsed || this.docked || !d) return;
    this.steer();
    if (performance.now() - this.pushed > PAUSE_MS) {
      this.muted = false;
      // Only a new zoom, from rest: never the one that got us to the Earth
      this.mayDive = !this.heading && Math.abs(this.goal - 1) < 0.03 && Math.abs(this.t - 1) < 0.05;
      this.drawnBack = false;
      this.carried = false;
      this.mayBurn = this.atClosest;
      this.burnt = 0;
      // Never on the zoom that got us there: only a new one, once all but arrived
      this.beyond = this.goal > FAR - 0.02 && this.t > FAR - 0.05;
      if (this.beyond) this.goal = FAR;
    }
    this.pushed = performance.now();
    if (this.muted) return;
    this.pointer = d < 0 ? { x, y } : null;
    if (d < 0 && this.mayDive && this.dive(x, y)) {
      this.mayDive = false;
      this.idle = 0;
      return;
    }
    if (d < 0 && this.mayBurn && (this.burnt -= d) > 0.08 && this.burn()) {
      this.mayBurn = false;
      return;
    }
    if (this.beyond && (d > 0 || this.past > 0)) {
      this.idle = 0;
      this.leaving = d > 0;
      this.past = Math.max(0, Math.min(1, this.past + d * DEEP_GAIN));
      this.eclipsed = this.past === 1;
      return;
    }
    if (this.look(-d * LENS_GAIN) || (this.drawnBack && d > 0 && this.goal === 4)) {
      this.idle = 0;
      this.drawnBack = this.goal === 4 && d > 0;
      return;
    }
    if (this.goal > 1) this.low = 1;
    else if (this.goal < 1) this.high = 1;
    this.idle = 0;
    this.aim = null;
    this.pace = 0;
    this.outwards = d > 0;
    if (this.t < FULL && !this.heading) {
      const most = this.carried ? Math.min(FULL, this.goal + LEAD) : FULL;
      this.wanted = Math.max(0, Math.min(most, this.wanted + d));
      return;
    }
    if (d > 0 && this.goal < 1) d *= this.ease;
    this.goal = Math.max(d < 0 && this.stopsHere ? 4 : this.grounded ? this.low : 1, Math.min(this.high, this.goal + d * (this.goal >= 1 ? DEEP_GAIN : 1)));
    if (d > 0) this.heading = this.goal < 1 ? 'out' : null;
    else if (this.goal < TURN_BACK) this.heading = 'home';
  }

  dock(on: boolean) {
    if (this.docked && !on) {
      this.muted = true;
      this.pushed = performance.now();
    }
    this.docked = on;
  }

  /** From the ending, back to the oldest light, which grows out of the dark again */
  wake() {
    this.eclipsed = this.leaving = this.beyond = false;
  }

  home() {
    this.steer();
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

  /** A button's step: out (1) or in (-1), one stop per press, Earth to the oldest light. In from the Earth is home.
   * Only the close-up of another world has nothing further in: there + looks closer (and at the Sun's, falls in) */
  step(by: 1 | -1) {
    if (this.swallowed) return;
    this.steer();
    this.pointer = null;
    if (by > 0 && this.goal === FAR) {
      this.eclipsed = true;
      this.past = 1;
      return;
    }
    if (by < 0 && !this.grounded && Math.round(this.goal) === 1) {
      // Two presses from the usual view to the closest
      if (this.look(this.room(0) / 2)) return;
      if (this.atClosest && this.burn()) return;
    }
    this.drawBack();
    const to = (this.aim ?? Math.round(this.goal)) + by;
    if (to < 1) {
      if (this.grounded) this.home();
      return;
    }
    this.heading = null;
    this.idle = PAUSE_MS;
    this.aim = Math.min(FAR, to);
  }

  /** Leaving the galaxy from somewhere inside it: the picture draws back on the way */
  private drawBack() {
    if (this.closeAt !== 3 || this.close <= 0) return;
    this.onZoom(this.close, 0);
    this.close = 0;
    this.gliding = false;
  }

  private steer() {
    this.cruising = false;
    this.onSteer();
  }

  /** To something searched for: out or in to its stop at an even pace, from however close we were looking */
  travel(stop: number) {
    this.drawBack();
    this.close = 0;
    this.go(stop);
    this.cruising = true;
    // Turning round starts from rest, without carrying on the old way first
    if ((1 + stop - this.goal) * this.pace < 0) this.pace = 0;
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
      this.cruising = false;
      return;
    }
    // Sets off gently and arrives gently. The last leg shows the most, so it takes its time
    const settle = this.goal > FAR - 1 ? SETTLE * 0.5 : SETTLE;
    this.pace += (left * settle * settle - 2 * settle * this.pace) * dt;
    if (this.cruising) this.pace = Math.max(-CRUISE, Math.min(CRUISE, this.pace));
    this.goal += this.pace * dt;
  }

  /** Back to the map at once: space failed to load, or the graphics were lost. */
  abort() {
    this.failed = true;
    this.resume = null;
    this.goal = this.t = this.wanted = 0;
    this.heading = null;
  }

  tick(dt: number) {
    this.idle += dt;
    if (this.resume !== null) {
      if (!this.ready) return;
      this.goal = this.t = 1 + this.resume;
      this.low = this.resume ? 1 : 0;
      this.high = FAR;
      this.resume = null;
    }
    if (this.goal === 1 && this.t > 0.97 && performance.now() - this.pushed > PAUSE_MS) {
      this.low = 0;
      this.high = FAR;
    }
    if (this.goal === 1 && this.t > 0.97) {
      this.arrived ||= performance.now();
      if (this.outwards && performance.now() - this.arrived > EARTH_HOLD_MS) this.high = FAR;
    } else this.arrived = 0;
    const held = this.t > CLEAR && (this.touching || this.idle < 160);
    if (this.heading === 'out') {
      if (!held && !this.reading && this.goal < 1) this.goal = Math.min(1, this.goal + (dt / OUT_MS) * this.ease);
    } else if (this.heading === 'home') {
      // From another planet the way home first leads out, until the Earth is what lies below (see SpaceView)
      if (!this.grounded) this.goal = Math.min(3, this.goal + dt / 900);
      else if (!held) this.goal = Math.max(0, this.goal - (dt / HOME_MS) * (this.t > 1 ? 3 + 5 * (this.t - 1) : 1));
    } else if (this.goal >= 1 && this.t >= FULL) {
      this.settle(dt);
    } else if (this.t >= FULL) {
      if (this.goal < 1 && !this.touching && !this.reading && this.idle > 300) this.goal = Math.min(1, this.goal + dt / HOME_MS);
    } else {
      // Zoomed all the way: the bar fills to the end even if the fingers have left
      const committed = this.wanted >= FULL;
      if (!committed && !this.touching && this.idle > LET_GO_MS) this.wanted = Math.max(0, this.wanted - dt / DRAIN_MS);
      const step = FILL_PER_MS * dt;
      this.goal += Math.max(-step, Math.min(step, this.wanted - this.goal));
    }

    // Let go on the way into the dark and it carries on, or comes back, as between stops
    if (this.past > 0 && !this.eclipsed && !this.touching && this.idle > 160) {
      const on = this.leaving && this.past > CARRY_ON;
      this.past = Math.max(0, Math.min(1, this.past + (on ? dt : -dt) / 900));
      this.eclipsed = this.past === 1;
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
