import type { Culture } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish photos: Wikimedia Commons, credited in each dish's tooltip
import gulyas from './dishes/gulyas.jpg';
import paprikas from './dishes/paprikas.jpg';
import dobos from './dishes/dobos.jpg';
// Drink photos: Wikimedia Commons, credited in each drink
import drinkTokaji from './drinks/tokaji.jpg';
import drinkPalinka from './drinks/palinka.jpg';

const FACTBOOK = { name: 'CIA World Factbook (final edition, Jan 2026): Hungary', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/hu.json' };

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'Hungarian',
        note: 'Hungarian (Magyar) is the only official language and is spoken by 98.8% at home (2022 census). It is a Uralic language, unrelated to its Slavic, Germanic and Romance neighbours. English 25.3% and German 12.6% are the main foreign languages. Hungarian minorities speak it in Slovakia, Romania, Serbia and Ukraine.',
        confidence: 'official',
        source: FACTBOOK,
      },
      { label: 'National day', value: '20 August', note: 'St Stephen’s Day, for the founder of the Hungarian state. It is celebrated with fireworks over the Danube. 15 March (the 1848 revolution) and 23 October (the 1956 revolution) are also national holidays.', confidence: 'official', source: FACTBOOK },
      {
        label: 'UNESCO World Heritage sites',
        value: '8',
        year: '2026',
        note: '7 cultural and 1 natural (the Aggtelek and Slovak Karst caves, shared with Slovakia). The newest, the Tokaj wine region and the Fertő landscape, were added in 2001–02.',
        confidence: 'official',
        source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/hu' },
      },
    ],
  },
  heritage,
  dress,
  gastronomy: {
    about: 'Paprika is the signature: goulash, chicken paprikash, fisherman\'s soup, cured sausages and rich layered cakes.',
    ranking: {
      rank: 24,
      of: 100,
      score: 4.26,
      edition: '2025/26',
      hidden: true,
      source: { name: 'TasteAtlas (page blocked: rank, field size and score are a guess, not read from the site)', url: 'https://www.tasteatlas.com/best-rated-cuisines' },
    },
    dishes: [
      { course: 'starter', name: 'Gulyásleves', detail: 'Goulash soup: beef, onions, potato and carrot stewed in lard with sweet paprika and caraway. In Hungary goulash is a soup, not the thick stew eaten abroad; it began as the dish of cattle herders ("gulyás").', image: gulyas, imageCredit: 'Lily15, CC BY-SA 3.0, via Wikimedia Commons' },
      { course: 'main', name: 'Csirkepaprikás', detail: 'Chicken paprikash: chicken braised with onion, sweet paprika and sour cream, served with small egg dumplings (nokedli) and cucumber salad. A staple of Sunday lunch.', image: paprikas, imageCredit: 'Atilla the Great, CC BY-SA 4.0, via Wikimedia Commons' },
      { course: 'dessert', name: 'Dobos torta', detail: 'Five or six thin sponge layers filled with chocolate buttercream under a hard caramel top. Created in 1885 by the Budapest confectioner József C. Dobos and shown at the national exhibition.', image: dobos, imageCredit: 'Savannah Grandfather, CC BY 2.0, via Wikimedia Commons' },
    ],
    drinks: [
      { name: 'Tokaji Aszú', kind: 'Wine', detail: 'Golden sweet wine from noble-rot grapes, \'wine of kings, king of wines\'', image: drinkTokaji, imageCredit: 'SzentTamas86, CC BY-SA 4.0' },
      { name: 'Pálinka', kind: 'Spirit', detail: 'Fruit brandy (apricot, plum, pear) protected by EU law', image: drinkPalinka, imageCredit: 'Traumrune, CC BY-SA 3.0' },
      { name: 'Unicum', kind: 'Liqueur', detail: 'Dark herbal bitter from a 1790 recipe, matured in oak casks' },
    ],
  },
  music: [
    { name: 'Classical & Liszt', detail: 'Franz Liszt, born in 1811 at Raiding, then Hungary, shaped the piano and the symphonic poem and founded the Budapest Academy of Music in 1875. Ferenc Erkel wrote the national anthem’s tune in 1844.' },
    { name: 'Bartók and Kodály', detail: 'Béla Bartók and Zoltán Kodály recorded thousands of village songs in the early 1900s and built a modern art music on them. The Kodály method of music teaching is used in schools worldwide.' },
    { name: 'Folk & táncház', detail: 'The táncház (dance house) revival of the 1970s brought village dance and fiddle music back to Budapest clubs; UNESCO listed the táncház method in 2011. Roma bands play csárdás in restaurants.' },
    { name: 'Operetta', detail: 'Imre Kálmán and Franz Lehár, a Hungarian from Komárom, made Budapest and Vienna twin capitals of operetta in the early 20th century.' },
    { name: 'Rock & festivals', detail: 'Omega and Locomotiv GT led Hungarian rock behind the Iron Curtain; the Sziget Festival on a Danube island is one of Europe’s biggest, held every August.' },
  ],
  history: [
    { year: '895', event: 'The Magyar tribes, led by Árpád, settle the Carpathian Basin.' },
    { year: '1000', event: 'Stephen I is crowned the first king of Hungary and turns the country to Western Christianity.' },
    { year: '1222', event: 'The Golden Bull of Andrew II limits royal power and gives the nobles rights, one of Europe’s early charters.' },
    { year: '1241', event: 'The Mongol invasion devastates Hungary; King Béla IV rebuilds with stone castles.' },
    { year: '1458', event: 'Matthias Corvinus is elected king and rules Hungary at the height of its Renaissance court until 1490.' },
    { year: '1526', event: 'The Ottomans crush the Hungarian army at Mohács, and King Louis II dies in flight.' },
    { year: '1541', event: 'The Ottomans take Buda; the country is split among the Ottomans, the Habsburgs and Transylvania.' },
    { year: '1686', event: 'Buda is retaken by a Habsburg-led army; by 1699 the Ottomans leave Hungary.' },
    { year: '1848', event: 'A revolution led by Lajos Kossuth demands reforms; Habsburg and Russian forces crush it in 1849.' },
    { year: '1867', event: 'The Compromise creates Austria-Hungary, with a Hungarian parliament in Budapest.' },
    { year: '1920', event: 'The Treaty of Trianon takes two-thirds of the kingdom’s territory and leaves millions of Hungarians in neighbouring states.' },
    { year: '1944', event: 'Germany occupies Hungary in March; about 430,000 Jews are deported, mostly to Auschwitz. Soviet troops take Budapest in 1945.' },
    { year: '1956', event: 'A revolution against Soviet-backed rule begins on 23 October; Soviet tanks crush it by November.' },
    { year: '1989', event: 'Hungary opens its border with Austria in the summer and holds multi-party elections the next year.' },
    { year: '1999', event: 'Hungary joins NATO.' },
    { year: '2004', event: 'Hungary joins the European Union.' },
    { year: '2010', event: 'Viktor Orbán’s Fidesz wins a two-thirds majority and rules until 2026; a new Fundamental Law takes effect in 2012.' },
    { year: '2026', event: 'Péter Magyar’s Tisza party wins a two-thirds majority on 12 April and takes office on 9 May, ending Orbán’s 16 years.' },
  ],
  behaviour: {
    source: { name: 'Hofstede cultural dimensions (The Culture Factor)', url: 'https://www.theculturefactor.com/country-comparison-tool?countries=hungary' },
    dimensions: [
      { id: 'powerDistance', name: 'Power distance', score: 46, low: 'Flat, equal', high: 'Hierarchical', example: 'Moderate: people accept that bosses decide, but status and titles matter less than in the Balkans, and politics is bluntly adversarial.' },
      { id: 'individualism', name: 'Individualism', score: 71, low: 'Group & family first', high: 'Self first', example: 'A fairly individualist society, though family networks, godparents and village ties remain strong in the provinces.' },
      { id: 'achievement', name: 'Achievement drive', score: 88, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Among the most competitive in Europe: success, status and winning are admired, and Hungarians are proud of their sporting and scientific records.' },
      { id: 'uncertainty', name: 'Uncertainty avoidance', score: 82, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'People like rules, plans and security of tenure, yet improvise and bend rules when official systems fail.' },
      { id: 'longTerm', name: 'Long-term orientation', score: 45, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'A slight lean toward tradition and quick results: history, national anniversaries and the memory of Trianon weigh heavily on politics.' },
      { id: 'indulgence', name: 'Indulgence', score: 31, low: 'Restrained', high: 'Enjoys life freely', example: 'A restrained, pessimistic tone: "the Hungarian is a sullen nation" is a favourite self-description, even with a rich food, wine and spa culture.' },
      {
        id: 'trust',
        example: 'About one in four trust strangers: well below Germany and the Nordics, similar to most of Central and Eastern Europe, with close trust kept inside family and friends.',
        name: 'Trust in strangers',
        score: 27,
        low: 'Careful with strangers',
        high: 'Most people can be trusted',
        year: '2022',
        note: 'Share of people (27.2%) who say "most people can be trusted" rather than "you need to be very careful" (World Values Survey / European Values Study, 2022). Earlier readings: 32% (1984), 24% (1993), 22% (1998), 21% (2004), 24% (2010).',
        source: { name: 'Our World in Data, Trust in others (Integrated Values Surveys)', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' },
      },
    ],
    traits: [
      { title: 'A lonely language, a proud identity', text: 'Hungarian is unrelated to its neighbours, which makes language a pillar of identity; the 1920 Trianon borders still shape how Hungarians think about nationhood and the minorities beyond them.' },
      { title: 'Thermal baths as social life', text: 'Budapest alone has dozens of thermal baths, from the Ottoman Rudas to the Art Nouveau Gellért, where people play chess in warm water and meet friends.' },
      { title: 'Surnames first', text: 'Hungarians write the family name before the given name, and put the day after the month and year in dates: 2026.12.21.' },
      { title: 'Paprika on everything', text: 'Sweet and hot paprika flavour soups, stews and sausages; Szeged and Kalocsa compete over the best, and the spice reached Hungary in the 16th–17th centuries.' },
      { title: 'Clever and sceptical', text: 'A small country of inventors, from the ballpoint pen and the Rubik’s Cube to Nobel-winning scientists, who also joke that "a Hungarian enters a revolving door behind you and comes out ahead".' },
      { title: 'Debate and gloom, with dark humour', text: 'Politics is argued fiercely and publicly, and gallows humour is a national habit, as in the old saying "the situation is hopeless, but not serious".' },
    ],
  },
};
