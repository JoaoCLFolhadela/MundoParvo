/** Something in orbit up close: its 3D model in the sky, with its ledger beside it */
import { Suspense, useCallback, useEffect, useRef, useState, type ComponentType, type ReactNode, type RefObject } from 'react';
import type * as THREE from 'three';
import { explorer } from '../hooks/useExplorer';
import { useSheetDrag } from '../hooks/useSheetDrag';
import { flyIn } from './flyIn';
import type { IssPart } from './iss';
import { showIss, type Surface } from './issViewer';
import { onPhone } from './onPhone';
import './ledger/ledger.css';
import './issStation.css';

const DAY = Math.floor(Date.now() / 86400000);

/** The model's named parts, for a tab that lists them */
export interface Parts {
  parts: IssPart[];
  part: IssPart | null;
  choose: (p: IssPart) => void;
  /** Goes inside, for the parts one can go inside of */
  enter: (p: IssPart) => (() => void) | undefined;
}

export interface Craft {
  /** Its id out in space, which its tabs are counted under */
  id: string;
  name: string;
  full: string;
  /** Its 3D model. A new function starts the view afresh, so give the same one every time */
  load: () => Promise<THREE.Group>;
  overview: ReactNode;
  tabs: { id: string; label: string; icon: string; body: (parts: Parts) => ReactNode }[];
  /** One a day */
  facts: string[];
  reviewed: string;
  sources: readonly (readonly [string, string])[];
  /** A window of charts through time */
  Trends?: ComponentType<{ onClose: () => void }>;
  /** A part has been picked or tapped */
  onPart?: (part: IssPart) => void;
  /** The model has ships docked to it that can be hidden */
  ships?: boolean;
  /** Stands on a world instead of floating in orbit: its surroundings, and the way down to it */
  surface?: Surface;
  arrive?: typeof flyIn;
  /** Its rooms: the view from within, and the parts it can be entered by */
  Inside?: ComponentType<{ part: string; onClose: () => void }>;
  rooms?: string[];
}

export interface StationProps {
  onClose: () => void;
  /** The view behind, which we fly out of */
  behind: RefObject<HTMLDivElement | null>;
  /** Where it is on that view, in the window */
  from: () => DOMRect | undefined;
  /** What the way back leads to */
  back: string;
}

export default function Station({ craft, onClose, behind, from, back }: StationProps & { craft: Craft }) {
  const { load, Trends, onPart, Inside, rooms, surface, arrive = flyIn } = craft;
  const box = useRef<HTMLDivElement>(null);
  const [flying, setFlying] = useState(true);
  const canvas = useRef<HTMLCanvasElement>(null);
  const viewer = useRef<ReturnType<typeof showIss>>(null);
  const [parts, setParts] = useState<IssPart[]>([]);
  const [ready, setReady] = useState(false);
  const [part, setPart] = useState<IssPart | null>(null);
  const [ships, setShips] = useState(true);
  const [failed, setFailed] = useState(false);
  // On a phone the ledger covers the whole view, so it waits to be asked for
  const [open, setOpen] = useState(() => !onPhone());
  const [tab, setTab] = useState<string | null>(null);
  const [factOpen, setFactOpen] = useState(false);
  const [trends, setTrends] = useState(false);
  /** The part we are inside of */
  const [room, setRoom] = useState<string | null>(null);
  const comeOut = useCallback(() => setRoom(null), []);
  const panel = useRef<HTMLElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const drag = useSheetDrag(panel);
  const closeTrends = useCallback(() => setTrends(false), []);
  const leave = useCallback(() => (viewer.current ? viewer.current.leave() : onClose()), [onClose]);
  const left = useRef(onClose);
  useEffect(() => { left.current = onClose; });

  useEffect(() => {
    const view = behind.current!;
    const stage = canvas.current!;
    const flight = arrive(view, box.current!, stage, from());
    const onFlight = (away: number) => {
      if (flight.move(away)) setFlying(away > 0.02);
    };
    try {
      const v = showIss(stage, setPart, (p) => { setParts(p); setReady(true); }, { onFlight, onLeft: () => left.current() }, load, surface);
      viewer.current = v;
      return () => {
        viewer.current = null;
        v.dispose();
        flight.end();
      };
    } catch {
      view.style.visibility = 'hidden';
      queueMicrotask(() => { setFailed(true); setFlying(false); });
      return () => flight.end();
    }
  }, [behind, from, load, arrive, surface]);
  useEffect(() => viewer.current?.showShips(ships), [ships]);
  useEffect(() => viewer.current?.rest(!!room), [room]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      // Inside, the key is the inside's
      if (e.key !== 'Escape' || room) return;
      e.stopPropagation();
      if (trends) setTrends(false);
      else if (open && !flying) setOpen(false);
      else leave();
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [leave, open, trends, flying, room]);
  useEffect(() => { body.current?.scrollTo(0, 0); }, [tab]);
  useEffect(() => { if (tab && tab !== 'sources') explorer.recordFound(`tab:${craft.id}:${tab}`); }, [tab, craft.id]);

  useEffect(() => { if (part) onPart?.(part); }, [part, onPart]);

  const choose = (p: IssPart) => {
    const next = part?.name === p.name ? null : p;
    viewer.current?.light(next?.name ?? null);
    setPart(next);
  };
  const enter = (p: IssPart) => (Inside && rooms?.includes(p.name) ? () => setRoom(p.name) : undefined);
  const Body = craft.tabs.find((t) => t.id === tab)?.body;

  return (
    <div ref={box} className={`space-ledger-box iss-box${open ? ' with-ledger' : ''}${flying ? ' flying' : ''}${failed ? ' failed' : ''}`}>
      <div className="iss-stage">
        {failed ? <p className="iss-failed">This device can’t draw the 3D model.</p> : <canvas ref={canvas} aria-label={`3D model of ${craft.full}. Drag to turn it, zoom`} />}
        <button className="iss-btn iss-back" onClick={leave}>
          <svg viewBox="0 0 16 16" aria-hidden><path d="M10 3 5 8l5 5" /></svg>{back}
        </button>
        {!failed && !ready && <p className="iss-wait">Fetching…</p>}
        {!open && <button className="iss-btn iss-open" onClick={() => setOpen(true)}>Ledger</button>}
        {part && (
          <section className="iss-part" aria-live="polite">
            <h3>{part.name}</h3>
            <p>{part.note}</p>
            {enter(part) && <button className="iss-enter" onClick={enter(part)}>Look inside</button>}
          </section>
        )}
        {!failed && ready && !part && Inside && rooms && <button className="iss-btn iss-in" onClick={() => setRoom(rooms[0])}>Go inside</button>}
        {!failed && craft.ships && <label className="iss-ships"><input type="checkbox" checked={ships} onChange={(e) => setShips(e.target.checked)} /> Visiting ships</label>}
      </div>
      {open && (
        <aside ref={panel} className="space-ledger" aria-label={`${craft.full} ledger`}>
          <button className="sheet-handle" aria-label="Drag to raise or lower the ledger" {...drag}><span aria-hidden>◆</span></button>
          <button className="sl-close" onClick={() => setOpen(false)} aria-label="Close">×</button>
          <header className="panel-head" {...drag}>
            <h2>{craft.name}</h2>
            <p>{craft.full}</p>
          </header>
          <div className="sl-actions">
            {Trends && (
              <button className="sl-trends" onClick={() => setTrends(true)}>
                <svg viewBox="0 0 24 24" aria-hidden><path d="M3 20h18M4 16l5-6 4 3 7-8" /></svg>
                Trends
              </button>
            )}
            <button aria-expanded={factOpen} onClick={() => setFactOpen(!factOpen)}>
              <svg viewBox="0 0 24 24" aria-hidden><path d="M6 4h11a2 2 0 0 1 2 2v12a2 2 0 0 0 2 2H8a2 2 0 0 1-2-2V4zM6 4a2 2 0 0 0-2 2v2h2M10 9h6M10 13h6" /></svg>
              Fact of the day
            </button>
          </div>
          {factOpen && <p className="sl-fact">{craft.facts[DAY % craft.facts.length]}</p>}
          <nav className="sl-tabs">
            {craft.tabs.map((t) => (
              <button key={t.id} aria-pressed={tab === t.id} onClick={() => setTab(tab === t.id ? null : t.id)}>
                <svg viewBox="0 0 24 24" aria-hidden><path d={t.icon} /></svg>
                {t.label}
              </button>
            ))}
          </nav>
          <div className="sl-body" ref={body} key={tab ?? 'overview'}>
            {tab === null && craft.overview}
            {Body && <Body parts={parts} part={part} choose={choose} enter={enter} />}
            {tab === 'sources' && (
              <section className="sl-block">
                <h3>Sources</h3>
                <p className="sl-small sl-reviewed">{craft.reviewed}</p>
                <ul className="sl-sources">{craft.sources.map(([label, url]) => <li key={url}><a href={url} target="_blank" rel="noreferrer">{label}</a></li>)}</ul>
              </section>
            )}
          </div>
          <footer>
            <button aria-pressed={tab === 'sources'} onClick={() => setTab(tab === 'sources' ? null : 'sources')}>
              <svg viewBox="0 0 24 24" aria-hidden><path d="M4 19V5a2 2 0 0 1 2-2h13v15H6a2 2 0 0 0-2 2 2 2 0 0 0 2 2h13M8 7h7M8 11h5" /></svg>
              Sources
            </button>
          </footer>
        </aside>
      )}
      {trends && Trends && <Trends onClose={closeTrends} />}
      {room && Inside && <Suspense fallback={null}><Inside part={room} onClose={comeOut} /></Suspense>}
    </div>
  );
}
