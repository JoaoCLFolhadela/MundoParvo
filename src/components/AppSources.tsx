import { useEffect, useState } from 'react';
import { DENSITY_SOURCE } from '../data/density';
import { DIET_SOURCE } from '../data/diet';
import { ZONES_SOURCE } from '../data/timezones';
import { loadReligion, type ReligionData } from '../data/religion';
import { SOCIETY, societySnapshot, type SocietyKey } from '../data/society';
import { TRIVIA, triviaSnapshot, type TriviaKey } from '../data/trivia';
import { sourceTitle } from '../data/sourceTitle';
import { useTrendData } from '../data/trends';
import { useEnergy } from '../hooks/useEnergy';
import type { Source } from '../data/types';

/** One thing the app shows and where it comes from. */
type Use = [what: string, source: Source];

/** Sources of what is drawn or charted without a data file that carries them. */
const FIXED: Use[] = [
  ['Country borders and cities', { name: 'Natural Earth', url: 'https://www.naturalearthdata.com' }],
  ['Time zones map', ZONES_SOURCE],
  ['Local clocks', { name: 'IANA time zone database', url: 'https://www.iana.org/time-zones' }],
  ['Where people live', { ...DENSITY_SOURCE, name: `${DENSITY_SOURCE.name}, CC BY 4.0` }],
  ['Calories by food', DIET_SOURCE],
  ['Landmarks, roads, battles and wars', { name: 'Wikipedia, CC BY-SA 4.0', url: 'https://en.wikipedia.org' }],
  ['Economic centre to 1913', { name: 'Wikipedia, CC BY-SA 4.0', url: 'https://en.wikipedia.org/wiki/List_of_regions_by_past_GDP_(PPP)' }],
  ['Economic centre from 1950', { name: 'Maddison Project Database, CC BY 4.0', url: 'https://www.rug.nl/ggdc/historicaldevelopment/maddison/' }],
  ['Political compass', { name: 'Chapel Hill Expert Survey', url: 'https://www.chesdata.eu/ches-europe/' }],
  ['Rank laurel art', { name: 'Dalovar on Wikimedia Commons, CC0', url: 'https://commons.wikimedia.org/wiki/File:Greek_Roman_Laurel_wreath_vector.svg' }],
];

/** Who a source is, so that one provider gets one entry. */
const ALIASES: [start: string, as: string][] = [['Our World in Data', 'Our World in Data'], ['Eurostat house', 'Eurostat'], ['UN FAO', 'FAO']];
const provider = (name: string) => ALIASES.find(([start]) => name.startsWith(start))?.[1] ?? sourceTitle(name);
const licenceOf = (name: string) => name.match(/CC BY(?:-SA)?(?: \d\.\d)?|ODbL/)?.[0];

function byProvider(uses: Use[]) {
  const out = new Map<string, { licence?: string; links: Map<string, string> }>();
  for (const [what, source] of uses) {
    const name = provider(source.name);
    const entry = out.get(name) ?? { links: new Map<string, string>() };
    entry.licence ??= licenceOf(source.name);
    if (!entry.links.has(what)) entry.links.set(what, source.url);
    out.set(name, entry);
  }
  return [...out].sort(([a], [b]) => a.localeCompare(b));
}

/** Every source behind the map, the rankings and the charts; a country's own sit in its ledger. */
export function AppSources() {
  const data = useTrendData();
  const energy = useEnergy();
  const [religion, setReligion] = useState<ReligionData | null>(null);
  useEffect(() => {
    let live = true;
    loadReligion().then((r) => live && setReligion(r));
    return () => {
      live = false;
    };
  }, []);

  const uses: Use[] = [
    ...Object.values(data?.indicators ?? {}).map((i): Use => [i.label, i.source]),
    ...(data ? [['Exchange rates', data.fx.source] as Use] : []),
    ...(energy ? [['Nuclear reactors', energy.nuclear.source] as Use] : []),
    ...(religion ? [['Religion', religion.source] as Use] : []),
    ...(Object.keys(SOCIETY) as SocietyKey[]).map((k): Use => [SOCIETY[k].label, societySnapshot(k).source]),
    ...(Object.keys(TRIVIA) as TriviaKey[]).map((k): Use => [TRIVIA[k].label, triviaSnapshot(k).source]),
    ...FIXED,
  ];

  return (
    <>
      <p className="src-note">Each country's own sources are under Sources in its ledger.</p>
      <section className="sources-group">
        <ul>
          {byProvider(uses).map(([name, { licence, links }]) => (
            <li key={name}>
              <div className="src-line">
                <strong>{name}</strong>
                {licence && <span className="year">{licence}</span>}
              </div>
              <div className="src-links">
                {[...links].map(([what, url]) => (
                  <a key={what} className="src-name" href={url} target="_blank" rel="noreferrer">{what}</a>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
