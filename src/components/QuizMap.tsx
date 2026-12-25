import { useEffect, useMemo, useRef } from 'react';
import { geoPath } from 'd3-geo';
import { select } from 'd3-selection';
import { zoom, zoomIdentity, type ZoomBehavior } from 'd3-zoom';
import { fitted, H, regionOf, shapes, W } from '../data/quizMaps';

/** Close enough to put a thumb on Luxembourg */
const MAX_ZOOM = 10;
/** A press that travels further than this (screen px) is a drag, not an answer */
const SLOP = 10;

/** A plain map of one part of the world: no names, tap the country asked for. Pinch or scroll to zoom. */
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
  const svg = useRef<SVGSVGElement>(null);
  const land = useRef<SVGGElement>(null);
  const zooming = useRef<ZoomBehavior<SVGSVGElement, unknown>>(null);
  /** The fingers now down, where each landed, and whether this touch of the map is still a clean tap */
  const press = useRef({ down: new Map<number, [number, number]>(), tap: true });

  useEffect(() => {
    const map = select(svg.current!);
    const behavior = zoom<SVGSVGElement, unknown>()
      .scaleExtent([1, MAX_ZOOM])
      .translateExtent([[0, 0], [W, H]])
      .clickDistance(SLOP)
      .tapDistance(SLOP)
      // Written straight to the DOM: the paths need not be drawn again
      .on('zoom', (e) => land.current!.setAttribute('transform', e.transform.toString()));
    zooming.current = behavior;
    map.call(behavior).on('dblclick.zoom', null);
    return () => void map.on('.zoom', null);
  }, []);
  // The answer is shown on the whole map, wherever the visitor had zoomed to
  useEffect(() => {
    if (done) select(svg.current!).call(zooming.current!.transform, zoomIdentity);
  }, [done]);

  const lift = (id: number) => press.current.down.delete(id);
  return (
    <svg
      ref={svg}
      className={`quiz-map${done ? ' done' : ''}`}
      viewBox={`0 0 ${W} ${H}`}
      role="group"
      aria-label={`Map of ${region.name} without names`}
      onPointerDownCapture={(e) => {
        const p = press.current;
        if (e.isPrimary) p.down.clear();
        p.tap = p.down.size === 0;
        p.down.set(e.pointerId, [e.clientX, e.clientY]);
      }}
      onPointerMoveCapture={(e) => {
        const from = press.current.down.get(e.pointerId);
        if (from && Math.hypot(e.clientX - from[0], e.clientY - from[1]) > SLOP) press.current.tap = false;
      }}
      onPointerUpCapture={(e) => lift(e.pointerId)}
      onPointerCancelCapture={(e) => lift(e.pointerId)}
    >
      <g ref={land}>
        {lands.map((s, i) => (
          <path
            key={i}
            d={s.d}
            className={done && s.id === target ? 'right' : done && s.id === given ? 'wrong' : ''}
            onClick={done ? undefined : () => press.current.tap && onPick(s.id)}
          />
        ))}
      </g>
    </svg>
  );
}
