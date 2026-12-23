import { useState } from 'react';
import positions from '../data/generated/party-positions.json';
import type { Party } from '../data/types';

/** Expert scores, 0–10: economy (left to right) and society (liberal at 0 to authoritarian at 10). */
type Position = [economy: number, society: number, note?: string];
const POSITIONS = positions as unknown as Record<string, { source: { name: string; url: string; year: string }; parties: Record<string, Position> }>;

const SIZE = 320;
const PAD = 22;
const at = (v: number) => PAD + (v / 10) * (SIZE - 2 * PAD);

/** Puts each name right, left, above or below its dot, wherever it covers least. */
function placeLabels(dots: { x: number; y: number; r: number; ring: number; text: string }[]) {
  const taken = dots.map((d) => ({ x: d.x - d.r - d.ring, y: d.y - d.r - d.ring, w: 2 * (d.r + d.ring), h: 2 * (d.r + d.ring) }));
  // The two axis names in the bottom right corner
  taken.push({ x: SIZE - 104, y: SIZE - 18, w: 100, h: 14 }, { x: SIZE - 18, y: SIZE - 90, w: 14, h: 72 });
  return dots.map((d) => {
    const r = d.r + d.ring;
    const w = d.text.length * 6.4;
    const h = 11;
    const spots = [
      { x: d.x + r + 3, y: d.y - h / 2 },
      { x: d.x - r - 3 - w, y: d.y - h / 2 },
      { x: d.x - w / 2, y: d.y - r - 2 - h },
      { x: d.x - w / 2, y: d.y + r + 2 },
    ];
    const cost = (s: { x: number; y: number }) =>
      taken.reduce((a, t) => a + Math.max(0, Math.min(s.x + w, t.x + t.w) - Math.max(s.x, t.x)) * Math.max(0, Math.min(s.y + h, t.y + t.h) - Math.max(s.y, t.y)), 0)
      + (s.x < 2 || s.x + w > SIZE - 2 || s.y < 2 || s.y + h > SIZE - 2 ? 1000 : 0);
    const best = spots.reduce((a, s) => (cost(s) < cost(a) ? s : a));
    taken.push({ ...best, w, h });
    return { x: best.x, y: best.y + h - 2 };
  });
}

export function hasQuadrant(iso3: string, parties: Party[]) {
  const rated = POSITIONS[iso3]?.parties;
  // One dot alone compares nothing
  return !!rated && parties.filter((p) => rated[p.short]).length > 1;
}

/** Who rated the parties, for the Sources view. */
export const quadrantSource = (iso3: string) => POSITIONS[iso3]?.source;

/** Parties on two axes, the ones in government ringed in gold. Unrated parties are left out, never guessed. */
export function PartyQuadrant({ iso3, parties }: { iso3: string; parties: Party[] }) {
  const [picked, setPicked] = useState<string | null>(null);
  const { parties: rated } = POSITIONS[iso3];
  // Government last, so it is drawn on top
  const shown = parties.filter((p) => rated[p.short]).sort((a, b) => Number(!!a.inGovernment) - Number(!!b.inGovernment));
  const dots = shown.map((p) => ({ x: at(rated[p.short][0]), y: at(10 - rated[p.short][1]), r: 5 + Math.min(4, p.seats / 40), ring: p.inGovernment ? 3 : 0, text: p.short }));
  const labels = placeLabels(dots);
  const party = shown.find((p) => p.short === picked);
  const mid = SIZE / 2;

  return (
    <div className="quadrant">
      <svg viewBox={`-34 -18 ${SIZE + 68} ${SIZE + 36}`} role="group" aria-label="Parties by left–right and authority">
        <rect x={1} y={1} width={SIZE - 2} height={SIZE - 2} className="quadrant-frame" />
        <path d={`M${mid} 1V${SIZE - 1}M1 ${mid}H${SIZE - 1}`} className="quadrant-axis" />
        <text x={mid} y={-5} textAnchor="middle" className="quadrant-end">Authoritarian</text>
        <text x={mid} y={SIZE + 13} textAnchor="middle" className="quadrant-end">Libertarian</text>
        <text x={-5} y={mid + 4} textAnchor="end" className="quadrant-end">Left</text>
        <text x={SIZE + 5} y={mid + 4} className="quadrant-end">Right</text>
        <text x={SIZE - 16} y={SIZE - 7} textAnchor="end" className="quadrant-side">Economic axis</text>
        <text transform={`translate(${SIZE - 7} ${SIZE - 20}) rotate(-90)`} className="quadrant-side">Social axis</text>
        {shown.map((p, i) => (
          <g
            key={p.short}
            className={`quadrant-party${p.inGovernment ? ' gov' : ''}${picked === p.short ? ' on' : ''}`}
            role="button"
            tabIndex={0}
            aria-label={`${p.name}${p.inGovernment ? ', in government' : ''}`}
            onPointerEnter={(e) => e.pointerType === 'mouse' && setPicked(p.short)}
            onClick={() => setPicked(p.short)}
            onFocus={() => setPicked(p.short)}
          >
            {/* A wider target, so small dots can be tapped */}
            <circle cx={dots[i].x} cy={dots[i].y} r={14} fill="transparent" />
            {p.inGovernment && <circle cx={dots[i].x} cy={dots[i].y} r={dots[i].r + 3} className="quadrant-ring" />}
            <circle cx={dots[i].x} cy={dots[i].y} r={dots[i].r} fill={p.color} className="quadrant-dot" />
            <text x={labels[i].x} y={labels[i].y}>{p.short}</text>
          </g>
        ))}
      </svg>
      <p className="quadrant-pick" aria-live="polite">
        {party && <><b>{party.name}</b>{party.inGovernment ? ' · in government' : ''}{rated[party.short][2] ? ` · ${rated[party.short][2]}` : ''}</>}
      </p>
    </div>
  );
}
