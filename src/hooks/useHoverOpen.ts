import { useCallback, useEffect, useMemo, useRef, type PointerEvent } from 'react';

/** How long a mouse rests on a seal before its list comes up, or swaps with another's: passing over one does nothing */
const REST = 60;
const SWAP = 140;
/** How long the list waits for a mouse that has left, so it can cross the gap between seal and list */
const LINGER = 320;

/**
 * A dock's lists open under a resting mouse and close once it has left. Touch and keyboard press the seal
 * to open and press it again to close; a mouse click only ever opens.
 */
export function useHoverOpen<T>(open: T | null, set: (v: T | null) => void) {
  const timer = useRef(0);
  const pressed = useRef('');
  const stop = useCallback(() => window.clearTimeout(timer.current), []);
  useEffect(() => stop, [stop]);
  return useMemo(() => {
    const later = (ms: number, v: T | null) => {
      stop();
      timer.current = window.setTimeout(() => set(v), ms);
    };
    const mouse = (e: PointerEvent) => e.pointerType === 'mouse';
    return {
      /** For the whole dock, its list included */
      area: {
        onPointerEnter: (e: PointerEvent) => mouse(e) && stop(),
        onPointerLeave: (e: PointerEvent) => mouse(e) && later(LINGER, null),
      },
      /** For the list: having reached it, a seal crossed on the way doesn't count */
      list: { onPointerEnter: (e: PointerEvent) => mouse(e) && stop() },
      seal: (id: T) => ({
        onPointerEnter: (e: PointerEvent) => mouse(e) && id !== open && later(open === null ? REST : SWAP, id),
        onPointerLeave: (e: PointerEvent) => mouse(e) && stop(),
        onPointerDown: (e: PointerEvent) => {
          pressed.current = e.pointerType;
        },
        onClick: () => {
          stop();
          set(id === open && pressed.current !== 'mouse' ? null : id);
          pressed.current = '';
        },
      }),
    };
  }, [open, set, stop]);
}
