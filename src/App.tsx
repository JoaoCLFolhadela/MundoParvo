import { useCallback, useEffect, useState } from 'react';
import { WorldMap } from './components/WorldMap';
import { CountryPanel } from './components/CountryPanel';
import { TrendsWindow } from './components/TrendsWindow';
import { AscensionPrompt } from './components/AscensionPrompt';
import { CurrencyPicker } from './components/CurrencyPicker';
import { LayerIcon } from './components/LayerIcons';
import { RankWindow } from './components/RankWindow';
import { RankToast } from './components/RankToast';
import { standing } from './data/ranks';
import { countries } from './data';
import { useCountry } from './hooks/useCountry';
import type { CountryProfile } from './data/types';
import { explorer, useExplorer } from './hooks/useExplorer';
import wordmark from './assets/wordmark.svg';

const SECRET = 'olympus';

const today = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

export default function App() {
  const [selected, setSelected] = useState<{ id: string; name: string } | null>(null);
  const [trendsOpen, setTrendsOpen] = useState(false);
  // Undefined for the moment a charted ledger is still being fetched
  const profile = useCountry(selected?.id);
  // The ledger on show: while the next country's ledger is fetched the last one stays up, so the panel
  // is never torn down between two countries and keeps its tab, scroll and height for comparing
  const [shown, setShown] = useState<{ id: string; name: string; profile: CountryProfile | null } | null>(null);
  useEffect(() => {
    if (!selected) setShown(null);
    else if (profile !== undefined) setShown({ ...selected, profile });
  }, [selected, profile]);
  const ex = useExplorer();
  const god = ex.mode === 'god';
  const [rankOpen, setRankOpen] = useState(false);
  const { rank, index: rankIndex } = standing(ex);

  // The hidden shortcut: type "olympus" anywhere (outside text fields) to be offered God mode early
  useEffect(() => {
    let typed = '';
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key.length !== 1) return;
      typed = (typed + e.key.toLowerCase()).slice(-SECRET.length);
      if (typed === SECRET) explorer.secret();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const select = (id: string, name: string) => {
    setSelected({ id, name });
    explorer.recordCountry(id);
  };
  const closeLedger = useCallback(() => setSelected(null), []);
  const openTrends = () => {
    setTrendsOpen(true);
    explorer.recordTrends();
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' || ex.prompt) return;
      // Close the top-most layer only: the rank or trends window first, then the ledger
      if (rankOpen) setRankOpen(false);
      else if (trendsOpen) setTrendsOpen(false);
      else setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [rankOpen, trendsOpen, ex.prompt]);

  return (
    <div className={`app${god ? ' god' : ''}`}>
      <header className="topbar">
        <div className="title">
          <h1><img className="wordmark" src={wordmark} alt="Mundo Parvo" /></h1>
          <span className="tagline">{god ? 'Seen from Olympus' : 'Atlas of Nations'}</span>
        </div>
        <div className="topbar-stats">
          {ex.unlockedBy && (
            <div className="mode-switch" role="radiogroup" aria-label="Viewing mode">
              <button role="radio" aria-checked={!god} className={!god ? 'active' : ''} onClick={() => explorer.setMode('observer')} title="Simple view: the essentials first">
                ◉<span className="mode-label"> Observer</span>
              </button>
              <button role="radio" aria-checked={god} className={god ? 'active' : ''} onClick={() => explorer.setMode('god')} title="Everything at once: map modes and more">
                ♛<span className="mode-label"> God</span>
              </button>
            </div>
          )}
          <button className="rank-btn" onClick={() => setRankOpen(true)} aria-label={`Your rank: ${rank.name}. Open ranks and the quiz`} title="Your rank and the quiz">
            <LayerIcon id="compass" /><span className="rank-name">{rank.name} ·</span><span className="rank-quiz">Quiz</span>
          </button>
          <span className="charted" title="Countries with a full ledger">⚑ {Object.keys(countries).length}<span className="charted-word"> charted</span></span>
          <CurrencyPicker />
          <span className="date">{today}</span>
        </div>
      </header>
      <main className="stage">
        <WorldMap selectedId={selected?.id ?? null} onSelect={select} onClose={closeLedger} god={god} />
        {selected && shown && (
          <CountryPanel
            country={shown.profile}
            id={shown.id}
            fallbackName={shown.name}
            onClose={() => setSelected(null)}
            onOpenTrends={openTrends}
          />
        )}
        {trendsOpen && profile && (
          <TrendsWindow iso3={profile.iso3} name={profile.name} onClose={() => setTrendsOpen(false)} />
        )}
        <RankToast index={rankIndex} hidden={rankOpen} onOpen={() => setRankOpen(true)} />
        {rankOpen && <RankWindow onClose={() => setRankOpen(false)} />}
        {ex.prompt && ex.unlockedBy && <AscensionPrompt reason={ex.unlockedBy} />}
      </main>
    </div>
  );
}
