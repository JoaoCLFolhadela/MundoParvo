import { useEffect, useRef, useState } from 'react';
import notes from '../data/compassNotes.json';
import positions from '../data/generated/party-positions.json';
import type { Party, Politics } from '../data/types';
import { Crown, CrownShape } from './Crown';

/**
 * Scores, 0–10: economy (left to right) and society (liberal at 0 to authoritarian at 10).
 * `wiki` is set on an estimate (no expert rated the party): the article it was read from.
 * Estimates look like any other dot; the UI never labels them.
 */
type Position = [economy: number, society: number, note?: string | null, wiki?: string, position?: string];
const POSITIONS = positions as unknown as Record<string, { source?: { name: string; url: string; year: string }; note?: string; parties: Record<string, Position> }>;

const SIZE = 320;
const PAD = 22;
const at = (v: number) => PAD + (v / 10) * (SIZE - 2 * PAD);

const MID = SIZE / 2;
/** Room taken by the two axis names, each beside its dotted line. No rated party sits on the left end of the economic one. */
const ECONOMIC = { x: 4, y: MID - 16, w: 68, h: 14 };
/** Left of the vertical line, so the letters rest on it, at height `y`. */
const social = (y: number) => ({ x: MID - 15, y, w: 13, h: 56 });

/** The social axis is named at the bottom of its line, or higher up where a party's dot is in the way. */
function socialSpot(dots: { x: number; y: number; r: number }[]) {
  const spots = [SIZE - 60, SIZE - 90, SIZE - 120, 6, 36].map(social);
  return spots.find((b) => dots.every((d) => {
    const dx = Math.max(b.x - d.x, 0, d.x - b.x - b.w);
    const dy = Math.max(b.y - d.y, 0, d.y - b.y - b.h);
    return Math.hypot(dx, dy) >= d.r;
  })) ?? spots[0];
}

/** Puts each name diagonally up and right of its dot, or in the next spot round it that covers least. */
function placeLabels(dots: { x: number; y: number; r: number, bold: boolean; text: string }[]) {
  const taken = dots.map((d) => ({ x: d.x - d.r, y: d.y - d.r, w: 2 * d.r, h: 2 * d.r }));
  taken.push(ECONOMIC, socialSpot(dots));
  return dots.map((d, i) => {
    const w = d.text.length * (d.bold ? 6 : 5.4) + 3; // a little air between names
    const h = 9;
    const r = d.r;
    const c = r * 0.7 + 1; // just off the dot, on the diagonal
    // [where the text hangs from, its top, which end of the text sits there]
    const spots = ([
      [c, -c - h, 'start'], [c, c, 'start'], [-c, -c - h, 'end'], [-c, c, 'end'],
      [r + 2, -h / 2, 'start'], [-r - 2, -h / 2, 'end'], [0, -r - h - 1, 'middle'], [0, r + 1, 'middle'],
      // Further out, for a knot of dots where every near spot is taken (a tie keeps the nearer one)
      [c, -c - 2 * h, 'start'], [c, c + h, 'start'], [-c, -c - 2 * h, 'end'], [-c, c + h, 'end'],
      [0, -r - 2 * h - 1, 'middle'], [0, r + h + 1, 'middle'], [r + 12, -h / 2, 'start'], [-r - 12, -h / 2, 'end'],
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

/** Who the chart can show: the parties in parliament, or the ruler where no party governs. */
export function compassParties({ compassRuler, parliament }: Politics): Party[] {
  return compassRuler ? [{ ...compassRuler, spectrum: 0, seats: 0, inGovernment: true }] : parliament.parties;
}

/** The ones with a position, so with a dot on the chart. */
export function placedParties(iso3: string, parties: Party[]) {
  const rated = POSITIONS[iso3]?.parties;
  return rated ? parties.filter((p) => rated[p.short]) : [];
}

export function hasQuadrant(iso3: string, parties: Party[]) {
  const shown = placedParties(iso3, parties);
  // A lone dot is worth drawing only when it is who rules
  return shown.length > 1 || !!shown[0]?.inGovernment;
}

/** Set where the standard account of the chart's sources does not hold. */
export function quadrantNote(iso3: string) {
  return POSITIONS[iso3]?.note;
}

/** Who rated the parties, for the Sources view. */
export const quadrantSource = (iso3: string) => POSITIONS[iso3]?.source;
/** What the Sources view lists for one country's compass: the Wikipedia articles used, and who stood in for an alliance. */
export function compassDetails(iso3: string) {
  const rated = Object.entries(POSITIONS[iso3]?.parties ?? {});
  return {
    articles: rated.flatMap(([short, p]) => (p[3] ? [{ short, url: p[3] }] : [])),
    stoodIn: rated.flatMap(([short, p]) => (p[2] ? [`${short} is ${p[2]}`] : [])),
  };
}

/** Whether a party colour (#rrggbb) needs a dark crown on it rather than a light one, by its relative luminance. */
function isLight(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => (parseInt(hex.slice(i, i + 2), 16) / 255) ** 2.2);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.3;
}

/** The party's colour for its name, darkened until it reads on parchment (yellows and other pale ones). */
function inkOf(hex: string) {
  const rgb = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  const light = (c: number[]) => c.reduce((a, v, i) => a + [0.2126, 0.7152, 0.0722][i] * (v / 255) ** 2.2, 0);
  let k = 1;
  while (k > 0.2 && light(rgb.map((v) => v * k)) > 0.11) k -= 0.04;
  return `rgb(${rgb.map((v) => Math.round(v * k)).join(' ')})`;
}

/** Parties on two axes, the ones in government crowned. A party with no position is left out. */
export function PartyQuadrant({ iso3, parties }: { iso3: string; parties: Party[] }) {
  const [picked, setPicked] = useState<string | null>(null);
  const { parties: rated } = POSITIONS[iso3];
  const plot = useRef<HTMLDivElement>(null);
  // A tap anywhere but on a dot closes the card (phones don't always move focus off an SVG shape)
  useEffect(() => {
    if (!picked) return;
    const away = (e: Event) => {
      if (!(e.target as Element).closest?.('.quadrant-party') || !plot.current?.contains(e.target as Node)) setPicked(null);
    };
    document.addEventListener('pointerdown', away, true);
    return () => document.removeEventListener('pointerdown', away, true);
  }, [picked]);
  const total = parties.reduce((n, p) => n + p.seats, 0);
  // A dot's area follows its share of seats; the biggest are drawn first, so small ones stay on top
  const shown = parties.filter((p) => rated[p.short]).sort((a, b) => b.seats - a.seats);
  const dots = shown.map((p) => ({ x: at(rated[p.short][0]), y: at(10 - rated[p.short][1]), // A governing dot is never too small to hold its crown
    r: Math.max(p.inGovernment ? 7 : 0, total ? 3.5 + 16 * Math.sqrt(p.seats / total) : 12), bold: !!p.inGovernment, text: p.short }));
  const labels = placeLabels(dots);
  const party = shown.find((p) => p.short === picked);
  const dot = dots[party ? shown.indexOf(party) : 0];
  const axisName = socialSpot(dots);

  return (
    <div className="quadrant">
      <div ref={plot} className="quadrant-plot" onPointerLeave={(e) => e.pointerType === 'mouse' && setPicked(null)}>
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
            aria-label={`${p.name}${p.inGovernment ? ', in government' : ''}`}
            onPointerEnter={(e) => e.pointerType === 'mouse' && setPicked(p.short)}
            onClick={() => setPicked(p.short)}
            onFocus={() => setPicked(p.short)}
            onBlur={() => setPicked(null)}
          >
            {/* A wider target, so small dots can be tapped */}
            <circle cx={dots[i].x} cy={dots[i].y} r={14} fill="transparent" />
            <circle cx={dots[i].x} cy={dots[i].y} r={dots[i].r} fill={p.color} className="quadrant-dot" />
            {p.inGovernment && (
              <g className={`quadrant-crown${isLight(p.color) ? ' dark' : ''}`} transform={`translate(${dots[i].x} ${dots[i].y}) scale(${(dots[i].r * 1.15) / 19})`}><CrownShape /></g>
            )}
            <text x={labels[i].x} y={labels[i].y} textAnchor={labels[i].anchor} style={{ fill: inkOf(p.color) }}>{p.short}</text>
          </g>
        ))}
      </svg>
      {party && (
        // Placed in the svg's own units; the further right the dot, the further left the tag hangs
        <div
          className="quadrant-tag"
          role="status"
          style={{ left: `${((dot.x + 34) / (SIZE + 68)) * 100}%`, top: `${((dot.y + 18) / (SIZE + 36)) * 100}%`, transform: `translate(-${(dot.x / SIZE) * 100}%, ${dot.y < MID ? '16px' : 'calc(-100% - 16px)'})` }}
        >
          <b><i style={{ background: party.color }} />{party.name}</b>
          <span>{party.ideology}</span>
          {/* A ruler outside parliament has no seats to count */}
          {total > 0 && (
            <span className="quadrant-tag-seats">
              {party.seats} of {total} seats
              {party.inGovernment && <em><Crown /> In government</em>}
            </span>
          )}
        </div>
      )}
      </div>
      <p className="quadrant-note">{(notes as Record<string, string>)[iso3]}</p>
    </div>
  );
}
