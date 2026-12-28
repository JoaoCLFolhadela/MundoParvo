/** Inside the station: float from room to room, look around and ask what things are (see insideViewer.ts) */
import { useEffect, useRef, useState } from 'react';
import { convertText } from '../../data/money';
import { useMoney } from '../../hooks/useCurrency';
import { explorer, useExplorer } from '../../hooks/useExplorer';
import AboutModule from './AboutModule';
import { soundWanted } from '../../sound';
import { stationHum } from './hum';
import { showInside } from './insideViewer';
import { PLACES, POINTS, doors, type PlaceId } from './places';
import { ROOMS } from './rooms';
import StationMap from './StationMap';
import './inside.css';

/** A phone has room for one card at a time */
const narrow = () => !window.matchMedia('(min-width: 900px)').matches;

/** Hangs a dot's card right above it. The view turns until the dot is in the middle: where there is no room above that, the card hangs under it */
const hang = (card: HTMLElement | null, [x, y]: [number, number], width: number, height: number) => {
  if (!card) return;
  const w = card.offsetWidth, h = card.offsetHeight;
  const left = Math.min(width - 12 - w, Math.max(12, x - w / 2));
  const under = height / 2 - 28 - h < 60;
  const top = Math.min(height - 12 - h, Math.max(60, under ? y + 28 : y - 28 - h));
  card.classList.toggle('under', under);
  card.style.setProperty('--beak', `${Math.min(w - 16, Math.max(16, x - left)).toFixed(1)}px`);
  card.style.transform = `translate(${left.toFixed(1)}px, ${top.toFixed(1)}px)`;
  card.style.visibility = '';
};

/** Until the first frame has placed it */
const HIDDEN = { visibility: 'hidden' } as const;

/** What a button that leads somewhere says */
const words = (from: PlaceId, to: PlaceId) => {
  const { part, words } = PLACES[to];
  if (part === PLACES[from].part) return PLACES[from].back === to ? 'Back' : words ?? 'Back';
  return to === 'cupola' ? words : part;
};

export default function Inside({ start, onClose }: { start: PlaceId; onClose: () => void }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const viewer = useRef<ReturnType<typeof showInside>>(null);
  const marks = useRef(new Map<string, HTMLButtonElement>());
  const card = useRef<HTMLElement>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [place, setPlace] = useState<PlaceId | null>(null);
  /** The part of the station one is in or passing through */
  const [part, setPart] = useState<string>(PLACES[start].part);
  const [waiting, setWaiting] = useState(false);
  const [map, setMap] = useState(() => !narrow());
  const [about, setAbout] = useState(false);
  const [sound, setSound] = useState(soundWanted);
  const hum = useRef<ReturnType<typeof stationHum>>(null);
  const found = useExplorer().found;
  const money = useMoney();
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
          if (!p) return;
          setPart(PLACES[p].part);
          hum.current?.enter(PLACES[p].room);
          explorer.recordFound(`module:${PLACES[p].part}`);
        },
        onRoom: (room) => { setPart(ROOMS[room].part); hum.current?.enter(room); },
        onWait: setWaiting,
        onFrame: ({ spots }) => {
          const width = canvas.current!.clientWidth;
          let row = 0;
          for (const [id, mark] of marks.current) {
            let at = spots.get(id);
            // A way out that is behind the visitor waits in the corner instead
            const docked = !at && id.startsWith('to:');
            if (docked) at = [width - 16 - mark.offsetWidth / 2, 34 + 52 * row++];
            else if (at && id.startsWith('to:')) {
              // Whole words, clear of the buttons along the top
              const half = mark.offsetWidth / 2 + 12;
              at = [Math.min(width - half, Math.max(half, at[0])), Math.max(96, at[1])];
            }
            mark.classList.toggle('docked', docked);
            mark.style.visibility = at ? '' : 'hidden';
            if (at && mark.ariaPressed === 'true') hang(card.current, at, width, canvas.current!.clientHeight);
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
    const h = stationHum();
    hum.current = h;
    return () => { hum.current = null; h.dispose(); };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      e.stopImmediatePropagation();
      if (open) setOpen(null);
      else if (about) setAbout(false);
      else leave.current();
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [open, about]);

  const mark = (id: string) => (el: HTMLButtonElement | null) => {
    if (!el) return;
    marks.current.set(id, el);
    return () => { marks.current.delete(id); };
  };
  const point = POINTS.find((p) => p.id === open);

  return (
    <div className={`inside${ready ? ' ready' : ''}${about ? ' asked' : ''}`} role="dialog" aria-label="Inside the International Space Station">
      {failed ? <p className="iss-failed">This device can’t show the inside of the station.</p> : (
        <canvas ref={canvas} tabIndex={0} aria-label="Inside the station. Drag or use the arrow keys to look around" onPointerDown={() => { setTurned(true); setOpen(null); if (narrow()) setAbout(false); }} />
      )}
      {place && (
        <div className="inside-marks">
          {POINTS.filter((p) => p.from.includes(place)).map((p) => (
            <button
              key={`${place}:${p.id}`} ref={mark(p.id)} className="inside-point" style={HIDDEN} aria-label={p.name} aria-pressed={open === p.id}
              onClick={() => { setOpen(open === p.id ? null : p.id); if (open !== p.id) viewer.current?.face(p.at); }}
            ><i /></button>
          ))}
          {doors(place).map(({ to }) => (
            <button key={`${place}:to:${to}`} ref={mark(`to:${to}`)} className="inside-door" style={HIDDEN} onClick={() => { setTurned(true); if (narrow()) setAbout(false); viewer.current?.go(to); }}>
              {words(place, to)}
            </button>
          ))}
        </div>
      )}
      <button className="iss-btn iss-back" onClick={onClose}>
        <svg viewBox="0 0 16 16" aria-hidden><path d="M10 3 5 8l5 5" /></svg>Back outside
      </button>
      {ready && !about && (
        <button className="inside-where" onClick={() => { setTurned(true); setAbout(true); }}>
          <b>{part}</b>
          <span className="inside-more">About this module<svg viewBox="0 0 16 16" aria-hidden><path d="M6 3l5 5-5 5" /></svg></span>
          {place && PLACES[place].view && under && <span>Now over: {under}</span>}
        </button>
      )}
      {ready && about && <AboutModule part={part} onClose={() => setAbout(false)} />}
      {ready && (
        <div className="inside-plan">
          {map && <StationMap here={part} visited={(p) => found.includes(`module:${p}`)} onGo={(to) => { setTurned(true); setOpen(null); viewer.current?.go(to); if (narrow()) setMap(false); }} />}
          <div>
            <button className="iss-btn" aria-label="Sound of the fans" aria-pressed={sound} title={sound ? 'Sound off' : 'Sound on'} onClick={() => { setSound(!sound); hum.current?.turn(!sound); }}>
              <svg viewBox="0 0 16 16" aria-hidden><path d="M2 6v4h2.5L8 13V3L4.5 6z" />{sound ? <path d="M10.5 5.5a3.5 3.5 0 0 1 0 5M12.5 3.5a6.3 6.3 0 0 1 0 9" /> : <path d="m11 6 4 4m0-4-4 4" />}</svg>
            </button>
            <button className="iss-btn" aria-expanded={map} onClick={() => { setTurned(true); setMap(!map); }}>
              <svg viewBox="0 0 16 16" aria-hidden><path d="M8 1v14M3 5h10M4 10h8" /></svg>{map ? 'Hide plan' : 'Plan'}
            </button>
          </div>
        </div>
      )}
      {ready && !turned && !point && <p className="inside-hint">Drag to look around</p>}
      {waiting && <p className="iss-wait">Opening the hatch…</p>}
      {!failed && !ready && <p className="iss-wait">Opening the hatch…</p>}
      {point && (
        <section key={point.id} ref={card} className="inside-card inside-note" style={HIDDEN} aria-live="polite">
          <h3>{point.name}</h3>
          <p>{convertText(point.note, money)}</p>
        </section>
      )}
    </div>
  );
}
