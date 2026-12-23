import { useEffect, useRef, useState } from 'react';
import { useSheetDrag } from '../../hooks/useSheetDrag';
import { Bars, Blocks, Picture } from './Blocks';
import { Life } from './Life';
import { FIGURES, TILES, rankOf } from './planets';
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
function You({ id }: { id: string }) {
  const [kg, setKg] = useState('70');
  const [age, setAge] = useState('30');
  const f = FIGURES.find((p) => p.id === id)!;
  const earth = FIGURES.find((p) => p.id === 'earth')!;
  const round = (v: number) => (Number.isFinite(v) && v > 0 ? Number(v.toFixed(v < 10 ? 1 : 0)).toLocaleString('en-GB') : '–');
  return (
    <div className="sl-you">
      <label>Your weight <span><input inputMode="numeric" value={kg} onChange={(e) => setKg(e.target.value)} /> kg</span></label>
      <p>feels like <b>{round(Number(kg) * f.gravity)} kg</b></p>
      <label>Your age <span><input inputMode="numeric" value={age} onChange={(e) => setAge(e.target.value)} /> years</span></label>
      <p>is <b>{round((Number(age) * earth.year) / f.year)} years</b> there</p>
    </div>
  );
}

function Overview({ world }: { world: Ledger }) {
  const [open, setOpen] = useState<string | null>(null);
  const f = FIGURES.find((p) => p.id === world.id);
  const earth = FIGURES.find((p) => p.id === 'earth')!;
  const fact = world.facts[DAY % world.facts.length];
  const shown = TILES.find((t) => t.key === open);
  return (
    <>
      <Picture photo={world.hero} className="hero" />
      <p className="sl-fact"><b>Fact of the day</b>{fact}</p>
      {f && (
        <div className="sl-tiles">
          {TILES.map((t) => (
            <button key={t.key} aria-expanded={open === t.key} onClick={() => setOpen(open === t.key ? null : t.key)}>
              <span>{t.label}</span>
              <b>{t.value(f)}</b>
              <small>{t.versus(f, earth)}</small>
              <small className="rank">{rankOf(f, t)}</small>
            </button>
          ))}
        </div>
      )}
      {shown && (
        <Bars
          unit={{ across: 'km', gravity: 'g', day: 'h', year: 'days', warm: '°C', moons: '' }[shown.key]}
          bars={[...FIGURES].sort((a, b) => b[shown.key] - a[shown.key]).map((p) => ({ label: p.name, value: Math.round(p[shown.key] * 100) / 100, here: p.id === world.id }))}
        />
      )}
      <dl className="sl-rows">{world.about.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      {f && <section className="sl-block"><h3>You on {world.name}</h3><You id={world.id} /></section>}
      <section className="sl-block"><h3>Without a suit</h3><p>{world.unprotected}</p></section>
    </>
  );
}

/** The ledger of a planet or the Moon: the space counterpart of a country's */
export default function WorldLedger({ id, onClose }: { id: string; onClose: () => void }) {
  const [world, setWorld] = useState<Ledger | null>(null);
  const [failed, setFailed] = useState(false);
  const [tab, setTab] = useState<TabId | null>(null);
  const [sources, setSources] = useState(false);
  const panel = useRef<HTMLElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const drag = useSheetDrag(panel);

  useEffect(() => {
    let gone = false;
    WORLDS[`./worlds/${id}.ts`]().then((w) => !gone && setWorld(w), () => !gone && setFailed(true));
    return () => { gone = true; };
  }, [id]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { e.stopPropagation(); onClose(); } };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [onClose]);
  useEffect(() => { body.current?.scrollTo(0, 0); }, [tab, sources]);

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
                  <ul className="sl-sources">{world.sources.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noreferrer">{s.label}</a><span>{s.for}</span></li>)}</ul>
                </section>
              ) : tab === null ? <Overview world={world} /> : (
                <>
                  {tab === 'life' && <><p className="sl-intro">{world.lifeIntro}</p><Life here={world.id} /></>}
                  <Blocks blocks={world.tabs[tab]} />
                </>
              )}
            </div>
            <footer>
              <button aria-pressed={sources} onClick={() => setSources(!sources)}>Sources</button>
              <span>Reviewed {world.updated}</span>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}
