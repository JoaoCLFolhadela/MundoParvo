import { useEffect, useImperativeHandle, useRef, type Ref } from 'react';
import { explorer, useExplorer } from '../hooks/useExplorer';
import { STEPS } from './ascent';
import { Craft } from './Craft';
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

/** The way to space: five craft that drift down past on the climb, and the card of whichever is pressed */
export function Ascent({ ref, atEarth, open, onOpen }: Props) {
  const flyers = useRef<(HTMLButtonElement | null)[]>([]);
  // Written straight to the page each frame: they move with every step of the zoom
  useImperativeHandle(ref, () => ({
    fly: (t, w, h) => STEPS.forEach((s, i) => {
      const el = flyers.current[i];
      if (!el) return;
      const u = (t - s.from) / (s.to - s.from);
      const on = u > 0 && u < 1;
      el.style.visibility = on ? 'visible' : 'hidden';
      if (!on) return;
      // Down past us as we climb, slowest in the middle of the screen. Left and right by turns, clear of the Earth
      const v = 2 * u - 1;
      const x = w * (i % 2 ? 0.74 : 0.26) + Math.sin(t * 40) * 4;
      const y = h * (0.47 + 0.72 * (0.3 * v + 0.7 * v ** 3));
      el.style.transform = `translate(${x}px, ${y}px) translate(-50%, -40%)`;
    }),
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
        <Craft id={step.id} />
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
      {STEPS.map((s, i) => (
        <button key={s.id} ref={(el) => { flyers.current[i] = el; }} className={`ascent-craft${read(i) ? ' read' : ''}`} onClick={() => onOpen(i)}>
          <Craft id={s.id} />
          <span><b>{s.year}</b> {s.name}</span>
        </button>
      ))}
      {card}
    </>
  );
}
