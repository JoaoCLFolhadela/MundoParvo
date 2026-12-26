import { useState } from 'react';

/**
 * The introduction opens by itself once, for someone who arrives with nothing explored. That is settled as
 * the app loads, before any progress can be written. Settings brings it back at any time.
 */
const KEY = 'mundoparvo.hint.intro';

function load(): boolean {
  try {
    const saved = localStorage.getItem(KEY) ?? (localStorage.getItem('mundoparvo.explorer.v1') ? 'done' : 'due');
    localStorage.setItem(KEY, saved);
    return saved === 'due';
  } catch {
    return false;
  }
}

const due = load();

export function useIntro() {
  const [open, setOpen] = useState(due);
  return {
    open,
    show: () => setOpen(true),
    close: () => {
      setOpen(false);
      try {
        localStorage.setItem(KEY, 'done');
      } catch {
        /* private mode */
      }
    },
  };
}
