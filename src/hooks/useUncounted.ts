import { useSyncExternalStore } from 'react';
import { TINY } from '../data/tiny';

/** Whether microstates are left out of world rankings. Counted unless the visitor says otherwise. */
const KEY = 'mundoparvo.microstates.v1';
const NOBODY: ReadonlySet<string> = new Set();

function stored(): boolean {
  try {
    return localStorage.getItem(KEY) === 'out';
  } catch {
    return false;
  }
}

let leftOut = stored();
const listeners = new Set<() => void>();

export function setLeaveOutTiny(out: boolean) {
  leftOut = out;
  try {
    localStorage.setItem(KEY, out ? 'out' : 'in');
  } catch {
    /* private mode: keep it for this visit only */
  }
  listeners.forEach((l) => l());
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
};

/** The places no world rank counts: none, or the microstates. Hand it to whatever works out a rank. */
export function useUncounted(): ReadonlySet<string> {
  return useSyncExternalStore(subscribe, () => leftOut, () => false) ? TINY : NOBODY;
}
