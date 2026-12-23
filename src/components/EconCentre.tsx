import { Fragment, useMemo, useState, type CSSProperties } from 'react';
import { CENTRE, yearLabel, type CentrePoint } from '../data/econCentre';

const screenSized = (x: number, y: number) => ({ transform: `translate(${x}px, ${y}px) scale(calc(1 / var(--k, 1)))` });
const PRESENT = CENTRE[CENTRE.length - 1];
/** The dates shown before zooming in: where it began, where it turned, and today */
const TURNS = new Set([1, 1820, 1913, 1950, 2000, PRESENT.year]);
/** From this zoom every date has its dot */
const ALL_DOTS_AT = 2;
/** Dates a hair apart in Central Asia: from afar the line passes them by, or it would only show as a scribble */
const HUDDLED = new Set([1000, 1500, 1600, 1700]);

/** Old gold for the distant past to dark ink for today */
const inkAt = (t: number) => `rgb(${[[0xa8, 0x3a], [0x78, 0x22], [0x32, 0x12]].map(([a, b]) => Math.round(a + (b - a) * t)).join(' ')})`;

type Pt = [number, number];
/** Pieces per leg, so ink and width can change along the way */
const PIECES = 8;
/** A smooth curve through the points (centripetal Catmull-Rom, which never loops where points crowd). */
function curve(pts: Pt[]): Pt[] {
  const out: Pt[] = [pts[0]];
  for (let i = 0; i < pts.length - 1; i++) {
    const [b, c] = [pts[i], pts[i + 1]];
    // Past either end, carry straight on
    const a = pts[i - 1] ?? [2 * b[0] - c[0], 2 * b[1] - c[1]];
    const d = pts[i + 2] ?? [2 * c[0] - b[0], 2 * c[1] - b[1]];
    const gap = (p: Pt, q: Pt) => Math.max(1e-3, Math.sqrt(Math.hypot(p[0] - q[0], p[1] - q[1])));
    const t1 = gap(a, b);
    const t2 = t1 + gap(b, c);
    const t3 = t2 + gap(c, d);
    const mix = (p: Pt, q: Pt, from: number, to: number, t: number): Pt => {
      const w = (t - from) / (to - from);
      return [p[0] + (q[0] - p[0]) * w, p[1] + (q[1] - p[1]) * w];
    };
    for (let j = 1; j <= PIECES * 3; j++) {
      const t = t1 + ((t2 - t1) * j) / (PIECES * 3);
      const ab = mix(a, b, 0, t1, t);
      const bc = mix(b, c, t1, t2, t);
      const cd = mix(c, d, t2, t3, t);
      out.push(mix(mix(ab, bc, 0, t2, t), mix(bc, cd, t1, t3, t), t1, t2, t));
    }
  }
  return out;
}
const draw = (pts: Pt[]) => `M${pts.map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join('L')}`;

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

/** Where each year is written round its dot, keeping clear of other years and dots, and off the line if it can. */
function placeYears(dots: { p: CentrePoint; x: number; y: number }[], line: Pt[], k: number) {
  type Box = [number, number, number, number];
  const taken: Box[] = dots.map(({ x, y }) => [x - 6 / k, y - 6 / k, x + 6 / k, y + 6 / k]);
  const out = new Map<number, { dx: number; dy: number; anchor: 'start' | 'end' | 'middle' }>();
  // The present first, then the turning points; the crowded old dates get what room is left
  const first = [PRESENT.year, 1, 1950, 1913, 1820, 2000];
  const rank = (y: number) => (first.indexOf(y) + 1 || first.length + 1);
  for (const { p, x, y } of [...dots].sort((a, b) => rank(a.p.year) - rank(b.p.year))) {
    const now = p === PRESENT;
    const w = yearLabel(p.year).length * (now ? 8.5 : 7);
    const off = now ? 15 : 8;
    const beside = off * 0.7;
    const sides = [
      { dx: off, dy: 4, anchor: 'start' },
      { dx: -off, dy: 4, anchor: 'end' },
      { dx: 0, dy: -off - 2, anchor: 'middle' },
      { dx: 0, dy: off + 10, anchor: 'middle' },
      { dx: beside, dy: -beside, anchor: 'start' },
      { dx: beside, dy: beside + 8, anchor: 'start' },
      { dx: -beside, dy: -beside, anchor: 'end' },
      { dx: -beside, dy: beside + 8, anchor: 'end' },
    ] as const;
    let best: { s: (typeof sides)[number]; b: Box; over: number } | null = null;
    for (const s of sides) {
      const x0 = s.anchor === 'start' ? s.dx : s.anchor === 'end' ? s.dx - w : s.dx - w / 2;
      const b: Box = [x + x0 / k, y + (s.dy - 9) / k, x + (x0 + w) / k, y + (s.dy + 2) / k];
      if (taken.some((t) => b[0] < t[2] && b[2] > t[0] && b[1] < t[3] && b[3] > t[1])) continue;
      const over = line.filter(([lx, ly]) => lx > b[0] && lx < b[2] && ly > b[1] - 2 / k && ly < b[3] + 2 / k).length;
      if (!best || over < best.over) best = { s, b, over };
    }
    if (!best) continue;
    taken.push(best.b);
    out.set(p.year, best.s);
  }
  return out;
}

/**
 * The path of the world's economic centre: small dots for past dates (only the turning points until zoomed in)
 * and a large one for today. Hover or tap a dot to read about it.
 */
export function EconCentreLayer({ projection, k, active, onHover, onLeave, onPick }: {
  projection: (at: [number, number]) => [number, number] | null;
  k: number;
  active: number | null;
  onHover: (s: CentreSpot) => void;
  onLeave: () => void;
  onPick: (s: CentreSpot) => void;
}) {
  const dots = useMemo(() => CENTRE.map((p) => { const [x, y] = projection(p.at)!; return { p, x, y }; }), [projection]);
  const far = k < ALL_DOTS_AT;
  const shown = useMemo(() => dots.filter(({ p }) => !far || TURNS.has(p.year) || p.year === active), [dots, far, active]);
  const { line, pieces } = useMemo(() => {
    const via = dots.filter(({ p }) => !far || !HUDDLED.has(p.year) || p.year === active);
    const line = curve(via.map(({ x, y }): Pt => [x, y]));
    const n = (via.length - 1) * PIECES;
    return { line, pieces: Array.from({ length: n }, (_, i) => ({ d: draw(line.slice(i * 3, i * 3 + 4)), t: i / (n - 1) })) };
  }, [dots, far, active]);
  const labels = useMemo(() => placeYears(shown, line, k), [shown, line, k]);
  const spotOf = (p: CentrePoint, el: Element) => {
    const r = el.getBoundingClientRect();
    return { p, x: r.left + r.width / 2, y: r.top + r.height / 2 };
  };
  return (
    <g className="econ-centre">
      <path d={draw(line)} className="centre-casing" />
      {/* Thin and golden at the start, bold and dark towards today */}
      {pieces.map(({ d, t }, i) => (
        <path key={i} d={d} className="centre-line" style={{ stroke: inkAt(t), '--w': `${1.5 + t * 1.5}px` } as CSSProperties} />
      ))}
      {/* Today is drawn last, so it is never buried */}
      {shown.map(({ p, x, y }) => {
        const label = labels.get(p.year);
        const now = p === PRESENT;
        return (
          <g
            key={p.year}
            style={screenSized(x, y)}
            className={`centre-dot${now ? ' now' : ''}${active === p.year ? ' active' : ''}`}
            role="button"
            aria-label={`Economic centre, ${yearLabel(p.year)}`}
            onMouseEnter={(e) => onHover(spotOf(p, e.currentTarget))}
            onMouseLeave={onLeave}
            onClick={(e) => { e.stopPropagation(); onPick(spotOf(p, e.currentTarget)); }}
          >
            <circle r={now ? 14 : 8} className="centre-hit" />
            <circle r={now ? 11 : 6.5} className="centre-ring" />
            <circle r={now ? 8.5 : 4} className="centre-mark" fill={inkAt(CENTRE.indexOf(p) / (CENTRE.length - 1))} />
            {now && <circle r={2.8} className="centre-core" />}
            {label && <text x={label.dx} y={label.dy} textAnchor={label.anchor}>{yearLabel(p.year)}</text>}
          </g>
        );
      })}
    </g>
  );
}

/** Share key, name on the card, and whether it is part of the row above */
const SHARES: [string, string, boolean?][] = [['All Asia', 'Asia'], ['China', 'China', true], ['Western Europe', 'Western Europe'], ['United States', 'United States']];

/** One date's story. The arrows walk through time, which also reaches dots that sit on top of each other. */
export function EconCentreCard({ spot, pinned, onStep, onClose }: {
  spot: CentreSpot;
  pinned: boolean;
  onStep: (year: number) => void;
  onClose: () => void;
}) {
  const { p, x, y } = spot;
  const [about, setAbout] = useState(false);
  const i = CENTRE.indexOf(p);
  const before = CENTRE[i - 1] as CentrePoint | undefined;
  const after = CENTRE[i + 1] as CentrePoint | undefined;
  // A hover card sits beside the pointer. A tapped one docks in the corner (the foot of the screen on a phone),
  // clear of the line, so the dots stay in view while the arrows walk through them.
  const width = Math.min(350, window.innerWidth - 24);
  const left = Math.max(12, Math.min(x + 16, window.innerWidth - width - 12));
  const above = y > window.innerHeight / 2;
  const style = pinned ? undefined : { left, width, top: above ? y - 16 : y + 16 };
  return (
    <div
      className={`map-tooltip belt-card landmark-card centre-card${pinned ? ' docked' : above ? ' above' : ''}`}
      style={style}
      role="dialog"
      aria-label={`World's economic centre, ${yearLabel(p.year)}`}
    >
      <div className="belt-card-head">
        <strong><CentreBadge size={18} />World's economic centre</strong>
        {pinned && <button onClick={onClose} aria-label="Close">×</button>}
      </div>
      <div className="centre-body">
        {about ? (
          <>
            <p>Imagine every country pulling a point towards itself, as hard as its economy is big. The centre is where the pulls balance, so it moves as wealth moves.</p>
            <p>Countries sit around a globe, so the real balance point lies deep inside the Earth. Each dot marks the ground straight above. That is why the line runs so far north, even over empty sea.</p>
            <p>The big dot is today. Tap any dot for its story, and zoom in for more dates. Dates before 1950 are rough estimates.</p>
            <p className="centre-source">
              Computed from <a href="https://www.rug.nl/ggdc/historicaldevelopment/maddison/" target="_blank" rel="noreferrer">Maddison</a> and <a href="https://data.worldbank.org/indicator/NY.GDP.MKTP.PP.KD" target="_blank" rel="noreferrer">World Bank</a> figures
            </p>
          </>
        ) : (
          <>
            <div className="centre-when">
              {pinned ? <button disabled={!before} onClick={() => before && onStep(before.year)}>‹ {before && yearLabel(before.year)}</button> : <span />}
              <b>{yearLabel(p.year)}</b>
              {pinned && <button disabled={!after} onClick={() => after && onStep(after.year)}>{after && yearLabel(after.year)} ›</button>}
            </div>
            <p className="centre-why">{p.why}</p>
            <dl className="centre-shares">
              <dt className="share-head">Share of world output{p.rough && ', rough estimate'}</dt>
              {SHARES.map(([key, name, part]) => (
                <Fragment key={key}>
                  <dt className={part ? 'part' : undefined}>{name}</dt>
                  <i style={{ '--share': `${p.share[key]}%` } as CSSProperties} />
                  <dd>{p.share[key] < 1 ? '<1%' : `${p.share[key]}%`}</dd>
                </Fragment>
              ))}
            </dl>
          </>
        )}
        {pinned && (
          <div className="centre-foot">
            <button aria-pressed={about} onClick={() => setAbout(!about)}>{about ? '‹ Back' : 'About this'}</button>
            {!about && <a className="landmark-wiki" href={p.source.url} target="_blank" rel="noreferrer">{p.source.name} ›</a>}
          </div>
        )}
      </div>
    </div>
  );
}
