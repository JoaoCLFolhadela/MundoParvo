import { useCallback, useEffect, useState } from 'react';
import { SwayingEarth } from './components/SwayingEarth';
import { WorldMap } from './components/WorldMap';
import { CountryPanel } from './components/CountryPanel';
import { TrendsWindow } from './components/TrendsWindow';
import { AscensionPrompt } from './components/AscensionPrompt';
import { SettingsWindow } from './components/SettingsWindow';
import { RankMedal } from './components/RankMedal';
import { RankWindow } from './components/RankWindow';
import { RankToast } from './components/RankToast';
import { MissingToast } from './components/Catch';
import { BadgeToast } from './components/BadgeToast';
import { FirstPoints } from './components/FirstPoints';
import { IntroWindow } from './components/IntroWindow';
import { useIntro } from './hooks/useIntro';
import { standing } from './data/ranks';
import { countries } from './data';
import { AntarcticaPanel } from './components/AntarcticaPanel';
import { ANTARCTICA_ID } from './data/antarctica';
import { VaticanPanel } from './components/VaticanPanel';
import { VATICAN_ID } from './data/vatican/id';
import { useCountry } from './hooks/useCountry';
import { readLink, useCountryLink, type LedgerTab } from './hooks/useCountryLink';
import { CountrySearch } from './components/CountrySearch';
import type { CountryProfile } from './data/types';
import type { LedgerSpot } from './data/ledgerSpot';
import { explorer, useExplorer, usePlayTime } from './hooks/useExplorer';
import wordmark from './assets/wordmark.svg';
import wordmarkPhone from './assets/wordmark-phone.svg';
import wordmarkPhoneSpace from './assets/wordmark-phone-space.svg';
import wordmarkSpace from './assets/wordmark-space.svg';

const SECRET = 'olympus';
/** The bar's phone layout (index.css): the logo has its own smaller drawing there */
const PHONE = '(max-width: 700px)';

const today = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

/** Lands with a ledger of their own shape: they stay out of ranks and explorer progress */
const OWN_LEDGER = new Set([ANTARCTICA_ID, VATICAN_ID]);

// The headline also counts Vatican City, whose separate ledger is outside the rankings.
const NATION_COUNT = new Set([...Object.keys(countries), VATICAN_ID]).size;

export default function App() {
  // A country's own link opens straight on its ledger
  const [linked] = useState(() => readLink());
  const [selected, setSelected] = useState<{ id: string; name: string } | null>(linked.selected);
  const [tab, setTab] = useState<LedgerTab | null>(linked.tab);
  /** The row the last map press points at in the ledger: a fresh object each press */
  const [pointed, setPointed] = useState<{ id: string; row: string } | null>(null);
  /** The last search: a fresh object each time, so asking for the same country flies there again */
  const [found, setFound] = useState<{ id: string; name: string } | null>(null);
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
  /** The rank window, opened on the ranks (the shield) or on the quiz */
  const [rankOpen, setRankOpen] = useState<'ranks' | 'quiz' | 'badges' | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [inSpace, setInSpace] = useState(false);
  const intro = useIntro();
  const { rank, index: rankIndex, progress, points } = standing(ex);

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

  const select = (id: string, name: string, spot?: LedgerSpot) => {
    setSelected({ id, name });
    if (spot) setTab(spot.tab);
    setPointed(spot ? { id, row: spot.row } : null);
  };
  const closeLedger = useCallback(() => {
    setSelected(null);
    setTab(null);
  }, []);
  // However a ledger was opened (map, search or link), it counts as a land seen.
  // Antarctica is no nation and Vatican City has its own ledger outside the ranks, so neither does.
  useEffect(() => {
    if (selected && !OWN_LEDGER.has(selected.id)) explorer.recordCountry(selected.id);
  }, [selected]);
  useCountryLink({ selected, tab }, inSpace, (to) => {
    setSelected(to.selected);
    setTab(to.tab);
  });
  // The figure the Trends window opens on; none is its usual first one
  const [trendsOn, setTrendsOn] = useState<string>();
  const openTrends = (key?: string) => {
    setTrendsOn(key);
    setTrendsOpen(true);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' || (ex.prompt && !rankOpen)) return;
      // Close the top-most layer only: the intro, settings, rank or trends window first, then the ledger
      if (intro.open) intro.close();
      else if (settingsOpen) setSettingsOpen(false);
      else if (rankOpen) setRankOpen(null);
      else if (trendsOpen) setTrendsOpen(false);
      else closeLedger();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [intro, settingsOpen, rankOpen, trendsOpen, ex.prompt, closeLedger]);
  usePlayTime();

  return (
    <div className={`app${god ? ' god' : ''}${inSpace ? ' in-space' : ''}`}>
      <header className="topbar">
        <div className="title">
          {/* Both are always there, so the Sun is at the same point of its lap when one fades into the other */}
          <h1 className="wordmark">
            <span>
              <picture><source media={PHONE} srcSet={wordmarkPhone} /><img src={wordmark} alt="Mundo Parvo" /></picture>
              <SwayingEarth look="ivory" still={inSpace} />
            </span>
            <span className="wordmark-space">
              <picture><source media={PHONE} srcSet={wordmarkPhoneSpace} /><img src={wordmarkSpace} alt="" /></picture>
              <SwayingEarth look="moonlight" still={!inSpace} />
            </span>
          </h1>
          <p className="tagline">
            <span>{inSpace ? 'Seen from space' : god ? 'Seen from Olympus' : `Atlas of ${NATION_COUNT} nations`}</span>
            <small>{today}</small>
          </p>
        </div>
        <div className="controls">
          {inSpace ? (
            // Space puts its own search here (space/SpaceView)
            <div id="space-search" />
          ) : (
            <CountrySearch
              onPick={({ id, name }) => {
                setSettingsOpen(false);
                setRankOpen(null);
                setTrendsOpen(false);
                setFound({ id, name });
              }}
            />
          )}
          <div className="rank-btn">
            <button className="rank-open" onClick={() => setRankOpen('ranks')} aria-label={`Your rank: ${rank.name}. See all ranks`} title="Your rank">
              <RankMedal index={rankIndex} />
              <span className="rank-btn-text">
                {rank.name}
                <span className="meter" aria-hidden><i style={{ width: `${progress * 100}%` }} /></span>
              </span>
            </button>
            <button className="rank-btn-quiz" onClick={() => setRankOpen('quiz')}>Quiz</button>
          </div>
          <button className="settings-btn" onClick={() => setSettingsOpen(true)} aria-label="Settings" title="Settings">
            <svg viewBox="0 0 24 24" aria-hidden>
              <path d="M10.3 2h3.4l.5 2.7 1.7.7 2.3-1.6 2.4 2.4-1.6 2.3.7 1.7 2.7.5v3.4l-2.7.5-.7 1.7 1.6 2.3-2.4 2.4-2.3-1.6-1.7.7-.5 2.7h-3.4l-.5-2.7-1.7-.7-2.3 1.6-2.4-2.4 1.6-2.3-.7-1.7-2.7-.5v-3.4l2.7-.5.7-1.7-1.6-2.3 2.4-2.4 2.3 1.6 1.7-.7z" />
              <circle cx="12" cy="12" r="3.4" />
            </svg>
          </button>
        </div>
      </header>
      <main className="stage">
        <WorldMap selectedId={selected?.id ?? null} onSelect={select} onClose={closeLedger} god={god} find={found} inSpace={inSpace} onSpace={setInSpace} />
        {selected?.id === ANTARCTICA_ID && <AntarcticaPanel onClose={closeLedger} />}
        {selected?.id === VATICAN_ID && <VaticanPanel onClose={closeLedger} />}
        {selected && !OWN_LEDGER.has(selected.id) && shown && !OWN_LEDGER.has(shown.id) && (
          <CountryPanel
            country={shown.profile}
            id={shown.id}
            fallbackName={shown.name}
            tab={tab}
            pointed={pointed}
            onTab={setTab}
            onClose={closeLedger}
            onOpenTrends={openTrends}
          />
        )}
        {trendsOpen && profile && (
          <TrendsWindow iso3={profile.iso3} name={profile.name} start={trendsOn} onClose={() => setTrendsOpen(false)} />
        )}
        <div className="toasts">
          <MissingToast />
          <RankToast index={rankIndex} hidden={rankOpen !== null} onOpen={() => setRankOpen('ranks')} />
          <FirstPoints points={points} hidden={intro.open || rankOpen !== null} onOpen={() => setRankOpen('ranks')} />
          <BadgeToast hidden={rankOpen !== null} onOpen={() => setRankOpen('badges')} />
        </div>
        {rankOpen && <RankWindow start={rankOpen} inSpace={inSpace} onClose={() => setRankOpen(null)} />}
        {settingsOpen && (
          <SettingsWindow
            onClose={() => setSettingsOpen(false)}
            onIntro={() => {
              setSettingsOpen(false);
              intro.show();
            }}
          />
        )}
        {intro.open && <IntroWindow onClose={intro.close} />}
        {/* Not over a quiz: the time played can run out in the middle of a question */}
        {ex.prompt && ex.unlockedBy && !rankOpen && <AscensionPrompt reason={ex.unlockedBy} />}
      </main>
    </div>
  );
}
