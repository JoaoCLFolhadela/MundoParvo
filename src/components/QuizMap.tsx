import { useMemo } from 'react';
import { geoConicConformal, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import { world } from '../data/worldShapes';

const W = 600;
const H = 540;

/** A plain map of Europe: no names, tap the country asked for. */
export function QuizMap({ target, given, onPick }: { target: string; given: string | null; onPick: (id: string) => void }) {
  const shapes = useMemo(() => {
    const projection = geoConicConformal()
      .rotate([-10, 0])
      .parallels([40, 62])
      .fitExtent([[6, 6], [W - 6, H - 6]], {
        type: 'MultiPoint',
        coordinates: [[-23, 65], [-10, 36], [28, 35], [40, 48], [28, 70]],
      })
      // Taller than the frame, so a tall phone shows more sea and land instead of a cut edge
      .clipExtent([[-250, -300], [W + 250, H + 300]]);
    const path = geoPath(projection);
    return feature(world, world.objects.countries).features
      .map((f) => ({ id: String(f.id), d: path(f) }))
      .filter((s): s is { id: string; d: string } => !!s.d);
  }, []);
  const done = given !== null;
  return (
    <svg className={`quiz-map${done ? ' done' : ''}`} viewBox={`0 0 ${W} ${H}`} role="group" aria-label="Map of Europe without names">
      {shapes.map((s, i) => (
        <path
          key={i}
          d={s.d}
          className={done && s.id === target ? 'right' : done && s.id === given ? 'wrong' : ''}
          onClick={done ? undefined : () => onPick(s.id)}
        />
      ))}
    </svg>
  );
}
