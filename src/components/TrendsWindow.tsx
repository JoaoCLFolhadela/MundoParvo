import { useMemo, useState } from 'react';
import { RankLaurel } from './RankLaurel';
import { formatValue, latest, latestRank, medianSeries, ordinal, rankIn, valueAt, type IndicatorData, type Point } from '../data/indicators';
import { useIndicators } from '../hooks/useIndicators';
import { TrendChart, type Line } from './TrendChart';
import { useMoney } from '../hooks/useCurrency';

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
  const rel = unit === 'index' || unit === 'score'
    ? `${diff >= 0 ? '+' : ''}${diff.toFixed(unit === 'index' ? 3 : 2)}`
    : unit === 'pct' || unit === 'pctGdp' || unit === 'pctLand' || unit === 'years' || unit === 'number'
    ? `${diff >= 0 ? '+' : ''}${diff.toFixed(1)}${unit === 'years' ? ' yrs' : unit === 'number' ? '' : ' pts'}`
    : `${diff >= 0 ? '+' : ''}${((diff / Math.abs(then)) * 100).toFixed(0)}%`;
  return (
    <span className="delta" title={`Change since ${last[0] - 10}`}>
      {diff >= 0 ? '▲' : '▼'} {rel}
    </span>
  );
}

function Body({ data, iso3, name }: { data: IndicatorData; iso3: string; name: string }) {
  const keys = Object.keys(data.indicators).filter((k) => data.indicators[k].series[iso3]);
  const [key, setKey] = useState(keys.includes('gdpGrowth') ? 'gdpGrowth' : keys[0]);
  const [table, setTable] = useState(false);
  const [showEU, setShowEU] = useState(false);
  const [showWorld, setShowWorld] = useState(false);
  const ind = data.indicators[key];
  const money = useMoney();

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
    if (showWorld) out.push({ name: 'World median', points: clip(medianSeries(data, key)), color: WORLD_COLOR, width: 2, dash: '5 4' });
    return out;
  }, [data, ind, iso3, key, name, showEU, showWorld, from, to]);

  if (!ind) return null;
  const last = latest(ind.series[iso3]);
  const rank = latestRank(data, key, iso3);
  const rankThen = last && from < last[0] ? rankIn(data, key, iso3, from) : undefined;
  const groups = [...new Set(keys.map((k) => data.indicators[k].group))];

  return (
    <div className="trends-body">
      <nav className="trend-list">
        {groups.map((g) => (
          <div key={g}>
            <h4>{g}</h4>
            {keys.filter((k) => data.indicators[k].group === g).map((k) => {
              const it = data.indicators[k];
              const s = it.series[iso3];
              const l = latest(s);
              const r = latestRank(data, k, iso3);
              return (
                <button
                  key={k}
                  className={k === key ? 'active' : ''}
                  onClick={() => setKey(k)}
                  title={r ? `${ordinal(r.rank)} of ${r.of} in ${r.year}` : undefined}
                >
                  <span className="tl-rank">{r && <RankLaurel rank={r.rank} of={r.of} quiet />}</span>
                  <span className="tl-name">{it.label}</span>
                  <span className="tl-value">{l ? formatValue(l[1], it.unit, true, money) : '–'}</span>
                  <Sparkline points={s} color={COUNTRY_COLOR} />
                  <Delta points={s} unit={it.unit} />
                </button>
              );
            })}
          </div>
        ))}
      </nav>
      <section className="trend-main">
        <div className="trend-head">
          <div>
            <h3>{ind.label}</h3>
            {last && <div className="big-value">{formatValue(last[1], ind.unit, false, money)} <span className="year">{last[0]}</span></div>}
          </div>
          {rank && (
            <div className="rank-medal">
              <RankLaurel rank={rank.rank} of={rank.of} quiet />
              <div>
                <strong>{ordinal(rank.rank)} highest of {rank.of}</strong>
                <span>in {rank.year}{rankThen ? ` · ${ordinal(rankThen.rank)} of ${rankThen.of} in ${rankThen.year}` : ''}</span>
              </div>
            </div>
          )}
        </div>
        <div className="chart-controls">
          <span className="legend-key"><i style={{ background: COUNTRY_COLOR }} />{name}</span>
          <label className={`toggle${ind.series.EUU ? '' : ' disabled'}`}>
            <input type="checkbox" checked={showEU} disabled={!ind.series.EUU} onChange={(e) => setShowEU(e.target.checked)} />
            <i style={{ background: EU_COLOR }} />EU
          </label>
          <label className="toggle">
            <input type="checkbox" checked={showWorld} onChange={(e) => setShowWorld(e.target.checked)} />
            <i className="dashed" />World median
          </label>
          <button className="link-btn" onClick={() => setTable((t) => !t)}>{table ? 'Show chart' : 'Show table'}</button>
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
        {table ? (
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
        <p className="trend-source">
          Source: <a className="source" href={ind.source.url} target="_blank" rel="noreferrer">{ind.source.name}</a>
          {' '}· snapshot {data.generatedAt}. Latest official national figures can be newer; see the ledger.
        </p>
      </section>
    </div>
  );
}

export function TrendsWindow({ iso3, name, onClose }: { iso3: string; name: string; onClose: () => void }) {
  const data = useIndicators();
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="trends-window panel-inner" onClick={(e) => e.stopPropagation()} role="dialog" aria-label={`Trends of ${name}`}>
        <button className="close" onClick={onClose} aria-label="Close">✕</button>
        <header className="window-head"><h2>Trends of {name}</h2></header>
        {data === undefined && <p className="intro center">Unrolling the archives…</p>}
        {data === null && (
          <p className="intro center">No trend data yet. Run <code>npm run data</code> to download it from the World Bank and IMF.</p>
        )}
        {data && <Body data={data} iso3={iso3} name={name} />}
      </div>
    </div>
  );
}
