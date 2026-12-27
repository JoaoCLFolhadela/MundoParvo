import { useEffect, useMemo, useRef, useState } from 'react';
import { RankLaurel } from './RankLaurel';
import { useUncounted } from '../hooks/useUncounted';
import { formatValue, latest, latestRank, medianSeries, ordinal, valueAt, type IndicatorData, type Point } from '../data/indicators';
import { TrendChart, type Line } from './TrendChart';
import { useMoney } from '../hooks/useCurrency';
import { isFixed, TREND_GROUPS, useTrendData } from '../data/trends';
import { WorldLadder } from './WorldLadder';
import { Term } from './Term';
import { definitionOf } from '../data/definitions';

const COUNTRY_COLOR = '#a3321f';
const EU_COLOR = '#1f63a8';
const WORLD_COLOR = '#7d7466';

export function Sparkline({ points, color, stretch = false }: { points: Point[]; color: string; stretch?: boolean }) {
  if (points.length < 2) return <svg className="spark" />;
  const xs = points.map((p) => p[0]);
  const vs = points.map((p) => p[1]);
  const [x0, x1, v0, v1] = [Math.min(...xs), Math.max(...xs), Math.min(...vs), Math.max(...vs)];
  const d = points
    .map((p) => `${((p[0] - x0) / (x1 - x0 || 1)) * 76 + 2},${22 - ((p[1] - v0) / (v1 - v0 || 1)) * 18}`)
    .join(' ');
  return (
    <svg className="spark" viewBox="0 0 80 26" preserveAspectRatio={stretch ? 'none' : undefined} aria-hidden>
      <polyline points={d} fill="none" stroke={color} strokeWidth={1.6} strokeLinejoin="round" vectorEffect={stretch ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
}

function Delta({ points, unit }: { points: Point[]; unit: string }) {
  const last = latest(points);
  if (!last) return null;
  const then = valueAt(points, last[0] - 10);
  if (then === undefined) return null;
  const diff = last[1] - then;
  const sign = diff >= 0 ? '+' : '−';
  const abs = Math.abs(diff);
  // Percent change only makes sense between two positive amounts (net migration can cross zero)
  const amount = unit === 'eur' || unit === 'count' || unit === 'km2' || unit === 'twh' || unit === 'kwh' || unit === 'kcal' || unit === 'mm' || unit === 'hours';
  const rel = unit === 'index' ? `${sign}${abs.toFixed(3)}`
    : unit === 'score' ? `${sign}${abs.toFixed(2)}`
    : unit === 'years' ? `${sign}${abs.toFixed(1)} yrs`
    : unit === 'kgPerPerson' ? `${sign}${abs.toFixed(1)} kg`
    : unit === 'celsius' ? `${sign}${abs.toFixed(1)} °C`
    : !amount ? `${sign}${abs.toFixed(1)}${unit === 'number' ? '' : ' pts'}`
    : then > 0 && last[1] > 0 ? `${sign}${((abs / then) * 100).toFixed(0)}%`
    : `${sign}${formatValue(abs, unit, true)}`;
  // No change, nothing to say (land area)
  if (/^[+−]0(\.0+)?(%| |$)/.test(rel)) return null;
  return (
    <span className="delta" title={`Change since ${last[0] - 10}`}>
      {diff >= 0 ? '▲' : '▼'} {rel}
    </span>
  );
}

type View = 'chart' | 'table' | 'ranking';

/** What a percentage or a ratio is measured against: the list shows the bare figure. */
const MEASURE: Partial<Record<string, string>> = {
  pctGdp: '% of GDP', pctLand: '% of land', perMillion: 'per million',
  perPerson: 'per capita', kgPerPerson: 'per capita', litresPerPerson: 'per capita', litresFine: 'per capita', kgFine: 'per capita', litresPerAdult: 'per adult', alcoholPerAdult: 'per adult',
};

function Body({ data, iso3, name, start }: { data: IndicatorData; iso3: string; name: string; start?: string }) {
  const groups = TREND_GROUPS.map((g) => ({ ...g, keys: g.keys.filter((k) => data.indicators[k]?.series[iso3]) })).filter((g) => g.keys.length);
  const [group, setGroup] = useState(() => (groups.find((g) => start && g.keys.includes(start)) ?? groups[0])?.title);
  const shownKeys = (groups.find((g) => g.title === group) ?? groups[0])?.keys ?? [];
  const [picked, setPicked] = useState(start ?? 'gdpGrowth');
  const key = shownKeys.includes(picked) ? picked : shownKeys[0];
  const [wanted, setView] = useState<View>('chart');
  const [showEU, setShowEU] = useState(false);
  const [showWorld, setShowWorld] = useState(false);
  const ind = data.indicators[key];
  const fixed = isFixed(key);
  const ranked = Boolean(ind && !ind.europeOnly);
  const view: View = fixed ? 'ranking' : wanted === 'ranking' && !ranked ? 'chart' : wanted;
  const money = useMoney();
  const uncounted = useUncounted();

  // Year range: limited to the years this country has data for
  const own = ind?.series[iso3] ?? [];
  const minYear = own.length ? own[0][0] : 1960;
  const maxYear = own.length ? own[own.length - 1][0] : new Date().getFullYear();
  const [range, setRange] = useState<{ from: number | null; to: number | null }>({ from: null, to: null });
  const from = Math.max(minYear, Math.min(range.from ?? minYear, maxYear));
  const to = Math.min(maxYear, Math.max(range.to ?? maxYear, from));
  const years = Array.from({ length: maxYear - minYear + 1 }, (_, i) => minYear + i);
  const preset = (n: number | null) => setRange({ from: n === null ? null : maxYear - n, to: null });

  const lines: Line[] = useMemo(() => {
    if (!ind) return [];
    const clip = (pts: Point[]) => pts.filter(([y]) => y >= from && y <= to);
    const out: Line[] = [{ name, points: clip(ind.series[iso3] ?? []), color: COUNTRY_COLOR, width: 2.5 }];
    if (showEU && ind.series.EUU && iso3 !== 'EUU') out.push({ name: 'EU', points: clip(ind.series.EUU), color: EU_COLOR, width: 2 });
    if (showWorld && ranked) out.push({ name: 'World median', points: clip(medianSeries(data, key)), color: WORLD_COLOR, width: 2, dash: '5 4' });
    return out;
  }, [data, ind, iso3, key, name, showEU, showWorld, ranked, from, to]);

  // Opened on one figure: bring its row into the list's view, which may be further down or along
  const list = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = list.current;
    const row = el?.querySelector('.active');
    if (!el || !row) return;
    const a = row.getBoundingClientRect();
    const b = el.getBoundingClientRect();
    el.scrollBy(a.left + a.width / 2 - (b.left + b.width / 2), a.top + a.height / 2 - (b.top + b.height / 2));
  }, []);

  if (!ind) return null;
  const last = latest(ind.series[iso3]);

  return (
    <div className="trends-body">
      <div className="trend-side">
        <div className="trend-tabs" role="tablist">
          {groups.map((g) => (
            <button key={g.title} role="tab" aria-selected={g.keys.includes(key)} className={g.keys.includes(key) ? 'active' : ''} onClick={() => setGroup(g.title)}>
              {g.title}
            </button>
          ))}
        </div>
        <nav className="trend-list" ref={list}>
          {shownKeys.map((k) => {
            const it = data.indicators[k];
            const s = it.series[iso3];
            const l = latest(s);
            const r = latestRank(data, k, iso3, uncounted);
            return (
              <button
                key={k}
                className={k === key ? 'active' : ''}
                onClick={() => setPicked(k)}
                title={r ? `${ordinal(r.rank)} of ${r.of}` : it.europeOnly ? 'Europe only: no world rank' : undefined}
              >
                <span className="tl-rank">{r && <RankLaurel rank={r.rank} of={r.of} quiet />}</span>
                <span className="tl-name">{it.label}</span>
                <span className="tl-value">{l ? formatValue(l[1], it.unit, true, money) : '–'}</span>
                <Sparkline points={s} color={COUNTRY_COLOR} />
                <Delta points={s} unit={it.unit} />
              </button>
            );
          })}
        </nav>
      </div>
      <section className="trend-main">
        <div className="trend-head">
          {/* The figure itself is on the highlighted row of the list */}
          <div className="trend-title">
            <h3><Term text={definitionOf(key, ind.label)}>{ind.label}</Term></h3>
            {MEASURE[ind.unit] && <span className="measure">{MEASURE[ind.unit]}</span>}
            {last && last[0] > 0 && <span className="year">{last[0]}</span>}
          </div>
          {!fixed && (
            <div className="view-switch" role="radiogroup" aria-label="Show as">
              {(['chart', 'table', ...(ranked ? ['ranking'] : [])] as View[]).map((v) => (
                <button key={v} role="radio" aria-checked={view === v} className={view === v ? 'active' : ''} onClick={() => setView(v)}>
                  {v === 'chart' ? 'Chart' : v === 'table' ? 'Table' : 'World ranks'}
                </button>
              ))}
            </div>
          )}
        </div>
        {view !== 'ranking' && (
          <>
            <div className="chart-controls">
              <span className="legend-key"><i style={{ background: COUNTRY_COLOR }} />{name}</span>
              <label className={`toggle${ind.series.EUU ? '' : ' disabled'}`}>
                <input type="checkbox" checked={showEU && Boolean(ind.series.EUU)} disabled={!ind.series.EUU} onChange={(e) => setShowEU(e.target.checked)} />
                <i style={{ background: EU_COLOR }} />EU
              </label>
              {ranked && (
                <label className="toggle">
                  <input type="checkbox" checked={showWorld} onChange={(e) => setShowWorld(e.target.checked)} />
                  <i className="dashed" />World median
                </label>
              )}
            </div>
            <div className="chart-controls range">
              <span>Years</span>
              <select aria-label="From year" value={from} onChange={(e) => setRange((r) => ({ ...r, from: Number(e.target.value) }))}>
                {years.map((y) => <option key={y} value={y}>{y}</option>)}
              </select>
              <span>to</span>
              <select aria-label="To year" value={to} onChange={(e) => setRange((r) => ({ ...r, to: Number(e.target.value) }))}>
                {years.filter((y) => y >= from).map((y) => <option key={y} value={y}>{y}</option>)}
              </select>
              <span className="presets">
                <button onClick={() => preset(10)}>10 yrs</button>
                <button onClick={() => preset(25)}>25 yrs</button>
                <button onClick={() => preset(null)}>All</button>
              </span>
            </div>
          </>
        )}
        {view === 'ranking' ? (
          <WorldLadder data={data} indicator={key} iso3={iso3} name={name} money={money} />
        ) : view === 'table' ? (
          <div className="trend-table">
            <table>
              <thead><tr><th>Year</th>{lines.map((l) => <th key={l.name}>{l.name}</th>)}</tr></thead>
              <tbody>
                {lines[0].points.slice().reverse().map(([y]) => (
                  <tr key={y}><td>{y}</td>{lines.map((l) => {
                    const v = valueAt(l.points, y);
                    return <td key={l.name}>{v === undefined ? '–' : formatValue(v, ind.unit, false, money)}</td>;
                  })}</tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <TrendChart lines={lines} unit={ind.unit} money={money} />
        )}
      </section>
    </div>
  );
}

export function TrendsWindow({ iso3, name, start, onClose }: { iso3: string; name: string; start?: string; onClose: () => void }) {
  const data = useTrendData();
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="trends-window panel-inner" onClick={(e) => e.stopPropagation()} role="dialog" aria-label={`Trends of ${name}`}>
        <button className="close" onClick={onClose} aria-label="Close">✕</button>
        <header className="window-head"><h2>Trends of {name}</h2></header>
        {data === undefined && <p className="intro center">Unrolling the archives…</p>}
        {data === null && (
          <p className="intro center">No trend data yet. Run <code>npm run data</code> to download it from the World Bank and IMF.</p>
        )}
        {data && <Body data={data} iso3={iso3} name={name} start={start} />}
      </div>
    </div>
  );
}
