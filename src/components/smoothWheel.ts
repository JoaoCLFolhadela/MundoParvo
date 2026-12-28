import { pointer, select } from 'd3-selection';
import { zoomTransform, type ZoomBehavior } from 'd3-zoom';

/** How fast the map catches up with the wheel: about two thirds of the way in this many milliseconds */
const EASE_MS = 70;

/**
 * Wheel and trackpad zoom for a d3-zoom map, eased over a few frames instead of jumping a notch at a
 * time. The step per notch and the point held under the cursor are d3's own.
 * `onWheel` is called as the visitor turns the wheel, `onStep` after each eased move.
 */
export function smoothWheel(svg: SVGSVGElement, behaviour: ZoomBehavior<SVGSVGElement, unknown>, onWheel: () => void, onStep: () => void) {
  let frame = 0;
  let last = 0;
  /** Where the zoom is heading, and where this last left it (anything else moving the map ends the easing) */
  let target = 1;
  let set = 0;
  let at: [number, number] = [0, 0];

  const step = (now: number) => {
    frame = 0;
    const from = zoomTransform(svg).k;
    if (from !== set) return;
    const left = Math.log(target / from);
    const done = Math.abs(left) < 0.002;
    const k = done ? target : from * Math.exp(left * (1 - Math.exp(-(now - last) / EASE_MS)));
    last = now;
    behaviour.scaleTo(select(svg), k, at);
    set = zoomTransform(svg).k;
    onStep();
    if (!done) frame = requestAnimationFrame(step);
  };

  const wheel = (e: WheelEvent) => {
    e.preventDefault();
    onWheel();
    select(svg).interrupt();
    const k = zoomTransform(svg).k;
    const [min, max] = behaviour.scaleExtent();
    // d3's own measure of a wheel step
    const turn = -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 0.002) * (e.ctrlKey ? 10 : 1);
    target = Math.max(min, Math.min(max, (frame && k === set ? target : k) * 2 ** turn));
    at = pointer(e, svg);
    set = k;
    if (!frame) {
      last = performance.now() - 16;
      frame = requestAnimationFrame(step);
    }
  };

  svg.addEventListener('wheel', wheel, { passive: false });
  return () => {
    svg.removeEventListener('wheel', wheel);
    cancelAnimationFrame(frame);
  };
}
