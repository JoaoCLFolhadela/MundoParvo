import { formatValue, LOWER_IS_BETTER, latest, rankIn, ordinal, valueAt, type IndicatorData } from '../data/indicators';
import type { Money } from '../data/money';

/** World Bank names that read badly in a list. */
const SHORT: Record<string, string> = {
  BHS: 'Bahamas', COD: 'DR Congo', COG: 'Congo', EGY: 'Egypt', FSM: 'Micronesia', GMB: 'Gambia', HKG: 'Hong Kong',
  IRN: 'Iran', KOR: 'South Korea', PRK: 'North Korea', LAO: 'Laos', MAC: 'Macao', MMR: 'Myanmar', RUS: 'Russia',
  SVK: 'Slovakia', SOM: 'Somalia', SYR: 'Syria', TUR: 'Turkey', VEN: 'Venezuela', VNM: 'Vietnam', YEM: 'Yemen',
  PSE: 'Palestine', CZE: 'Czechia', KGZ: 'Kyrgyzstan', TWN: 'Taiwan',
};

const TOP = 5;
const AROUND = 2;

/** Who leads the world in this figure, and who stands just above and below the open country. */
export function WorldLadder({ data, indicator, iso3, name, money }: { data: IndicatorData; indicator: string; iso3: string; name: string; money: Money }) {
  const ind = data.indicators[indicator];
  const year = latest(ind.series[iso3])?.[0];
  const own = year === undefined ? undefined : rankIn(data, indicator, iso3, year);
  if (!own || year === undefined) return <p className="intro">No world ranking for this figure.</p>;

  const low = LOWER_IS_BETTER.has(indicator);
  const all = Object.keys(ind.series)
    .filter((iso) => ind.allCountries || iso in data.countries)
    .flatMap((iso) => {
      const v = valueAt(ind.series[iso], year);
      return v === undefined ? [] : [{ iso, v }];
    })
    // Ties keep the open country first, so it shows beside its own rank
    .sort((a, b) => (low ? a.v - b.v : b.v - a.v) || Number(b.iso === iso3) - Number(a.iso === iso3));
  const at = all.findIndex((c) => c.iso === iso3);
  const shown = all.map((_, i) => i).filter((i) => i < TOP || Math.abs(i - at) <= AROUND || i === all.length - 1);
  const rankOf = (v: number) => 1 + all.filter((c) => (low ? c.v < v : c.v > v)).length;

  return (
    <>
      <p className="ladder-note">
        {name} is {ordinal(own.rank)} of {own.of}{year > 0 ? ` in ${year}` : ''}. {low ? 'Lowest first.' : 'Highest first.'}
      </p>
      <table className="ladder">
        <tbody>
          {shown.flatMap((i, n) => {
            const c = all[i];
            const row = (
              <tr key={c.iso} className={c.iso === iso3 ? 'self' : ''}>
                <td>{rankOf(c.v)}</td>
                <td>{c.iso === iso3 ? name : (SHORT[c.iso] ?? data.countries[c.iso])}</td>
                <td>{formatValue(c.v, ind.unit, false, money)}</td>
              </tr>
            );
            return n > 0 && i - shown[n - 1] > 1 ? [<tr key={`gap${i}`} className="gap"><td colSpan={3}>⋯</td></tr>, row] : [row];
          })}
        </tbody>
      </table>
    </>
  );
}
