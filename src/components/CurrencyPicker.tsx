import { setCurrency, useCurrency } from '../hooks/useCurrency';
import { currencyName, symbolOf } from './LocalMoney';

/**
 * Top-bar purse: which money the euro figures are also shown in.
 * Starts on the visitor's own currency (from the browser's region); "Euros only" hides the conversion.
 */
export function CurrencyPicker() {
  const { current, codes, detected } = useCurrency();
  if (!current) return null;
  const label = (c: string) => (c === 'EUR' ? 'Euros only' : `${c} · ${currencyName(c)}`);
  return (
    <label className="purse" title={`Money is shown in euros, also converted into: ${current.code === 'EUR' ? 'nothing' : currencyName(current.code)}`}>
      <span aria-hidden>€{current.code !== 'EUR' && <> ⇄ {symbolOf(current.code)}</>}</span>
      <select value={current.code} onChange={(e) => setCurrency(e.target.value)} aria-label="Also show money in">
        {detected !== 'EUR' && <option value={detected}>{label(detected)} (yours)</option>}
        <option value="EUR">{label('EUR')}</option>
        {codes.filter((c) => c !== 'EUR' && c !== detected).map((c) => (
          <option key={c} value={c}>{label(c)}</option>
        ))}
      </select>
    </label>
  );
}
