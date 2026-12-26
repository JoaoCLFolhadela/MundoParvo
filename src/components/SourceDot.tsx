import { useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { gradeOf, GRADE_TEXT } from '../data/grade';
import type { Confidence } from '../data/types';
import { useAnchoredPop } from '../hooks/useAnchoredPop';

/**
 * The quiet dot beside a figure. What it means shows only on hover (desktop) or tap (phone).
 * The card is drawn on the page itself, so the ledger's scroll box never clips it.
 */
export function SourceDot({ c, label, law, detail }: { c: Confidence; label?: string; law?: boolean; detail?: ReactNode }) {
  const grade = gradeOf(c, label, law);
  const { open, anchor: dot, card, show, leave, toggle } = useAnchoredPop();
  const touch = useRef(false);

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
        onClick={(e) => { e.stopPropagation(); e.preventDefault(); if (touch.current) toggle(); else show(); }}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); toggle(); } }}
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
