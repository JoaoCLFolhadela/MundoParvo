import type { Geography, Source } from '../../types';
import { shared } from './shared';

const FACTBOOK: Source = {
  name: 'CIA World Factbook (final edition, Jan 2026): Montenegro',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/mj.json',
};
const WIKI_GEO: Source = { name: 'Wikipedia: Geography of Montenegro', url: 'https://en.wikipedia.org/wiki/Geography_of_Montenegro' };
const WIKI_PODGORICA: Source = {
  name: 'Wikipedia: Podgorica (climate, 1991–2020 normals; extremes since 1947)',
  url: 'https://en.wikipedia.org/wiki/Podgorica',
};
const WIKI_ZABLJAK: Source = {
  name: 'Wikipedia: Žabljak (climate, 1991–2020 normals; extremes since 1958)',
  url: 'https://en.wikipedia.org/wiki/%C5%BDabljak',
};
const MARINE: Source = {
  name: 'Marine Regions / Wikipedia: Exclusive economic zone',
  url: 'https://en.wikipedia.org/wiki/Exclusive_economic_zone',
};
const WB_PROTECTED: Source = {
  name: 'World Bank (ER.LND.PTLD.ZS), terrestrial protected areas',
  url: 'https://data.worldbank.org/indicator/ER.LND.PTLD.ZS',
};
const WIKI_QUAKE: Source = { name: 'Wikipedia: 1979 Montenegro earthquake', url: 'https://en.wikipedia.org/wiki/1979_Montenegro_earthquake' };

export const geography: Geography = {
  sections: [
    {
      title: 'Territory',
      intro: 'A small Adriatic country of mountains and sea: a narrow coast, a fertile plain around Lake Skadar, and limestone peaks and canyons reaching the Albanian border.',
      stats: [
        { ...shared['Area'], note: 'World Bank figure; the Factbook gives 13,812 km² (13,452 km² of land).' },
        { label: 'Neighbours', value: '5 countries', confidence: 'official', note: 'Albania (186 km), Bosnia and Herzegovina (242 km), Croatia (19 km), Kosovo (76 km) and Serbia (157 km). Croatia is in the EU; Montenegro hopes to join by 2028.', source: FACTBOOK },
        { label: 'Land border', value: '680 km', confidence: 'official', note: 'Factbook total for the five neighbours.', source: FACTBOOK },
        { label: 'Coastline', value: '293.5 km', confidence: 'official', note: 'A heavily indented Adriatic coast from the Bay of Kotor in the north-west to the Albanian border at Ulcinj, with a long beach at Velika Plaža.', source: FACTBOOK },
        { label: 'Sea zone', value: '6,378 km²', confidence: 'estimate', note: 'Marine Regions economic zone in the southern Adriatic, measured to median lines with Croatia, Italy and Albania.', source: MARINE },
        { label: 'Highest point', value: '2,534 m', confidence: 'official', note: 'Zla Kolata (Kolata) on the Albanian border in the Prokletije. The highest summit wholly inside Montenegro is Bobotov Kuk in Durmitor, 2,523 m.', source: FACTBOOK },
        { label: 'Lowest point', value: '0 m', confidence: 'official', note: 'The Adriatic Sea.', source: FACTBOOK },
        { label: 'Longest river', value: 'Tara, 144 km', confidence: 'estimate', note: 'Source of the Tara Canyon, 1,300 m deep in places, the deepest in Europe. It joins the Piva to form the Drina on the Bosnian border. The Lim, Zeta, Morača and Ibar are other rivers; Lake Skadar (400 km², shared with Albania) is the largest lake in the Balkans. Length is from Wikipedia and was not cross-checked.', source: WIKI_GEO },
      ],
    },
    {
      title: 'Climate',
      intro: 'Mediterranean on the coast and around Podgorica, with hot dry summers; alpine in the mountains, where winters bring heavy snow. The Bay of Kotor is among the wettest places in Europe.',
      stats: [
        { label: 'Type', value: 'Mediterranean, alpine inland', confidence: 'official', note: 'Hot dry summers and autumns and relatively cold winters with heavy snowfalls inland (Factbook).', source: FACTBOOK },
        { label: 'Mean temperature', value: '16.9 °C', year: '1991–2020', confidence: 'computed', note: 'Podgorica: the mean of the daily maximum (22.1 °C) and minimum (11.6 °C). The mountain town of Žabljak (1,456 m) averages only 6.3 °C.', source: WIKI_PODGORICA },
        { label: 'Rainfall', value: '1,693 mm', year: '1991–2020', confidence: 'estimate', note: 'Yearly total at Podgorica, with a dry summer and wet autumn and winter. Wikipedia’s text gives 1,659 mm. Žabljak gets 1,505 mm and some Bay of Kotor stations more than 4,000 mm.', source: WIKI_PODGORICA },
        { label: 'Record high', value: '44.8 °C', year: '2007', confidence: 'estimate', note: 'Podgorica, August 2007 (record in the 1947–present series).', source: WIKI_PODGORICA },
        { label: 'Record low', value: '−26.4 °C', confidence: 'estimate', note: 'Žabljak in the Durmitor mountains (record since 1958). Podgorica’s lowest is −9.7 °C. A colder station may exist in the high mountains; no national record was found.', source: WIKI_ZABLJAK },
        { label: 'Main hazard', value: 'Earthquakes', year: '1979', confidence: 'official', note: 'Factbook: destructive earthquakes. The 15 April 1979 quake (magnitude 6.9) killed 136 people and badly damaged Kotor, Budva and Bar. Forest fires and floods are also frequent.', source: WIKI_QUAKE },
      ],
    },
    {
      title: 'Terrain',
      intro: 'A narrow coastal plain backs onto rugged limestone mountains and plateaus; much of the country lies above 1,000 m.',
      stats: [{ label: 'Mean elevation', value: '1,086 m', confidence: 'official', source: FACTBOOK }],
      items: [
        { name: 'Adriatic coast', detail: 'A narrow strip of beaches, bays and old walled towns, from Herceg Novi to Ulcinj.' },
        { name: 'Bay of Kotor', detail: 'A fjord-like drowned canyon with steep mountains rising straight from the water.' },
        { name: 'Zeta–Skadar plain', detail: 'The only wide lowland: Podgorica, vineyards and Lake Skadar.' },
        { name: 'Karst plateau', detail: 'Bare limestone uplands around Cetinje and Lovćen, with sinkholes and few streams.' },
        { name: 'Durmitor massif', detail: 'Glacial lakes, 48 peaks over 2,000 m and the Tara and Sušica canyons.' },
        { name: 'Prokletije (Accursed Mountains)', detail: 'Remote, jagged border peaks, among them Zla Kolata, the highest point.' },
      ],
    },
    {
      title: 'Land & resources',
      stats: [
        { ...shared['Forest cover'] },
        { label: 'Commonest tree', value: 'Beech', confidence: 'estimate', note: 'Beech dominates the mountain forests, with fir and spruce above and oak, pine and chestnut lower. Biogradska Gora, a primeval beech-and-fir forest, is among Europe’s oldest. No national tree ranking was checked, hence the estimate.', source: WIKI_GEO },
        { label: 'Agricultural land', value: '19.6%', year: '2023', confidence: 'official', note: 'Almost all pasture (18.5%); arable land is 0.7% and permanent crops 0.4%.', source: FACTBOOK },
        { label: 'Protected land', value: '22.2%', year: '2025', confidence: 'official', note: 'Terrestrial protected areas as a share of land, including five national parks (Durmitor, Biogradska Gora, Lovćen, Skadar Lake, Prokletije).', source: WB_PROTECTED },
      ],
      items: [
        { name: 'Bauxite', detail: 'Mined near Nikšić and Podgorica; the aluminium plant it fed has closed.' },
        { name: 'Hydropower', detail: 'The Piva, Morača and Zeta rivers drive the Perućica and Piva plants.' },
        { name: 'Coal', detail: 'Lignite at Pljevlja fuels the country’s only coal power plant.' },
        { name: 'Pasture', detail: 'Highland grazing for sheep and cattle; 18.5% of the land.' },
        { name: 'Timber', detail: 'Beech and conifer forests cover 61% of the country.' },
        { name: 'Adriatic', detail: 'Fishing, salt works at Ulcinj and Montenegro’s tourist coast.' },
      ],
    },
  ],
  landscapes: [
    { name: 'Bay of Kotor', detail: 'A winding flooded canyon often called Europe’s southernmost fjord, with Kotor and Perast on its shores.' },
    { name: 'Durmitor', detail: 'A national park of glacial lakes (the Black Lake), alpine meadows and 2,500 m peaks.' },
    { name: 'Tara Canyon', detail: 'Europe’s deepest canyon, popular for rafting and crossed by the Đurđevića Tara Bridge.' },
    { name: 'Lake Skadar', detail: 'The Balkans’ largest lake, shared with Albania, a haven for pelicans and other birds.' },
    { name: 'Lovćen', detail: 'The mountain of the Njegoš mausoleum, overlooking the old capital Cetinje and the Bay of Kotor.' },
    { name: 'Biogradska Gora', detail: 'An old-growth forest around a glacial lake, one of Europe’s last primeval forests.' },
    { name: 'Velika Plaža', detail: 'A 12 km sandy beach near Ulcinj on the southern coast.' },
    { name: 'Prokletije', detail: 'The Accursed Mountains: remote karst peaks and glacial valleys near Plav and Gusinje.' },
  ],
  climateNormals: {
    city: 'Podgorica',
    period: '1991–2020',
    source: WIKI_PODGORICA,
    highC: [11.0, 12.6, 16.3, 20.7, 25.8, 30.7, 33.9, 34.5, 28.4, 22.8, 16.5, 11.8],
    lowC: [2.2, 3.4, 6.4, 9.9, 14.5, 18.9, 21.6, 21.8, 17.0, 12.3, 7.4, 3.5],
    rainMm: [165, 164, 164, 136, 98, 60, 36, 54, 147, 176, 261, 232],
  },
};
