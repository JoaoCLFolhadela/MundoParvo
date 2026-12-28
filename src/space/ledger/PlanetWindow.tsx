import { useState } from 'react';
import { createPortal } from 'react-dom';
import { Curve } from './Blocks';
import { Ranking } from './Life';
import { FIGURES, TILES } from './planets';
import { CONTENDERS } from './habitability';
import type { Block, WorldLedger } from './types';

const num = (v: number) => v.toLocaleString('en-GB');
const UNITS = { across: 'km', gravity: 'g', day: 'hours', year: 'days', warm: '°C', moons: 'moons' };

/** The eight planets side by side in one figure, this one marked */
function Ranks({ id }: { id: string }) {
  const [key, setKey] = useState(TILES[0].key);
  const all = [...FIGURES].sort((a, b) => b[key] - a[key]);
  const max = Math.max(...all.map((p) => Math.abs(p[key])), 1);
  return (
    <>
      <div className="sl-picks">
        {TILES.map((t) => <button key={t.key} aria-pressed={key === t.key} onClick={() => setKey(t.key)}>{t.label}</button>)}
      </div>
      <ol className="sl-bars">
        {all.map((p) => (
          <li key={p.id} className={p.id === id ? 'here' : ''}>
            <span>{p.name}</span>
            <span className="sl-meter"><i style={{ width: `${(Math.abs(p[key]) / max) * 100}%` }} /></span>
            <b>{num(Math.round(p[key] * 100) / 100).replace('-', '−')} {UNITS[key]}</b>
          </li>
        ))}
      </ol>
    </>
  );
}

/** Where a planet's charts and comparisons live, as a country's do in its trends window */
/** What the trends window can show of a world. With nothing, its button is left out */
const viewsOf = (world: WorldLedger) => {
  const curves = Object.values(world.tabs).flat().some((b) => b.type === 'curve');
  return [...(FIGURES.some((p) => p.id === world.id) ? ['Planet ranks'] : []), ...(CONTENDERS.some((c) => c.id === world.id) ? ['Habitability'] : []), ...(curves ? ['Trends'] : [])];
};
export const hasViews = (world: WorldLedger) => viewsOf(world).length > 0;

export function PlanetWindow({ world, onClose }: { world: WorldLedger; onClose: () => void }) {
  const curves = Object.values(world.tabs).flat().filter((b): b is Extract<Block, { type: 'curve' }> => b.type === 'curve');
  const views = viewsOf(world);
  const [view, setView] = useState(views[0]);
  return createPortal(
    <div className="modal-backdrop" onClick={onClose}>
      <div className="trends-window sl-window" onClick={(e) => e.stopPropagation()} role="dialog" aria-label={`${views.length > 1 ? 'Trends and ranks' : 'Trends'} of ${world.name}`}>
        <button className="sl-close" onClick={onClose} aria-label="Close">×</button>
        <header className="window-head"><h2>{world.name}: {views.length > 1 ? 'trends & ranks' : 'trends'}</h2></header>
        <nav className="sl-tabs">
          {views.map((v) => <button key={v} aria-pressed={view === v} onClick={() => setView(v)}>{v}</button>)}
        </nav>
        <div className="sl-body">
          {view === 'Planet ranks' && <Ranks id={world.id} />}
          {view === 'Habitability' && <Ranking here={world.id} />}
          {view === 'Trends' && curves.map((c) => <section key={c.title} className="sl-block"><h3>{c.title}</h3><Curve {...c} /></section>)}
        </div>
      </div>
    </div>,
    document.body,
  );
}
