import { useState, type PointerEvent } from 'react';
import { linkWords, type Pair, type PairPoint } from '../data/compare';
import { formatValue, type Unit } from '../data/indicators';
import { useMoney } from '../hooks/useCurrency';

const W = 280;
const H = 210;
const PAD = 8;
const sx = (v: number) => PAD + v * (W - 2 * PAD);
const sy = (v: number) => H - PAD - v * (H - 2 * PAD);
/** How near (graph units) the pointer must come to a dot to pick it */
const REACH = 14;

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
  const text = (v: number, unit: Unit) => formatValue(v, unit, true, money);
  const range = (axis: 'x' | 'y') => {
    const values = pair.points.map((p) => p[axis]);
    const ends = [Math.min(...values), Math.max(...values)];
    return pair.flipped[axis] ? ends.reverse() : ends;
  };
  const [x0, x1] = range('x');
  const [y0, y1] = range('y');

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
      <p className="compare-says">
        {pair.r === null ? `Only ${pair.points.length} countries have both`
          : !pair.line ? 'These two don’t move together'
          : pair.r > 0 ? 'These two tend to rise together'
          : 'As one rises, the other tends to fall'}
      </p>
      <div className="compare-axis y">
        <i />
        <span>{pair.b.label}</span>
        <small>{text(y0, pair.b.unit)} to {text(y1, pair.b.unit)}</small>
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
        {pair.points.map((p) => <circle key={p.iso} cx={sx(p.px)} cy={sy(p.py)} r={3.4} fill={p.colour} />)}
        {pair.line && <line x1={sx(0)} y1={sy(pair.line[0])} x2={sx(1)} y2={sy(pair.line[1])} />}
        {shown && <circle className="lit" cx={sx(shown.px)} cy={sy(shown.py)} r={6} fill={shown.colour} />}
      </svg>
      <div className="compare-axis x">
        <i />
        <span>{pair.a.label}</span>
        <small>{text(x0, pair.a.unit)} to {text(x1, pair.a.unit)}</small>
      </div>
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
