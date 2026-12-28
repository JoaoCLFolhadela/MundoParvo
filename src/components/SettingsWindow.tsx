import { useState } from 'react';
import { setCurrency, useCurrency } from '../hooks/useCurrency';
import { setLeaveOutTiny, useUncounted } from '../hooks/useUncounted';
import { currencyName, symbolOf } from '../data/money';
import { explorer, useExplorer } from '../hooks/useExplorer';
import { AppSources } from './AppSources';
import { LayerIcon } from './LayerIcons';
import { setSound, soundWanted } from '../sound';

/** The app's settings, plus the sources that are not tied to one country. Everything is kept on this device. */
export function SettingsWindow({ onClose, onIntro }: { onClose: () => void; onIntro: () => void }) {
  const [sources, setSources] = useState(false);
  return (
    <div className="modal-backdrop rank-backdrop" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className={`rank-window settings-window panel-inner${sources ? ' tall' : ''}`} role="dialog" aria-modal="true" aria-label={sources ? 'Sources' : 'Settings'}>
        <button className="close" onClick={onClose} aria-label="Close">✕</button>
        <div className="settings-head">
          {sources && (
            <button className="settings-back" onClick={() => setSources(false)} aria-label="Back to settings">
              <svg viewBox="0 0 24 24" aria-hidden><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
            </button>
          )}
          <h2>{sources ? 'Sources' : 'Settings'}</h2>
        </div>
        <div className="settings-body" key={sources ? 'sources' : 'settings'}>
          {sources ? (
            <AppSources />
          ) : (
            <>
              <ViewSetting />
              <MoneySetting />
              <RankingSetting />
              <SoundSetting />
              <button className="settings-row" onClick={onIntro}>
                <span>Introduction</span>
                <span aria-hidden>›</span>
              </button>
              <button className="settings-row" onClick={() => setSources(true)}>
                <span>Sources</span>
                <span aria-hidden>›</span>
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/** Observer or God mode: offered only once God mode has been earned. */
function ViewSetting() {
  const { mode, unlockedBy } = useExplorer();
  if (!unlockedBy) return null;
  const god = mode === 'god';
  return (
    <div className="settings-row">
      <span>
        View
        <small>{god ? 'All map layers' : 'The essentials'}</small>
      </span>
      <div className="settings-control settings-view" role="radiogroup" aria-label="Viewing mode">
        <button role="radio" aria-checked={!god} className={!god ? 'active' : ''} onClick={() => explorer.setMode('observer')}>
          <LayerIcon id="eye" />Observer
        </button>
        <button role="radio" aria-checked={god} className={god ? 'active' : ''} onClick={() => explorer.setMode('god')}>
          <LayerIcon id="crown" />God
        </button>
      </div>
    </div>
  );
}

/** Whether the tiniest places take part in world rankings. */
function RankingSetting() {
  const out = useUncounted().size > 0;
  return (
    <div className="settings-row">
      <span>
        Microstates
        <small>Like Monaco or Nauru</small>
      </span>
      <div className="settings-control settings-view" role="radiogroup" aria-label="Microstates in world rankings">
        <button role="radio" aria-checked={!out} className={out ? '' : 'active'} onClick={() => setLeaveOutTiny(false)}>Ranked</button>
        <button role="radio" aria-checked={out} className={out ? 'active' : ''} onClick={() => setLeaveOutTiny(true)}>Left out</button>
      </div>
    </div>
  );
}

/** The sound in space: the films and the station's fans. */
function SoundSetting() {
  const [on, setOn] = useState(soundWanted);
  const turn = (to: boolean) => { setSound(to); setOn(to); };
  return (
    <div className="settings-row">
      <span>
        Sound
        <small>Out in space</small>
      </span>
      <div className="settings-control settings-view" role="radiogroup" aria-label="Sound">
        <button role="radio" aria-checked={on} className={on ? 'active' : ''} onClick={() => turn(true)}>On</button>
        <button role="radio" aria-checked={!on} className={on ? '' : 'active'} onClick={() => turn(false)}>Off</button>
      </div>
    </div>
  );
}

/** The one currency all money is shown in. Euros unless the visitor picks another. */
function MoneySetting() {
  const { current, codes, detected } = useCurrency();
  if (!current) return null;
  const label = (c: string) => `${c} · ${currencyName(c)}`;
  return (
    <label className="settings-row">
      <span>
        Money
        {current.code !== 'EUR' && <small>€1 = {symbolOf(current.code)} {current.rate.toLocaleString('en-GB', { maximumFractionDigits: 2 })} ({current.year})</small>}
      </span>
      <select className="settings-control" value={current.code} onChange={(e) => setCurrency(e.target.value)} aria-label="Show money in">
        <option value="EUR">{label('EUR')}</option>
        {detected !== 'EUR' && <option value={detected}>{label(detected)}</option>}
        {codes.filter((c) => c !== 'EUR' && c !== detected).map((c) => (
          <option key={c} value={c}>{label(c)}</option>
        ))}
      </select>
    </label>
  );
}
