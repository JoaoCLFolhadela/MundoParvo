/*
 * The music of the two films: the fall of Icarus and the ending past the oldest light. It is our own, made here out of
 * tones and noise (no recording, so nothing to license), worked out once into a buffer and played from whatever second
 * the picture has reached: a tap that skips the picture skips the sound, and a browser that only lets sound start after
 * a press joins in on time.
 */
import { onSound, soundWanted } from '../sound';

const RATE = 44100;
/** Seconds of black before the ending's clock starts (SILENCE in Eclipse.tsx) */
const BEFORE = 1.6;

type Film = 'icarus' | 'ending';

/** What a film is scored with. Times are the picture's own seconds */
function orchestra(ctx: OfflineAudioContext, shift: number) {
  let seed = 7;
  const luck = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const noise = ctx.createBuffer(1, RATE * 3, RATE);
  const raw = noise.getChannelData(0);
  for (let i = 0; i < raw.length; i++) raw[i] = luck() * 2 - 1;

  const master = new GainNode(ctx, { gain: 0.72 });
  master.connect(new DynamicsCompressorNode(ctx, { threshold: -14, ratio: 4, attack: 0.008, release: 0.3 })).connect(ctx.destination);
  // A great empty hall
  const room = ctx.createBuffer(2, RATE * 4, RATE);
  for (let c = 0; c < 2; c++) {
    const d = room.getChannelData(c);
    for (let i = 0; i < d.length; i++) d[i] = (luck() * 2 - 1) * (1 - i / d.length) ** 3.2;
  }
  const hall = new ConvolverNode(ctx, { buffer: room });
  hall.connect(new GainNode(ctx, { gain: 0.45 })).connect(master);

  /** A voice that follows [second, loudness] points, partly into the hall */
  const voice = (points: [number, number][], echo = 0.4, pan = 0) => {
    const g = new GainNode(ctx, { gain: 0 });
    g.gain.setValueAtTime(0, 0);
    for (const [t, v] of points) g.gain.linearRampToValueAtTime(v, Math.max(0, t + shift));
    const out = pan ? g.connect(new StereoPannerNode(ctx, { pan })) : g;
    out.connect(master);
    out.connect(new GainNode(ctx, { gain: echo })).connect(hall);
    return g;
  };
  /** Ramps through [second, value] points */
  const glide = (param: AudioParam, points: [number, number][]) => {
    param.setValueAtTime(points[0][1], Math.max(0, points[0][0] + shift));
    for (const [t, v] of points.slice(1)) param.exponentialRampToValueAtTime(v, t + shift);
  };
  const tone = (type: OscillatorType, pitch: number, from: number, to: number, into: AudioNode, detune = 0) => {
    const o = new OscillatorNode(ctx, { type, frequency: pitch, detune });
    o.connect(into);
    o.start(Math.max(0, from + shift));
    o.stop(to + shift);
    return o;
  };
  /** Noise through a filter: wind, wings, fire */
  const air = (type: BiquadFilterType, cut: [number, number][], from: number, to: number, into: AudioNode, Q = 0.8) => {
    const f = new BiquadFilterNode(ctx, { type, Q });
    glide(f.frequency, cut);
    const s = new AudioBufferSourceNode(ctx, { buffer: noise, loop: true });
    s.connect(f).connect(into);
    s.start(Math.max(0, from + shift), luck() * 2);
    s.stop(to + shift);
  };
  /** Held strings and voices: each note twice, a little out of tune, behind a soft filter */
  const chord = (notes: number[], points: [number, number][], cut: [number, number][], type: OscillatorType = 'sawtooth') => {
    const from = points[0][0];
    const to = points[points.length - 1][0];
    const f = new BiquadFilterNode(ctx, { type: 'lowpass', Q: 0.3 });
    glide(f.frequency, cut);
    f.connect(voice(points.map(([t, v]) => [t, v / notes.length]), 0.7));
    for (const n of notes) for (const d of [-7, 8]) tone(type, n, from, to, f, d + (luck() - 0.5) * 4);
  };
  /** A small bell */
  const bell = (t: number, pitch: number, loud: number, pan = 0, long = 2.2) => {
    for (const [k, v] of [[1, 1], [2.76, 0.25], [5.4, 0.08]]) {
      const g = voice([[t, 0], [t + 0.008, loud * v]], 0.9, pan);
      g.gain.setTargetAtTime(0, t + 0.008 + shift, long / 4 / k);
      tone('sine', pitch * k, t, t + long, g);
    }
  };
  /** A great low blow */
  const boom = (t: number, loud: number) => {
    const g = voice([[t, 0], [t + 0.015, loud]], 0.5);
    g.gain.setTargetAtTime(0, t + 0.05 + shift, 0.5);
    glide(tone('sine', 90, t, t + 2.6, g).frequency, [[t, 110], [t + 0.5, 42], [t + 2.5, 30]]);
    const thud = voice([[t, 0], [t + 0.01, loud * 0.5], [t + 0.4, 0]], 0.8);
    air('lowpass', [[t, 700], [t + 0.4, 90]], t, t + 0.5, thud);
  };
  return { luck, voice, glide, tone, air, chord, bell, boom };
}

/** The wing blots out the light, he climbs, burns, falls, and the Sun breaks out (the seconds are icarusScene.ts's) */
function icarus({ luck, voice, glide, tone, air, chord, bell, boom }: ReturnType<typeof orchestra>) {
  // The wing that sweeps over us
  air('bandpass', [[0, 120], [0.45, 900], [1.2, 110]], 0, 1.3, voice([[0, 0], [0.45, 0.9], [1.25, 0]]), 1.1);
  // His strokes, strong at first and slowing into a glide, as in `stroke`
  for (let t = 0, turn = 0; t < 4.6; t += 0.01) {
    const cycles = 3.1 * (1 - Math.exp(-t / 1.7)) + 0.16 * t;
    if (cycles < turn + 0.5) continue;
    turn++;
    const loud = 0.55 * Math.max(0.2, 1 - t / 4.6);
    air('lowpass', [[t, 180], [t + 0.12, 620], [t + 0.4, 130]], t, t + 0.45, voice([[t, 0], [t + 0.12, loud], [t + 0.42, 0]], 0.6, turn % 2 ? -0.2 : 0.2));
  }
  // The dark under it all
  const deep = voice([[0.5, 0], [2.5, 0.2], [7, 0.22], [9.3, 0.08], [9.6, 0]]);
  tone('sine', 73.4, 0.5, 9.7, deep);
  tone('triangle', 110, 0.5, 9.7, deep, 3);
  // Voices: hope while he climbs, turning as the wax gives way
  chord([146.8, 174.6, 220, 293.7], [[1, 0], [3, 0.34], [4.4, 0.42], [5.2, 0]], [[1, 400], [4.4, 1500], [5.2, 1200]]);
  chord([116.5, 174.6, 233.1, 293.7], [[4.4, 0], [5.3, 0.45], [6.6, 0.3], [8.2, 0]], [[4.4, 900], [5.6, 1900], [8.2, 500]]);
  // The wings catch
  air('highpass', [[4.3, 2500], [6, 4200], [8.4, 3000]], 4.3, 8.5, voice([[4.3, 0], [5.6, 0.06], [6.8, 0.07], [8.4, 0]]));
  for (let i = 0; i < 260; i++) {
    const t = 4.35 + 3.6 * Math.sin((luck() * Math.PI) / 2) ** 1.3;
    const loud = (0.05 + 0.3 * luck() ** 3) * (t < 6.8 ? 1 : (8 - t) / 1.2);
    air('bandpass', [[t, 900 + 3800 * luck()]], t, t + 0.04, voice([[t, 0], [t + 0.002, loud], [t + 0.012 + 0.02 * luck(), 0]], 0.3, luck() * 1.2 - 0.6), 2);
  }
  // The fall
  const down = voice([[7.3, 0], [8.4, 0.2], [9.5, 0.05], [9.65, 0]], 0.8);
  for (const [k, type] of [[1, 'sine'], [1.5, 'sine'], [0.5, 'triangle']] as const) glide(tone(type, 440, 7.3, 9.7, down).frequency, [[7.3, 440 * k], [8, 415 * k], [9.6, 92 * k]]);
  air('bandpass', [[7.7, 250], [9.3, 2600], [9.55, 600]], 7.7, 9.65, voice([[7.7, 0], [9.1, 0.5], [9.55, 0]]), 1.4);
  // A held breath, and the Sun breaks out from behind him
  boom(9.82, 0.75);
  chord([146.8, 220, 293.7, 370, 440], [[9.7, 0], [10.4, 0.6], [11, 0.4], [13.4, 0]], [[9.7, 600], [10.4, 5000], [13.4, 700]]);
  air('highpass', [[9.7, 1200], [10.5, 5000]], 9.7, 12, voice([[9.7, 0], [10.5, 0.16], [11.9, 0]], 0.8));
  [1174.7, 1480, 1760, 2349].forEach((p, i) => bell(10.05 + i * 0.11, p, 0.07, i % 2 ? 0.5 : -0.5));
}

/** Black, the cities coming on, the Sun rounding the Earth and the name (the seconds are Eclipse.tsx's) */
function ending({ luck, voice, tone, air, chord, bell, boom }: ReturnType<typeof orchestra>) {
  const deep = voice([[-1, 0], [1.5, 0.16], [5.3, 0.24], [7.5, 0.14], [12.5, 0]]);
  tone('sine', 73.4, -1, 12.6, deep);
  tone('sine', 110.2, -1, 12.6, deep);
  // A light for every city, ever more of them
  const notes = [587.3, 659.3, 740, 880, 987.8, 1174.7, 1318.5, 1480];
  for (let i = 0; i < 26; i++) bell(0.3 + 2.7 * (i / 26) ** 0.62, notes[Math.floor(luck() * notes.length)], 0.028 + 0.03 * luck(), (luck() * 2 - 1) * Math.min(1, i / 16), 1.6);
  // The Sun comes round
  chord([110, 164.8, 220, 293.7, 329.6], [[1.4, 0], [4, 0.3], [5.25, 0.55], [5.6, 0]], [[1.4, 250], [5.3, 2800], [5.6, 2000]]);
  air('bandpass', [[2.4, 200], [5.3, 3200]], 2.4, 5.45, voice([[2.4, 0], [5.3, 0.22], [5.45, 0]], 0.8), 0.9);
  // And the name
  boom(5.35, 0.7);
  chord([146.8, 220, 293.7, 370, 440], [[5.3, 0], [5.45, 0.62], [7.4, 0.42], [12.8, 0]], [[5.3, 3800], [7, 2200], [12.8, 500]]);
  chord([587.3, 740, 880], [[5.3, 0], [6.4, 0.14], [11.5, 0]], [[5.3, 4000], [11.5, 1500]], 'triangle');
  [1174.7, 1480, 1760, 2349].forEach((p, i) => bell(5.36 + i * 0.09, p, 0.085, i % 2 ? 0.4 : -0.4, 3));
  // One for the last words
  bell(6.4, 880, 0.07, -0.15, 3.5);
  bell(7.5, 1174.7, 0.06, 0.15, 3.5);
}

const SCORES = {
  icarus: { play: icarus, from: 0, long: 14 },
  ending: { play: ending, from: -BEFORE, long: 14.5 },
};
const made = new Map<Film, Promise<AudioBuffer>>();

export function compose(film: Film) {
  let buffer = made.get(film);
  if (!buffer && typeof OfflineAudioContext !== 'undefined') {
    const { play, from, long } = SCORES[film];
    const ctx = new OfflineAudioContext(2, RATE * long, RATE);
    play(orchestra(ctx, -from));
    buffer = ctx.startRendering();
    made.set(film, buffer);
  }
  return buffer;
}

let audio: AudioContext | null = null;
const listening = new Set<() => void>();

/** Browsers let sound start only from a press: any one made out here will do */
function unlock() {
  if (!soundWanted() || typeof AudioContext === 'undefined') return;
  if (!audio) {
    audio = new AudioContext();
    audio.addEventListener('statechange', () => listening.forEach((f) => f()));
  }
  if (audio.state !== 'running') void audio.resume().catch(() => {});
}
if (typeof window !== 'undefined') for (const press of ['pointerup', 'touchend', 'keydown']) window.addEventListener(press, unlock, true);

/** Starts a film's music at the picture's second `at`, and keeps to the picture's clock */
export function play(film: Film, at: number) {
  let zero = performance.now() - at * 1000;
  let now: { source: AudioBufferSourceNode; gain: GainNode } | null = null;
  let buffer: AudioBuffer | null = null;
  let done = false;

  const hush = (fade: number) => {
    if (!now || !audio) return;
    now.gain.gain.setTargetAtTime(0, audio.currentTime, fade / 3);
    now.source.stop(audio.currentTime + fade);
    now = null;
  };
  const sync = () => {
    if (done) return;
    if (!soundWanted() || document.hidden) return hush(0.15);
    unlock();
    if (now || !buffer || audio?.state !== 'running') return;
    const from = Math.max(0, (performance.now() - zero) / 1000 - SCORES[film].from);
    if (from >= buffer.duration) return;
    const source = new AudioBufferSourceNode(audio, { buffer });
    const gain = new GainNode(audio, { gain: 0 });
    gain.gain.setTargetAtTime(1, audio.currentTime, 0.03);
    source.connect(gain).connect(audio.destination);
    source.start(0, from);
    now = { source, gain };
  };
  compose(film)?.then((b) => { buffer = b; sync(); }, () => {});
  const unheard = onSound(sync);
  listening.add(sync);
  document.addEventListener('visibilitychange', sync);
  sync();
  return {
    /** The picture jumped */
    seek(to: number) {
      zero = performance.now() - to * 1000;
      hush(0.12);
      sync();
    },
    stop(fade = 0.5) {
      done = true;
      hush(fade);
      unheard();
      listening.delete(sync);
      document.removeEventListener('visibilitychange', sync);
    },
  };
}
