import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Sapientia } from '../components/Sapientia';
import { WORDS } from './eclipseWords';
import { setSound, soundWanted } from '../sound';
import { compose, play } from './score';

/*
 * The ending, for whoever zooms out past the oldest light: black, a silence, then the Eclipse. The Sun passes behind
 * the Earth, the cities come on from Europe outwards and the name appears. It plays in full every time, and a tap
 * skips it. Zooming in on the Earth goes home; zooming in anywhere else, or closing, leads back to the oldest light.
 */
/** The stage it is drawn on; the Earth is in the middle of it, with this radius */
const W = 1920;
const H = 1080;
const R = 215;
/** Where the Sun comes to rest, in degrees */
const REST = -42;
/** Black before anything shows, and when everything has arrived, in seconds */
const SILENCE = 1.6;
const DONE = 5.6;
/** How much of the stage must be in sight: the name is a little wider to the right of the Earth */
const fitOf = (w: number, h: number) => Math.min(w / 1760, h / 760, 1.3);

const src = (name: string) => `${import.meta.env.BASE_URL}space/eclipse/${name}.webp`;

/** Fetches the pictures on the way there, so that the ending never starts half drawn */
export function preload() {
  for (const name of ['stars', 'ring', 'earth', 'lights', 'flare']) new Image().src = src(name);
  compose('ending')?.catch(() => {});
}

interface Props {
  /** Sapientia just earned by getting here, or 0 */
  bonus: number;
  /** Back to the oldest light */
  onBack: () => void;
  /** Into the Earth, and home */
  onHome: () => void;
}

export default function Eclipse({ bonus, onBack, onHome }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);
  const [sound, setOn] = useState(soundWanted);
  const acts = useRef({ back: () => {}, tap: (_onEarth: boolean) => {} });
  const out = useRef({ onBack, onHome });
  useEffect(() => {
    out.current = { onBack, onHome };
  });

  useEffect(() => {
    const box = root.current!;
    const parts = Object.fromEntries([...box.querySelectorAll<HTMLElement>('[data-part]')].map((n) => [n.dataset.part!, n]));
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const opened = performance.now();
    let start = opened + SILENCE * 1000;

    let fit = 1;
    const resize = () => {
      fit = fitOf(box.clientWidth, box.clientHeight);
      // The words go under the Earth, wherever it lands
      box.style.setProperty('--under', `${R * fit}px`);
    };
    const music = play('ending', calm ? DONE - 0.3 : -SILENCE);
    const sizes = new ResizeObserver(resize);
    sizes.observe(box);
    resize();

    /** How far a zoom in has got, 0–1, and what it is aimed at */
    let near = 0;
    let onEarth = false;
    let pushed = 0;
    /** On the way out, and since when */
    let leaving: { home: boolean; since: number } | null = null;
    let sun = REST;
    let aim: number | null = null;
    let finished = false;

    const earthAt = (x: number, y: number) => Math.hypot(x - box.clientWidth / 2, y - box.clientHeight / 2) < Math.max(70, R * fit * 1.6);
    const leave = (home: boolean) => {
      if (leaving) return;
      leaving = { home, since: performance.now() };
      music.stop(home ? 1.2 : 0.6);
    };
    const zoom = (by: number, x: number, y: number) => {
      // The fingers that brought us here may still be moving
      if (leaving || performance.now() - opened < 900) return;
      if (near <= 0 && by > 0) onEarth = earthAt(x, y);
      near = Math.max(0, Math.min(1, near + by));
      pushed = performance.now();
      if (near === 1) leave(onEarth);
    };
    acts.current = {
      back: () => leave(false),
      tap: (earth) => {
        const t = (performance.now() - start) / 1000;
        if (t < DONE) {
          start = performance.now() - DONE * 1000;
          music.seek(DONE - 0.3);
        }
        // The Earth plays it again
        else if (earth && !calm) {
          start = performance.now();
          music.seek(0);
        }
      },
    };

    let raf = 0;
    let last = opened;
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(50, now - last);
      last = now;
      const t = calm ? DONE + 1 : (now - start) / 1000;
      const ramp = (a: number, b: number) => { const x = Math.min(1, Math.max(0, (t - a) / (b - a))); return x * x * (3 - 2 * x); };
      const cities = ramp(0.3, 2.8);
      const run = ramp(2.4, 5.4);
      const words = ramp(3, DONE);
      const flash = calm ? 0 : Math.exp(-(((t - 5.35) / 0.3) ** 2)) * 0.55;
      const blaze = ramp(2.4, 3.1) * (1 + flash) * (1 + (calm ? 0 : 0.025 * Math.sin(t * 2.1)));
      if (run < 1) sun = REST - 230 * (1 - run);
      else {
        const goal = calm ? REST : aim ?? REST + Math.sin((t - 5.4) * 0.35) * 14;
        sun += (((goal - sun + 540) % 360) - 180) * (calm ? 1 : aim === null ? 0.02 : 0.09);
      }
      if (t >= DONE && !finished) setDone((finished = true));
      else if (t < DONE && finished) setDone((finished = false));

      const lights = parts.lights.style;
      lights.maskImage = lights.webkitMaskImage = cities < 1 ? `radial-gradient(circle at 42.5% 49.5%, #000 ${cities * 46 - 6}%, transparent ${cities * 46}%)` : 'none';
      parts.earth.style.opacity = String((0.35 + 0.65 * run) * ramp(-0.5, 0.9));
      parts.lights.style.opacity = String(cities);
      parts.ring.style.opacity = String(run);
      parts.flare.style.opacity = String(Math.min(1, blaze));
      parts.flare.style.transform = `rotate(${sun}deg)`;
      const a = (sun * Math.PI) / 180;
      parts.sun.setAttribute('cx', String(W / 2 + R * Math.cos(a)));
      parts.sun.setAttribute('cy', String(H / 2 + R * Math.sin(a)));
      parts.sun.setAttribute('r', String(120 + 880 * words + 260 * Math.max(0, blaze - 1)));
      parts.words.style.opacity = String(words);
      parts.stars.style.opacity = String(ramp(-0.5, 0.9));

      if (!leaving && near > 0 && now - pushed > 350) near = Math.max(0, near - dt / 600);
      const gone = leaving ? Math.min(1, (now - leaving.since) / (leaving.home ? 900 : 450)) : 0;
      const into = leaving ? leaving.home : onEarth;
      // Going home the Earth fills the screen; going back, the whole ending lets the oldest light show through
      const closer = into ? (1 + 0.6 * near) * (1 + 5 * gone * gone) : 1;
      parts.stage.style.transform = `scale(${fit * closer})`;
      box.style.opacity = String(Math.min((now - opened) / 600, 1, into ? 1 : 1 - 0.4 * near) * (leaving && !leaving.home ? 1 - gone : 1));
      parts.dark.style.opacity = String(leaving?.home ? gone : 0);
      if (gone === 1) {
        cancelAnimationFrame(raf);
        if (leaving!.home) out.current.onHome();
        else out.current.onBack();
      }
    };
    raf = requestAnimationFrame(frame);

    const wheel = (e: WheelEvent) => {
      e.preventDefault();
      const px = e.deltaMode ? e.deltaY * 30 : e.deltaY;
      // A pinch on a trackpad arrives in small steps
      zoom(-(e.ctrlKey ? px * 0.015 : Math.max(-80, Math.min(80, px)) / 230), e.clientX, e.clientY);
    };
    let gap = 0;
    const spread = (e: TouchEvent) => Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY) || 1;
    const touch = (e: TouchEvent) => {
      if (e.touches.length !== 2) { gap = 0; return; }
      const now = spread(e);
      if (gap) zoom(Math.log(now / gap) * 1.6, (e.touches[0].clientX + e.touches[1].clientX) / 2, (e.touches[0].clientY + e.touches[1].clientY) / 2);
      gap = now;
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') aim = (Math.atan2(e.clientY - box.clientHeight / 2, e.clientX - box.clientWidth / 2) * 180) / Math.PI;
    };
    const key = (e: KeyboardEvent) => {
      // Nothing underneath hears the keyboard while this is up
      e.stopPropagation();
      if (e.key === 'Escape') leave(false);
      else if (e.key === '+' || e.key === '=') { onEarth = true; leave(true); }
    };
    box.addEventListener('wheel', wheel, { passive: false });
    box.addEventListener('touchstart', touch);
    box.addEventListener('touchmove', touch);
    box.addEventListener('touchend', touch);
    box.addEventListener('pointermove', move);
    window.addEventListener('keydown', key, true);
    box.focus();
    return () => {
      cancelAnimationFrame(raf);
      music.stop();
      sizes.disconnect();
      box.removeEventListener('wheel', wheel);
      box.removeEventListener('touchstart', touch);
      box.removeEventListener('touchmove', touch);
      box.removeEventListener('touchend', touch);
      box.removeEventListener('pointermove', move);
      window.removeEventListener('keydown', key, true);
    };
  }, []);

  const tap = (e: React.MouseEvent) => {
    const box = root.current!;
    acts.current.tap(Math.hypot(e.clientX - box.clientWidth / 2, e.clientY - box.clientHeight / 2) < R * fitOf(box.clientWidth, box.clientHeight));
  };

  return createPortal(
    <div ref={root} className="eclipse" role="dialog" aria-modal="true" aria-label="Mundo Parvo" tabIndex={-1} onClick={tap}>
      <div data-part="stars" className="eclipse-stars" style={{ backgroundImage: `url(${src('stars')})` }} />
      <div data-part="stage" className="eclipse-stage">
        <img data-part="ring" src={src('ring')} alt="" />
        <img data-part="earth" src={src('earth')} alt="" />
        <img data-part="lights" src={src('lights')} alt="" />
        <svg data-part="words" width={W} height={H} viewBox={`0 0 ${W} ${H}`} aria-hidden>
          <defs>
            <radialGradient id="eclipse-lit" data-part="sun" gradientUnits="userSpaceOnUse" cx="1120" cy="396" r="1000">
              <stop offset="0" stopColor="#fffaf0" />
              <stop offset=".22" stopColor="#fae6bf" />
              <stop offset=".55" stopColor="#d0a062" />
              <stop offset="1" stopColor="#80592f" />
            </radialGradient>
            <clipPath id="eclipse-name">
              {WORDS.map((w) => <path key={w.x} transform={`translate(${w.x} ${w.y})`} d={w.d} />)}
            </clipPath>
          </defs>
          <rect width={W} height={H} fill="url(#eclipse-lit)" clipPath="url(#eclipse-name)" />
        </svg>
        <img data-part="flare" src={src('flare')} alt="" />
      </div>
      <div data-part="dark" className="eclipse-dark" />
      {done && (
        <div className="eclipse-after">
          <p className="eclipse-edge">
            You have reached the edge of space and time.
            <span>Now look closer: there is a whole world still to discover.</span>
          </p>
          <p className="eclipse-hint">
            {bonus > 0 && <b>+{bonus} <Sapientia /></b>}
            Zoom into the Earth to go home
          </p>
        </div>
      )}
      <button
        type="button"
        className="eclipse-sound"
        aria-label="Sound"
        aria-pressed={sound}
        title={sound ? 'Sound off' : 'Sound on'}
        onClick={(e) => { e.stopPropagation(); setSound(!sound); setOn(!sound); }}
      >
        <svg viewBox="0 0 16 16" aria-hidden><path d="M2 6v4h2.5L8 13V3L4.5 6z" />{sound ? <path d="M10.5 5.5a3.5 3.5 0 0 1 0 5M12.5 3.5a6.3 6.3 0 0 1 0 9" /> : <path d="m11 6 4 4m0-4-4 4" />}</svg>
      </button>
      <button type="button" className="eclipse-close" aria-label="Back to the oldest light" onClick={(e) => { e.stopPropagation(); acts.current.back(); }}>×</button>
    </div>,
    document.body,
  );
}
