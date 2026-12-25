import { useMemo } from 'react';
import { geoPath } from 'd3-geo';
import { fitted, H, regionOf, shapes, W } from '../data/quizMaps';

/** A plain map of one part of the world: no names, tap the country asked for. */
export function QuizMap({ target, given, onPick }: { target: string; given: string | null; onPick: (id: string) => void }) {
  const region = regionOf(target)!;
  const lands = useMemo(() => {
    const path = geoPath(
      // Taller than the frame, so a tall phone shows more sea and land instead of a cut edge
      fitted(region).clipExtent([[-250, -300], [W + 250, H + 300]]),
    );
    return shapes
      .map((f) => ({ id: String(f.id), d: path(f) }))
      .filter((s): s is { id: string; d: string } => !!s.d);
  }, [region]);
  const done = given !== null;
  return (
    <svg className={`quiz-map${done ? ' done' : ''}`} viewBox={`0 0 ${W} ${H}`} role="group" aria-label={`Map of ${region.name} without names`}>
      {lands.map((s, i) => (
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
