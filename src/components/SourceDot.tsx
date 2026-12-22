import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { gradeOf, GRADE_TEXT } from '../data/grade';
import type { Confidence } from '../data/types';

/**
 * The quiet dot beside a figure. What it means shows only on hover (desktop) or tap (phone).
 * The card is drawn on the page itself, so the ledger's scroll box never clips it.
 */
export function SourceDot({ c, label, law, detail }: { c: Confidence; label?: string; law?: boolean; detail?: ReactNode }) {
  const grade = gradeOf(c, label, law);
  const [open, setOpen] = useState(false);
  const dot = useRef<HTMLSpanElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const closing = useRef<number>(undefined);
  const touch = useRef(false);

  const show = () => { window.clearTimeout(closing.current); setOpen(true); };
  // A short grace period, so the mouse can cross from the dot into the card
  const leave = () => { closing.current = window.setTimeout(() => setOpen(false), 120); };

  useLayoutEffect(() => {
    const d = dot.current?.getBoundingClientRect();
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
      if (!dot.current?.contains(t) && !card.current?.contains(t)) setOpen(false);
    };
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('pointerdown', away, true);
    document.addEventListener('scroll', away, true);
    document.addEventListener('keydown', esc);
    return () => {
      document.removeEventListener('pointerdown', away, true);
      document.removeEventListener('scroll', away, true);
      document.removeEventListener('keydown', esc);
    };
  }, [open]);

  useEffect(() => () => window.clearTimeout(closing.current), []);

  return (
    <>
      <span
        ref={dot}
        className={`seal seal-${grade}${open ? ' on' : ''}`}
        role="button"
        tabIndex={0}
        aria-label={GRADE_TEXT[grade]}
        aria-expanded={open}
        onPointerDown={(e) => { touch.current = e.pointerType !== 'mouse'; }}
        onPointerEnter={(e) => e.pointerType === 'mouse' && show()}
        onPointerLeave={(e) => e.pointerType === 'mouse' && leave()}
        onFocus={(e) => e.currentTarget.matches(':focus-visible') && show()}
        onBlur={leave}
        // The dot often sits on a card or title that folds open; a tap on it must not do that too
        onClick={(e) => { e.stopPropagation(); e.preventDefault(); if (touch.current) setOpen((o) => !o); else show(); }}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); setOpen((o) => !o); } }}
      />
      {open && createPortal(
        <div
          ref={card}
          className="dot-pop"
          role="tooltip"
          onClick={(e) => e.stopPropagation()}
          onPointerEnter={show}
          onPointerLeave={(e) => e.pointerType === 'mouse' && leave()}
        >
          <span className="dot-grade"><i className={`seal seal-${grade}`} aria-hidden /> {GRADE_TEXT[grade]}</span>
          {detail}
        </div>,
        document.body,
      )}
    </>
  );
}
