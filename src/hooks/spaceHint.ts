/**
 * The "keep going" hint, shown once ever, and only to someone who first arrived with nothing explored.
 * That is settled as the app loads, before any progress can be written.
 */
const KEY = 'mundoparvo.hint.space';

function load(): boolean {
  try {
    const saved = localStorage.getItem(KEY) ?? (localStorage.getItem('mundoparvo.explorer.v1') ? 'done' : 'due');
    localStorage.setItem(KEY, saved);
    return saved === 'due';
  } catch {
    return false;
  }
}

let due = load();

export const spaceHint = {
  due: () => due,
  done() {
    due = false;
    try {
      localStorage.setItem(KEY, 'done');
    } catch {
      /* private mode */
    }
  },
};
