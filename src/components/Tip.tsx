import { useCallback, useState, type ReactNode, type Ref } from 'react';
import { popPlacement } from '../hooks/placePop';
import { useTapAway } from '../hooks/useTapAway';

/**
 * A name whose description shows on hover (desktop) or on tap (phone), to keep the ledger short.
 * The same in both modes: details stay behind hover, never printed open.
 */
export function Tip({ as: Tag = 'div', className = '', text, children }: { as?: 'div' | 'li'; className?: string; text: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const ref = useTapAway<HTMLElement>(open, useCallback(() => setOpen(false), []));
  return (
    <Tag
      ref={ref as Ref<HTMLDivElement & HTMLLIElement>}
      className={`tip ${className}${open ? ' open' : ''}`}
      tabIndex={0}
      {...popPlacement}
      onClick={() => setOpen((o) => !o)}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), setOpen((o) => !o))}
      onPointerLeave={(e) => e.pointerType === 'mouse' && setOpen(false)}
      aria-expanded={open}
    >
      {children}
      <span className="tip-pop" role="tooltip">{text}</span>
    </Tag>
  );
}
