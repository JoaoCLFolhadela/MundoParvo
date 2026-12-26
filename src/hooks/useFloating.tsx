import { useCallback, useLayoutEffect, useRef, useState, useSyncExternalStore, type PointerEvent } from 'react';

const KEY = 'mundoparvo.legendSpot.v1';
/** As near the map's edge as the box may go */
const EDGE = 8;
/** How far a press must travel before it is a drag */
const SLACK = 4;
/** Presses on these work them; they don't move the box */
const CONTROLS = 'button, a, input, select';

type Spot = { x: number; y: number };

const phone = window.matchMedia('(max-width: 700px)');
const onPhone = () => phone.matches;
const watchPhone = (fn: () => void) => {
  phone.addEventListener('change', fn);
  return () => phone.removeEventListener('change', fn);
};

const stageOf = (area: Element) => area.closest('.stage') ?? area;

function stored(key: string): Spot | null {
  try {
    const s = JSON.parse(localStorage.getItem(key) ?? 'null');
    return typeof s?.x === 'number' && typeof s?.y === 'number' ? s : null;
  } catch {
    return null;
  }
}

function keep(key: string, s: Spot | null) {
  try {
    if (s) localStorage.setItem(key, JSON.stringify(s));
    else localStorage.removeItem(key);
  } catch {
    // No storage: the box stays put for this visit only
  }
}

function storedMin(key: string): boolean | null {
  try {
    const v = localStorage.getItem(key);
    return v === null ? null : v === '1';
  } catch {
    return null;
  }
}

/**
 * A box over the map that can be dragged elsewhere and stays there on later visits. It never leaves the
 * map, nor hides under an open ledger. On a phone it is docked and can't be dragged. Anywhere it can be folded
 * away to its title, and stays so. `name` tells the boxes apart; `foldOnPhone` starts one folded there.
 */
export function useFloating(name = '', foldOnPhone = false) {
  const spotKey = name ? `${KEY}.${name}` : KEY;
  const minKey = `${spotKey}.min`;
  const docked = useSyncExternalStore(watchPhone, onPhone);
  // Where the visitor put it; null is its own corner. What is shown may be nudged to fit
  const [spot, setSpot] = useState(() => stored(spotKey));
  const [chosen, setChosen] = useState(() => storedMin(minKey));
  const min = chosen ?? (foldOnPhone && docked);
  const fold = () => {
    setChosen(!min);
    try {
      localStorage.setItem(minKey, min ? '0' : '1');
    } catch {
      // No storage: folded for this visit only
    }
  };
  const [dragging, setDragging] = useState(false);
  const [el, setEl] = useState<HTMLDivElement | null>(null);
  const press = useRef<{ x: number; y: number; dx: number; dy: number; moved: boolean; at: Spot | null } | null>(null);

  const fit = useCallback((box: HTMLElement, s: Spot): Spot => {
    const area = box.offsetParent as HTMLElement | null;
    if (!area) return s;
    // The ledger lies over the map from beside it. Offsets, as it may still be sliding in
    const ledger = stageOf(area).querySelector<HTMLElement>(':scope > .panel');
    const under = ledger && ledger.offsetLeft - (ledger.offsetParent === area.offsetParent ? area.offsetLeft : 0);
    const right = Math.min(area.clientWidth, under ?? area.clientWidth);
    return {
      x: Math.max(EDGE, Math.min(s.x, right - box.offsetWidth - EDGE)),
      y: Math.max(EDGE, Math.min(s.y, area.clientHeight - box.offsetHeight - EDGE)),
    };
  }, []);

  // Placed straight on the element, so a drag doesn't re-render the legend at every move
  const place = useCallback((box: HTMLElement, s: Spot | null) => {
    const at = s && fit(box, s);
    box.style.left = at ? `${at.x}px` : '';
    box.style.top = at ? `${at.y}px` : '';
    box.style.bottom = at ? 'auto' : '';
    box.style.right = at ? 'auto' : '';
  }, [fit]);

  // Again whenever the box, the map or what is beside it changes size
  useLayoutEffect(() => {
    if (!el) return;
    const again = () => place(el, docked ? null : spot);
    again();
    const area = el.offsetParent;
    const size = new ResizeObserver(again);
    size.observe(el);
    if (area) size.observe(area);
    const beside = new MutationObserver(again);
    if (area) beside.observe(stageOf(area), { childList: true });
    return () => {
      size.disconnect();
      beside.disconnect();
    };
  }, [el, spot, docked, place]);

  const home = () => {
    keep(spotKey, null);
    setSpot(null);
  };
  const drop = () => {
    const p = press.current;
    press.current = null;
    if (!p?.moved || !p.at) return;
    keep(spotKey, p.at);
    setSpot(p.at);
    setDragging(false);
  };

  return {
    /** Folded to its title */
    min,
    /** The button that folds and unfolds it */
    toggle: (
      <button className="key-min" onClick={fold} aria-expanded={!min} aria-label={min ? 'Open the legend' : 'Minimise the legend'} title={min ? 'Open the legend' : 'Minimise the legend'}>
        <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden><path d={min ? 'M3 8h10M8 3v10' : 'M3 8h10'} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
      </button>
    ),
    /** Spread on the box itself */
    box: {
      ref: setEl,
      'data-floats': docked ? undefined : '',
      'data-min': min ? '' : undefined,
      'data-dragging': dragging ? '' : undefined,
      onPointerDown: (e: PointerEvent<HTMLDivElement>) => {
        if (docked || e.button !== 0 || (e.target as Element).closest(CONTROLS)) return;
        const box = e.currentTarget;
        // Captured at once: a quick flick leaves the box before the first move is seen
        box.setPointerCapture(e.pointerId);
        press.current = { x: e.clientX, y: e.clientY, dx: e.clientX - box.offsetLeft, dy: e.clientY - box.offsetTop, moved: false, at: null };
      },
      onPointerMove: (e: PointerEvent<HTMLDivElement>) => {
        const p = press.current;
        if (!p) return;
        if (!p.moved) {
          if (Math.hypot(e.clientX - p.x, e.clientY - p.y) < SLACK) return;
          p.moved = true;
          setDragging(true);
        }
        p.at = fit(e.currentTarget, { x: e.clientX - p.dx, y: e.clientY - p.dy });
        place(e.currentTarget, p.at);
      },
      onPointerUp: drop,
      onPointerCancel: drop,
      onDoubleClick: (e: { target: EventTarget }) => {
        if (!docked && !(e.target as Element).closest(CONTROLS)) home();
      },
    },
    /** The strip at the head of the box */
    grip: !docked && (
      <div className="key-grip" title="Drag to move">
        <i />
        {spot && (
          <button onClick={home} aria-label="Put the legend back" title="Put the legend back">
            <svg viewBox="0 0 16 16" width="13" height="13" aria-hidden><path d="M6 3 2.5 6.5 6 10M3 6.5h6.5a4 4 0 0 1 0 8H7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        )}
      </div>
    ),
  };
}
