import { useEffect, useRef, useState } from 'react';
import { explorer } from '../../hooks/useExplorer';
import { useSheetDrag } from '../../hooks/useSheetDrag';
import { Blocks, Picture } from './Blocks';
import { Score } from './Life';
import { PlanetWindow, hasViews } from './PlanetWindow';
import { FIGURES, TILES, rankOf } from './planets';
import { CONTENDERS } from './habitability';
import { RankLaurel } from '../../components/RankLaurel';
import type { TabId, WorldLedger as Ledger } from './types';
import './ledger.css';

const DAY = Math.floor(Date.now() / 86400000);
const WORLDS = import.meta.glob<Ledger>('./worlds/*.ts', { import: 'default' });

const TABS: { id: TabId; label: string; icon: string }[] = [
  { id: 'geography', label: 'Geography', icon: 'M2 20l7-12 4 6 3-4 6 10z' },
  { id: 'life', label: 'Life', icon: 'M12 21V11M12 13C7 13 5 10 5 6c5 0 7 3 7 7zM12 11c0-4 2-7 7-7 0 4-2 7-7 7z' },
  { id: 'satellites', label: 'Satellites', icon: 'M9 9l6 6M4 10l4-4 3 3-4 4zM13 15l4-4 3 3-4 4zM5 19a5 5 0 0 0 4-1' },
  { id: 'exploration', label: 'Exploration', icon: 'M12 3c4 3 5 8 3 13H9C7 11 8 6 12 3zM9 16l-3 5 4-2M15 16l3 5-4-2M12 9v2' },
  { id: 'stories', label: 'Stories', icon: 'M12 6c-3-2-6-2-9-1v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zM12 6v14' },
];

/** What you would weigh, and how old you would be, over there */
function You({ id, gravity }: { id: string; gravity?: number }) {
  const [kg, setKg] = useState('70');
  const [age, setAge] = useState('30');
  // A moon has no year of its own round the Sun to count an age by
  const f = FIGURES.find((p) => p.id === id);
  const earth = FIGURES.find((p) => p.id === 'earth')!;
  const round = (v: number) => (Number.isFinite(v) && v > 0 ? Number(v.toFixed(v < 10 ? 1 : 0)).toLocaleString('en-GB') : '–');
  return (
    <div className="sl-you">
      <label>Your weight <span><input inputMode="numeric" value={kg} onChange={(e) => setKg(e.target.value)} /> kg</span></label>
      <p>feels like <b>{round(Number(kg) * (f?.gravity ?? gravity!))} kg</b></p>
      {f && <>
        <label>Your age <span><input inputMode="numeric" value={age} onChange={(e) => setAge(e.target.value)} /> years</span></label>
        <p>is <b>{round((Number(age) * earth.year) / f.year)} years</b> there</p>
      </>}
    </div>
  );
}

function Overview({ world }: { world: Ledger }) {
  const f = FIGURES.find((p) => p.id === world.id);
  return (
    <>
      <Picture photo={world.hero} className="hero" />
      {(f || world.tiles) && (
        <div className="sl-tiles">
          {f ? TILES.map((t) => (
            <div key={t.key}>
              <span>{t.label}</span>
              <b>{t.value(f)}</b>
              <RankLaurel {...rankOf(f, t)} />
            </div>
          )) : world.tiles!.map(([label, value]) => <div key={label}><span>{label}</span><b>{value}</b></div>)}
        </div>
      )}
      <dl className="sl-rows">{world.about.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
    </>
  );
}

/** The ledger of a planet or the Moon: the space counterpart of a country's */
export default function WorldLedger({ id, onClose }: { id: string; onClose: () => void }) {
  const [world, setWorld] = useState<Ledger | null>(null);
  const [failed, setFailed] = useState(false);
  const [tab, setTab] = useState<TabId | null>(null);
  const [sources, setSources] = useState(false);
  const [factOpen, setFactOpen] = useState(false);
  const [trends, setTrends] = useState(false);
  const panel = useRef<HTMLElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const drag = useSheetDrag(panel);

  useEffect(() => {
    let gone = false;
    WORLDS[`./worlds/${id}.ts`]().then((w) => !gone && setWorld(w), () => !gone && setFailed(true));
    return () => { gone = true; };
  }, [id]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key !== 'Escape') return;
      e.stopPropagation();
      if (trends) setTrends(false);
      else onClose();
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [onClose, trends]);
  useEffect(() => { body.current?.scrollTo(0, 0); }, [tab, sources]);
  useEffect(() => { if (world && tab && !sources) explorer.recordFound(`tab:${id}:${tab}`); }, [id, world, tab, sources]);

  return (
    <div className="space-ledger-box">
      <aside ref={panel} className="space-ledger" aria-label={`${world?.name ?? ''} ledger`}>
        <button className="sheet-handle" aria-label="Drag to raise or lower the ledger" {...drag}><span aria-hidden>◆</span></button>
        <button className="sl-close" onClick={onClose} aria-label="Close">×</button>
        {!world ? <p className="sl-wait">{failed ? 'This ledger could not be fetched. Try again later.' : 'Fetching…'}</p> : (
          <>
            <header className="panel-head" {...drag}>
              <h2>{world.name}</h2>
              <p>{world.line}</p>
            </header>
            <div className="sl-actions">
              {hasViews(world) && (
                <button className="sl-trends" onClick={() => setTrends(true)}>
                  <svg viewBox="0 0 24 24" aria-hidden><path d="M3 20h18M4 16l5-6 4 3 7-8" /></svg>
                  {FIGURES.some((p) => p.id === world.id) ? <>Trends &amp; <span className="sl-long">planet </span>ranks</> : 'Trends'}
                </button>
              )}
              <button aria-expanded={factOpen} onClick={() => setFactOpen(!factOpen)}>
                <svg viewBox="0 0 24 24" aria-hidden><path d="M6 4h11a2 2 0 0 1 2 2v12a2 2 0 0 0 2 2H8a2 2 0 0 1-2-2V4zM6 4a2 2 0 0 0-2 2v2h2M10 9h6M10 13h6" /></svg>
                Fact of the day
              </button>
            </div>
            {factOpen && <p className="sl-fact">{world.facts[DAY % world.facts.length]}</p>}
            <nav className="sl-tabs">
              {TABS.map((t) => (
                <button key={t.id} aria-pressed={!sources && tab === t.id} onClick={() => { setSources(false); setTab(tab === t.id && !sources ? null : t.id); }}>
                  <svg viewBox="0 0 24 24" aria-hidden><path d={t.icon} /></svg>
                  {t.label}
                </button>
              ))}
            </nav>
            <div className="sl-body" ref={body} key={sources ? 'sources' : tab ?? 'overview'}>
              {sources ? (
                <section className="sl-block">
                  <h3>Sources</h3>
                  <p className="sl-small sl-reviewed">Reviewed {world.updated}</p>
                  {CONTENDERS.some((c) => c.id === world.id) && <p className="sl-small">The habitability score is our own judgement, out of 100, of how well a place suits life as we know it. It is not a measurement, nor the chance that anything lives there.</p>}
                  <ul className="sl-sources">{world.sources.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noreferrer">{s.label}</a><span>{s.for}</span></li>)}</ul>
                </section>
              ) : tab === null ? <Overview world={world} /> : (
                <>
                  {tab === 'life' && <><p className="sl-intro">{world.lifeIntro}</p><Score here={world.id} /></>}
                  <Blocks blocks={world.tabs[tab]} />
                  {tab === 'life' && world.unprotected && (
                    <section className="sl-block">
                      <h3>Living there</h3>
                      {/* Weight and age over there: on the Earth they are only your own */}
                      {world.id !== 'earth' && <You id={world.id} gravity={world.gravity} />}
                      <p className="sl-small">{world.unprotected}</p>
                    </section>
                  )}
                </>
              )}
            </div>
            <footer>
              <button aria-pressed={sources} onClick={() => setSources(!sources)}>
                <svg viewBox="0 0 24 24" aria-hidden><path d="M4 19V5a2 2 0 0 1 2-2h13v15H6a2 2 0 0 0-2 2 2 2 0 0 0 2 2h13M8 7h7M8 11h5" /></svg>
                Sources
              </button>
            </footer>
          </>
        )}
      </aside>
      {world && trends && <PlanetWindow world={world} onClose={() => setTrends(false)} />}
    </div>
  );
}
