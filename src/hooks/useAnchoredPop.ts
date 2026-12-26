import { useEffect, useLayoutEffect, useRef, useState } from 'react';

/**
 * A small card hung from an element: hover (desktop) or press opens it. The card is drawn on the page
 * itself, so no scroll box clips it; it closes on a press elsewhere, a scroll or Escape.
 * `delay` holds back the hover, so a mouse passing over does not raise it.
 */
export function useAnchoredPop(delay = 0) {
  const [open, setOpen] = useState(false);
  const anchor = useRef<HTMLSpanElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const timer = useRef<number>(undefined);

  const show = () => { window.clearTimeout(timer.current); setOpen(true); };
  const hover = () => { window.clearTimeout(timer.current); timer.current = window.setTimeout(() => setOpen(true), delay); };
  // A short grace period, so the mouse can cross into the card
  const leave = () => { window.clearTimeout(timer.current); timer.current = window.setTimeout(() => setOpen(false), 120); };
  const toggle = () => { window.clearTimeout(timer.current); setOpen((o) => !o); };

  useLayoutEffect(() => {
    const d = anchor.current?.getBoundingClientRect();
    const el = card.current;
    if (!open || !d || !el) return;
    const { offsetWidth: w, offsetHeight: h } = el;
    el.style.left = `${Math.max(8, Math.min(d.left - 10, window.innerWidth - w - 8))}px`;
    el.style.top = `${d.bottom + 8 + h > window.innerHeight ? d.top - h - 8 : d.bottom + 8}px`;
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const away = (e: Event) => {
      const t = e.target as Node;
      if (!anchor.current?.contains(t) && !card.current?.contains(t)) setOpen(false);
    };
    // Caught before the ledger or a window hears it, so Escape closes only the card
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') { e.stopPropagation(); setOpen(false); } };
    document.addEventListener('pointerdown', away, true);
    document.addEventListener('scroll', away, true);
    document.addEventListener('keydown', esc, true);
    return () => {
      document.removeEventListener('pointerdown', away, true);
      document.removeEventListener('scroll', away, true);
      document.removeEventListener('keydown', esc, true);
    };
  }, [open]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  return { open, anchor, card, show, hover, leave, toggle };
}
