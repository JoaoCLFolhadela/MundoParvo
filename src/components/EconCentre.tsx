import { useMemo } from 'react';
import type { GeoPath } from 'd3-geo';
import { CENTRE, yearLabel, type CentrePoint } from '../data/econCentre';

const screenSized = (x: number, y: number) => ({ transform: `translate(${x}px, ${y}px) scale(calc(1 / var(--k, 1)))` });
const PRESENT = CENTRE[CENTRE.length - 1];

export interface CentreSpot {
  p: CentrePoint;
  x: number;
  y: number;
}

/** A balance medallion for the layer's button and cards. */
export function CentreBadge({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="-11 -11 22 22" aria-hidden className="landmark-badge">
      <circle cy={1.2} r={10} fill="#000" fillOpacity={0.35} />
      <circle r={9.5} fill="#c9a24a" stroke="#3a2614" strokeWidth={1.3} />
      <path d="M0,-6 L0,5 M-3.5,5.5 L3.5,5.5 M-6,-4 L6,-4" fill="none" stroke="#3a2614" strokeWidth={1.3} strokeLinecap="round" />
      <path d="M-8,0 A2.6,2.6 0 0 0 -3.6,0 L-5.8,-4 Z M3.6,0 A2.6,2.6 0 0 0 8,0 L5.8,-4 Z" fill="#3a2614" />
    </svg>
  );
}

/** Which side of its dot each year is written on, keeping clear of other years and dots at this zoom. */
function placeYears(dots: { p: CentrePoint; x: number; y: number }[], k: number) {
  type Box = [number, number, number, number];
  const clash = (a: Box) => (b: Box) => a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1];
  const taken: Box[] = dots.map(({ x, y }) => [x - 5 / k, y - 5 / k, x + 5 / k, y + 5 / k]);
  const out = new Map<number, { dx: number; dy: number; anchor: 'start' | 'end' | 'middle' }>();
  // The present first, then the turning points; the crowded old dates get what room is left
  const first = [PRESENT.year, 1, 1950, 1913, 1870, 2000];
  const rank = (y: number) => (first.indexOf(y) + 1 || first.length + 1);
  for (const { p, x, y } of [...dots].sort((a, b) => rank(a.p.year) - rank(b.p.year))) {
    const w = yearLabel(p.year).length * 7 + 2;
    const off = p === PRESENT ? 13 : 8;
    const sides = [
      { dx: off, dy: 4, anchor: 'start', box: [off, -7, off + w, 7] },
      { dx: -off, dy: 4, anchor: 'end', box: [-off - w, -7, -off, 7] },
      { dx: 0, dy: -off - 1, anchor: 'middle', box: [-w / 2, -off - 13, w / 2, -off + 1] },
      { dx: 0, dy: off + 10, anchor: 'middle', box: [-w / 2, off - 1, w / 2, off + 13] },
    ] as const;
    for (const s of sides) {
      const b: Box = [x + s.box[0] / k, y + s.box[1] / k, x + s.box[2] / k, y + s.box[3] / k];
      if (taken.some(clash(b))) continue;
      taken.push(b);
      out.set(p.year, s);
      break;
    }
  }
  return out;
}

/**
 * The path of the world's economic centre: dashed where the figures are rough, a small dot for each date and a
 * large one for today. Hover or tap a dot to read about it.
 */
export function EconCentreLayer({ projection, path, k, active, onHover, onLeave, onPick }: {
  projection: (at: [number, number]) => [number, number] | null;
  path: GeoPath;
  k: number;
  active: number | null;
  onHover: (s: CentreSpot) => void;
  onLeave: () => void;
  onPick: (s: CentreSpot) => void;
}) {
  const dots = useMemo(() => CENTRE.map((p) => { const [x, y] = projection(p.at)!; return { p, x, y }; }), [projection]);
  // Each leg follows the shortest way over the globe
  const legs = useMemo(
    () => CENTRE.slice(1).map((p, i) => ({ d: path({ type: 'LineString', coordinates: [CENTRE[i].at, p.at] }) ?? '', rough: Boolean(p.rough), year: p.year })),
    [path],
  );
  const labels = useMemo(() => placeYears(dots, k), [dots, k]);
  const spotOf = (p: CentrePoint, el: Element) => {
    const r = el.getBoundingClientRect();
    return { p, x: r.left + r.width / 2, y: r.top + r.height / 2 };
  };
  return (
    <g className="econ-centre">
      {legs.map((l) => <path key={l.year} d={l.d} className="centre-casing" />)}
      {legs.map((l) => <path key={l.year} d={l.d} className={`centre-line${l.rough ? ' rough' : ''}`} />)}
      {/* Today is drawn last, so it is never buried */}
      {dots.map(({ p, x, y }) => {
        const label = labels.get(p.year);
        const now = p === PRESENT;
        return (
          <g
            key={p.year}
            style={screenSized(x, y)}
            className={`centre-dot${p.rough ? ' rough' : ''}${now ? ' now' : ''}${active === p.year ? ' active' : ''}`}
            role="button"
            aria-label={`Economic centre, ${yearLabel(p.year)}`}
            onMouseEnter={(e) => onHover(spotOf(p, e.currentTarget))}
            onMouseLeave={onLeave}
            onClick={(e) => { e.stopPropagation(); onPick(spotOf(p, e.currentTarget)); }}
          >
            <circle r={now ? 14 : 8} className="centre-hit" />
            <circle r={now ? 9 : 4} className="centre-mark" />
            {now && <circle r={3} className="centre-core" />}
            {label && <text x={label.dx} y={label.dy} textAnchor={label.anchor}>{yearLabel(p.year)}</text>}
          </g>
        );
      })}
    </g>
  );
}

/** One date's story. The arrows walk through time, which also reaches dots that sit on top of each other. */
export function EconCentreCard({ spot, pinned, onStep, onClose }: {
  spot: CentreSpot;
  pinned: boolean;
  onStep: (year: number) => void;
  onClose: () => void;
}) {
  const { p, x, y } = spot;
  const i = CENTRE.indexOf(p);
  // A hover card sits beside the pointer. A tapped one docks in the corner (the foot of the screen on a phone),
  // clear of the line, so the dots stay in view while the arrows walk through them.
  const width = Math.min(310, window.innerWidth - 24);
  const left = Math.max(12, Math.min(x + 16, window.innerWidth - width - 12));
  const above = y > window.innerHeight / 2;
  const style = pinned ? undefined : { left, width, top: above ? y - 16 : y + 16 };
  const km = (n: number) => `${n.toLocaleString('en-US')} km`;
  return (
    <div
      className={`map-tooltip belt-card landmark-card ledger-card centre-card${pinned ? ' docked' : above ? ' above' : ''}`}
      style={style}
      role="dialog"
      aria-label={`Economic centre, ${yearLabel(p.year)}`}
    >
      <div className="belt-card-head">
        <strong><CentreBadge size={18} />{p === PRESENT ? `Today (${p.year})` : yearLabel(p.year)}</strong>
        {pinned && <button onClick={onClose} aria-label="Close">×</button>}
      </div>
      <span className="landmark-meta">
        {p.on ? `In today's ${p.on}` : 'At sea'}, {km(p.cityKm)} from {p.city}
      </span>
      {p.rough && <span className="ledger-status">Rough estimate</span>}
      <p>{p.why}</p>
      <dl className="ledger-toll">
        {['All Asia', 'China', 'Western Europe', 'United States'].map((k) => (
          <div key={k}><dt>{k === 'All Asia' ? 'Asia' : k}</dt><dd>{p.share[k] < 1 ? 'Under 1%' : `${p.share[k]}%`} of world output</dd></div>
        ))}
      </dl>
      <span className="ledger-foot">The true centre is {km(p.depthKm)} underground. The dot is the ground straight above it.</span>
      {pinned && (
        <>
          <div className="centre-steps">
            <button disabled={i === 0} onClick={() => onStep(CENTRE[i - 1].year)}>‹ {i > 0 && yearLabel(CENTRE[i - 1].year)}</button>
            <button disabled={i === CENTRE.length - 1} onClick={() => onStep(CENTRE[i + 1].year)}>{i < CENTRE.length - 1 && yearLabel(CENTRE[i + 1].year)} ›</button>
          </div>
          <span className="ledger-foot">
            Computed from <a href="https://www.rug.nl/ggdc/historicaldevelopment/maddison/" target="_blank" rel="noreferrer">Maddison</a> and <a href="https://data.worldbank.org/indicator/NY.GDP.MKTP.PP.KD" target="_blank" rel="noreferrer">World Bank</a> figures
          </span>
          <a className="landmark-wiki" href={p.source.url} target="_blank" rel="noreferrer">{p.source.name} ›</a>
        </>
      )}
    </div>
  );
}
