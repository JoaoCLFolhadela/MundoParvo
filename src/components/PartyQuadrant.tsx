import { useState } from 'react';
import positions from '../data/generated/party-positions.json';
import type { Party } from '../data/types';

/** Expert scores, 0–10: economy (left to right) and society (liberal at 0 to authoritarian at 10). */
/** `wiki` is set on an estimate: the article it was read from. Those are drawn hollow. */
type Position = [economy: number, society: number, note?: string, wiki?: string];
const POSITIONS = positions as unknown as Record<string, { source?: { name: string; url: string; year: string }; parties: Record<string, Position> }>;

const SIZE = 320;
const PAD = 22;
const at = (v: number) => PAD + (v / 10) * (SIZE - 2 * PAD);

const MID = SIZE / 2;
/** Room taken by the two axis names, each beside its dotted line. No rated party sits on the left end of the economic one. */
const ECONOMIC = { x: 4, y: MID - 16, w: 68, h: 14 };
const social = (side: 1 | -1) => ({ x: side > 0 ? MID + 2 : MID - 16, y: SIZE - 60, w: 14, h: 56 });

/** The social axis is named right of its line, or left of it where a party's dot is in the way. */
function socialSide(dots: { x: number; y: number; r: number; ring: number }[]): 1 | -1 {
  const b = social(1);
  const covered = dots.some((d) => {
    const dx = Math.max(b.x - d.x, 0, d.x - b.x - b.w);
    const dy = Math.max(b.y - d.y, 0, d.y - b.y - b.h);
    return Math.hypot(dx, dy) < d.r + d.ring;
  });
  return covered ? -1 : 1;
}

/** Puts each name right, left, above or below its dot, wherever it covers least. */
function placeLabels(dots: { x: number; y: number; r: number; ring: number; text: string }[]) {
  const taken = dots.map((d) => ({ x: d.x - d.r - d.ring, y: d.y - d.r - d.ring, w: 2 * (d.r + d.ring), h: 2 * (d.r + d.ring) }));
  taken.push(ECONOMIC, social(socialSide(dots)));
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
/** The parties estimated from Wikipedia, with the article for each. */
export const estimatedParties = (iso3: string) =>
  Object.entries(POSITIONS[iso3]?.parties ?? {}).flatMap(([short, p]) => (p[3] ? [{ short, url: p[3] }] : []));

/** Parties on two axes, the ones in government ringed in gold. Unrated parties are hollow estimates, or left out. */
export function PartyQuadrant({ iso3, parties }: { iso3: string; parties: Party[] }) {
  const [picked, setPicked] = useState<string | null>(null);
  const { parties: rated } = POSITIONS[iso3];
  // Government last, so it is drawn on top
  const shown = parties.filter((p) => rated[p.short]).sort((a, b) => Number(!!a.inGovernment) - Number(!!b.inGovernment));
  const dots = shown.map((p) => ({ x: at(rated[p.short][0]), y: at(10 - rated[p.short][1]), r: 5 + Math.min(4, p.seats / 40), ring: p.inGovernment ? 3 : 0, text: p.short }));
  const labels = placeLabels(dots);
  const party = shown.find((p) => p.short === picked);
  const side = socialSide(dots);

  return (
    <div className="quadrant">
      <svg viewBox={`-34 -18 ${SIZE + 68} ${SIZE + 36}`} role="group" aria-label="Parties by left–right and authority">
        <rect x={1} y={1} width={SIZE - 2} height={SIZE - 2} className="quadrant-frame" />
        <path d={`M${MID} 1V${SIZE - 1}M1 ${MID}H${SIZE - 1}`} className="quadrant-axis" />
        <text x={MID} y={-5} textAnchor="middle" className="quadrant-end">Authoritarian</text>
        <text x={MID} y={SIZE + 13} textAnchor="middle" className="quadrant-end">Libertarian</text>
        <text x={-5} y={MID + 4} textAnchor="end" className="quadrant-end">Left</text>
        <text x={SIZE + 5} y={MID + 4} className="quadrant-end">Right</text>
        <text x={6} y={MID - 5} className="quadrant-side">Economic axis</text>
        <text transform={`translate(${side > 0 ? MID + 12 : MID - 5} ${SIZE - 6}) rotate(-90)`} className="quadrant-side">Social axis</text>
        {shown.map((p, i) => (
          <g
            key={p.short}
            className={`quadrant-party${p.inGovernment ? ' gov' : ''}${picked === p.short ? ' on' : ''}`}
            role="button"
            tabIndex={0}
            aria-label={`${p.name}${p.inGovernment ? ', in government' : ''}${rated[p.short][3] ? ', estimated' : ''}`}
            onPointerEnter={(e) => e.pointerType === 'mouse' && setPicked(p.short)}
            onClick={() => setPicked(p.short)}
            onFocus={() => setPicked(p.short)}
          >
            {/* A wider target, so small dots can be tapped */}
            <circle cx={dots[i].x} cy={dots[i].y} r={14} fill="transparent" />
            {p.inGovernment && <circle cx={dots[i].x} cy={dots[i].y} r={dots[i].r + 3} className="quadrant-ring" />}
            {rated[p.short][3] ? (
              <circle cx={dots[i].x} cy={dots[i].y} r={dots[i].r - 1.25} style={{ stroke: p.color }} className="quadrant-dot hollow" />
            ) : (
              <circle cx={dots[i].x} cy={dots[i].y} r={dots[i].r} fill={p.color} className="quadrant-dot" />
            )}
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
