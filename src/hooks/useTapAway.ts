import { useEffect, useRef } from 'react';

/**
 * Closes a pop-up on a press anywhere outside the element that opens it, so only one is ever up.
 * Phones have no pointer that leaves and don't move focus off a tapped div, so nothing else would.
 */
export function useTapAway<T extends Element>(open: boolean, close: () => void) {
  const ref = useRef<T>(null);
  useEffect(() => {
    if (!open) return;
    const away = (e: Event) => {
      if (!ref.current?.contains(e.target as Node)) close();
    };
    // Capture, so that nothing on the way can swallow the press
    document.addEventListener('pointerdown', away, true);
    return () => document.removeEventListener('pointerdown', away, true);
  }, [open, close]);
  return ref;
}
