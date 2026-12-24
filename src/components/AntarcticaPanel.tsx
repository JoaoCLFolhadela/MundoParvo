import { useRef, useState, type ReactNode } from 'react';
import {
  ANTARCTICA_ID, CLAIMS, CLAIMS_NOTE, CLIMATE, FACTS, ICE, INTRO, LIFE, OVERVIEW, PEOPLE, PHOTOS, REVIEWED, SOURCES,
  STATIONS, TIMELINE, TREATY, type Photo, type Row,
} from '../data/antarctica';
import { factOfTheDay } from '../data/factOfTheDay';
import { monthYear } from '../data/reviewed';
import { mustCredit } from '../data/photoCredit';
import { explorer, useGodMode } from '../hooks/useExplorer';
import { useSheetDrag } from '../hooks/useSheetDrag';
import { PolarChart } from './PolarChart';
import { SourceDot } from './SourceDot';
import type { Source } from '../data/types';

type Tab = 'treaty' | 'stations' | 'ice' | 'life' | 'history';

const TABS: { id: Tab; label: string; icon: string }[] = [
  { id: 'treaty', label: 'Treaty', icon: 'M6 3h9l4 4v14H6zM14 3v5h5M9 12h7M9 16h7' },
  { id: 'stations', label: 'Stations', icon: 'M5 10h14v6H5zM8 16v5m8-5v5M12 10V4l4 2-4 2' },
  { id: 'ice', label: 'Ice', icon: 'M12 3v18M4 7.5l16 9M20 7.5l-16 9' },
  { id: 'life', label: 'Life', icon: 'M12 3c-3 0-4 3-4 6-3 3-3 6-3 8 1 0 2-1 3-2 0 4 2 5 4 5s4-1 4-5c1 1 2 2 3 2 0-2 0-5-3-8 0-3-1-6-4-6zM11 8h2' },
  { id: 'history', label: 'History', icon: 'M6 3h12M6 21h12M7 3c0 5 5 6 5 9s-5 4-5 9m10-18c0 5-5 6-5 9s5 4 5 9' },
];

/** Which photo heads which view, and which sources each view lists. */
const VIEW: Record<Tab | 'overview', { photo?: Photo; sources: Source[] }> = {
  overview: { photo: PHOTOS.ice, sources: [SOURCES.continent] },
  treaty: { sources: [SOURCES.treaty, SOURCES.claims] },
  stations: { photo: PHOTOS.station, sources: [SOURCES.stations, SOURCES.continent, SOURCES.tourism] },
  ice: { sources: [SOURCES.continent, SOURCES.iceSheet] },
  life: { photo: PHOTOS.emperor, sources: [SOURCES.wildlife, SOURCES.penguin] },
  history: { photo: PHOTOS.history, sources: [SOURCES.history, SOURCES.continent, SOURCES.iceMemory] },
};

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="ledger-section" data-anchor={title}>
      <h3>{title}</h3>
      {children}
    </section>
  );
}

function Rows({ rows }: { rows: Row[] }) {
  return (
    <>
      {rows.map((r) => (
        <div className="stat" key={r.label}>
          <SourceDot c={r.confidence} law label={r.label} detail={r.note && <p>{r.note}</p>} />
          <span className="stat-label">{r.label}</span>
          <span className={`stat-value${r.value.length <= 18 ? ' short' : ''}`}>{r.value}</span>
        </div>
      ))}
    </>
  );
}

function Picture({ photo }: { photo: Photo }) {
  return (
    <figure className="polar-photo">
      <img src={photo.image} alt={photo.caption} />
      <figcaption>
        {photo.caption}
        {mustCredit(photo.credit) && <a href={photo.page} target="_blank" rel="noreferrer">Photo: {photo.credit}</a>}
      </figcaption>
    </figure>
  );
}

function Claims() {
  const [lit, setLit] = useState<string | null>(null);
  return (
    <Section title="Who claims what">
      <PolarChart show="claims" lit={lit} onLit={setLit} />
      <ul className="polar-key">
        {CLAIMS.map((c) => (
          <li key={c.who}>
            <button className={lit === c.who ? 'lit' : ''} onClick={() => setLit(lit === c.who ? null : c.who)} aria-pressed={lit === c.who}>
              <i style={{ background: c.color }} />
              <strong>{c.who}</strong>
              <span>{c.span}</span>
            </button>
          </li>
        ))}
        <li><button disabled><i className="nobody" /><strong>Nobody</strong><span>150°W to 90°W</span></button></li>
      </ul>
      <p className="intro">{CLAIMS_NOTE}</p>
    </Section>
  );
}

function Bases() {
  const [lit, setLit] = useState<string | null>(null);
  return (
    <Section title="Stations">
      <PolarChart show="stations" lit={lit} onLit={setLit} />
      <ul className="polar-key stations">
        {STATIONS.map((s) => (
          <li key={s.name}>
            <button className={lit === s.name ? 'lit' : ''} onClick={() => setLit(lit === s.name ? null : s.name)} aria-pressed={lit === s.name}>
              <strong>{s.name}</strong>
              <span>{s.who} · {s.since}{s.summerOnly ? ' · summer only' : ''}</span>
            </button>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/** Antarctica's own ledger: the panel of a country, with sections that fit a land no one owns. */
export function AntarcticaPanel({ onClose }: { onClose: () => void }) {
  // As on a country: no tab is the overview, and clicking the open tab goes back to it
  const [tab, setTab] = useState<Tab | null>(null);
  const [sources, setSources] = useState(false);
  const [factOpen, setFactOpen] = useState(false);
  const god = useGodMode();
  const panelRef = useRef<HTMLElement>(null);
  const drag = useSheetDrag(panelRef);
  const fact = factOfTheDay({ id: ANTARCTICA_ID, facts: FACTS });
  const view = VIEW[tab ?? 'overview'];
  const photoSources = view.photo && !mustCredit(view.photo.credit) ? view.photo : null;

  return (
    <aside ref={panelRef} className={`panel${god ? ' god' : ''}`} aria-label="Antarctica ledger">
      <button className="sheet-handle" aria-label="Drag to raise or lower the ledger" {...drag}>
        <span aria-hidden>◆</span>
      </button>
      <div className="panel-inner">
        <button className="close" onClick={onClose} aria-label="Close">✕</button>
        <header className="panel-head" {...drag}>
          <div className="crest">
            <svg className="polar-crest" viewBox="0 0 24 24" aria-hidden><path d="M12 2v20M3.3 7l17.4 10M20.7 7L3.3 17M9 3.5l3 2.5 3-2.5M9 20.5l3-2.5 3 2.5" /></svg>
          </div>
          <div>
            <h2>Antarctica</h2>
            <p className="subtitle">No nation · No capital</p>
          </div>
        </header>
        <div className="head-actions">
          <button className={`fact-btn${factOpen ? ' open' : ''}`} onClick={() => { setFactOpen(!factOpen); if (!factOpen) explorer.recordFact(ANTARCTICA_ID); }} aria-expanded={factOpen} title="A new fact every day">
            <svg viewBox="0 0 24 24" aria-hidden><path d="M6 4h11a2 2 0 0 1 2 2v12a2 2 0 0 0 2 2H8a2 2 0 0 1-2-2V4zM6 4a2 2 0 0 0-2 2v2h2M10 9h6M10 13h6" /></svg>
            Fact<span className="fact-long"> of the day</span>
          </button>
        </div>
        {fact && factOpen && <div className="fact"><p>{fact}</p></div>}
        <nav className="tabs">
          {TABS.map((t) => (
            <button key={t.id} className={tab === t.id ? 'active' : ''} onClick={() => { setTab(tab === t.id ? null : t.id); setSources(false); }} aria-pressed={tab === t.id}>
              <svg viewBox="0 0 24 24" aria-hidden><path d={t.icon} /></svg>
              {t.label}
            </button>
          ))}
        </nav>
        <div className="ledger" key={`${sources ? 'sources ' : ''}${tab ?? 'overview'}`}>
          {sources ? (
            <div className="sources-view">
              <div className="sources-head">
                <h3>Sources · {TABS.find((t) => t.id === tab)?.label ?? 'Overview'}</h3>
                <button className="sources-back" onClick={() => setSources(false)}>Back to ledger</button>
              </div>
              <p className="src-note">Reviewed {monthYear(REVIEWED)}</p>
              <section className="sources-group">
                <ul>
                  {view.sources.map((s) => (
                    <li key={s.url}><a className="src-name" href={s.url} target="_blank" rel="noreferrer">{s.name}</a></li>
                  ))}
                  {photoSources && (
                    <li>
                      <div className="src-line"><strong>Photo</strong></div>
                      <p className="src-note">{photoSources.credit}</p>
                      <a className="src-name" href={photoSources.page} target="_blank" rel="noreferrer">Wikimedia Commons</a>
                    </li>
                  )}
                </ul>
              </section>
            </div>
          ) : (
            <>
              {view.photo && <Picture photo={view.photo} />}
              {tab === null && (
                <>
                  <p className="intro center">{INTRO}</p>
                  <dl className="overview-facts">
                    {OVERVIEW.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
                  </dl>
                </>
              )}
              {tab === 'treaty' && (
                <>
                  <Claims />
                  <Section title="Antarctic Treaty"><Rows rows={TREATY} /></Section>
                </>
              )}
              {tab === 'stations' && (
                <>
                  <Section title="Who is there"><Rows rows={PEOPLE} /></Section>
                  <Bases />
                </>
              )}
              {tab === 'ice' && (
                <>
                  <Section title="Ice sheet"><Rows rows={ICE} /></Section>
                  <Section title="Climate"><Rows rows={CLIMATE} /></Section>
                </>
              )}
              {tab === 'life' && <Section title="Wildlife"><Rows rows={LIFE} /></Section>}
              {tab === 'history' && (
                <Section title="Chronicle">
                  <ol className="timeline">
                    {TIMELINE.map((h) => <li key={h.year}><span className="when">{h.year}</span><p>{h.event}</p></li>)}
                  </ol>
                </Section>
              )}
            </>
          )}
        </div>
        <footer className="panel-foot">
          <span aria-hidden />
          <button className={`sources-btn${sources ? ' active' : ''}`} onClick={() => setSources((o) => !o)} aria-pressed={sources}>
            <svg viewBox="0 0 24 24" aria-hidden><path d="M4 19V5a2 2 0 0 1 2-2h13v15H6a2 2 0 0 0-2 2 2 2 0 0 0 2 2h13M8 7h7M8 11h5" /></svg>
            Sources
          </button>
        </footer>
      </div>
    </aside>
  );
}
