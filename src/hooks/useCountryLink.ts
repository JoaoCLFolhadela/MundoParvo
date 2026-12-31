import { useEffect, useRef } from 'react';
import { nationById, nations } from '../data/nations';
import { isSpaceLink } from '../space/link';

/*
 * Each country has its own link: #/portugal, or #/portugal/economy with a tab open.
 * The address follows the open ledger, so it can be copied or bookmarked, and the
 * browser's back button steps through the countries visited.
 */
export const TAB_SLUGS = { economy: 'economy', politics: 'politics', population: 'society', geography: 'land', culture: 'culture' } as const;
export type LedgerTab = keyof typeof TAB_SLUGS;

export interface Place {
  selected: { id: string; name: string } | null;
  tab: LedgerTab | null;
}

export function readLink(hash = window.location.hash): Place {
  const [, slug, tabSlug] = hash.split('/');
  // Keep links created under the map's shorter names working after the ledgers were added.
  const key = slug?.toLowerCase();
  const nation = key === 'gambia' ? nationById.get('270')
    : key === 'congo' ? nationById.get('178')
    : key ? nations.find((n) => n.slug === key) : undefined;
  if (!nation) return { selected: null, tab: null };
  const tab = (Object.keys(TAB_SLUGS) as LedgerTab[]).find((t) => TAB_SLUGS[t] === tabSlug) ?? null;
  return { selected: { id: nation.id, name: nation.name }, tab };
}

function linkTo({ selected, tab }: Place): string {
  const nation = selected && nationById.get(selected.id);
  if (!nation) return '';
  return `#/${nation.slug}${tab ? `/${TAB_SLUGS[tab]}` : ''}`;
}

/** Keeps the address and the open ledger in step. In space there is no ledger and no new history. */
export function useCountryLink(place: Place, inSpace: boolean, go: (place: Place) => void) {
  const goRef = useRef(go);
  const awayRef = useRef(inSpace);
  useEffect(() => {
    goRef.current = go;
    awayRef.current = inSpace;
  });

  useEffect(() => {
    const onMove = () => {
      if (!awayRef.current) goRef.current(readLink());
    };
    // Back and forward, and a link typed or pasted into the address bar
    window.addEventListener('popstate', onMove);
    return () => window.removeEventListener('popstate', onMove);
  }, []);

  const link = linkTo(place);
  const id = place.selected?.id;
  useEffect(() => {
    document.title = id ? `${nationById.get(id)?.name} · Mundo Parvo` : 'Mundo Parvo';
    // An address in space is looked after out there (space/link.ts)
    if (link === window.location.hash || (!link && isSpaceLink())) return;
    // A change of tab replaces the entry, so "back" goes to the last country rather than the last tab
    const sameCountry = readLink().selected?.id === id;
    const url = link || window.location.pathname + window.location.search;
    window.history[sameCountry || awayRef.current || inSpace ? 'replaceState' : 'pushState'](null, '', url);
  }, [link, id, inSpace]);
}
