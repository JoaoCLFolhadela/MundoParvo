import type { Geography, Source } from '../../types';
import { shared } from './shared';

const FACTBOOK: Source = {
  name: 'CIA World Factbook (final edition, Jan 2026): Norway',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/no.json',
};
const WIKI_GEO: Source = { name: 'Wikipedia: Geography of Norway', url: 'https://en.wikipedia.org/wiki/Geography_of_Norway' };
const WIKI_CLIMATE: Source = { name: 'Wikipedia: Climate of Norway', url: 'https://en.wikipedia.org/wiki/Climate_of_Norway' };
const WIKI_OSLO: Source = {
  name: 'Wikipedia: Oslo (Blindern station, 1991–2020 normals, Norwegian Meteorological Institute)',
  url: 'https://en.wikipedia.org/wiki/Oslo',
};
const WIKI_NP: Source = { name: 'Wikipedia: National parks of Norway', url: 'https://en.wikipedia.org/wiki/National_parks_of_Norway' };

export const geography: Geography = {
  sections: [
    {
      title: 'Territory',
      intro:
        'A long, narrow country on the western edge of Scandinavia, cut by fjords and fringed by islands, stretching from the North Sea past the Arctic Circle to the Barents Sea.',
      stats: [
        { ...shared['Area'], note: 'World Bank figure, which counts Svalbard and Jan Mayen with the mainland. The Factbook gives 323,802 km² for the mainland (304,282 km² of land). About two thirds is mountains.' },
        { label: 'Neighbours', value: '3 countries', confidence: 'official', note: 'Sweden (1,666 km), Finland (709 km) and Russia (191 km). Sweden and Finland are in the EU, Russia is not. Norway’s borders with Finland and Russia lie in the Arctic.', source: FACTBOOK },
        { label: 'Land border', value: '2,566 km', confidence: 'official', note: 'Factbook total for the three neighbours.', source: FACTBOOK },
        { label: 'Coastline', value: '25,148 km', confidence: 'official', note: 'Among the longest in the world: 2,650 km along the mainland plus 22,498 km of fjords, inlets and small islands. Counting all island shores it reaches 58,133 km.', source: FACTBOOK },
        { label: 'Sea zone', value: '2.01M km²', confidence: 'computed', note: 'Includes Svalbard and Jan Mayen. Norway’s own statistics give 2,385,178 km², a little more than the map does.', source: { name: 'Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)', url: 'https://www.marineregions.org/' } },
        { label: 'Highest point', value: '2,469 m', confidence: 'official', note: 'Galdhøpiggen in the Jotunheimen mountains. On Svalbard, Newtontoppen reaches 1,713 m.', source: FACTBOOK },
        { label: 'Lowest point', value: '0 m', confidence: 'official', note: 'The Norwegian Sea. Several fjords are deeper than 1,000 m below the surface; Sognefjord drops to 1,308 m.', source: FACTBOOK },
        { label: 'Longest river', value: 'Glomma, 604 km', confidence: 'official', note: 'Rises near Røros and flows south-east through Østlandet to the Oslofjord at Fredrikstad. Its basin is the largest in Norway.', source: WIKI_GEO },
      ],
    },
    {
      title: 'Climate',
      intro:
        'Milder than its latitude suggests, thanks to the North Atlantic Current: temperate and wet on the west coast, colder and drier inland, tundra and polar nights in the far north.',
      stats: [
        { label: 'Type', value: 'Oceanic coast, subarctic and tundra inland and north', confidence: 'estimate', note: 'Factbook: temperate along the coast, colder interior with colder summers, rainy year round on the west coast, arctic tundra in the north.', source: FACTBOOK },
        { label: 'Mean temperature', value: '7.0 °C', year: '1991–2020', confidence: 'estimate', note: 'Daily mean at Oslo Blindern. The Arctic is far colder; Bergen on the west coast is milder in winter.', source: WIKI_OSLO },
        { label: 'Rainfall', value: '835 mm', year: '1991–2020', confidence: 'estimate', note: 'Yearly average at Oslo Blindern. Bergen on the west coast gets over 2,000 mm.', source: WIKI_OSLO },
        { label: 'Record high', value: '35.6 °C', confidence: 'official', note: 'Nesbyen in Buskerud. The date was not checked on the source page. Oslo Blindern’s record is 35.0 °C (July).', source: WIKI_CLIMATE },
        { label: 'Record low', value: '−51.4 °C', confidence: 'official', note: 'Karasjok in Finnmark, the coldest temperature measured in Norway. Oslo Blindern’s record is −26.0 °C.', source: WIKI_CLIMATE },
        { label: 'Main hazard', value: 'Landslides', confidence: 'official', note: 'Rockslides and avalanches are the main natural hazards (Factbook); more winter rain is raising erosion and landslide risk. Quick clay slides, rockfalls into fjords and floods follow heavy rain or snow melt.', source: FACTBOOK },
      ],
    },
    {
      title: 'Terrain',
      intro:
        'A glaciated plateau of rugged mountains, broken by fertile valleys and deep fjords, with small scattered plains.',
      stats: [{ label: 'Mean elevation', value: '460 m', confidence: 'official', note: 'About 32% of the mainland lies above the tree line.', source: FACTBOOK }],
      items: [
        { name: 'Fjords', detail: 'Glacier-carved sea inlets on the west coast, among them the Sognefjord (205 km) and the UNESCO-listed Geirangerfjord and Nærøyfjord.' },
        { name: 'Jotunheimen', detail: 'The highest mountains in northern Europe, with Galdhøpiggen and Glittertind, in the centre-south.' },
        { name: 'Hardangervidda', detail: 'Europe’s largest mountain plateau, a treeless upland of lakes and reindeer; the largest mainland national park.' },
        { name: 'Glaciers', detail: 'Jostedalsbreen is the largest on the European mainland; Austfonna on Svalbard is the largest in Europe.' },
        { name: 'Østlandet lowlands', detail: 'Fertile clay plains around the Oslofjord and Lake Mjøsa, where most Norwegians live and most grain grows.' },
        { name: 'Finnmark plateau', detail: 'Rolling, tree-poor tundra in the far north, home to Sámi reindeer herders.' },
      ],
    },
    {
      title: 'Land & resources',
      stats: [
        { ...shared['Forest cover'], note: 'World Bank figure. National counts that include sparse woodland give about 38% (21% conifer, 17% deciduous).' },
        { label: 'Commonest tree', value: 'Norway spruce', confidence: 'estimate', note: 'Spruce dominates large interior areas of the middle boreal zone, birch the north and the tree line, and Scots pine the drier east. No national volume ranking was found, hence the estimate.', source: WIKI_GEO },
        { label: 'Agricultural land', value: '2.7%', year: '2023', confidence: 'official', note: 'Arable land 2.2%, permanent pasture 0.5%. Very little land can be farmed: mountains, forest and bog cover the rest. Grass and fodder dominate.', source: FACTBOOK },
        { label: 'Protected land', value: '12.1%', confidence: 'official', note: 'Of the mainland area under national parks, nature reserves and other protection. The government aims for 15%. Norway has 48 national parks, 41 on the mainland and 7 on Svalbard.', source: WIKI_NP },
      ],
      items: [
        { name: 'Oil & gas', detail: 'Offshore fields in the North Sea, Norwegian Sea and Barents Sea; about 2 million barrels a day in 2023.' },
        { name: 'Hydropower', detail: 'Mountain reservoirs and rivers generate nearly all of Norway’s electricity.' },
        { name: 'Fish', detail: 'Cod, herring and mackerel from the cold seas, and farmed Atlantic salmon, a leading export.' },
        { name: 'Timber', detail: 'Spruce and pine forests supply sawmills and the pulp and paper industry.' },
        { name: 'Metals & minerals', detail: 'Iron ore, copper, zinc, nickel, titanium (Europe’s largest deposits near the south-west coast) and coal on Svalbard.' },
        { name: 'Farmland', detail: 'Mostly grass, barley, oats, potatoes and wheat; dairy and meat farming in the valleys.' },
      ],
    },
  ],
  landscapes: [
    { name: 'Sognefjord', detail: 'The longest and deepest fjord in Norway, 205 km long, with steep walls and orchards at the water’s edge.' },
    { name: 'Geirangerfjord', detail: 'A narrow, waterfall-lined fjord in the western mountains, listed by UNESCO with the Nærøyfjord.' },
    { name: 'Lofoten', detail: 'A wall of jagged peaks rising straight from the Arctic Ocean, with fishing villages and white beaches.' },
    { name: 'Jotunheimen', detail: 'Alpine peaks above 2,000 m, glaciers and high mountain huts, the heart of Norwegian hiking.' },
    { name: 'Hardangervidda', detail: 'Europe’s largest mountain plateau, a vast treeless upland with wild reindeer.' },
    { name: 'Finnmarksvidda', detail: 'A subarctic tundra plateau where the Sámi herd reindeer and the northern lights are seen most winters.' },
    { name: 'Svalbard', detail: 'An Arctic archipelago of glaciers and polar bears, far north of the mainland.' },
    { name: 'Trollstigen', detail: 'A hairpin mountain road above the Romsdal valley, one of the best-known drives in Norway.' },
  ],
  climateNormals: {
    city: 'Oslo (Blindern)',
    period: '1991–2020',
    source: WIKI_OSLO,
    highC: [0.1, 1.1, 5.3, 11.0, 16.7, 20.4, 22.7, 21.3, 16.4, 9.6, 4.4, 0.9],
    lowC: [-4.7, -4.7, -2.1, 2.1, 6.8, 10.8, 13.4, 12.5, 8.6, 3.8, 0.0, -3.7],
    rainMm: [57.9, 44.6, 41.4, 48.3, 60.1, 79.7, 86.7, 102.7, 82.2, 93.4, 84.6, 53.6],
  },
};
