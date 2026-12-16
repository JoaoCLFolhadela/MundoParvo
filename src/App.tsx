import { useEffect, useState } from 'react';
import { WorldMap } from './components/WorldMap';
import { CountryPanel } from './components/CountryPanel';
import { TrendsWindow } from './components/TrendsWindow';
import { countries } from './data';

const today = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

export default function App() {
  const [selected, setSelected] = useState<{ id: string; name: string } | null>(null);
  const [trendsOpen, setTrendsOpen] = useState(false);
  const profile = selected ? countries[selected.id] ?? null : null;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      // Close the top-most layer only: the trends window first, then the ledger
      if (trendsOpen) setTrendsOpen(false);
      else setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [trendsOpen]);

  return (
    <div className="app">
      <header className="topbar">
        <div className="title">
          <span className="emblem">◈</span>
          <h1>Mundo Parvo</h1>
          <span className="tagline">Atlas of Nations</span>
        </div>
        <div className="topbar-stats">
          <span title="Countries with a full ledger">⚑ {Object.keys(countries).length} charted</span>
          <span className="date">{today}</span>
        </div>
      </header>
      <main className="stage">
        <WorldMap selectedId={selected?.id ?? null} onSelect={(id, name) => setSelected({ id, name })} />
        {selected && (
          <CountryPanel
            key={selected.id}
            country={profile}
            fallbackName={selected.name}
            onClose={() => setSelected(null)}
            onOpenTrends={() => setTrendsOpen(true)}
          />
        )}
        {trendsOpen && profile && (
          <TrendsWindow iso3={profile.iso3} name={profile.name} onClose={() => setTrendsOpen(false)} />
        )}
      </main>
    </div>
  );
}
