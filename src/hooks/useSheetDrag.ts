import { useCallback, useEffect, useRef, type PointerEvent, type RefObject } from 'react';

/** Phones show the ledger as a sheet from the bottom of the map; wider screens keep it at the side. */
const PHONE = '(max-width: 700px)';

/** Resting places, as the share of the map the sheet covers. 0 stands for "only the header shows". */
const SNAPS = [1, 0.5, 0];

const phone = () => window.matchMedia(PHONE).matches;

/** Tallest the sheet may be (the whole map) and shortest (just the header). */
function limits(el: HTMLElement) {
  const full = el.parentElement?.clientHeight ?? window.innerHeight;
  const head = el.querySelector('.panel-head');
  const peek = head ? head.getBoundingClientRect().bottom - el.getBoundingClientRect().top + 6 : 110;
  return { full, peek: Math.min(peek, full) };
}

function heightFor(el: HTMLElement, i: number) {
  const { full, peek } = limits(el);
  return SNAPS[i] ? Math.max(peek, full * SNAPS[i]) : peek;
}

/** null hands the height back to the stylesheet (all the way up). */
function setHeight(el: HTMLElement, h: number | null, animate: boolean) {
  el.style.transition = animate ? 'height 220ms ease-out' : 'none';
  el.style.height = h === null ? '' : `${Math.round(h)}px`;
}

/**
 * Drag the ledger sheet up and down by its top (the diamond handle and the header). It opens all the
 * way up, and on release settles at the nearest of: full, half, or just the header. A tap on the
 * handle folds a full sheet to half and brings any other back to full.
 */
export function useSheetDrag(ref: RefObject<HTMLElement | null>) {
  const snap = useRef(0);
  const drag = useRef<{ y: number; h: number; moved: boolean } | null>(null);

  const settle = useCallback((i: number) => {
    const el = ref.current;
    if (!el) return;
    snap.current = i;
    setHeight(el, i === 0 ? null : heightFor(el, i), true);
  }, [ref]);

  // Rotating the phone or resizing the window: keep the same resting place; leave desktops alone
  useEffect(() => {
    const onResize = () => {
      if (phone()) settle(snap.current);
      else if (ref.current) setHeight(ref.current, null, false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [ref, settle]);

  const onPointerDown = (e: PointerEvent<HTMLElement>) => {
    if (!phone() || !ref.current || e.button !== 0) return;
    // The close button and anything else clickable in the header keeps working as usual
    const target = e.target as HTMLElement;
    if (target.closest('button, a, select') && !target.closest('.sheet-handle')) return;
    drag.current = { y: e.clientY, h: ref.current.getBoundingClientRect().height, moved: false };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    const d = drag.current;
    const el = ref.current;
    if (!d || !el) return;
    const dy = e.clientY - d.y;
    if (!d.moved && Math.abs(dy) < 5) return;
    d.moved = true;
    const { full, peek } = limits(el);
    setHeight(el, Math.max(peek, Math.min(full, d.h - dy)), false);
  };
  const onPointerUp = (e: PointerEvent<HTMLElement>) => {
    const d = drag.current;
    const el = ref.current;
    drag.current = null;
    if (!d || !el) return;
    if (!d.moved) {
      if ((e.target as HTMLElement).closest('.sheet-handle')) settle(snap.current === 0 ? 1 : 0);
      return;
    }
    const h = el.getBoundingClientRect().height;
    let best = 0;
    SNAPS.forEach((_, i) => { if (Math.abs(heightFor(el, i) - h) < Math.abs(heightFor(el, best) - h)) best = i; });
    settle(best);
  };

  return { onPointerDown, onPointerMove, onPointerUp, onPointerCancel: onPointerUp };
}
