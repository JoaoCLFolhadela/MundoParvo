import { ANTARCTICA_FLAG, ANTARCTICA_ID } from './antarctica';
import { countries } from './index';
import { world } from './worldShapes';

/** Every land on the map that can be found by name or linked to: charted or not. */
export interface Nation {
  id: string;
  name: string;
  /** The last part of its link: mundoparvo/#/portugal */
  slug: string;
  flag?: string;
  /** Other names people type, the country's own included */
  also: string[];
}

/** The map file abbreviates some names */
const FULL_NAMES: Record<string, string> = {
  'Antigua and Barb.': 'Antigua and Barbuda', 'Br. Indian Ocean Ter.': 'British Indian Ocean Territory',
  'British Virgin Is.': 'British Virgin Islands', 'Cayman Is.': 'Cayman Islands', 'Central African Rep.': 'Central African Republic',
  'Cook Is.': 'Cook Islands', 'Dem. Rep. Congo': 'DR Congo', 'Dominican Rep.': 'Dominican Republic', 'Eq. Guinea': 'Equatorial Guinea',
  'Faeroe Is.': 'Faroe Islands', 'Falkland Is.': 'Falkland Islands', 'Fr. Polynesia': 'French Polynesia',
  'Fr. S. Antarctic Lands': 'French Southern Lands', 'Heard I. and McDonald Is.': 'Heard and McDonald Islands',
  'Marshall Is.': 'Marshall Islands', 'N. Mariana Is.': 'Northern Mariana Islands', 'Pitcairn Is.': 'Pitcairn Islands',
  'S. Geo. and the Is.': 'South Georgia', 'S. Sudan': 'South Sudan', 'Solomon Is.': 'Solomon Islands',
  'St-Barthélemy': 'Saint Barthélemy', 'St-Martin': 'Saint Martin', 'St. Kitts and Nevis': 'Saint Kitts and Nevis',
  'St. Pierre and Miquelon': 'Saint Pierre and Miquelon', 'St. Vin. and Gren.': 'Saint Vincent and the Grenadines',
  'Turks and Caicos Is.': 'Turks and Caicos Islands', 'U.S. Virgin Is.': 'US Virgin Islands', 'W. Sahara': 'Western Sahara',
  'Wallis and Futuna Is.': 'Wallis and Futuna', 'Bosnia and Herz.': 'Bosnia and Herzegovina', 'Macedonia': 'North Macedonia',
  'eSwatini': 'Eswatini',
};

const ALIASES: Record<string, string[]> = {
  '104': ['Burma'], '132': ['Cape Verde'], '180': ['Democratic Republic of the Congo', 'DRC', 'Zaire'],
  '203': ['Czech Republic'], '384': ['Ivory Coast'], '528': ['Holland'], '626': ['East Timor'], '748': ['Swaziland'],
  '784': ['UAE', 'Emirates'], '792': ['Türkiye'], '826': ['UK', 'Great Britain', 'England', 'Scotland', 'Wales'],
  '840': ['USA', 'US', 'America'], '983': ['Kosova'],
};

export const slugify = (text: string) => plain(text).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** Lower case and without accents, so "cote d ivoire" finds Côte d'Ivoire */
export function plain(text: string): string {
  return text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
}

export const nations: Nation[] = [];
export const nationById = new Map<string, Nation>();
for (const g of world.objects.countries.geometries) {
  // A few disputed lands carry no code of their own, and Australia's reefs share its code
  if (g.id === undefined || nationById.has(String(g.id))) continue;
  const id = String(g.id);
  const meta = countries[id];
  const name = meta?.name ?? FULL_NAMES[(g.properties as { name: string }).name] ?? (g.properties as { name: string }).name;
  const also = [...(ALIASES[id] ?? []), ...(meta && meta.nativeName !== name ? [meta.nativeName] : [])];
  const nation = { id, name, slug: slugify(name), flag: meta?.flag ?? (id === ANTARCTICA_ID ? ANTARCTICA_FLAG : undefined), also };
  nations.push(nation);
  nationById.set(id, nation);
}
nations.sort((a, b) => a.name.localeCompare(b.name));

/** Best matches first: the start of the name, then the start of any word, then anywhere, other names included. */
export function searchNations(query: string, limit = 6): Nation[] {
  const q = plain(query.trim());
  if (!q) return [];
  const score = (n: Nation) => {
    const names = [n.name, ...n.also].map(plain);
    if (names[0].startsWith(q) || names.includes(q)) return 0;
    if (names.some((s) => s.startsWith(q))) return 1;
    if (names.some((s) => s.split(/[\s'-]+/).some((w) => w.startsWith(q)))) return 2;
    return q.length > 2 && names.some((s) => s.includes(q)) ? 3 : null;
  };
  return nations
    .map((n) => ({ n, s: score(n) }))
    .filter((m): m is { n: Nation; s: number } => m.s !== null)
    // Charted lands first among equals: they have the most to show
    .sort((a, b) => a.s - b.s || Number(!a.n.flag) - Number(!b.n.flag))
    .slice(0, limit)
    .map((m) => m.n);
}
