// The picture side of flying from the Earth up to something in orbit and back: the Earth's view grows past us
// while the model grows out of the speck it was. The viewer (issViewer.ts) says how far away we are.

/**
 * `view` is the Earth's view, `sheet` the box over it that darkens into the sky, `stage` the model's canvas
 * (its parent marks where it rests) and `spot` the thing's place on the view, in the window.
 */
export function flyIn(view: HTMLElement, sheet: HTMLElement, stage: HTMLElement, spot: DOMRect | undefined) {
  const whole = view.getBoundingClientRect();
  // It stays put while the view grows about it
  const at = spot
    ? { x: spot.left + spot.width / 2, y: spot.top + spot.height / 2 }
    : { x: whole.left + whole.width / 2, y: whole.top + whole.height / 2 };
  view.style.transformOrigin = `${at.x - whole.left}px ${at.y - whole.top}px`;
  let before = -1;
  return {
    /** `away` is 0 up close and 1 where the model is a speck by the Earth. True if it has moved */
    move(away: number) {
      if (away === before) return false;
      before = away;
      const near = 1 - away;
      sheet.style.backgroundColor = `rgba(3, 6, 13, ${Math.min(1, near * 1.25)})`;
      view.style.transform = away ? `scale(${1 + 3 * near * near})` : '';
      view.style.visibility = away ? '' : 'hidden';
      // The canvas's middle before it is moved
      const home = stage.parentElement!.getBoundingClientRect();
      stage.style.transform = away
        ? `translate(${(at.x - home.left - home.width / 2) * away}px, ${(at.y - home.top - home.height / 2) * away}px) scale(${40 ** -away})`
        : '';
      stage.style.opacity = String(Math.min(1, near * 8));
      return true;
    },
    end() {
      view.style.transform = view.style.transformOrigin = view.style.visibility = '';
    },
  };
}
