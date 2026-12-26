/** The International Space Station up close: our 3D model in the sky, with its ledger beside it */
import { useCallback, useEffect, useRef, useState, type RefObject } from 'react';
import { createPortal } from 'react-dom';
import { explorer } from '../hooks/useExplorer';
import { MODULE_IDS } from '../data/spaceFinds';
import { useMoney } from '../hooks/useCurrency';
import { useSheetDrag } from '../hooks/useSheetDrag';
import type { IssPart } from './iss';
import data from './issTrends.json';
import { SOURCES, fillTrends } from './issTrends';
import { showIss } from './issViewer';
import { flyIn } from './flyIn';
import { onPhone } from './onPhone';
import './ledger/ledger.css';
import './issCharts.css';
import './issStation.css';

const DAY = Math.floor(Date.now() / 86400000);
const latest = (points: number[][]) => points[points.length - 1][1];

const TILES = [['Height', '420 km'], ['One lap', '93 min'], ['Speed', '7.7 km/s'], ['Crew', '7']];
const ABOUT = [
  ['First module', '20 November 1998'],
  ['Lived in since', '2 November 2000'],
  ['End to end', '109 m'],
  ['Weight', '420 tonnes'],
  ['People so far', String(latest(data.cumulativeVisitors))],
  ['Their countries', String(latest(data.cumulativeCountries))],
  ['Retires', '2030'],
];
const PARTNERS = [
  ['United States', 'The girder and big solar wings, Unity, Destiny, Harmony, Tranquility and Quest'],
  ['Russia', 'Zarya (paid for by the United States), Zvezda, Poisk, Rassvet, Nauka and Prichal'],
  ['Europe', 'The Columbus laboratory and the Cupola window'],
  ['Japan', 'Kibo, the largest laboratory'],
  ['Canada', 'Canadarm2, the robot arm'],
];
const FACTS = [
  'The crew sees about 16 sunrises a day.',
  'About 98% of the water on board is recovered, sweat and urine included.',
  'On a clear evening you can see the station from the ground with the naked eye.',
  'Oleg Kononenko and Nikolai Chub stayed 374 days in a row, from 2023 to 2024.',
];
const TABS = [
  { id: 'modules', label: 'Modules', icon: 'M3 9h5v6H3zM8 11h3M11 7h6v10h-6zM17 11h4' },
  { id: 'partners', label: 'Partners', icon: 'M6 21V4M6 5h12l-3 4 3 4H6' },
] as const;

/** The station's charts through time, in a window of their own like a country's */
function Trends({ onClose }: { onClose: () => void }) {
  const money = useMoney();
  const body = useRef<HTMLDivElement>(null);
  useEffect(() => fillTrends(body.current!, { money, withSources: false }), [money]);
  return createPortal(
    <div className="modal-backdrop" onClick={onClose}>
      <div className="trends-window sl-window" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Trends of the International Space Station">
        <button className="sl-close" onClick={onClose} aria-label="Close">×</button>
        <header className="window-head"><h2>ISS: trends</h2></header>
        <div ref={body} className="sl-body iss-charts" />
      </div>
    </div>,
    document.body,
  );
}

interface Props {
  onClose: () => void;
  /** The view of the Earth behind, which we fly out of */
  earth: RefObject<HTMLDivElement | null>;
  /** Where the station is on that view, in the window */
  from: () => DOMRect | undefined;
}

export default function IssStation({ onClose, earth, from }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const [flying, setFlying] = useState(true);
  const canvas = useRef<HTMLCanvasElement>(null);
  const viewer = useRef<ReturnType<typeof showIss>>(null);
  const [parts, setParts] = useState<IssPart[]>([]);
  const [part, setPart] = useState<IssPart | null>(null);
  const [ships, setShips] = useState(true);
  const [failed, setFailed] = useState(false);
  // On a phone the ledger covers the whole view, so it waits to be asked for
  const [open, setOpen] = useState(() => !onPhone());
  const [tab, setTab] = useState<(typeof TABS)[number]['id'] | 'sources' | null>(null);
  const [factOpen, setFactOpen] = useState(false);
  const [trends, setTrends] = useState(false);
  const panel = useRef<HTMLElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const drag = useSheetDrag(panel);
  const closeTrends = useCallback(() => setTrends(false), []);
  const leave = useCallback(() => (viewer.current ? viewer.current.leave() : onClose()), [onClose]);
  const left = useRef(onClose);
  useEffect(() => { left.current = onClose; });

  useEffect(() => {
    const view = earth.current!;
    const stage = canvas.current!;
    const flight = flyIn(view, box.current!, stage, from());
    const onFlight = (away: number) => {
      if (flight.move(away)) setFlying(away > 0.02);
    };
    try {
      const v = showIss(stage, setPart, setParts, { onFlight, onLeft: () => left.current() });
      viewer.current = v;
      return () => {
        viewer.current = null;
        v.dispose();
        flight.end();
      };
    } catch {
      view.style.visibility = 'hidden';
      queueMicrotask(() => { setFailed(true); setFlying(false); });
      return () => { view.style.visibility = ''; };
    }
  }, [earth, from]);
  useEffect(() => viewer.current?.showShips(ships), [ships]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      e.stopPropagation();
      if (trends) setTrends(false);
      else if (open && !flying) setOpen(false);
      else leave();
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [leave, open, trends, flying]);
  useEffect(() => { body.current?.scrollTo(0, 0); }, [tab]);
  useEffect(() => { if (tab && tab !== 'sources') explorer.recordFound(`tab:iss:${tab}`); }, [tab]);

  // Picked from the list or tapped on the model
  useEffect(() => {
    if (part && MODULE_IDS.includes(part.name)) explorer.recordFound(`module:${part.name}`);
  }, [part]);

  const choose = (p: IssPart) => {
    const next = part?.name === p.name ? null : p;
    viewer.current?.light(next?.name ?? null);
    setPart(next);
  };

  return (
    <div ref={box} className={`space-ledger-box iss-box${open ? ' with-ledger' : ''}${flying ? ' flying' : ''}${failed ? ' failed' : ''}`}>
      <div className="iss-stage">
        {failed ? <p className="iss-failed">This device can’t draw the 3D model.</p> : <canvas ref={canvas} aria-label="3D model of the station. Drag to turn it, zoom, tap a part" />}
        <button className="iss-btn iss-back" onClick={leave}>
          <svg viewBox="0 0 16 16" aria-hidden><path d="M10 3 5 8l5 5" /></svg>Back to Earth
        </button>
        {!failed && !parts.length && <p className="iss-wait">Fetching…</p>}
        {!open && <button className="iss-btn iss-open" onClick={() => setOpen(true)}>Ledger</button>}
        {part && (
          <section className="iss-part" aria-live="polite">
            <h3>{part.name}</h3>
            <p>{part.note}</p>
          </section>
        )}
        {!failed && <label className="iss-ships"><input type="checkbox" checked={ships} onChange={(e) => setShips(e.target.checked)} /> Visiting ships</label>}
      </div>
      {open && (
        <aside ref={panel} className="space-ledger" aria-label="International Space Station ledger">
          <button className="sheet-handle" aria-label="Drag to raise or lower the ledger" {...drag}><span aria-hidden>◆</span></button>
          <button className="sl-close" onClick={() => setOpen(false)} aria-label="Close">×</button>
          <header className="panel-head" {...drag}>
            <h2>ISS</h2>
            <p>International Space Station</p>
          </header>
          <div className="sl-actions">
            <button className="sl-trends" onClick={() => setTrends(true)}>
              <svg viewBox="0 0 24 24" aria-hidden><path d="M3 20h18M4 16l5-6 4 3 7-8" /></svg>
              Trends
            </button>
            <button aria-expanded={factOpen} onClick={() => setFactOpen(!factOpen)}>
              <svg viewBox="0 0 24 24" aria-hidden><path d="M6 4h11a2 2 0 0 1 2 2v12a2 2 0 0 0 2 2H8a2 2 0 0 1-2-2V4zM6 4a2 2 0 0 0-2 2v2h2M10 9h6M10 13h6" /></svg>
              Fact of the day
            </button>
          </div>
          {factOpen && <p className="sl-fact">{FACTS[DAY % FACTS.length]}</p>}
          <nav className="sl-tabs">
            {TABS.map((t) => (
              <button key={t.id} aria-pressed={tab === t.id} onClick={() => setTab(tab === t.id ? null : t.id)}>
                <svg viewBox="0 0 24 24" aria-hidden><path d={t.icon} /></svg>
                {t.label}
              </button>
            ))}
          </nav>
          <div className="sl-body" ref={body} key={tab ?? 'overview'}>
            {tab === null && (
              <>
                <div className="sl-tiles">{TILES.map(([k, v]) => <div key={k}><span>{k}</span><b>{v}</b></div>)}</div>
                <dl className="sl-rows">{ABOUT.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
              </>
            )}
            {tab === 'modules' && (
              <ul className="iss-parts">
                {parts.map((p) => (
                  <li key={p.name}>
                    <button aria-pressed={part?.name === p.name} onClick={() => choose(p)}>{p.name}</button>
                    {part?.name === p.name && <p>{p.note}</p>}
                  </li>
                ))}
              </ul>
            )}
            {tab === 'partners' && <dl className="iss-partners">{PARTNERS.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}
            {tab === 'sources' && (
              <section className="sl-block">
                <h3>Sources</h3>
                <p className="sl-small sl-reviewed">Reviewed December 2026</p>
                <ul className="sl-sources">{SOURCES.map(([label, url]) => <li key={url}><a href={url} target="_blank" rel="noreferrer">{label}</a></li>)}</ul>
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
      {trends && <Trends onClose={closeTrends} />}
    </div>
  );
}
