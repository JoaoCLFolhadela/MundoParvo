/** Inside the station: float in Tranquility and the Cupola, look around and ask what things are (see insideViewer.ts) */
import { useEffect, useRef, useState } from 'react';
import { explorer } from '../../hooks/useExplorer';
import { showInside } from './insideViewer';
import { DOOR_WORDS, PLACES, POINTS, type PlaceId } from './places';
import './inside.css';

/** Until the first frame has placed it */
const HIDDEN = { visibility: 'hidden' } as const;

export default function Inside({ start, onClose }: { start: PlaceId; onClose: () => void }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const viewer = useRef<ReturnType<typeof showInside>>(null);
  const marks = useRef(new Map<string, HTMLButtonElement>());
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [place, setPlace] = useState<PlaceId | null>(null);
  const [open, setOpen] = useState<string | null>(null);
  const [under, setUnder] = useState<string>();
  /** The hint goes once the visitor has looked around */
  const [turned, setTurned] = useState(false);
  const leave = useRef(onClose);
  useEffect(() => { leave.current = onClose; });

  useEffect(() => {
    try {
      const v = showInside(canvas.current!, start, {
        onReady: () => { setReady(true); explorer.recordFound('tab:iss:inside'); },
        onFailed: () => setFailed(true),
        onPlace: (p) => {
          setPlace(p);
          setOpen(null);
          const part = p && PLACES[p].part;
          if (part) explorer.recordFound(`module:${part}`);
        },
        onFrame: ({ spots }) => {
          const width = canvas.current!.clientWidth;
          let row = 0;
          for (const [id, mark] of marks.current) {
            let at = spots.get(id);
            // A way out that is behind the visitor waits in the corner instead
            const docked = !at && id.startsWith('to:');
            if (docked) at = [width - 16 - mark.offsetWidth / 2, 38 + 52 * row++];
            else if (at && id.startsWith('to:')) {
              // Whole words, clear of the buttons along the top
              const half = mark.offsetWidth / 2 + 12;
              at = [Math.min(width - half, Math.max(half, at[0])), Math.max(96, at[1])];
            }
            mark.classList.toggle('docked', docked);
            mark.style.visibility = at ? '' : 'hidden';
            if (at) mark.style.transform = `translate(${at[0].toFixed(1)}px, ${at[1].toFixed(1)}px) translate(-50%, -50%)`;
          }
        },
        onBelow: setUnder,
        onLeave: () => leave.current(),
      });
      viewer.current = v;
      canvas.current!.focus({ preventScroll: true });
      return () => { viewer.current = null; v.dispose(); };
    } catch {
      queueMicrotask(() => setFailed(true));
    }
  }, [start]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      e.stopImmediatePropagation();
      if (open) setOpen(null);
      else leave.current();
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [open]);

  const mark = (id: string) => (el: HTMLButtonElement | null) => {
    if (!el) return;
    marks.current.set(id, el);
    return () => { marks.current.delete(id); };
  };
  const point = POINTS.find((p) => p.id === open);

  return (
    <div className={`inside${ready ? ' ready' : ''}`} role="dialog" aria-label="Inside the International Space Station">
      {failed ? <p className="iss-failed">This device can’t show the inside of the station.</p> : (
        <canvas ref={canvas} tabIndex={0} aria-label="Inside the station. Drag or use the arrow keys to look around" onPointerDown={() => { setTurned(true); setOpen(null); }} />
      )}
      {place && (
        <div className="inside-marks">
          {POINTS.filter((p) => p.from.includes(place)).map((p) => (
            <button
              key={`${place}:${p.id}`} ref={mark(p.id)} className="inside-point" style={HIDDEN} aria-label={p.name} aria-pressed={open === p.id}
              onClick={() => { setOpen(open === p.id ? null : p.id); if (open !== p.id) viewer.current?.face(p.at); }}
            ><i /></button>
          ))}
          {(Object.keys(PLACES[place].doors) as PlaceId[]).map((to) => (
            <button key={`${place}:to:${to}`} ref={mark(`to:${to}`)} className="inside-door" style={HIDDEN} onClick={() => { setTurned(true); viewer.current?.go(to); }}>
              {place === 'hatch' && to === 'middle' ? 'Float further in' : place === 'glass' ? 'Back a little' : DOOR_WORDS[to]}
            </button>
          ))}
        </div>
      )}
      <button className="iss-btn iss-back" onClick={onClose}>
        <svg viewBox="0 0 16 16" aria-hidden><path d="M10 3 5 8l5 5" /></svg>Back outside
      </button>
      {place && !point && (
        <div className="inside-where">
          <b>{PLACES[place].part}</b>
          {PLACES[place].part === 'Cupola' && under && <span>Now over: {under}</span>}
        </div>
      )}
      {ready && !turned && !point && <p className="inside-hint">Drag to look around</p>}
      {!failed && !ready && <p className="iss-wait">Opening the hatch…</p>}
      {point && (
        <section className="inside-card" aria-live="polite">
          <h3>{point.name}</h3>
          <p>{point.note}</p>
        </section>
      )}
    </div>
  );
}
