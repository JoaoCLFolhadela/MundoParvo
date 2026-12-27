/** A plan of the rooms, seen from above with the way the station flies at the top. Press one to float there */
import { PLACES, type PlaceId } from './places';

/** Pixels to the metre, and where the middle of the long axis is */
const M = 6;
const X = 122;
const Y = 96;

interface Shape {
  to: PlaceId;
  /** Middle and size, in metres: to port, ahead */
  at: [number, number];
  size: [number, number];
  /** Where the name goes, and which way it runs from there */
  name: [number, number, 'start' | 'middle' | 'end'];
  round?: boolean;
  /** Hangs above or below the rest: folded out to the side on the plan */
  folded?: boolean;
}

const SHAPES: Shape[] = [
  { to: 'harmony', at: [0, 10], size: [4.2, 6.2], name: [0, 14.1, 'middle'] },
  { to: 'kibo', at: [7.9, 10.95], size: [11, 4.4], name: [7.9, 10.45, 'middle'] },
  { to: 'columbus', at: [-5.7, 10.95], size: [6.6, 4.4], name: [-5.9, 7, 'middle'] },
  { to: 'destiny', at: [0, 2.1], size: [4.2, 8.6], name: [-2.9, 1.9, 'start'] },
  { to: 'unity', at: [0, -5.2], size: [4.2, 5.2], name: [-2.9, -1.9, 'start'] },
  { to: 'quest', at: [-5, -4.7], size: [5, 3.4], name: [-8.2, -5.2, 'start'] },
  { to: 'hatch', at: [6, -4.7], size: [7, 4], name: [10.2, -4, 'end'] },
  { to: 'leonardo', at: [6.7, 1], size: [3.8, 6.4], name: [9.2, 0.9, 'end'] },
  { to: 'beam', at: [6.7, -8.9], size: [3.2, 3.6], name: [9.2, -9.4, 'end'] },
  { to: 'cupola', at: [6.7, -4.7], size: [2.7, 2.7], name: [10.2, -6.4, 'end'], round: true },
  { to: 'zarya', at: [0, -15], size: [3.8, 12.4], name: [2.9, -15.6, 'end'] },
  { to: 'rassvet', at: [-4.7, -11.3], size: [4.6, 2.2], name: [-7.8, -11.8, 'start'], folded: true },
  { to: 'zvezda', at: [0, -28.4], size: [4, 13.2], name: [2.9, -30, 'end'] },
  { to: 'poisk', at: [4.8, -23.7], size: [4.6, 2.4], name: [7.9, -24.2, 'end'], folded: true },
  { to: 'nauka', at: [-7.4, -23.7], size: [10, 3.8], name: [-7.4, -24.2, 'middle'], folded: true },
  { to: 'prichal', at: [-14.7, -23.7], size: [3.4, 3.4], name: [-14.7, -27.4, 'middle'], round: true, folded: true },
];

export default function StationMap({ here, visited, onGo }: { here?: string; visited: (part: string) => boolean; onGo: (to: PlaceId) => void }) {
  return (
    <svg className="inside-map" viewBox="0 0 250 316" role="group" aria-label="Plan of the station">
      {SHAPES.map(({ to, at, size, name, round, folded }) => {
        const { part } = PLACES[to];
        const current = part === here;
        const [x, y, w, h] = [X - (at[0] + size[0] / 2) * M, Y - (at[1] + size[1] / 2) * M, size[0] * M, size[1] * M];
        const go = () => !current && onGo(to);
        return (
          <g
            key={to} className={`${current ? 'here' : visited(part) ? 'been' : ''}${folded ? ' folded' : ''}`} role="button" tabIndex={0} aria-label={current ? `${part}, you are here` : `Float to ${part}`} aria-current={current || undefined}
            onClick={go} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } }}
          >
            <rect x={x} y={y} width={w} height={h} rx={round ? w / 2 : 5} />
            <text x={X - name[0] * M} y={Y - name[1] * M} textAnchor={name[2]}>{part}</text>
          </g>
        );
      })}
    </svg>
  );
}
