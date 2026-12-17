/**
 * Money in the one currency the visitor picked (euros by default).
 * Every figure is stored in euros and converted at a yearly average rate when shown.
 */
export interface Money {
  code: string;
  /** Units of this currency per euro */
  rate: number;
}

export const EURO: Money = { code: 'EUR', rate: 1 };

const SCALE: Record<string, number> = { tn: 1e12, trillion: 1e12, bn: 1e9, billion: 1e9, m: 1e6, million: 1e6, k: 1e3 };
const EURO_AMOUNT = /€\s?(\d[\d,]*(?:\.\d+)?)\s*(tn|trillion|bn|billion|m|million|k)?\b/gi;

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

/**
 * An amount already in the given currency: "€306.7 bn", "R$ 1.94 tn", "€26,850".
 * Converted amounts under a million keep three significant figures: the rate is a yearly
 * average, so more digits would be false precision.
 */
export function formatMoney(v: number, code: string, short = false) {
  const x = Math.abs(v);
  const n =
    x >= 1e12 ? `${(v / 1e12).toFixed(2)} tn`
    : x >= 1e9 ? `${(v / 1e9).toFixed(short ? 0 : 1)} bn`
    : x >= 1e6 ? `${(v / 1e6).toFixed(short ? 1 : 2)} M`
    : (code === 'EUR' ? v : Number(v.toPrecision(3))).toLocaleString('en-GB', { maximumFractionDigits: 0 });
  const sym = symbolOf(code);
  // Letter codes and long symbols read better with a space: "CHF 920", "R$ 5,800"
  return /^[A-Za-z]/.test(sym) || sym.length > 1 ? `${sym} ${n}` : `${sym}${n}`;
}

/** A ledger value such as '€306.7 bn' or '€920 / mo', with every euro amount in the picked currency. */
export function convertText(text: string, money: Money) {
  if (money.code === 'EUR') return text;
  return text.replace(EURO_AMOUNT, (_, num: string, scale?: string) =>
    formatMoney(Number(num.replace(/,/g, '')) * (scale ? SCALE[scale.toLowerCase()] : 1) * money.rate, money.code),
  );
}
