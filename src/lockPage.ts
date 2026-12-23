/**
 * Keeps the page itself still on touch screens. iOS Safari rubber-bands a whole page that has nothing
 * to scroll, so a drag on the top bar or the layers box could pull the atlas off the screen. CSS alone
 * doesn't stop that, so a one-finger drag is cancelled unless something under it really scrolls that way.
 * Pinch zoom is left alone, and so is moving around once zoomed in.
 */
let x = 0;
let y = 0;

function canScroll(target: EventTarget | null, sideways: boolean): boolean {
  for (let el = target instanceof Element ? target : null; el && el !== document.body; el = el.parentElement) {
    const style = getComputedStyle(el);
    if (!/auto|scroll/.test(sideways ? style.overflowX : style.overflowY)) continue;
    if (sideways ? el.scrollWidth > el.clientWidth : el.scrollHeight > el.clientHeight) return true;
  }
  return false;
}

document.addEventListener('touchstart', (e) => {
  x = e.touches[0].clientX;
  y = e.touches[0].clientY;
}, { passive: true });

document.addEventListener('touchmove', (e) => {
  if (e.touches.length > 1 || (window.visualViewport?.scale ?? 1) > 1.01) return;
  const dx = e.touches[0].clientX - x;
  const dy = e.touches[0].clientY - y;
  if (e.cancelable && !canScroll(e.target, Math.abs(dx) > Math.abs(dy))) e.preventDefault();
}, { passive: false });
