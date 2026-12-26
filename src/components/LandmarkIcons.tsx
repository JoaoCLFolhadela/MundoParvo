import type { Landmark, LandmarkKind } from '../data/landmarks';
import type { ReligionIconId } from '../data/types';
import { FAITHS } from '../data/religion';
import { SYMBOLS } from './ReligionIcons';

/** Medallion colours per landmark kind: rim, field. Original art, drawn in a 20×20 box centred on 0,0. */
const LANDMARK_INK: Record<LandmarkKind, { field: string; rim: string }> = {
  spaceport: { field: '#24476b', rim: '#9cc3e6' },
  base: { field: '#7a2419', rim: '#e7a48f' },
  telescope: { field: '#4b2f6b', rim: '#c8b0ea' },
  experiment: { field: '#245a49', rim: '#9fd9be' },
  detonation: { field: '#2e2a26', rim: '#f0a04b' },
  fortress: { field: '#55524a', rim: '#d8cfb6' },
  palace: { field: '#6e5418', rim: '#f1d58a' },
  holy: { field: '#5a3a2a', rim: '#ecc996' },
  ancient: { field: '#7a6a52', rim: '#e6dcc4' },
  seat: { field: '#5b2346', rim: '#e9b8d4' },
  battle: { field: '#38404c', rim: '#e2c98a' },
};

const GLYPH = '#f6ecd2';

/** Just the glyph, centred on 0,0, about 12 units tall. */
export function LandmarkGlyph({ kind }: { kind: LandmarkKind }) {
  switch (kind) {
    case 'spaceport':
      // A rocket rising, with fins and a short flame
      return (
        <g fill={GLYPH}>
          <path d="M0,-6.5 C2.6,-4.3 2.7,-0.6 2.1,2.6 L-2.1,2.6 C-2.7,-0.6 -2.6,-4.3 0,-6.5Z" />
          <path d="M-2,0.4 L-4.2,3.8 L-2,3.1Z M2,0.4 L4.2,3.8 L2,3.1Z" />
          <path d="M-1.2,3.4 L0,6.4 L1.2,3.4Z" fill="#f3b64a" />
          <circle cy={-2.2} r={0.9} fill="#24476b" />
        </g>
      );
    case 'base':
      // A star on a shield
      return (
        <g>
          <path d="M0,-6.2 L5.2,-4.2 C5.2,1 3.4,4.6 0,6.4 C-3.4,4.6 -5.2,1 -5.2,-4.2Z" fill="none" stroke={GLYPH} strokeWidth={1.2} />
          <path d="M0,-3.3 L0.95,-0.6 L3.7,-0.6 L1.5,1.1 L2.3,3.8 L0,2.2 L-2.3,3.8 L-1.5,1.1 L-3.7,-0.6 L-0.95,-0.6Z" fill={GLYPH} />
        </g>
      );
    case 'telescope':
      // A radio dish on its mount, looking up at a star
      return (
        <g fill={GLYPH}>
          <path d="M-5.6,-2.8 Q-1.2,4.6 5,0.4 Z" transform="rotate(-18)" />
          <path d="M-0.4,0.6 L1.2,-3.4" stroke={GLYPH} strokeWidth={0.9} />
          <path d="M-0.6,1.6 L-2.6,6 L2.2,6Z" />
          <path d="M4,-6.2 l0.5,1.2 1.2,0.5 -1.2,0.5 -0.5,1.2 -0.5,-1.2 -1.2,-0.5 1.2,-0.5Z" />
        </g>
      );
    case 'experiment':
      // An atom: three orbits around a nucleus
      return (
        <g fill="none" stroke={GLYPH} strokeWidth={0.95}>
          <ellipse rx={6} ry={2.2} />
          <ellipse rx={6} ry={2.2} transform="rotate(60)" />
          <ellipse rx={6} ry={2.2} transform="rotate(-60)" />
          <circle r={1.3} fill={GLYPH} stroke="none" />
        </g>
      );
    case 'detonation':
      // A mushroom cloud over a flash on the ground
      return (
        <g>
          <path d="M-5.6,-1.4 C-6.4,-4.6 -3.6,-6.8 -1.2,-5.8 C0,-7.2 2.8,-7 3.6,-5.2 C6,-5.2 6.8,-2.2 5.2,-1 C4.4,0 2.2,0.2 1.1,-0.4 L1.5,4.2 L-1.5,4.2 L-1.1,-0.4 C-2.4,0.2 -4.8,0 -5.6,-1.4Z" fill={GLYPH} />
          <path d="M-5.2,5.9 C-3,3.9 3,3.9 5.2,5.9Z" fill="#f0a04b" />
        </g>
      );
    case 'fortress':
      // A castle tower: a wide crenellated head on a tapering shaft, with an arrow slit and an arched door
      return (
        <g>
          <path d="M-5,-6.4 L-2.9,-6.4 L-2.9,-4.8 L-1.1,-4.8 L-1.1,-6.4 L1.1,-6.4 L1.1,-4.8 L2.9,-4.8 L2.9,-6.4 L5,-6.4 L5,-2.6 L3.4,-1.6 L4.2,5.4 L5,5.4 L5,6.6 L-5,6.6 L-5,5.4 L-4.2,5.4 L-3.4,-1.6 L-5,-2.6Z" fill={GLYPH} />
          <path d="M-1.6,6.6 L-1.6,3.8 A1.6,1.6 0 0 1 1.6,3.8 L1.6,6.6Z" fill="#55524a" />
          <rect x={-0.55} y={-0.6} width={1.1} height={2.4} rx={0.5} fill="#55524a" />
        </g>
      );
    case 'holy':
      // An oil lamp with its flame: the badge for holy sites as a whole (each pin bears its faith's symbol)
      return (
        <g>
          <path d="M0,-6.6 C2.2,-4 2.1,-1.6 0,-0.4 C-2.1,-1.6 -2.2,-4 0,-6.6Z" fill="#f3b64a" />
          <path d="M0,-4.2 C0.9,-3 0.8,-1.9 0,-1.4 C-0.8,-1.9 -0.9,-3 0,-4.2Z" fill={GLYPH} />
          <path d="M-5.8,1.2 L4.2,1.2 L6.4,-0.2 L5.6,1.8 C4.6,4 2.6,4.8 0,4.8 C-3,4.8 -5.2,3.6 -5.8,1.2Z" fill={GLYPH} />
          <path d="M-2.6,5.2 L2.6,5.2 L3.4,6.6 L-3.4,6.6Z" fill={GLYPH} />
        </g>
      );
    case 'ancient':
      // A trilithon: two standing stones and a lintel, with a fallen stone beside
      return (
        <g fill={GLYPH}>
          <path d="M-5.4,-3.4 L-2.2,-3.6 L-2,6 L-5.6,6Z" />
          <path d="M2.2,-3.6 L5.4,-3.4 L5.6,6 L2,6Z" />
          <path d="M-6.4,-6.4 L6.4,-6.2 L6.2,-4.2 L-6.2,-4.4Z" />
        </g>
      );
    case 'seat':
      // A bishop's throne (cathedra): high back with a finial, arms and a step
      return (
        <g fill={GLYPH}>
          <path d="M-3.6,-4.6 L-3.6,2 L3.6,2 L3.6,-4.6 C3.6,-6 1.8,-6.4 0,-6.4 C-1.8,-6.4 -3.6,-6 -3.6,-4.6Z" />
          <path d="M-0.5,-3.8h1v3h-1zM-1.5,-2.8h3v1h-3z" fill="#5b2346" />
          <path d="M-5.6,-0.6 L-3.6,-0.6 L-3.6,4.6 L-5.6,4.6Z M3.6,-0.6 L5.6,-0.6 L5.6,4.6 L3.6,4.6Z" />
          <path d="M-3.6,2.8 L3.6,2.8 L3.6,4.6 L-3.6,4.6Z" />
          <path d="M-6.4,5.2 L6.4,5.2 L6.4,6.6 L-6.4,6.6Z" />
        </g>
      );
    case 'battle':
      // Two crossed swords, hilts down
      return (
        <g fill={GLYPH}>
          <g transform="rotate(40)"><Sword /></g>
          <g transform="rotate(-40)"><Sword /></g>
        </g>
      );
    case 'palace':
      // A domed hall with a colonnade
      return (
        <g fill={GLYPH}>
          <path d="M-3.2,-1.6 A3.2,3.2 0 0 1 3.2,-1.6Z" />
          <rect x={-0.35} y={-6.6} width={0.7} height={1.9} />
          <path d="M-6.2,-0.6 L6.2,-0.6 L6.2,0.6 L-6.2,0.6Z" />
          <path d="M-5.4,1.2h1.2v3.6h-1.2zM-2.6,1.2h1.2v3.6h-1.2zM1.4,1.2h1.2v3.6h-1.2zM4.2,1.2h1.2v3.6h-1.2z" />
          <path d="M-6.6,5.2 L6.6,5.2 L6.6,6.4 L-6.6,6.4Z" />
        </g>
      );
  }
}

/** One sword, point up, centred on its blade, for the battle glyph */
function Sword() {
  return (
    <>
      <path d="M0,-7 L0.85,-5.8 L0.85,2.4 L-0.85,2.4 L-0.85,-5.8Z" />
      <rect x={-2.7} y={2.4} width={5.4} height={1.1} rx={0.45} />
      <rect x={-0.55} y={3.5} width={1.1} height={2.3} />
      <circle cy={6.4} r={0.95} />
    </>
  );
}

/** A holy site's medallion takes its faith's ink from the Religion map, so the two read together */
const FAITH_OF_ICON: Record<string, string> = { catholic: 'christian', protestant: 'christian', christian: 'christian' };
export function faithInk(icon: ReligionIconId) {
  const f = FAITHS.find((x) => x.id === (FAITH_OF_ICON[icon] ?? icon))!;
  return { field: f.shades[2], rim: f.shades[0] };
}

/** The map pin: a round medallion with a rim, as on a campaign map. A holy site bears its faith's symbol. */
export function LandmarkMedallion({ kind, faith }: { kind: LandmarkKind; faith?: Landmark['faith'] }) {
  const ink = faith ? faithInk(faith) : LANDMARK_INK[kind];
  return (
    <g>
      <circle cy={1.2} r={10} fill="#000" fillOpacity={0.35} />
      <circle className="pin-rim" r={9.5} fill={ink.field} stroke={ink.rim} strokeWidth={1.3} />
      <circle r={7.6} fill="none" stroke={ink.rim} strokeWidth={0.5} strokeOpacity={0.7} />
      {faith ? (
        <g transform="scale(0.6) translate(-12,-12)" fill={GLYPH} color={GLYPH}>{SYMBOLS[faith]}</g>
      ) : (
        <g transform="scale(0.92)"><LandmarkGlyph kind={kind} /></g>
      )}
    </g>
  );
}

/** A small medallion for buttons and cards. */
export function LandmarkBadge({ kind, faith, size = 16 }: { kind: LandmarkKind; faith?: Landmark['faith']; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="-11 -11 22 22" aria-hidden className="landmark-badge">
      <LandmarkMedallion kind={kind} faith={faith} />
    </svg>
  );
}

/** The badge for pilgrim roads: a winding road of footsteps leading up to a small shrine. */
export function RouteBadge({ size = 16 }: { size?: number }) {
  const ink = LANDMARK_INK.holy;
  return (
    <svg width={size} height={size} viewBox="-11 -11 22 22" aria-hidden className="landmark-badge">
      <circle cy={1.2} r={10} fill="#000" fillOpacity={0.35} />
      <circle className="pin-rim" r={9.5} fill={ink.field} stroke={ink.rim} strokeWidth={1.3} />
      <circle r={7.6} fill="none" stroke={ink.rim} strokeWidth={0.5} strokeOpacity={0.7} />
      <path d="M-5.2,5.6 C-1,4.6 -5.4,1 -1.4,-0.4 C1.8,-1.6 0.4,-3.4 3,-4" fill="none" stroke={GLYPH} strokeWidth={1.3} strokeDasharray="1.6 1.3" strokeLinecap="round" />
      <path d="M2.2,-4.2 L4.4,-6.6 L6.6,-4.2 L6.6,-2.4 L2.2,-2.4Z" fill="#f3b64a" />
    </svg>
  );
}

/** Wars of today: a crimson medallion with an assault rifle, the badge for war zones on buttons, cards and the map. */
export const WAR_INK = { field: '#6e1a12', rim: '#f2a36b' };
export function WarMedallion() {
  return (
    <g>
      <circle cy={1.2} r={10} fill="#000" fillOpacity={0.35} />
      <circle className="pin-rim" r={9.5} fill={WAR_INK.field} stroke={WAR_INK.rim} strokeWidth={1.3} />
      <circle r={7.6} fill="none" stroke={WAR_INK.rim} strokeWidth={0.5} strokeOpacity={0.7} />
      {/* An assault rifle, muzzle raised: wooden stock and handguard, curved magazine */}
      <g transform="rotate(-24) translate(0,-0.6)">
        <path d="M-7.4,-0.5 L-3.7,-1.3 L-3.7,0.5 L-6.9,2.1 L-7.5,1.6Z" fill="#c98a4a" />
        <rect x={-3.8} y={-1.5} width={5.6} height={1.9} rx={0.3} fill={GLYPH} />
        <rect x={1.7} y={-1.05} width={2.4} height={1.3} rx={0.3} fill="#c98a4a" />
        <rect x={1.7} y={-1.65} width={3.2} height={0.55} fill={GLYPH} />
        <rect x={4.0} y={-0.95} width={3.6} height={0.55} fill={GLYPH} />
        <rect x={6.6} y={-1.85} width={0.45} height={0.95} fill={GLYPH} />
        <path d="M-0.5,0.4 L0.9,0.4 Q1.3,2.3 2.5,3.5 L1.1,4.2 Q-0.2,2.6 -0.5,0.4Z" fill={GLYPH} />
        <path d="M-2.9,0.4 L-1.9,0.4 L-2.3,2.7 L-3.4,2.7Z" fill={GLYPH} />
      </g>
    </g>
  );
}
export function WarBadge({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="-11 -11 22 22" aria-hidden className="landmark-badge">
      <WarMedallion />
    </svg>
  );
}
