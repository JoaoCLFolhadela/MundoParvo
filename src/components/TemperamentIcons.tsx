import type { TemperamentId } from '../data/types';

/*
 * Original pictograms for the ends of each Temperament axis.
 * Genre-inspired (engraved coin / seal medallions), drawn from scratch.
 * All pictograms live in a 32x32 box, centred on (16,16), inside a
 * parchment field of radius ~11.5, and use a single ink stroke weight.
 */

const INK = '#2b1d12';
const BRONZE = '#c9a24a';
const BRONZE_DARK = '#7a5a22';
const BRONZE_LIGHT = '#f3d27a';
const PARCHMENT = '#eadfc3';

type End = 'low' | 'high';

const LABELS: Record<TemperamentId, Record<End, string>> = {
  powerDistance: { low: 'Flat, equal', high: 'Hierarchical' },
  individualism: { low: 'Group & family first', high: 'Self first' },
  achievement: { low: 'Consensus, quality of life', high: 'Competition, success' },
  uncertainty: { low: 'Relaxed with risk', high: 'Needs rules & security' },
  longTerm: { low: 'Tradition, quick results', high: 'Pragmatic, saves' },
  indulgence: { low: 'Restrained', high: 'Enjoys life freely' },
  trust: { low: 'Careful with strangers', high: 'Most people can be trusted' },
};

/** Small standing figure: head + shoulders, feet at y = base. */
function Figure({ x, base, s = 1 }: { x: number; base: number; s?: number }) {
  const headR = 1.6 * s;
  const headY = base - 6.2 * s;
  const w = 3 * s;
  return (
    <g>
      <circle cx={x} cy={headY} r={headR} />
      <path d={`M${x - w} ${base} V${base - 2 * s} Q${x - w} ${base - 4 * s} ${x} ${base - 4 * s} Q${x + w} ${base - 4 * s} ${x + w} ${base - 2 * s} V${base}`} />
    </g>
  );
}

const PICTOS: Record<TemperamentId, Record<End, () => ReturnType<typeof Figure>>> = {
  powerDistance: {
    // Three equal figures standing on one common ground line
    low: () => (
      <g>
        <Figure x={10} base={20.6} s={0.88} />
        <Figure x={16} base={20.6} s={0.88} />
        <Figure x={22} base={20.6} s={0.88} />
        <path d="M7 22.8 H25" />
      </g>
    ),
    // Stepped tiers with a crown on top
    high: () => (
      <g>
        <path d="M8 23.5 H24 V20.5 H8 Z" />
        <path d="M10.5 20.5 V17.5 H21.5 V20.5" />
        <path d="M13 17.5 V14.5 H19 V17.5" />
        <path d="M13 12.5 L13.2 8.8 L14.8 10.6 L16 8.2 L17.2 10.6 L18.8 8.8 L19 12.5 Z" />
      </g>
    ),
  },
  individualism: {
    // A close cluster: two figures behind, one in front
    low: () => (
      <g>
        <Figure x={11.6} base={19.5} s={0.72} />
        <Figure x={20.4} base={19.5} s={0.72} />
        <g fill={PARCHMENT}>
          <Figure x={16} base={23} s={0.85} />
        </g>
      </g>
    ),
    // A single figure standing apart within its own ring
    high: () => (
      <g>
        <Figure x={16} base={22.5} s={1.3} />
        <path d="M9 22.5 H23" />
        <path d="M9.6 13.4 A7 7 0 0 1 22.4 13.4" strokeDasharray="1.4 1.6" />
      </g>
    ),
  },
  achievement: {
    // Balanced scales: weighing together, quality of life
    low: () => (
      <g>
        <path d="M16 9 V22.5" />
        <path d="M12.5 22.5 H19.5" />
        <path d="M9 11.5 H23" />
        <circle cx={16} cy={9.6} r={0.9} />
        <path d="M9 11.5 L6.8 16.5 M9 11.5 L11.2 16.5" />
        <path d="M6.5 16.5 Q9 19 11.5 16.5 Z" />
        <path d="M23 11.5 L20.8 16.5 M23 11.5 L25.2 16.5" />
        <path d="M20.5 16.5 Q23 19 25.5 16.5 Z" />
      </g>
    ),
    // Victor's cup
    high: () => (
      <g>
        <path d="M11 9 H21 V12.5 Q21 17.5 16 17.5 Q11 17.5 11 12.5 Z" />
        <path d="M11 10.5 Q7.8 10.5 8.3 13 Q8.8 15.2 11.6 15.2" />
        <path d="M21 10.5 Q24.2 10.5 23.7 13 Q23.2 15.2 20.4 15.2" />
        <path d="M16 17.5 V20.5" />
        <path d="M12.5 23 H19.5 L18.5 20.5 H13.5 Z" />
      </g>
    ),
  },
  uncertainty: {
    // A thrown die: at ease with chance
    low: () => (
      <g transform="rotate(-14 16 16)">
        <rect x={9.5} y={9.5} width={13} height={13} rx={2.4} />
        <g fill={INK} stroke="none">
          <circle cx={13} cy={13} r={1.15} />
          <circle cx={16} cy={16} r={1.15} />
          <circle cx={19} cy={19} r={1.15} />
        </g>
      </g>
    ),
    // A barred shield: rules and protection
    high: () => (
      <g>
        <path d="M16 8 L23 10.5 V15.5 Q23 21 16 24 Q9 21 9 15.5 V10.5 Z" />
        <path d="M16 8.8 V23.2" />
        <path d="M9.4 14.5 H22.6" />
      </g>
    ),
  },
  longTerm: {
    // Classical column: tradition and the present day
    low: () => (
      <g>
        <path d="M9.5 10.5 H22.5 L21 8.5 H11 Z" />
        <path d="M11 12 H21" />
        <path d="M12.5 12 V20.5 M15 12 V20.5 M17 12 V20.5 M19.5 12 V20.5" />
        <path d="M11 20.5 H21" />
        <path d="M9.5 23 H22.5 V22 H9.5 Z" />
      </g>
    ),
    // Hourglass: patience, planning ahead
    high: () => (
      <g>
        <path d="M10 8.5 H22 M10 23.5 H22" />
        <path d="M11.5 8.5 Q11.5 13 16 16 Q20.5 13 20.5 8.5" />
        <path d="M11.5 23.5 Q11.5 19 16 16 Q20.5 19 20.5 23.5" />
        <path d="M13.2 22.6 Q16 19.4 18.8 22.6 Z" fill={INK} />
        <path d="M16 16 V19.6" strokeDasharray="0.8 1" />
      </g>
    ),
  },
  indulgence: {
    // Sealed, lidded jar with a cord: kept in check
    low: () => (
      <g>
        <path d="M12 12 Q9.5 14 9.5 17.5 Q9.5 23.2 16 23.2 Q22.5 23.2 22.5 17.5 Q22.5 14 20 12 Z" />
        <path d="M11.5 12 H20.5 V9.8 H11.5 Z" />
        <path d="M14.5 9.8 Q16 7.2 17.5 9.8" />
        <path d="M10.4 15 H21.6" />
      </g>
    ),
    // Raised goblet with music notes
    high: () => (
      <g>
        <path d="M8.5 9.5 H16.5 Q16.5 15.5 12.5 15.5 Q8.5 15.5 8.5 9.5 Z" />
        <path d="M12.5 15.5 V21 M9.8 21.5 H15.2" />
        <path d="M19.2 18.5 V10.6 L23.5 9.4 V17.2" />
        <ellipse cx={18.2} cy={18.7} rx={1.4} ry={1.05} fill={INK} />
        <ellipse cx={22.5} cy={17.4} rx={1.4} ry={1.05} fill={INK} />
      </g>
    ),
  },
  trust: {
    // Watchful, narrowed eye
    low: () => (
      <g>
        <path d="M7.5 16.5 Q16 9 24.5 16.5 Q16 22 7.5 16.5 Z" />
        <path d="M8.5 13.8 Q16 9.6 23.5 13.8" />
        <circle cx={16} cy={16.6} r={2.4} />
        <circle cx={16} cy={16.6} r={0.9} fill={INK} stroke="none" />
      </g>
    ),
    // Open palm offered in good faith
    high: () => (
      <g>
        <path
          d="M11.2 17 V11.2 Q11.2 9.9 12.4 9.9 Q13.6 9.9 13.6 11.2 V15
             V9.4 Q13.6 8.1 14.8 8.1 Q16 8.1 16 9.4 V15
             V9.9 Q16 8.6 17.2 8.6 Q18.4 8.6 18.4 9.9 V15.2
             V11.4 Q18.4 10.2 19.6 10.2 Q20.8 10.2 20.8 11.4 V18
             Q20.8 23.8 15.8 23.8 Q12.6 23.8 11.2 21.2 L8.6 16.6
             Q8 15.5 9 15 Q10 14.6 10.7 15.6 L11.2 16.4"
        />
      </g>
    ),
  },
};

export function TemperamentIcon({ id, end, size = 28 }: { id: TemperamentId; end: End; size?: number }) {
  const label = LABELS[id]?.[end] ?? '';
  const Picto = PICTOS[id]?.[end];
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      role="img"
      aria-label={label}
      style={{ display: 'inline-block', flex: 'none', verticalAlign: 'middle' }}
    >
      <title>{label}</title>
      {/* Coin / seal frame */}
      <circle cx={16} cy={16} r={15.4} fill={BRONZE_DARK} />
      <circle cx={16} cy={16} r={14.4} fill={BRONZE} />
      <path d="M4.2 13.5 A12 12 0 0 1 27.8 13.5" fill="none" stroke={BRONZE_LIGHT} strokeWidth={0.9} opacity={0.75} />
      <circle cx={16} cy={16} r={12.4} fill="none" stroke={BRONZE_DARK} strokeWidth={0.8} strokeDasharray="0.9 1.3" />
      <circle cx={16} cy={16} r={11.5} fill={PARCHMENT} stroke={BRONZE_DARK} strokeWidth={1} />
      {/* Engraved pictogram */}
      <g fill="none" stroke={INK} strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round">
        {Picto ? Picto() : null}
      </g>
    </svg>
  );
}
