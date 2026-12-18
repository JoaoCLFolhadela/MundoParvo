import type { CountryLedger, CountryMeta, CountryProfile } from './types';

/*
 * Every folder in countries/ with an index.ts and a meta.ts is charted automatically:
 * no list to edit here. meta.ts (name, capital, flag, facts) ships with the map so the
 * hover card is instant; index.ts (the full ledger) is its own small file, fetched only
 * when the country is hovered or opened. New country? `node scripts/split-meta.mjs`
 * makes meta.ts from a classic index.ts.
 */
const metas = import.meta.glob<CountryMeta>('./countries/*/meta.ts', { eager: true, import: 'meta' });
const ledgers = import.meta.glob<Record<string, CountryLedger>>('./countries/*/index.ts');

const folderOf = (file: string) => file.split('/')[2];
const loaderByFolder = new Map(Object.entries(ledgers).map(([file, load]) => [folderOf(file), load]));

/** All charted countries, keyed by ISO 3166-1 numeric id (matches world-atlas ids). */
export const countries: Record<string, CountryMeta> = {};
const loaderById = new Map<string, () => Promise<Record<string, CountryLedger>>>();
for (const [file, meta] of Object.entries(metas)) {
  const load = loaderByFolder.get(folderOf(file));
  if (!load) continue;
  countries[meta.id] = meta;
  loaderById.set(meta.id, load);
}

const cache = new Map<string, Promise<CountryProfile | null>>();

/** Fetches a country's full ledger (once; later calls reuse it). Null if the land is uncharted. */
export function loadCountry(id: string): Promise<CountryProfile | null> {
  let p = cache.get(id);
  if (!p) {
    const load = loaderById.get(id);
    p = load
      ? load().then((m) => {
          const ledger = Object.values(m).find((v) => v && typeof v === 'object' && 'economy' in v);
          return ledger ? { ...countries[id], ...ledger } : null;
        })
      : Promise.resolve(null);
    cache.set(id, p);
  }
  return p;
}

/** Every full ledger, for the ledger check and tools. Not for the app: it fetches them all. */
export async function loadAllCountries(): Promise<CountryProfile[]> {
  const all = await Promise.all(Object.keys(countries).map(loadCountry));
  return all.filter((c): c is CountryProfile => !!c);
}

/** Folders that have an index.ts but no meta.ts, so they are not charted yet. */
export const unsplitFolders = [...loaderByFolder.keys()].filter(
  (f) => !Object.keys(metas).some((file) => folderOf(file) === f),
);
