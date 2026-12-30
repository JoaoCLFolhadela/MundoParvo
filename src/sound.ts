/*
 * The one switch for sound, kept on this device. It began as the space station's fans, so it keeps their key and
 * whoever turned those off hears nothing else either.
 */
const KEY = 'mundoparvo.iss.hum';
const heard = new Set<() => void>();
let on: boolean | undefined;

export function soundWanted() {
  if (on === undefined) {
    try { on = localStorage.getItem(KEY) !== 'off'; } catch { on = true; }
  }
  return on;
}

export function setSound(to: boolean) {
  on = to;
  try { localStorage.setItem(KEY, to ? 'on' : 'off'); } catch { /* remembered for this visit only */ }
  heard.forEach((f) => f());
}

export function onSound(f: () => void) {
  heard.add(f);
  return () => { heard.delete(f); };
}
