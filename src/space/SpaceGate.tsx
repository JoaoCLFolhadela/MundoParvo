import { useCallback, useEffect, useRef, useState, type ComponentType, type RefObject } from 'react';
import { explorer } from '../hooks/useExplorer';
import { Flight, PAUSE_MS } from './flight';
import { readSpaceLink, writeSpaceLink } from './link';
import type { SpaceViewProps } from './SpaceView';
import type { Landing } from './Swallowed';

interface Props {
  svgRef: RefObject<SVGSVGElement | null>;
  viewRef: RefObject<SVGGElement | null>;
  /** The longitude in the middle of the map */
  mapCentre: number;
  /** The map is showing its night lights */
  night: boolean;
  /** The map is as far out as it goes */
  atEdge: () => boolean;
  /** The visitor has started to leave */
  onLeaving: () => void;
  /** The map is out of sight, behind the clouds or in space */
  onAway: (away: boolean) => void;
  /** The Earth is reached */
  onArrived: () => void;
  /** The map is all there again, after a trip that ended the ordinary way */
  onBack: () => void;
  /** Back from the black hole, over this place */
  onThrown: (to: Landing) => void;
}

/**
 * The way from the map to space. This part ships with the map, so it only listens: zooming out when the
 * map is already as far out as it goes fetches the rest (SpaceView). Nobody else downloads or runs any of it.
 */
export function SpaceGate({ svgRef, viewRef, mapCentre, night, atEdge, onLeaving, onAway, onArrived, onBack, onThrown }: Props) {
  const slot = useRef<HTMLDivElement>(null);
  const flight = useRef<Flight | null>(null);
  /** This device can't draw space, so the map simply stops at its farthest */
  const broken = useRef(false);
  /** The same trip, for drawing */
  const [trip, setTrip] = useState<Flight | null>(null);
  const [View, setView] = useState<ComponentType<SpaceViewProps> | null>(null);
  /** The view the address asked for as the app loaded (see link.ts), and whether we are still on the way to it */
  const [start] = useState(() => readSpaceLink(explorer.foundSoFar()));
  const [resuming, setResuming] = useState(start !== null);

  const load = useCallback((f: Flight) => {
    flight.current = f;
    setTrip(f);
    onLeaving();
    import('./SpaceView').then((m) => setView(() => m.default), () => {
      // No connection, or the app was updated since: the map simply stays
      if (flight.current === f) flight.current = null;
      setTrip(null);
      setResuming(false);
    });
  }, [onLeaving]);

  // Straight back to where we were before a refresh; an address for somewhere never been is dropped
  useEffect(() => {
    if (!start) return writeSpaceLink(null);
    if (flight.current) return;
    const f = new Flight();
    f.resumeAt(start.stop);
    load(f);
  }, [start, load]);

  useEffect(() => {
    const frame = slot.current?.parentElement;
    if (!frame) return;
    let lastWheel = 0;
    let gap = 0;
    /** These two fingers were zooming the map before they reached its edge */
    let fromMap = false;
    let mid = { x: 0, y: 0 };
    const between = (e: TouchEvent) => ({ x: (e.touches[0].clientX + e.touches[1].clientX) / 2, y: (e.touches[0].clientY + e.touches[1].clientY) / 2 });
    const onMap = (e: Event) => svgRef.current?.contains(e.target as Node) ?? false;

    /** `ranOn`: the zoom that starts the trip was already zooming the map */
    const push = (d: number, x: number, y: number, ranOn = false) => {
      if (broken.current) return;
      const leaving = !flight.current;
      if (!flight.current) load(new Flight());
      flight.current!.push(d, x, y);
      if (leaving && ranOn) flight.current!.carried = true;
    };

    const onWheel = (e: WheelEvent) => {
      // The ledger, the layer list and the satellites' owners scroll and the station zooms; none of them flies
      if ((e.target as Element).closest?.('.space-ledger, .space-pop, .space-key, .iss-stage')) return;
      const away = flight.current;
      let ranOn = false;
      if (!away) {
        if (!onMap(e)) return;
        // One scroll zooms the map out and, without stopping, carries on into space
        ranOn = e.timeStamp - lastWheel <= PAUSE_MS;
        lastWheel = e.timeStamp;
        if (!atEdge() || e.deltaY <= 0) return;
      } else if (!onMap(e) && !slot.current!.contains(e.target as Node)) return;
      e.preventDefault();
      e.stopPropagation();
      const px = e.deltaMode ? e.deltaY * 30 : e.deltaY;
      push(e.ctrlKey ? px * 0.006 : Math.max(-80, Math.min(80, px)) * 0.0005, e.clientX, e.clientY, ranOn);
    };

    const spread = (e: TouchEvent) => Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY) || 1;
    const onTouchStart = (e: TouchEvent) => {
      if ((e.target as Element).closest?.('.space-ledger, .space-key, .iss-stage')) { gap = 0; return; }
      gap = e.touches.length === 2 && (flight.current || onMap(e)) ? spread(e) : 0;
      fromMap = false;
      if (gap) mid = between(e);
      if (!flight.current) return;
      const on = e.target as Node;
      for (const type of ['touchmove', 'touchend', 'touchcancel']) on.addEventListener(type, orphan, { passive: false });
      flight.current.touching = gap > 0;
      if (onMap(e)) e.stopPropagation();
    };
    const onTouchMove = (e: TouchEvent) => {
      if (!gap || e.touches.length !== 2) return;
      const now = spread(e);
      const d = Math.log(gap / now) * 0.28;
      if (!flight.current) {
        // Fingers apart is an ordinary zoom in: that is the map's own business
        if (d <= 0 || !atEdge()) { fromMap ||= !atEdge(); gap = now; return; }
        // A few pixels of wobble while resting two fingers doesn't count
        if (gap - now < 8) return;
      }
      gap = now;
      const at = between(e);
      push(d, at.x, at.y, fromMap);
      flight.current?.slide(at.x, at.y, at.x - mid.x, at.y - mid.y);
      mid = at;
      if (flight.current) flight.current.touching = true;
      e.preventDefault();
      e.stopPropagation();
    };
    const onTouchEnd = (e: TouchEvent) => {
      if (e.touches.length > 1) return;
      gap = 0;
      if (flight.current) flight.current.touching = false;
    };

    /** A finger that came down on a place's name keeps reporting there, even once that name is gone from the page */
    const orphan = (e: Event) => {
      if ((e.target as Node).isConnected) return;
      if (e.type === 'touchmove') onTouchMove(e as TouchEvent);
      else onTouchEnd(e as TouchEvent);
    };

    const opts = { capture: true, passive: false };
    frame.addEventListener('wheel', onWheel, opts);
    frame.addEventListener('touchstart', onTouchStart, opts);
    frame.addEventListener('touchmove', onTouchMove, opts);
    frame.addEventListener('touchend', onTouchEnd, true);
    frame.addEventListener('touchcancel', onTouchEnd, true);
    return () => {
      frame.removeEventListener('wheel', onWheel, true);
      frame.removeEventListener('touchstart', onTouchStart, true);
      frame.removeEventListener('touchmove', onTouchMove, true);
      frame.removeEventListener('touchend', onTouchEnd, true);
      frame.removeEventListener('touchcancel', onTouchEnd, true);
    };
  }, [svgRef, atEdge, load]);

  return (
    <div ref={slot} className="space-slot">
      {resuming && <div className="space-resume" aria-hidden />}
      {trip && View && (
        <View
          flight={trip}
          mapRef={viewRef}
          mapCentre={mapCentre}
          night={night}
          start={start && resuming ? start : null}
          onAway={onAway}
          onArrived={() => {
            setResuming(false);
            onArrived();
          }}
          onHome={() => {
            writeSpaceLink(null);
            setResuming(false);
            broken.current = trip.failed;
            flight.current = null;
            setTrip(null);
            onAway(false);
            onBack();
          }}
          onThrown={(to) => {
            writeSpaceLink(null);
            flight.current = null;
            setTrip(null);
            onAway(false);
            onThrown(to);
          }}
        />
      )}
    </div>
  );
}
