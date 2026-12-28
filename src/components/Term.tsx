import { useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { useAnchoredPop } from '../hooks/useAnchoredPop';

/**
 * A stat's name that says what it means on hover (desktop) or tap (phone). Without a definition it is
 * the plain name. `hoverOnly` is for a name inside a button: a press is left to the button.
 */
export function Term({ text, hoverOnly, className = '', children }: { text?: ReactNode; hoverOnly?: boolean; className?: string; children: ReactNode }) {
  const { open, anchor, card, show, hover, leave, toggle } = useAnchoredPop(250);
  const touch = useRef(false);
  if (!text) return <span className={className || undefined}>{children}</span>;
  return (
    <>
      <span
        ref={anchor}
        className={`term${open ? ' on' : ''}${className ? ` ${className}` : ''}`}
        onPointerDown={(e) => { touch.current = e.pointerType !== 'mouse'; }}
        onPointerEnter={(e) => e.pointerType === 'mouse' && hover()}
        onPointerLeave={(e) => e.pointerType === 'mouse' && leave()}
        {...(!hoverOnly && {
          role: 'button',
          tabIndex: 0,
          'aria-expanded': open,
          onClick: (e: React.MouseEvent) => { e.stopPropagation(); if (touch.current) toggle(); else show(); },
          onKeyDown: (e: React.KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } },
          onBlur: leave,
        })}
      >
        {children}
      </span>
      {open && createPortal(
        <div ref={card} className="dot-pop" role="tooltip" onClick={(e) => e.stopPropagation()} onPointerEnter={show} onPointerLeave={(e) => e.pointerType === 'mouse' && leave()}>
          {text}
        </div>,
        document.body,
      )}
    </>
  );
}
