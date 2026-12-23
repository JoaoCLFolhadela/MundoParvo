import { useEffect, useRef, useState, type RefObject } from 'react';
import { makeClouds, ramp, seeded } from './clouds';
import { DEBRIS, FAMOUS, STARLINK } from './craft';
import { FAR, FULL, SWAP, type Flight } from './flight';
import { makeGlobe } from './globe';
import { drawStars, makeOrbits } from './orbits';
import './space.css';

export interface SpaceViewProps {
  flight: Flight;
  /** The map's drawing, to lay the flat Earth exactly over it */
  mapRef: RefObject<SVGGElement | null>;
  /** The longitude in the middle of the flat map */
  mapCentre: number;
  onAway: (away: boolean) => void;
  onHome: () => void;
}

/** From here on the craft and buttons are up */
const THERE = 0.94;
const DEG = Math.PI / 180;
const HOME_TILT = 20 * DEG;
const STARLINK_COLOUR = '#7db4ff';
const DEBRIS_COLOUR = '#a3a9b8';
const smooth = (t: number) => t * t * (3 - 2 * t);

/** The day sky at the top of the clouds, darkening into space */
function skyAt(dark: number) {
  const mix = (a: number, b: number) => Math.round(a + (b - a) * dark);
  return `rgb(${mix(79, 4)},${mix(147, 6)},${mix(220, 13)})`;
}

export default function SpaceView({ flight, mapRef, mapCentre, onAway, onHome }: SpaceViewProps) {
  const root = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const labels = useRef<(HTMLButtonElement | null)[]>([]);
  const [arrived, setArrived] = useState(false);
  const [starlink, setStarlink] = useState(false);
  const [debris, setDebris] = useState(false);
  const [picked, setPicked] = useState<string | null>(null);

  // The drawing loop reads these without restarting
  const live = useRef({ starlink, debris, picked, onAway, onHome });
  useEffect(() => {
    live.current = { starlink, debris, picked, onAway, onHome };
  });

  useEffect(() => {
    const box = root.current!;
    const layer = (name: string) => {
      const c = document.createElement('canvas');
      c.className = `space-layer ${name}`;
      box.prepend(c);
      return c;
    };
    // Stacked from the top down, since each goes in first
    const cloudsAt = layer('space-clouds');
    const orbitsAt = layer('space-orbits');
    const globeAt = layer('space-globe');
    const starsAt = layer('space-stars');
    const clouds = makeClouds(cloudsAt);
    const orbits = makeOrbits(orbitsAt);
    let globe: Awaited<ReturnType<typeof makeGlobe>> | null = null;

    let w = 0;
    let h = 0;
    let radius = 0;
    let midY = 0;
    let middle = 0;
    /** How far the Earth has moved up to make room for a card (phones) */
    let lift = 0;
    let gone = false;
    const atlas = mapRef.current?.closest<HTMLElement>('.map-box');
    let flat = { x: 0, y: 0, half: 0 };
    /** What was last told to the app */
    let away = false;
    let there = false;
    let raf = 0;
    let last = 0;
    let wind = 0;
    let seconds = 0;
    let spin = 0;
    let turn = 10 * DEG;
    let tilt = HOME_TILT;
    let drag: { id: number; x: number; y: number; moved: number } | null = null;

    const resize = () => {
      w = box.clientWidth;
      h = box.clientHeight;
      // Room for the highest orbit, and for the buttons underneath
      // (a phone on its side has them in the corner instead)
      const foot = h < 450 ? 0 : 20;
      middle = h / 2 - foot;
      radius = Math.min(w * 0.335, (h - foot * 4.5) * 0.345);
      clouds.resize(w, h);
      orbits.resize(w, h);
      globe?.resize(w, h);
      drawStars(starsAt, w, h, seeded(17));
      if (atlas) atlas.style.transform = '';
      flat = flatMap();
    };
    makeGlobe(globeAt, radius * Math.min(2, window.devicePixelRatio || 1) * 2 * Math.PI > 2300, mapCentre, (p) => { flight.loaded = p; }).then((made) => {
      if (gone) return made.dispose();
      globe = made;
      globe.resize(w, h);
      flight.ready = true;
    }, (e: unknown) => {
      console.warn('Space could not be drawn', e);
      if (!gone) flight.abort();
    });
    const lost = () => { if (!gone) flight.abort(); };
    globeAt.addEventListener('webglcontextlost', lost);

    /** The flat map on screen: its middle, and half the width of the world */
    const flatMap = () => {
      const m = mapRef.current?.getScreenCTM();
      if (!m) return { x: 0, y: 0, half: w / 2 };
      const at = box.getBoundingClientRect();
      return { x: m.a * 500 + m.e - at.left - w / 2, y: m.d * 260 + m.f - at.top - h / 2, half: m.a * 460 };
    };

    const sizes = new ResizeObserver(resize);
    sizes.observe(box);
    resize();

    const frame = (now: number) => {
      const dt = Math.min(50, last ? now - last : 16);
      last = now;
      flight.tick(dt);
      const t = flight.t;
      if (!flight.active) return live.current.onHome();
      if (!flight.still) {
        wind += dt;
        seconds += dt / 1000;
        if (t > THERE && !drag && !live.current.picked) spin += dt * 0.00004;
      }

      const nowAway = t > SWAP;
      if (nowAway !== away) live.current.onAway((away = nowAway));
      const nowThere = t > THERE;
      if (nowThere !== there) {
        there = nowThere;
        setArrived(there);
        if (!there) setPicked(null);
      }

      const room = live.current.picked && w <= 700 ? Math.max(0, middle - 70 - radius * 1.42) : 0;
      lift += (room - lift) * (flight.still ? 1 : 1 - Math.exp(-dt / 160));
      midY = middle - lift;

      globeAt.style.visibility = orbitsAt.style.visibility = away ? 'visible' : 'hidden';
      box.style.backgroundColor = away ? skyAt(ramp(0.48, 0.68, t)) : 'transparent';
      // Everything draws back the whole way: the map under the clouds, then the Earth and the stars
      if (atlas && !away) atlas.style.transform = `scale(${1 - 0.14 * ramp(0, SWAP, t)})`;
      starsAt.style.transform = `scale(${1.45 - 0.3 * ramp(SWAP, 1, t) - 0.15 * ramp(1, FAR, t)})`;
      starsAt.style.opacity = String(ramp(0.54, 0.74, t));
      clouds.draw(t, wind);
      if (bar.current) {
        const show = t < FULL + 0.05 && flight.heading !== 'home';
        bar.current.style.opacity = show ? String(Math.min(ramp(0, 0.03, t), 1 - ramp(FULL, FULL + 0.05, t))) : '0';
        const full = flight.bar;
        bar.current.setAttribute('aria-valuenow', String(Math.round(full * 100)));
        bar.current.style.setProperty('--full', String(full));
      }

      if (globe && away) {
        // The map is already bending when the white lifts, so the sky never clears on a map that just sits there
        const fold = 1 - (1 - ramp(0.44, 0.9, t)) ** 1.4;
        // Out of the clouds the Earth fills the view, then keeps shrinking for as long as you zoom out
        const size = (1 + 0.7 * (1 - ramp(SWAP, 0.98, t)) ** 2) * (1 - 0.55 * smooth(ramp(1, FAR, t)));
        globe.draw({
          fold,
          cold: smooth(ramp(0.5, 0.8, t)),
          radius: radius * size,
          halfWidth: flat.half * 0.86 * size,
          x: flat.x * (1 - fold),
          y: flat.y * (1 - fold) + (midY - h / 2) * fold,
          lon: turn - spin,
          lat: tilt,
        });
        const swarms = [];
        if (live.current.debris) swarms.push({ orbits: DEBRIS, colour: DEBRIS_COLOUR, size: 1.5 });
        if (live.current.starlink) swarms.push({ orbits: STARLINK, colour: STARLINK_COLOUR, size: 1.8 });
        const spots = orbits.draw({ w, h, x: w / 2, y: midY, radius: radius * size, turn, tilt, seconds, shown: ramp(0.86, 0.95, t) }, swarms, live.current.picked);
        // Names turn inwards at the screen's edge and beside an open card, and step apart when two craft meet
        const edge = w - 96 - (live.current.picked && w > 700 ? 300 : 0);
        const near = (a: typeof spots[number], b: typeof a) => a !== b && !b.hidden && Math.abs(a.x - b.x) < 90 && Math.abs(a.y - b.y) < 20;
        spots.forEach((s, i) => {
          const el = labels.current[i];
          if (!el) return;
          el.style.transform = `translate(${s.x}px, ${s.y}px)`;
          el.classList.toggle('left', s.x > edge);
          const other = spots.find((o) => near(s, o));
          el.classList.toggle('up', other !== undefined && s.y <= other.y);
          el.classList.toggle('down', other !== undefined && s.y > other.y);
          el.classList.toggle('behind', s.hidden);
        });
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    // Drag to turn the Earth. Two fingers are a zoom, which SpaceGate handles.
    const down = (e: PointerEvent) => {
      if (!e.isPrimary) { drag = null; return; }
      if (flight.t < THERE || (e.target as Element).closest('button, .space-card')) return;
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY, moved: 0 };
      box.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (drag?.id !== e.pointerId || flight.touching) return;
      turn -= (e.clientX - drag.x) / radius;
      tilt = Math.max(-1.4, Math.min(1.4, tilt + (e.clientY - drag.y) / radius));
      drag.moved += Math.abs(e.clientX - drag.x) + Math.abs(e.clientY - drag.y);
      drag.x = e.clientX;
      drag.y = e.clientY;
    };
    const up = (e: PointerEvent) => {
      if (drag?.id !== e.pointerId) return;
      // A tap on empty sky or on the Earth puts the card away
      if (drag.moved < 6 && e.type === 'pointerup') setPicked(null);
      drag = null;
    };
    box.addEventListener('pointerdown', down);
    box.addEventListener('pointermove', move);
    box.addEventListener('pointerup', up);
    box.addEventListener('pointercancel', up);

    return () => {
      gone = true;
      cancelAnimationFrame(raf);
      sizes.disconnect();
      if (atlas) atlas.style.transform = '';
      globe?.dispose();
      for (const c of [cloudsAt, orbitsAt, globeAt, starsAt]) c.remove();
      box.removeEventListener('pointerdown', down);
      box.removeEventListener('pointermove', move);
      box.removeEventListener('pointerup', up);
      box.removeEventListener('pointercancel', up);
    };
  }, [flight, mapRef, mapCentre]);

  useEffect(() => {
    if (!picked) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setPicked(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [picked]);

  const craft = FAMOUS.find((c) => c.id === picked);
  return (
    <div ref={root} className={`space-view${arrived ? ' arrived' : ''}`}>
      <div ref={bar} className="space-bar" role="progressbar" aria-label="Leaving Earth" aria-valuemin={0} aria-valuemax={100}>
        <p>You are about to leave Earth for outer space</p>
        <span><i /></span>
      </div>
      <div className="space-ui" inert={!arrived}>
        {FAMOUS.map((c, i) => (
          <button key={c.id} ref={(el) => { labels.current[i] = el; }} className={`space-craft${picked === c.id ? ' picked' : ''}`} aria-pressed={picked === c.id} onClick={() => setPicked(picked === c.id ? null : c.id)}>
            <i /><span>{c.name}</span>
          </button>
        ))}
        <button className="space-btn space-home" onClick={() => flight.home()}>
          <svg viewBox="0 0 16 16" aria-hidden><path d="M10 3 5 8l5 5" /></svg>Back to the map
        </button>
        {craft && (
          <section className="space-card" aria-label={craft.full}>
            <button className="space-close" onClick={() => setPicked(null)} aria-label="Close">×</button>
            <h2>{craft.full}</h2>
            <p>{craft.about}</p>
            <dl>{craft.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          </section>
        )}
        <div className="space-toggles" role="group" aria-label="Also show">
          <button className="space-btn" aria-pressed={starlink} onClick={() => setStarlink(!starlink)}><i style={{ background: STARLINK_COLOUR }} />Starlink</button>
          <button className="space-btn" aria-pressed={debris} onClick={() => setDebris(!debris)}><i style={{ background: DEBRIS_COLOUR }} />Debris</button>
        </div>
      </div>
    </div>
  );
}
