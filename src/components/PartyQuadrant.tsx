import { useState } from 'react';
import notes from '../data/compassNotes.json';
import positions from '../data/generated/party-positions.json';
import type { Party } from '../data/types';

/** Expert scores, 0–10: economy (left to right) and society (liberal at 0 to authoritarian at 10). */
/** `wiki` is set on an estimate: the article it was read from. Those are drawn hollow. */
type Position = [economy: number, society: number, note?: string | null, wiki?: string, position?: string];
const POSITIONS = positions as unknown as Record<string, { source?: { name: string; url: string; year: string }; parties: Record<string, Position> }>;

const SIZE = 320;
const PAD = 22;
const at = (v: number) => PAD + (v / 10) * (SIZE - 2 * PAD);

const MID = SIZE / 2;
/** Room taken by the two axis names, each beside its dotted line. No rated party sits on the left end of the economic one. */
const ECONOMIC = { x: 4, y: MID - 16, w: 68, h: 14 };
/** Left of the vertical line, so the letters rest on it, at height `y`. */
const social = (y: number) => ({ x: MID - 15, y, w: 13, h: 56 });

/** The social axis is named at the bottom of its line, or higher up where a party's dot is in the way. */
function socialSpot(dots: { x: number; y: number; r: number; ring: number }[]) {
  const spots = [SIZE - 60, SIZE - 90, SIZE - 120, 6, 36].map(social);
  return spots.find((b) => dots.every((d) => {
    const dx = Math.max(b.x - d.x, 0, d.x - b.x - b.w);
    const dy = Math.max(b.y - d.y, 0, d.y - b.y - b.h);
    return Math.hypot(dx, dy) >= d.r + d.ring;
  })) ?? spots[0];
}

/** Puts each name diagonally up and right of its dot, or in the next spot round it that covers least. */
function placeLabels(dots: { x: number; y: number; r: number; ring: number; bold: boolean; text: string }[]) {
  const taken = dots.map((d) => ({ x: d.x - d.r - d.ring, y: d.y - d.r - d.ring, w: 2 * (d.r + d.ring), h: 2 * (d.r + d.ring) }));
  taken.push(ECONOMIC, socialSpot(dots));
  return dots.map((d, i) => {
    const w = d.text.length * (d.bold ? 6 : 5.4) + 3; // a little air between names
    const h = 9;
    const r = d.r + d.ring;
    const c = r * 0.7 + 1; // just off the dot, on the diagonal
    // [where the text hangs from, its top, which end of the text sits there]
    const spots = ([
      [c, -c - h, 'start'], [c, c, 'start'], [-c, -c - h, 'end'], [-c, c, 'end'],
      [r + 2, -h / 2, 'start'], [-r - 2, -h / 2, 'end'], [0, -r - h - 1, 'middle'], [0, r + 1, 'middle'],
    ] as const).map(([dx, dy, anchor]) => ({
      x: d.x + dx - (anchor === 'end' ? w : anchor === 'middle' ? w / 2 : 0), y: d.y + dy, w, h, at: d.x + dx, anchor,
    }));
    const cost = (s: { x: number; y: number }) =>
      // A corner spot clips the square round its own round dot, which covers nothing
      taken.filter((_, j) => j !== i).reduce((a, t) => a + Math.max(0, Math.min(s.x + w, t.x + t.w) - Math.max(s.x, t.x)) * Math.max(0, Math.min(s.y + h, t.y + t.h) - Math.max(s.y, t.y)), 0)
      + (s.x < 2 || s.x + w > SIZE - 2 || s.y < 2 || s.y + h > SIZE - 2 ? 1000 : 0);
    const best = spots.reduce((a, s) => (cost(s) < cost(a) ? s : a));
    taken.push(best);
    return { x: best.at, y: best.y + h - 1, anchor: best.anchor };
  });
}

export function hasQuadrant(iso3: string, parties: Party[]) {
  const rated = POSITIONS[iso3]?.parties;
  // One dot alone compares nothing
  return !!rated && parties.filter((p) => rated[p.short]).length > 1;
}

/** Who rated the parties, for the Sources view. */
export const quadrantSource = (iso3: string) => POSITIONS[iso3]?.source;
/** What the Sources view says about one country's compass: the estimates' articles, and who stood in for an alliance. */
export function compassDetails(iso3: string) {
  const rated = Object.entries(POSITIONS[iso3]?.parties ?? {});
  return {
    estimates: rated.flatMap(([short, p]) => (p[3] ? [{ short, url: p[3] }] : [])),
    stoodIn: rated.flatMap(([short, p]) => (p[2] ? [`${short} is ${p[2]}`] : [])),
  };
}

/** Parties on two axes, the ones in government ringed in gold. Unrated parties are hollow estimates, or left out. */
export function PartyQuadrant({ iso3, parties }: { iso3: string; parties: Party[] }) {
  const [picked, setPicked] = useState<string | null>(null);
  const { parties: rated } = POSITIONS[iso3];
  const total = parties.reduce((n, p) => n + p.seats, 0);
  // A dot's area follows its share of seats; the biggest are drawn first, so small ones stay on top
  const shown = parties.filter((p) => rated[p.short]).sort((a, b) => b.seats - a.seats);
  const dots = shown.map((p) => ({ x: at(rated[p.short][0]), y: at(10 - rated[p.short][1]), r: 3.5 + 16 * Math.sqrt(p.seats / total), ring: p.inGovernment ? 3 : 0, bold: !!p.inGovernment, text: p.short }));
  const labels = placeLabels(dots);
  const party = shown.find((p) => p.short === picked);
  const dot = dots[party ? shown.indexOf(party) : 0];
  const axisName = socialSpot(dots);

  return (
    <div className="quadrant">
      <div className="quadrant-plot" onPointerLeave={(e) => e.pointerType === 'mouse' && setPicked(null)}>
      <svg viewBox={`-34 -18 ${SIZE + 68} ${SIZE + 36}`} role="group" aria-label="Parties by left–right and authority">
        <rect x={1} y={1} width={SIZE - 2} height={SIZE - 2} className="quadrant-frame" />
        <path d={`M${MID} 1V${SIZE - 1}M1 ${MID}H${SIZE - 1}`} className="quadrant-axis" />
        <text x={MID} y={-5} textAnchor="middle" className="quadrant-end">Authoritarian</text>
        <text x={MID} y={SIZE + 13} textAnchor="middle" className="quadrant-end">Libertarian</text>
        <text x={-5} y={MID + 4} textAnchor="end" className="quadrant-end">Left</text>
        <text x={SIZE + 5} y={MID + 4} className="quadrant-end">Right</text>
        <text x={6} y={MID - 5} className="quadrant-side">Economic axis</text>
        <text transform={`translate(${MID - 4} ${axisName.y + axisName.h - 2}) rotate(-90)`} className="quadrant-side">Social axis</text>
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
            onBlur={() => setPicked(null)}
          >
            {/* A wider target, so small dots can be tapped */}
            <circle cx={dots[i].x} cy={dots[i].y} r={14} fill="transparent" />
            {p.inGovernment && <circle cx={dots[i].x} cy={dots[i].y} r={dots[i].r + 3} className="quadrant-ring" />}
            {rated[p.short][3] ? (
              <circle cx={dots[i].x} cy={dots[i].y} r={dots[i].r - 1.25} style={{ stroke: p.color }} className="quadrant-dot hollow" />
            ) : (
              <circle cx={dots[i].x} cy={dots[i].y} r={dots[i].r} fill={p.color} className="quadrant-dot" />
            )}
            <text x={labels[i].x} y={labels[i].y} textAnchor={labels[i].anchor}>{p.short}</text>
          </g>
        ))}
      </svg>
      {party && (
        // Placed in the svg's own units; the further right the dot, the further left the tag hangs
        <div
          className="quadrant-tag"
          role="status"
          style={{ left: `${((dot.x + 34) / (SIZE + 68)) * 100}%`, top: `${((dot.y + 18) / (SIZE + 36)) * 100}%`, transform: `translate(-${(dot.x / SIZE) * 100}%, ${dot.y < 60 ? '14px' : 'calc(-100% - 14px)'})` }}
        >
          <b>{party.name}</b>
          {(party.inGovernment || rated[party.short][3]) && (
            <span>{[party.inGovernment && 'In government', rated[party.short][3] && 'Estimate'].filter(Boolean).join(' · ')}</span>
          )}
        </div>
      )}
      </div>
      <p className="quadrant-note">{(notes as Record<string, string>)[iso3]}</p>
    </div>
  );
}
