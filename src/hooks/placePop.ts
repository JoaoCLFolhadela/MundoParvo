import type { SyntheticEvent } from 'react';

/** Room for the pop-up's offset and frame */
const GAP = 8;

/**
 * Puts a ledger pop-up on the side of its name where all of it can be read. It stays on the side its
 * CSS gives it when it fits there, else it goes to the other (`data-pop`). A press elsewhere closes
 * it, a scroll included, so a phone has no way to reach a part cut off by the ledger's edge.
 */
function place(owner: HTMLElement) {
  const pop = owner.querySelector<HTMLElement>(':scope > [role="tooltip"]');
  if (!pop) return;
  delete owner.dataset.pop;
  pop.style.cssText = `display: ${pop.classList.contains('leader-pop') ? 'flex' : 'block'}`; // measured before it shows
  const anchor = pop.offsetParent?.getBoundingClientRect();
  if (anchor) {
    let box: HTMLElement | null = owner.parentElement;
    while (box && getComputedStyle(box).overflowY === 'visible') box = box.parentElement;
    const edge = box?.getBoundingClientRect();
    const height = pop.offsetHeight;
    const startsAbove = pop.getBoundingClientRect().top < anchor.top;
    const above = anchor.top - Math.max(edge?.top ?? 0, 0) - GAP;
    const below = Math.min(edge?.bottom ?? window.innerHeight, window.innerHeight) - anchor.bottom - GAP;
    let up = startsAbove;
    if (height > (up ? above : below)) up = above > below;
    owner.dataset.pop = up ? 'up' : 'down';
    const room = up ? above : below;
    pop.style.cssText = height > room ? `max-height: ${room}px; overflow-y: auto` : '';
  } else pop.style.cssText = '';
}

const onShow = (e: SyntheticEvent<HTMLElement>) => place(e.currentTarget);

/** Spread on the element that holds the pop-up: a mouse or finger arriving, or the keyboard. */
export const popPlacement = { onPointerEnter: onShow, onFocus: onShow };
