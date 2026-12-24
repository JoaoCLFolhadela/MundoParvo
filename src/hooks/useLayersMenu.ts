import { useSyncExternalStore } from 'react';

/** The three looks of God mode's layer menu, picked in Settings. All three share one list of layers. */
export const LAYERS_MENUS = [
  { id: 'dock', label: 'Seals' },
  { id: 'atlas', label: 'Atlas' },
  { id: 'classic', label: 'Original' },
] as const;
export type LayersMenu = (typeof LAYERS_MENUS)[number]['id'];

const KEY = 'mundoparvo.layersMenu.v1';

function stored(): LayersMenu {
  try {
    const v = localStorage.getItem(KEY);
    return LAYERS_MENUS.find((m) => m.id === v)?.id ?? 'dock';
  } catch {
    return 'dock';
  }
}

let choice = stored();
const listeners = new Set<() => void>();

export function setLayersMenu(menu: LayersMenu) {
  choice = menu;
  try {
    localStorage.setItem(KEY, menu);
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

export const useLayersMenu = () => useSyncExternalStore(subscribe, () => choice);
