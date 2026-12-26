import { useEffect, useMemo, useState } from 'react';
import { formatValue, type Point, type Unit } from '../data/indicators';
import { EURO, type Money } from '../data/money';

export interface Line {
  name: string;
  points: Point[];
  color: string;
  width: number;
  dash?: string;
}

const H0 = 300;
/** Same width as the phone rules in index.css. */
const PHONE = '(max-width: 700px)';
/** A phone draws on a narrower sheet, so the lettering stays readable, and leaves line names to the legend. */
const WIDE = { W: 640, M: { top: 16, right: 96, bottom: 28, left: 58 } };
const NARROW = { W: 380, M: { top: 16, right: 12, bottom: 28, left: 58 } };

function niceTicks(min: number, max: number, count = 5) {
  const span = max - min || Math.abs(max) || 1;
  const raw = span / count;
  const pow = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * pow).find((s) => span / s <= count) ?? 10 * pow;
  const lo = Math.floor(min / step) * step;
  const hi = Math.ceil(max / step) * step;
  const ticks: number[] = [];
  for (let v = lo; v <= hi + step / 2; v += step) ticks.push(Number(v.toPrecision(12)));
  return ticks;
}

/** Line chart with a crosshair tooltip and direct end labels. */
export function TrendChart({ lines: euroLines, unit, money = EURO }: { lines: Line[]; unit: Unit; money?: Money }) {
  // Money is charted in the picked currency, so the axis ticks land on round amounts in it
  const lines = useMemo(
    () => (unit === 'eur' && money.rate !== 1 ? euroLines.map((l) => ({ ...l, points: l.points.map(([y, v]) => [y, v * money.rate] as Point) })) : euroLines),
    [euroLines, unit, money.rate],
  );
  const shown: Money = { code: money.code, rate: 1 };
  const [hoverYear, setHoverYear] = useState<number | null>(null);
  const [narrow] = useState(() => window.matchMedia('(max-width: 560px), (min-width: 801px) and (max-width: 950px)').matches);
  const { W, M } = narrow ? NARROW : WIDE;
  // On a phone the chart takes whatever height the window has left, so all of it shows without scrolling
  const [box, setBox] = useState<HTMLDivElement | null>(null);
  const [fit, setFit] = useState(H0);
  useEffect(() => {
    if (!box || !window.matchMedia(PHONE).matches) return;
    const seen = new ResizeObserver(([e]) => {
      const { width, height } = e.contentRect;
      if (width && height) setFit(Math.round((W * height) / width));
    });
    seen.observe(box);
    return () => seen.disconnect();
  }, [box, W]);
  const H = fit;

  const geo = useMemo(() => {
    const all = lines.flatMap((l) => l.points);
    if (!all.length) return null;
    const years = all.map((p) => p[0]);
    const x0 = Math.min(...years);
    const x1 = Math.max(...years);
    const vals = all.map((p) => p[1]);
    let lo = Math.min(...vals);
    const hi = Math.max(...vals);
    if (lo > 0 && (unit === 'pct' || unit === 'pctGdp' || unit === 'pctLand') && lo < hi * 0.5) lo = 0;
    const ticks = niceTicks(lo, hi);
    const y0 = ticks[0];
    const y1 = ticks[ticks.length - 1];
    const sx = (y: number) => M.left + ((y - x0) / (x1 - x0 || 1)) * (W - M.left - M.right);
    const sy = (v: number) => H - M.bottom - ((v - y0) / (y1 - y0 || 1)) * (H - M.top - M.bottom);
    return { x0, x1, ticks, sx, sy };
  }, [lines, unit, W, H, M]);

  if (!geo) return <p className="intro">No data for this indicator.</p>;
  const { x0, x1, ticks, sx, sy } = geo;
  const span = x1 - x0;
  const yStep = (span > 40 ? 10 : span > 16 ? 5 : span > 6 ? 2 : 1) * (narrow && span > 6 && span <= 16 ? 2 : 1);
  const firstTick = Math.ceil(x0 / yStep) * yStep;
  const yearTicks = Array.from({ length: Math.floor((x1 - firstTick) / yStep) + 1 }, (_, i) => firstTick + i * yStep);

  // End labels: nudge apart so they don't overlap
  const ends = lines
    .map((l) => ({ l, p: l.points[l.points.length - 1] }))
    .filter((e) => e.p)
    .map((e) => ({ ...e, y: sy(e.p[1]) }))
    .sort((a, b) => a.y - b.y);
  for (let i = 1; i < ends.length; i++) if (ends[i].y - ends[i - 1].y < 14) ends[i].y = ends[i - 1].y + 14;

  const onMove = (e: React.MouseEvent<SVGRectElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const fx = (e.clientX - r.left) / r.width;
    const year = Math.round(x0 + fx * (x1 - x0));
    setHoverYear(Math.min(x1, Math.max(x0, year)));
  };

  const hx = hoverYear !== null ? sx(hoverYear) : 0;
  const hoverVals = hoverYear !== null
    ? lines.map((l) => ({ l, v: l.points.find((p) => p[0] === hoverYear)?.[1] })).filter((x) => x.v !== undefined)
    : [];

  return (
    <div className="trend-chart" ref={setBox}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Trend chart">
        {ticks.map((t) => (
          <g key={t}>
            <line x1={M.left} x2={W - M.right} y1={sy(t)} y2={sy(t)} className={t === 0 ? 'grid zero' : 'grid'} />
            <text x={M.left - 8} y={sy(t) + 4} textAnchor="end" className="axis">{formatValue(t, unit, true, shown)}</text>
          </g>
        ))}
        {yearTicks.map((y) => (
          <text key={y} x={sx(y)} y={H - 8} textAnchor="middle" className="axis">{y}</text>
        ))}
        {lines.map((l) => (
          <polyline
            key={l.name}
            points={l.points.map((p) => `${sx(p[0])},${sy(p[1])}`).join(' ')}
            fill="none"
            stroke={l.color}
            strokeWidth={l.width}
            strokeDasharray={l.dash}
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        ))}
        {ends.map(({ l, p, y }) => (
          <g key={l.name}>
            <circle cx={sx(p[0])} cy={sy(p[1])} r={3.5} fill={l.color} stroke="#eadfc3" strokeWidth={2} />
            {!narrow && <text x={sx(p[0]) + 8} y={y + 4} className="end-label">{l.name}</text>}
          </g>
        ))}
        {hoverYear !== null && (
          <g pointerEvents="none">
            <line x1={hx} x2={hx} y1={M.top} y2={H - M.bottom} className="crosshair" />
            {hoverVals.map(({ l, v }) => (
              <circle key={l.name} cx={hx} cy={sy(v!)} r={4} fill={l.color} stroke="#eadfc3" strokeWidth={2} />
            ))}
          </g>
        )}
        <rect
          x={M.left} y={M.top} width={W - M.left - M.right} height={H - M.top - M.bottom}
          fill="transparent" onMouseMove={onMove} onMouseLeave={() => setHoverYear(null)}
        />
      </svg>
      {hoverYear !== null && hoverVals.length > 0 && (
        <div className="chart-tip" style={{ left: `${(hx / W) * 100}%` }}>
          <strong>{hoverYear}</strong>
          {hoverVals.map(({ l, v }) => (
            <span key={l.name}><i style={{ background: l.color }} />{l.name}: <b>{formatValue(v!, unit, false, shown)}</b></span>
          ))}
        </div>
      )}
    </div>
  );
}
