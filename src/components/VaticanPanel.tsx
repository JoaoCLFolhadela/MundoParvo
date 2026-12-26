import { useRef, useState } from 'react';
import { FACTS, FLAG, INTRO, OVERVIEW, OVERVIEW_VIEW, REVIEWED, VATICAN_ID, VIEWS } from '../data/vatican';
import type { VaticanBlock, VaticanPhoto, VaticanTab } from '../data/vatican/types';
import { factOfTheDay } from '../data/factOfTheDay';
import { monthYear } from '../data/reviewed';
import { mustCredit } from '../data/photoCredit';
import { explorer, useGodMode } from '../hooks/useExplorer';
import { useSheetDrag } from '../hooks/useSheetDrag';
import { SourceDot } from './SourceDot';
import { ShareButton } from './ShareButton';
import { Tip } from './Tip';

const TABS: { id: VaticanTab; label: string; icon: string }[] = [
  { id: 'rule', label: 'Rule', icon: 'M9 9a5 5 0 1 0 0 .1M12.5 12.5L20 20M17 17l2-2' },
  { id: 'people', label: 'People', icon: 'M12 4a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zM5 20c0-4 3-6 7-6s7 2 7 6' },
  { id: 'place', label: 'Place', icon: 'M12 2v4M10 4h4M6 14a6 8 0 0 1 12 0M4 21h16M6 14v7m12-7v7M10 21v-4a2 2 0 0 1 4 0v4' },
  { id: 'treasures', label: 'Treasures', icon: 'M5 4h14v16H5zM8 16l3-4 2 3 2-2 2 3' },
  { id: 'history', label: 'History', icon: 'M6 3h12M6 21h12M7 3c0 5 5 6 5 9s-5 4-5 9m10-18c0 5-5 6-5 9s5 4 5 9' },
];

function Block({ block }: { block: VaticanBlock }) {
  return (
    <section className="ledger-section" data-anchor={block.title}>
      <h3>{block.title}</h3>
      {block.intro && <p className="intro">{block.intro}</p>}
      {block.rows?.map((r) => (
        <div className="stat" key={r.label}>
          <SourceDot c={r.confidence} law label={r.label} detail={r.note && <p>{r.note}</p>} />
          <span className="stat-label">{r.label}</span>
          <span className={`stat-value${r.value.length <= 18 ? ' short' : ''}`}>{r.value}</span>
        </div>
      ))}
      {block.items && (
        <ol className="roster">
          {block.items.map((i) => <Tip as="li" key={i.name} text={i.detail}><strong>{i.name}</strong></Tip>)}
        </ol>
      )}
      {block.timeline && (
        <ol className="timeline">
          {block.timeline.map((h) => <li key={h.year + h.event}><span className="when">{h.year}</span><p>{h.event}</p></li>)}
        </ol>
      )}
    </section>
  );
}

function Picture({ photo }: { photo: VaticanPhoto }) {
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

/** Vatican City's own ledger: a country's panel, with sections that fit a state run by a church. */
export function VaticanPanel({ onClose }: { onClose: () => void }) {
  // As on a country: no tab is the overview, and clicking the open tab goes back to it
  const [tab, setTab] = useState<VaticanTab | null>(null);
  const [sources, setSources] = useState(false);
  const [factOpen, setFactOpen] = useState(false);
  const god = useGodMode();
  const panelRef = useRef<HTMLElement>(null);
  const drag = useSheetDrag(panelRef);
  const fact = factOfTheDay({ id: VATICAN_ID, facts: FACTS });
  const view = tab ? VIEWS[tab] : OVERVIEW_VIEW;
  const photo = view.photo && !mustCredit(view.photo.credit) ? view.photo : null;

  return (
    <aside ref={panelRef} className={`panel${god ? ' god' : ''}`} aria-label="Vatican City ledger">
      <button className="sheet-handle" aria-label="Drag to raise or lower the ledger" {...drag}>
        <span aria-hidden>◆</span>
      </button>
      <div className="panel-inner">
        <button className="close" onClick={onClose} aria-label="Close">✕</button>
        <header className="panel-head" {...drag}>
          <div className="flag-slot"><img className="flag-frame" src={FLAG} alt="Flag of Vatican City" /></div>
          <div><h2>Vatican City</h2></div>
        </header>
        <div className="head-actions">
          <button className={`fact-btn${factOpen ? ' open' : ''}`} onClick={() => { setFactOpen(!factOpen); if (!factOpen) explorer.recordFact(VATICAN_ID); }} aria-expanded={factOpen} title="A new fact every day">
            <svg viewBox="0 0 24 24" aria-hidden><path d="M6 4h11a2 2 0 0 1 2 2v12a2 2 0 0 0 2 2H8a2 2 0 0 1-2-2V4zM6 4a2 2 0 0 0-2 2v2h2M10 9h6M10 13h6" /></svg>
            Fact<span className="fact-long"> of the day</span>
          </button>
          <ShareButton name="Vatican City" />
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
                  {photo && (
                    <li>
                      <div className="src-line"><strong>Photo</strong></div>
                      <p className="src-note">{photo.credit}</p>
                      <a className="src-name" href={photo.page} target="_blank" rel="noreferrer">Wikimedia Commons</a>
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
              {view.blocks.map((b) => <Block key={b.title} block={b} />)}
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
