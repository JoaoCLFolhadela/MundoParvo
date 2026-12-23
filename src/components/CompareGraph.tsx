import { useId, useState, type PointerEvent } from 'react';
import { linkWords, type Pair, type PairPoint } from '../data/compare';
import type { Unit } from '../data/indicators';
import { formatMoney, type Money } from '../data/money';
import { useMoney } from '../hooks/useCurrency';

const W = 284;
const H = 218;
/** The plot inside the picture: room underneath for the axis numbers; on the left only what they need */
const PLOT = { top: 8, right: 276, bottom: 200 };
const PAD = 7;
const sy = (v: number) => PLOT.bottom - PAD - v * (PLOT.bottom - PLOT.top - 2 * PAD);
/** How near (graph units) the pointer must come to a dot to pick it */
const REACH = 14;
/** Least distance between two numbers on an axis, as a share of its length */
const TICK_GAP = 0.17;

/** Short units go on each number; long ones would not fit beside the plot, so the axis title says them once */
const SUFFIX: Partial<Record<Unit, string>> = {
  pct: '%', pctGdp: '%', pctLand: '%', tonnes: ' t', litres: ' L', litresPerPerson: ' L', kgPerPerson: ' kg', celsius: '°', times: '×',
};
const SCALE_NOTE: Partial<Record<Unit, string>> = { score: ' (out of 10)', score100: ' (100 = cleanest)', km2: ' (km²)', mm: ' (mm a year)', kwh: ' (kWh)', twh: ' (TWh)' };
const compact = new Intl.NumberFormat('en-GB', { notation: 'compact', maximumSignificantDigits: 3 });

/**
 * Round numbers along one axis, in the units shown (money in the picked currency).
 * A stretched axis takes 1, 5 and 2 times powers of ten, so the low end gets its share.
 */
function ticksFor(values: number[], unit: Unit, money: Money, stretched: boolean, at: (v: number) => number) {
  const rate = unit === 'eur' ? money.rate : 1;
  const min = Math.min(...values) * rate;
  const max = Math.max(...values) * rate;
  let candidates: number[];
  if (stretched) {
    const powers = Array.from({ length: 22 }, (_, i) => 10 ** (i - 6));
    candidates = [0, ...[1, 5, 2].flatMap((m) => powers.map((p) => m * p))];
  } else {
    const rough = (max - min) / 4 || 1;
    const power = 10 ** Math.floor(Math.log10(rough));
    const step = power * ([1, 2, 2.5, 5, 10].find((m) => m * power >= rough * 0.7) ?? 10);
    candidates = [];
    for (let v = Math.ceil(min / step) * step; v <= max; v += step) candidates.push(Number(v.toPrecision(12)));
  }
  const symbol = unit === 'eur' ? formatMoney(0, money.code).replace(/0$/, '') : '';
  const out: { pos: number; label: string }[] = [];
  for (const v of candidates) {
    if (v < min || v > max) continue;
    const pos = at(v / rate);
    if (out.some((t) => Math.abs(t.pos - pos) < TICK_GAP)) continue;
    out.push({ pos, label: `${symbol}${Math.abs(v) < 10000 ? v.toLocaleString('en-GB', { maximumSignificantDigits: 4 }) : compact.format(v)}${SUFFIX[unit] ?? ''}` });
  }
  return out;
}

/** One dot per country: the first layer across, the second up, with a fitted line when they move together. */
export function CompareGraph({ pair, lit, onPick, onClose }: {
  pair: Pair;
  /** The country under the pointer or picked on the map */
  lit?: string;
  /** A dot clicked or tapped: that country is outlined on the map */
  onPick: (iso: string) => void;
  onClose: () => void;
}) {
  const money = useMoney();
  const [over, setOver] = useState<string | null>(null);
  const shown = pair.byIso[over ?? lit ?? ''];
  const clip = useId();
  const xTicks = ticksFor(pair.points.map((p) => p.x), pair.a.unit, money, pair.stretched.x, pair.at.x);
  const yTicks = ticksFor(pair.points.map((p) => p.y), pair.b.unit, money, pair.stretched.y, pair.at.y);

  // As wide as the longest number (about 5.5 units a character), so the title sits right beside them
  const left = Math.max(...yTicks.map((t) => t.label.length), 1) * 5.5 + 7;
  const sx = (v: number) => left + PAD + v * (PLOT.right - left - 2 * PAD);

  const nearest = (e: PointerEvent<SVGSVGElement>): PairPoint | undefined => {
    const box = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - box.left) / box.width) * W;
    const y = ((e.clientY - box.top) / box.height) * H;
    let best: PairPoint | undefined;
    let dist = REACH;
    for (const p of pair.points) {
      const d = Math.hypot(sx(p.px) - x, sy(p.py) - y);
      if (d < dist) {
        dist = d;
        best = p;
      }
    }
    return best;
  };

  return (
    <div className="compare-graph" role="figure" aria-label={`${pair.a.label} against ${pair.b.label}`}>
      <div className="compare-head">
        <strong>{pair.r === null ? 'Too few to tell' : linkWords(pair.r)}</strong>
        <button onClick={onClose} aria-label="Close the graph">×</button>
      </div>
      <div className="compare-plot">
        <div className="compare-axis y">
          <i />
          <span>{pair.b.label}{SCALE_NOTE[pair.b.unit]}</span>
        </div>
        <svg
          viewBox={`0 0 ${W} ${H}`}
          onPointerMove={(e) => e.pointerType === 'mouse' && setOver(nearest(e)?.iso ?? null)}
          onPointerLeave={(e) => e.pointerType === 'mouse' && setOver(null)}
          onClick={(e) => {
            const p = nearest(e as unknown as PointerEvent<SVGSVGElement>);
            if (p) onPick(p.iso);
          }}
        >
          <rect className="ground" x={left} y={PLOT.top} width={PLOT.right - left} height={PLOT.bottom - PLOT.top} />
          <clipPath id={clip}>
            <rect x={left} y={PLOT.top} width={PLOT.right - left} height={PLOT.bottom - PLOT.top} />
          </clipPath>
          {xTicks.map((t) => (
            <g key={t.label}>
              <line className="grid" x1={sx(t.pos)} x2={sx(t.pos)} y1={PLOT.top} y2={PLOT.bottom} />
              <line className="axis" x1={sx(t.pos)} x2={sx(t.pos)} y1={PLOT.bottom} y2={PLOT.bottom + 3} />
              <text x={sx(t.pos)} y={PLOT.bottom + 13} textAnchor="middle">{t.label}</text>
            </g>
          ))}
          {yTicks.map((t) => (
            <g key={t.label}>
              <line className="grid" x1={left} x2={PLOT.right} y1={sy(t.pos)} y2={sy(t.pos)} />
              <line className="axis" x1={left - 3} x2={left} y1={sy(t.pos)} y2={sy(t.pos)} />
              <text x={left - 5} y={sy(t.pos) + 3.5} textAnchor="end">{t.label}</text>
            </g>
          ))}
          <path className="axis" d={`M${left} ${PLOT.top}V${PLOT.bottom}H${PLOT.right}`} />
          {pair.points.map((p) => <circle key={p.iso} cx={sx(p.px)} cy={sy(p.py)} r={3.4} fill={p.colour} />)}
          {pair.line && <line className="fit" clipPath={`url(#${clip})`} x1={sx(0)} y1={sy(pair.line[0])} x2={sx(1)} y2={sy(pair.line[1])} />}
          {shown && <circle className="lit" cx={sx(shown.px)} cy={sy(shown.py)} r={6} fill={shown.colour} />}
        </svg>
        <div className="compare-axis x" style={{ paddingLeft: `${(left / W) * 100}%` }}>
          <i />
          <span>{pair.a.label}{SCALE_NOTE[pair.a.unit]}</span>
        </div>
      </div>
      {/* The takeaway, under the graph so it doesn't just echo the title */}
      <p className="compare-says">
        {pair.r === null ? `Only ${pair.points.length} countries have both`
          : !pair.line ? 'These two don’t move together'
          : pair.r > 0 ? 'These two tend to rise together'
          : 'As one rises, the other tends to fall'}
        {/* For the curious: taken on the graph's own scale, so it matches the line drawn */}
        {pair.r !== null && <small title="How closely the dots follow a straight line: 0 not at all, 1 exactly">R² {(pair.r ** 2).toFixed(2)}</small>}
      </p>
      <p className="compare-read" aria-live="polite">
        {shown
          ? <><i style={{ background: shown.colour }} /><b>{shown.name}</b>: {shown.says}</>
          : 'Each dot is a country'}
      </p>
      {pair.line && <p className="compare-warn">Correlation is not causation</p>}
      {(pair.stretched.x || pair.stretched.y) && <p className="compare-note">Low values are spread out to be readable</p>}
    </div>
  );
}
