import { useCurrency } from '../hooks/useCurrency';

const SCALE: Record<string, number> = { tn: 1e12, trillion: 1e12, bn: 1e9, billion: 1e9, m: 1e6, million: 1e6, k: 1e3 };

/** Reads the first euro amount in a ledger value such as '≈ €26,850', '€306.7 bn' or '€920 / mo'. */
export function parseEuros(text: string): number | null {
  const m = text.match(/€\s?(\d[\d,]*(?:\.\d+)?)\s*(tn|trillion|bn|billion|m|million|k)?\b/i);
  if (!m) return null;
  return Number(m[1].replace(/,/g, '')) * (m[2] ? SCALE[m[2].toLowerCase()] : 1);
}

export function symbolOf(code: string) {
  try {
    return new Intl.NumberFormat('en', { style: 'currency', currency: code, currencyDisplay: 'narrowSymbol' })
      .formatToParts(0)
      .find((p) => p.type === 'currency')!.value;
  } catch {
    return code;
  }
}

export function currencyName(code: string) {
  try {
    return new Intl.DisplayNames(['en'], { type: 'currency' }).of(code) ?? code;
  } catch {
    return code;
  }
}

/** Same shape as the euro figures: 1.94 tn, 306.7 bn, 12.5 M, else whole units. */
export function formatLocal(v: number, code: string) {
  const sym = symbolOf(code);
  const x = Math.abs(v);
  const n =
    x >= 1e12 ? `${(v / 1e12).toFixed(2)} tn`
    : x >= 1e9 ? `${(v / 1e9).toFixed(1)} bn`
    : x >= 1e6 ? `${(v / 1e6).toFixed(2)} M`
    // Three significant figures: the rate is a yearly average, so more digits would be false precision
    : Number(v.toPrecision(3)).toLocaleString('en-GB', { maximumFractionDigits: 2 });
  // Letter codes and long symbols read better with a space: "CHF 920", "R$ 5,800"
  return /^[A-Za-z]/.test(sym) || sym.length > 1 ? `${sym} ${n}` : `${sym}${n}`;
}

/**
 * The euro amount converted into the visitor's money, e.g. "≈ R$ 179,240".
 * Shows nothing when the visitor uses euros, or when there is no amount to convert.
 */
export function LocalMoney({ eur, text, block = false }: { eur?: number | null; text?: string; block?: boolean }) {
  const { current } = useCurrency();
  const amount = eur ?? (text ? parseEuros(text) : null);
  if (!current || current.code === 'EUR' || amount === null || !Number.isFinite(amount)) return null;
  return (
    <span
      className={`local-money${block ? ' block' : ''}`}
      title={`In ${currencyName(current.code)}, at the ${current.year} average rate (€1 = ${formatLocal(current.rate, current.code)}). ${current.source.name}.`}
    >
      ≈ {formatLocal(amount * current.rate, current.code)}
    </span>
  );
}
