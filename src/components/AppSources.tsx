import { useEffect, useState } from 'react';
import { DENSITY_SOURCE } from '../data/density';
import { DIET_SOURCE } from '../data/diet';
import { ZONES_SOURCE } from '../data/timezones';
import { loadReligion, type ReligionData } from '../data/religion';
import { isSociety, societySnapshot } from '../data/society';
import { isTrivia, triviaSnapshot } from '../data/trivia';
import { CLIMATE_SOURCE, RELIEF_SOURCE } from '../data/climate';
import { LAYER_CATEGORIES, MAP_MODES, STARS_SOURCES, type LayerCategoryId, type MapMode } from '../data/mapModes';
import { LANDMARK_LAYERS } from '../data/landmarks';
import { sourceTitle } from '../data/sourceTitle';
import { useTrendData } from '../data/trends';
import { useEnergy } from '../hooks/useEnergy';
import type { Source } from '../data/types';

/** One thing the app shows and where it comes from. */
type Row = [what: string, ...sources: Source[]];

const NIGHT_SOURCE = { name: 'NASA Earth Observatory, Black Marble 2016', url: 'https://science.nasa.gov/earth/earth-observatory/earth-at-night/' };
const NATURAL_EARTH: Source = { name: 'Natural Earth', url: 'https://www.naturalearthdata.com' };
const WIKIPEDIA: Source = { name: 'Wikipedia, CC BY-SA 4.0', url: 'https://en.wikipedia.org' };

/** The Economy tab's line of the world's economic centre. */
const CENTRE_SOURCES: Source[] = [
  { name: 'Wikipedia, CC BY-SA 4.0', url: 'https://en.wikipedia.org/wiki/List_of_regions_by_past_GDP_(PPP)' },
  { name: 'Maddison Project Database, CC BY 4.0', url: 'https://www.rug.nl/ggdc/historicaldevelopment/maddison/' },
  { name: 'World Bank', url: 'https://data.worldbank.org/indicator/NY.GDP.MKTP.PP.KD' },
];

/** What a layer tab draws over its colours, besides the landmark pins. */
const OVERLAYS: Partial<Record<LayerCategoryId, Row[]>> = {
  faith: [['Pilgrim roads', WIKIPEDIA]],
  economy: [['Economic centre', ...CENTRE_SOURCES]],
  military: [['Wars today', WIKIPEDIA]],
};

/** Shown around the map rather than on a layer of it. */
const OTHER: Row[] = [
  ['Cities', NATURAL_EARTH],
  ['Local clocks', { name: 'IANA time zone database', url: 'https://www.iana.org/time-zones' }],
  ['Political compass', { name: 'Chapel Hill Expert Survey', url: 'https://www.chesdata.eu/ches-europe/' }, { name: 'V-Party (V-Dem Institute), CC BY-SA 4.0', url: 'https://v-dem.net/data/v-party-dataset/' }, WIKIPEDIA],
  ['Spacecraft, stars and galaxies', WIKIPEDIA],
  ['Satellite counts', { name: 'azmth, from CelesTrak', url: 'https://azmth.space/stats' }, WIKIPEDIA],
  ['Space junk', { name: 'ESA Space Environment Report', url: 'https://www.esa.int/Space_Safety/Space_Debris/ESA_Space_Environment_Report_2026' }],
  ['Space incidents, belts and auroras', WIKIPEDIA, { name: 'Breaking Defense', url: 'https://breakingdefense.com/' }, { name: 'Defense News', url: 'https://www.defensenews.com/' }, { name: 'Space.com', url: 'https://www.space.com/' }, { name: 'PBS News', url: 'https://www.pbs.org/newshour/' }],
  ['Planets', { name: 'NASA planetary fact sheets', url: 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/' }],
  ['Planet surfaces', { name: 'Solar System Scope, CC BY 4.0, colours changed', url: 'https://www.solarsystemscope.com/textures/' }],
  ['Moon surfaces', { name: 'NASA and USGS Astrogeology', url: 'https://svs.gsfc.nasa.gov/4720/' }],
  ['The Earth from space', { name: 'NASA Blue Marble and Black Marble', url: 'https://visibleearth.nasa.gov/collection/1484/blue-marble' }, { name: 'Natural Earth III clouds (Tom Patterson)', url: 'https://www.shadedrelief.com/natural3/' }],
];

/** Who a source is, under one name per provider. */
const ALIASES: [start: string, as: string][] = [['Our World in Data', 'Our World in Data'], ['Eurostat house', 'Eurostat'], ['UN FAO', 'FAO'], ['Transparency International', 'Transparency International']];
const provider = (name: string) => ALIASES.find(([start]) => name.startsWith(start))?.[1] ?? sourceTitle(name);
const licenceOf = (name: string) => name.match(/CC BY(?:-SA)?(?: \d\.\d)?|ODbL/)?.[0];

/** Lower case without accents, so "poverty" or "religion" is found however it is typed. */
const plain = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

/** Every source behind the map, the rankings and the charts, under the map's layer tabs; a country's own sit in its ledger. */
export function AppSources() {
  const data = useTrendData();
  const energy = useEnergy();
  const [religion, setReligion] = useState<ReligionData | null>(null);
  const [query, setQuery] = useState('');
  const [opened, setOpened] = useState<ReadonlySet<string>>(new Set());
  const toggle = (title: string) =>
    setOpened((was) => {
      const next = new Set(was);
      if (!next.delete(title)) next.add(title);
      return next;
    });
  useEffect(() => {
    let live = true;
    loadReligion().then((r) => live && setReligion(r));
    return () => {
      live = false;
    };
  }, []);

  /** A layer's source, wherever its figures are kept. Undefined while they load. */
  const sourceOf = (id: MapMode['id']): Source | undefined => {
    if (id === 'political') return NATURAL_EARTH;
    if (id === 'zones') return ZONES_SOURCE;
    if (id === 'climate') return CLIMATE_SOURCE;
    if (id === 'relief') return RELIEF_SOURCE;
    if (id === 'density') return { ...DENSITY_SOURCE, name: `${DENSITY_SOURCE.name}, CC BY 4.0` };
    if (id === 'night') return NIGHT_SOURCE;
    if (id === 'religion') return religion?.source;
    if (id === 'powerMix') return energy?.mix.source;
    if (id === 'reactors') return energy?.nuclear.source;
    if (isSociety(id)) return societySnapshot(id).source;
    if (isTrivia(id)) return triviaSnapshot(id).source;
    return data?.indicators[id]?.source;
  };

  const layers = LAYER_CATEGORIES.map((c) => ({
    title: c.label,
    rows: [
      ...MAP_MODES.filter((m) => m.category === c.id).flatMap((m): Row[] => {
        if (m.id === 'stars') return [[m.label, ...STARS_SOURCES]];
        const source = sourceOf(m.id);
        const more = isTrivia(m.id) ? (triviaSnapshot(m.id).more ?? []) : [];
        return source ? [[m.label, source, ...more]] : [];
      }),
      ...LANDMARK_LAYERS.filter((l) => l.category === c.id).map((l): Row => [l.label, WIKIPEDIA]),
      ...(OVERLAYS[c.id] ?? []),
    ],
  }));
  const mapped = new Set<string>(MAP_MODES.map((m) => m.id));
  const sections = [
    ...layers,
    {
      title: 'Rankings and charts',
      rows: [
        ...Object.entries(data?.indicators ?? {}).filter(([key]) => !mapped.has(key)).map(([, i]): Row => [i.label, i.source]),
        ['Calories by food', DIET_SOURCE] as Row,
        ...(data ? [['Exchange rates', data.fx.source] as Row] : []),
      ],
    },
    { title: 'Elsewhere', rows: OTHER },
  ];

  // A section's name finds all of it; otherwise each row is matched on what it shows and who it is from
  const q = plain(query.trim());
  const found = sections
    .map(({ title, rows }) => ({
      title,
      rows: plain(title).includes(q) ? rows : rows.filter(([what, ...from]) => plain([what, ...from.map((f) => f.name)].join(' ')).includes(q)),
    }))
    .filter((s) => s.rows.length);

  return (
    <>
      <input
        className="src-search"
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search a layer or provider"
        aria-label="Search sources"
      />
      {!q && <p className="src-note">Each country's own sources are under Sources in its ledger.</p>}
      {found.map(({ title, rows }) => {
        // Folded until tapped; a search shows what it found
        const open = !!q || opened.has(title);
        return (
          <section className="sources-group" key={title}>
            <h3>
              <button onClick={() => toggle(title)} aria-expanded={open} disabled={!!q}>
                {title}
                <svg viewBox="0 0 10 6" aria-hidden><path d="M1 1l4 4 4-4" /></svg>
              </button>
            </h3>
            {open && (
              <ul>
                {rows.map(([what, ...from]) => (
                  <li key={what}>
                    <span>{what}</span>
                    <div className="src-links">
                      {from.map((f) => (
                        <span className="src-from" key={f.url}>
                          <a className="src-name" href={f.url} target="_blank" rel="noreferrer">{provider(f.name)}</a>
                          {licenceOf(f.name) && <small>{licenceOf(f.name)}</small>}
                        </span>
                      ))}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>
        );
      })}
      {!found.length && <p className="src-note">Nothing found.</p>}
    </>
  );
}
