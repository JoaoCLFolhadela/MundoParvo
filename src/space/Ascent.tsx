import { useEffect, useImperativeHandle, useRef, type Ref } from 'react';
import { explorer, useExplorer } from '../hooks/useExplorer';
import { SHAPES, STEPS } from './ascent';
import type { Sky } from './ascent3d/stage';
import './ascent.css';

export interface AscentHandle {
  /** Puts each craft where the climb has got to (the flight's t, or -1 when not climbing), on a view this large */
  fly: (t: number, w: number, h: number) => void;
}

interface Props {
  ref: Ref<AscentHandle>;
  /** Resting at the Earth with nothing else open: the whole climb can be gone back over */
  atEarth: boolean;
  /** The step whose card is open, or null */
  open: number | null;
  onOpen: (step: number | null) => void;
}

/** The three.js drawing is fetched only when it is needed */
const stage3d = () => import('./ascent3d/stage');

/** One craft on its card, to be turned by hand */
function CraftView({ id }: { id: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    let done = false;
    let stop: (() => void) | undefined;
    stage3d().then((m) => { if (!done && canvas.current) stop = m.makeViewer(canvas.current, id); }).catch(() => {});
    return () => {
      done = true;
      stop?.();
    };
  }, [id]);
  return <canvas ref={canvas} className="craft-view" aria-hidden="true" />;
}

/** The way to space: five craft that drift down past on the climb, and the card of whichever is pressed */
export function Ascent({ ref, atEarth, open, onOpen }: Props) {
  const flyers = useRef<(HTMLButtonElement | null)[]>([]);
  const skyAt = useRef<HTMLCanvasElement>(null);
  const sky = useRef<Sky | null>(null);
  // The one whose card is up is drawn there, not a second time behind it
  const shown = useRef(open);
  useEffect(() => { shown.current = open; }, [open]);
  useEffect(() => {
    let done = false;
    stage3d().then((m) => { if (!done && skyAt.current) sky.current = m.makeSky(skyAt.current); }).catch(() => {});
    return () => {
      done = true;
      sky.current?.dispose();
      sky.current = null;
    };
  }, []);
  // Written straight to the page each frame: they move with every step of the zoom
  useImperativeHandle(ref, () => ({
    fly: (t, w, h) => {
      const base = Math.min(280, h * 0.34, w * 0.5);
      const at = STEPS.map((s, i) => {
        const el = flyers.current[i];
        const u = (t - s.from) / (s.to - s.from);
        const on = u > 0 && u < 1 && shown.current !== i;
        if (el) el.style.visibility = on ? 'visible' : 'hidden';
        if (!on) return null;
        // Down past us as we climb, slowest in the middle of the screen. Left and right by turns, clear of the Earth
        const v = 2 * u - 1;
        const x = w * (i % 2 ? 0.74 : 0.26) + Math.sin(t * 40) * 4;
        const y = h * (0.47 + 0.72 * (0.3 * v + 0.7 * v ** 3));
        const { box, size } = SHAPES[s.id];
        if (el) {
          el.style.width = `${Math.max(64, base * size * box[0])}px`;
          el.style.height = `${base * size * box[1]}px`;
          el.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
        }
        return { x, y, size: base * size, u };
      });
      sky.current?.draw(t, w, h, at);
    },
  }), []);
  const found = useExplorer().found;
  const read = (i: number) => found.includes(`step:${STEPS[i].id}`);
  const count = STEPS.filter((_, i) => read(i)).length;
  const step = open === null ? null : STEPS[open];

  // A card that is up has been read
  useEffect(() => {
    if (step) explorer.recordFound(`step:${step.id}`);
  }, [step]);
  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onOpen(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onOpen]);

  let card = null;
  if (step) {
    const to = (i: number) => onOpen((i + STEPS.length) % STEPS.length);
    card = (
      <section className="space-card ascent-card" aria-label={step.name}>
        <button className="space-close" onClick={() => onOpen(null)} aria-label="Close">×</button>
        <CraftView key={step.id} id={step.id} />
        <p className="ascent-year">{step.year} · {step.who}</p>
        <h2>{step.name}</h2>
        <p>{step.about}</p>
        <dl><div><dt>{step.fact[0]}</dt><dd>{step.fact[1]}</dd></div></dl>
        <nav aria-label="The way to space">
          <button className="space-btn" onClick={() => to(open! - 1)} aria-label="Earlier">‹</button>
          <span>{STEPS.map((s, i) => <i key={s.id} className={`${read(i) ? 'read' : ''}${i === open ? ' here' : ''}`} />)}</span>
          <button className="space-btn" onClick={() => to(open! + 1)} aria-label="Later">›</button>
        </nav>
      </section>
    );
  } else if (atEarth) {
    const next = STEPS.findIndex((_, i) => !read(i));
    card = (
      <button className="space-btn ascent-again" onClick={() => onOpen(Math.max(0, next))}>
        How we got here<small>{count} of {STEPS.length}</small>
      </button>
    );
  }
  return (
    <>
      <canvas ref={skyAt} className="ascent-sky" aria-hidden="true" />
      {STEPS.map((s, i) => (
        <button key={s.id} ref={(el) => { flyers.current[i] = el; }} className={`ascent-craft${read(i) ? ' read' : ''}`} onClick={() => onOpen(i)}>
          <span><b>{s.year}</b> {s.name}</span>
        </button>
      ))}
      {card}
    </>
  );
}
