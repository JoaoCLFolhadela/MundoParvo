import { useState } from 'react';
import { setCurrency, useCurrency } from '../hooks/useCurrency';
import { currencyName, symbolOf } from '../data/money';
import { AppSources } from './AppSources';

/** The app's settings, plus the sources that are not tied to one country. Everything is kept on this device. */
export function SettingsWindow({ onClose }: { onClose: () => void }) {
  const [sources, setSources] = useState(false);
  return (
    <div className="modal-backdrop rank-backdrop" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className={`rank-window settings-window panel-inner${sources ? ' tall' : ''}`} role="dialog" aria-modal="true" aria-label={sources ? 'Sources' : 'Settings'}>
        <button className="close" onClick={onClose} aria-label="Close">✕</button>
        <div className="settings-head">
          <h2>{sources ? 'Sources' : 'Settings'}</h2>
          {sources && <button className="sources-back" onClick={() => setSources(false)}>Back</button>}
        </div>
        <div className="settings-body" key={sources ? 'sources' : 'settings'}>
          {sources ? (
            <AppSources />
          ) : (
            <>
              <MoneySetting />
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
      <select value={current.code} onChange={(e) => setCurrency(e.target.value)} aria-label="Show money in">
        <option value="EUR">{label('EUR')}</option>
        {detected !== 'EUR' && <option value={detected}>{label(detected)}</option>}
        {codes.filter((c) => c !== 'EUR' && c !== detected).map((c) => (
          <option key={c} value={c}>{label(c)}</option>
        ))}
      </select>
    </label>
  );
}
