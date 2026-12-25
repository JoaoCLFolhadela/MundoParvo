/**
 * Figures at a glance, for the overview tiles and the hover card: "€54k", "83.5 million", "414k km²".
 * Takes the ledger's own text (money already in the visitor's currency), so both places still agree
 * with it; the exact figure shows when a tile is opened and in the ledger's tabs.
 */
const SCALE: Record<string, number> = { k: 1e3, M: 1e6, million: 1e6, bn: 1e9, billion: 1e9, tn: 1e12, trillion: 1e12 };

/** What stands before the number (a currency), the number, its scale word and what follows */
const FIGURE = /^(\D*?)(\d[\d,]*(?:\.\d+)?)(?:\s*(trillion|billion|million|tn|bn|M|k)\b)?(.*)$/;

const plain = (n: number, digits = 0) => n.toLocaleString('en-GB', { maximumFractionDigits: digits });
const sig = (n: number, figures: number) => plain(Number(n.toPrecision(figures)), 2);

export function roundFigure(key: string, text: string): string {
  const m = FIGURE.exec(text);
  if (!m) return text;
  const [, before, digits, scale, after] = m;
  const n = Number(digits.replace(/,/g, '')) * (scale ? SCALE[scale] : 1);
  switch (key) {
    case 'population':
      return n >= 1e9 ? `${plain(n / 1e9, 2)} billion` : n >= 999_500 ? `${plain(n / 1e6, 1)} million` : sig(n, 3);
    case 'gdpPerCapita':
      return before + (n >= 999_500 ? `${sig(n / 1e6, 2)}M` : n >= 9_950 ? `${plain(n / 1e3)}k` : sig(n, 2)) + after;
    case 'area':
      return (n >= 999_500 ? `${plain(n / 1e6, 1)}M` : n >= 9_950 ? `${plain(n / 1e3)}k` : plain(n)) + after;
    case 'hdi':
      return n.toFixed(2);
    case 'happiness':
      return n.toFixed(1) + after;
    default:
      return text;
  }
}
