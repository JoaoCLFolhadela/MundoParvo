import { useEffect } from 'react';
import { explorer, useExplorer } from '../hooks/useExplorer';
import { STEPS } from './ascent';
import './ascent.css';

interface Props {
  /** The step the climb has just passed, or -1 */
  passing: number;
  /** Resting at the Earth with nothing else open: the whole climb can be gone back over */
  atEarth: boolean;
  /** The step whose card is open, or null */
  open: number | null;
  onOpen: (step: number | null) => void;
}

/** The discoveries that led to space: a name tag on the way up, and its card for whoever stops to read it */
export function Ascent({ passing, atEarth, open, onOpen }: Props) {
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

  if (step) {
    const to = (i: number) => onOpen((i + STEPS.length) % STEPS.length);
    return (
      <section className="space-card ascent-card" aria-label={step.name}>
        <button className="space-close" onClick={() => onOpen(null)} aria-label="Close">×</button>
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
  }
  if (atEarth) {
    const next = STEPS.findIndex((_, i) => !read(i));
    return (
      <button className="space-btn ascent-again" onClick={() => onOpen(Math.max(0, next))}>
        How we got here<small>{count} of {STEPS.length}</small>
      </button>
    );
  }
  const near = passing < 0 ? null : STEPS[passing];
  return near && (
    <button key={near.id} className={`ascent-tag${read(passing) ? ' read' : ''}`} onClick={() => onOpen(passing)}>
      <b>{near.year}</b>
      <span>{near.name}<small>{read(passing) ? 'Read' : 'Tap to stop and read'}</small></span>
    </button>
  );
}
