/**
 * Keeps the page itself still on touch screens. iOS Safari rubber-bands a whole page that has nothing
 * to scroll, so a drag on the top bar or the layers box could pull the atlas off the screen. CSS alone
 * doesn't stop that, so a one-finger drag is cancelled unless something under it really scrolls that way.
 *
 * Two fingers zoom the page only over something to read (a ledger or a window): anywhere else they are meant for
 * the map or space. Once the page is zoomed they always move the page, so that nobody is stuck in there.
 */
const READING = '.panel, .space-ledger, [role="dialog"]';
let x = 0;
let y = 0;

const zoomed = () => (window.visualViewport?.scale ?? 1) > 1.01;
const reading = (e: Event) => e.target instanceof Element && !!e.target.closest(READING);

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
  if (zoomed()) return;
  if (e.touches.length > 1) {
    if (e.cancelable && !reading(e)) e.preventDefault();
    return;
  }
  const dx = e.touches[0].clientX - x;
  const dy = e.touches[0].clientY - y;
  if (e.cancelable && !canScroll(e.target, Math.abs(dx) > Math.abs(dy))) e.preventDefault();
}, { passive: false });

// Safari's own name for a pinch
document.addEventListener('gesturestart', (e) => {
  if (!zoomed() && !reading(e)) e.preventDefault();
});

// On a zoomed page the map and space don't get to see two fingers (`page-zoomed` lets them through to the page)
for (const kind of ['touchstart', 'touchmove'] as const) {
  window.addEventListener(kind, (e) => {
    if (e.touches.length > 1 && zoomed()) e.stopImmediatePropagation();
  }, { capture: true, passive: true });
}
const mark = () => document.documentElement.classList.toggle('page-zoomed', zoomed());
window.visualViewport?.addEventListener('resize', mark);
mark();
