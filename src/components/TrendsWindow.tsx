import { useMemo, useState } from 'react';
import { formatValue, latest, latestRank, medianSeries, ordinal, rankIn, valueAt, type IndicatorData, type Point } from '../data/indicators';
import { useIndicators } from '../hooks/useIndicators';
import { TrendChart, type Line } from './TrendChart';

const COUNTRY_COLOR = '#a3321f';
const EU_COLOR = '#1f63a8';
const WORLD_COLOR = '#7d7466';

function Sparkline({ points, color }: { points: Point[]; color: string }) {
  if (points.length < 2) return <svg className="spark" />;
  const xs = points.map((p) => p[0]);
  const vs = points.map((p) => p[1]);
  const [x0, x1, v0, v1] = [Math.min(...xs), Math.max(...xs), Math.min(...vs), Math.max(...vs)];
  const d = points
    .map((p) => `${((p[0] - x0) / (x1 - x0 || 1)) * 76 + 2},${22 - ((p[1] - v0) / (v1 - v0 || 1)) * 18}`)
    .join(' ');
  return (
    <svg className="spark" viewBox="0 0 80 26" aria-hidden>
      <polyline points={d} fill="none" stroke={color} strokeWidth={1.6} strokeLinejoin="round" />
    </svg>
  );
}

function Delta({ points, unit }: { points: Point[]; unit: string }) {
  const last = latest(points);
  if (!last) return null;
  const then = valueAt(points, last[0] - 10);
  if (then === undefined) return null;
  const diff = last[1] - then;
  const rel = unit === 'pct' || unit === 'pctGdp' || unit === 'years' || unit === 'number'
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
  const ind = data.indicators[key];

  const lines: Line[] = useMemo(() => {
    if (!ind) return [];
    const out: Line[] = [{ name, points: ind.series[iso3] ?? [], color: COUNTRY_COLOR, width: 2.5 }];
    if (ind.series.EUU && iso3 !== 'EUU') out.push({ name: 'EU', points: ind.series.EUU, color: EU_COLOR, width: 2 });
    if (ind.unit !== 'usd' && ind.unit !== 'count') {
      out.push({ name: 'World median', points: medianSeries(data, key), color: WORLD_COLOR, width: 2, dash: '5 4' });
    }
    return out;
  }, [data, ind, iso3, key, name]);

  if (!ind) return null;
  const last = latest(ind.series[iso3]);
  const rank = latestRank(data, key, iso3);
  const rankThen = last ? rankIn(data, key, iso3, last[0] - 10) : undefined;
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
              return (
                <button key={k} className={k === key ? 'active' : ''} onClick={() => setKey(k)}>
                  <span className="tl-name">{it.label}</span>
                  <span className="tl-value">{l ? formatValue(l[1], it.unit, true) : '–'}</span>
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
            {last && <div className="big-value">{formatValue(last[1], ind.unit)} <span className="year">{last[0]}</span></div>}
          </div>
          {rank && (
            <div className="rank-medal small">
              <div className="medal"><small>No.</small>{rank.rank}</div>
              <div>
                <strong>{ordinal(rank.rank)} highest of {rank.of}</strong>
                <span>in {rank.year}{rankThen ? ` · ${ordinal(rankThen.rank)} of ${rankThen.of} in ${rankThen.year}` : ''}</span>
              </div>
            </div>
          )}
        </div>
        <div className="legend-row">
          {lines.map((l) => (
            <span key={l.name}><i style={{ background: l.color }} className={l.dash ? 'dashed' : ''} />{l.name}</span>
          ))}
          <button className="link-btn" onClick={() => setTable((t) => !t)}>{table ? 'Show chart' : 'Show table'}</button>
        </div>
        {table ? (
          <div className="trend-table">
            <table>
              <thead><tr><th>Year</th>{lines.map((l) => <th key={l.name}>{l.name}</th>)}</tr></thead>
              <tbody>
                {(ind.series[iso3] ?? []).slice().reverse().map(([y]) => (
                  <tr key={y}><td>{y}</td>{lines.map((l) => {
                    const v = valueAt(l.points, y);
                    return <td key={l.name}>{v === undefined ? '–' : formatValue(v, ind.unit)}</td>;
                  })}</tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <TrendChart lines={lines} unit={ind.unit} />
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
