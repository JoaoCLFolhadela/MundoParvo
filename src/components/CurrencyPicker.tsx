import { setCurrency, useCurrency } from '../hooks/useCurrency';
import { currencyName, formatMoney, symbolOf } from '../data/money';
import { sourceTitle } from '../data/sourceTitle';

/** Top-bar purse: the one currency all money is shown in. Euros unless the visitor picks another. */
export function CurrencyPicker() {
  const { current, codes, detected } = useCurrency();
  if (!current) return null;
  const label = (c: string) => `${c} · ${currencyName(c)}`;
  const rate = current.code === 'EUR' ? '' : ` at the ${current.year} average rate (€1 = ${formatMoney(current.rate, current.code)})`;
  return (
    <label className="purse" title={`Money is shown in ${currencyName(current.code)}${rate}. ${sourceTitle(current.source.name)}.`}>
      <span aria-hidden>{symbolOf(current.code)}</span>
      <svg className="purse-caret" viewBox="0 0 10 6" aria-hidden><path d="M1 1l4 4 4-4" /></svg>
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
