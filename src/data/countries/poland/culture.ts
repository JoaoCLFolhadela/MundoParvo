import type { Culture } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish photos: Wikimedia Commons, credited in each dish's tooltip
import zurek from './dishes/zurek.jpg';
import pierogi from './dishes/pierogi.jpg';
import sernik from './dishes/sernik.jpg';
// Drink photos: Wikimedia Commons, credited in each drink
import drinkKompot from './drinks/kompot.jpg';

const FACTBOOK: { name: string; url: string } = { name: 'CIA World Factbook (final edition, Jan 2026): Poland', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/pl.json' };

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'Polish',
        note: 'Polish is the only official language and the mother tongue of about 98% (2011 census). Silesian (1.4%) is spoken in the south-west and is recognised as a regional language by some, but not by law; Kashubian, spoken in the north, is a regional language in law. German, Belarusian and Ukrainian are minority languages.',
        confidence: 'official',
        source: FACTBOOK,
      },
      { label: 'National day', value: '3 May', note: 'Constitution Day marks the Constitution of 3 May 1791, Europe’s first modern written constitution. Independence Day on 11 November (1918) is also a public holiday and, since 2018, the main day of national celebration.', confidence: 'official', source: FACTBOOK },
      {
        label: 'UNESCO World Heritage sites',
        value: '18',
        year: '2026',
        note: '16 cultural and 2 natural (Białowieża Forest, shared with Belarus, and a share of the Ancient and Primeval Beech Forests). Several are shared with neighbours, such as the wooden tserkvas with Ukraine and Muskauer Park with Germany.',
        confidence: 'official',
        source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/pl' },
      },
    ],
  },
  heritage,
  dress,
  gastronomy: {
    about: 'Hearty and seasonal: pierogi, żurek sour rye soup, bigos stew, sausages and pickles, with plenty of soups.',
    ranking: {
      rank: 24,
      of: 100,
      score: 4.3,
      edition: '2026/27',
      hidden: true,
      source: { name: 'TasteAtlas, 100 Best Cuisines in the World (rank and score are a guess: TasteAtlas pages could not be read)', url: 'https://www.tasteatlas.com/best/cuisines' },
    },
    dishes: [
      { course: 'starter', name: 'Żurek', detail: 'Sour rye soup fermented from rye flour, simmered with white sausage, smoked bacon, marjoram and garlic; often served in a hollowed bread loaf, and traditional on Easter Sunday', image: zurek, imageCredit: 'Maksym Kozlenko, CC BY-SA 4.0' },
      { course: 'main', name: 'Pierogi', detail: 'Half-moon dumplings of thin dough with a filling of potato and curd cheese (ruskie), cabbage and mushroom, or meat, boiled and served with fried onion, butter or sour cream; a fixture of Christmas Eve', image: pierogi, imageCredit: 'Aw58, CC BY-SA 4.0' },
      { course: 'dessert', name: 'Sernik', detail: 'Polish cheesecake made with twaróg curd cheese, baked rather than set, often with raisins, orange peel or a crumbly shortcrust base; the Kraków version adds a lattice top', image: sernik, imageCredit: 'Jacek Halicki, CC BY-SA 4.0' },
    ],
    drinks: [
      { name: 'Żubrówka', kind: 'Spirit', detail: 'Vodka flavoured with bison grass, each bottle with one blade inside' },
      { name: 'Krupnik', kind: 'Liqueur', detail: 'Honey and spice liqueur, drunk warm in winter' },
      { name: 'Kompot', kind: 'Soft drink', detail: 'Home-boiled fruit drink served with Sunday lunch', image: drinkKompot, imageCredit: 'Biso, CC BY 3.0' },
    ],
  },
  music: [
    { name: 'Classical & Chopin', detail: 'Frédéric Chopin, born near Warsaw in 1810, made the piano his voice and the mazurka and polonaise world forms. The International Chopin Piano Competition, held in Warsaw every five years since 1927, is among the most prestigious in music.' },
    { name: 'Modern composers', detail: 'Krzysztof Penderecki and Henryk Górecki broke with convention in the 1960s and 1970s; Górecki’s Symphony of Sorrowful Songs (1976) became a 1990s hit. Witold Lutosławski and Karol Szymanowski are other 20th-century greats.' },
    { name: 'Folk & highland music', detail: 'The mazurka, oberek and krakowiak dances come from the plains; the Tatra górale play fiddles and the double bass, with wild shouts and dances, at weddings and festivals.' },
    { name: 'Jazz', detail: 'Poland’s jazz scene flourished under communism as a quiet freedom. Krzysztof Komeda wrote the music for Roman Polanski’s films, and Michał Urbaniak, Tomasz Stańko and Leszek Możdżer carried it abroad.' },
    { name: 'Rock & pop', detail: 'Czesław Niemen and Perfect in the 1970s–80s, then Behemoth in extreme metal, Sanah and Dawid Podsiadło in today’s pop. Open’er in Gdynia and Pol’and’Rock are among Europe’s big festivals.' },
  ],
  history: [
    { year: '966', event: 'Duke Mieszko I accepts Christianity; the Polish state is traditionally dated from this baptism.' },
    { year: '1025', event: 'Bolesław the Brave is crowned the first King of Poland.' },
    { year: '1385', event: 'The Union of Kreva joins Poland and Lithuania through the marriage of Queen Jadwiga to Jogaila; the Jagiellonian dynasty begins.' },
    { year: '1410', event: 'Polish and Lithuanian forces crush the Teutonic Knights at the Battle of Grunwald.' },
    { year: '1569', event: 'The Union of Lublin creates the Polish–Lithuanian Commonwealth, one of Europe’s largest states, with an elected king.' },
    { year: '1683', event: 'King Jan III Sobieski leads the relief of Vienna against the Ottomans.' },
    { year: '1791', event: 'The Constitution of 3 May is adopted, among the first written national constitutions in the world.' },
    { year: '1795', event: 'Russia, Prussia and Austria carry out the third partition and Poland disappears from the map for 123 years.' },
    { year: '1918', event: 'Poland regains independence on 11 November as the First World War ends.' },
    { year: '1939–1945', event: 'Germany and the Soviet Union invade in September 1939; about six million Polish citizens, half of them Jews, die in the war and the Holocaust.' },
    { year: '1945', event: 'Poland’s borders move west and the country falls under Soviet-backed communist rule.' },
    { year: '1980', event: 'Strikes in Gdańsk lead to the founding of Solidarity, the first independent trade union in the Eastern Bloc; martial law follows in 1981.' },
    { year: '1989', event: 'Round Table talks and a semi-free election in June bring down communism; the first non-communist government in the Bloc takes office.' },
    { year: '1999', event: 'Poland joins NATO.' },
    { year: '2004', event: 'Poland joins the European Union.' },
    { year: '2010', event: 'The Smolensk air crash kills President Lech Kaczyński and 95 others, shaking Polish politics for years.' },
    { year: '2022', event: 'Russia invades Ukraine; Poland takes in millions of refugees and becomes the main hub for aid and arms.' },
  ],
  behaviour: {
    source: { name: 'Hofstede cultural dimensions (The Culture Factor)', url: 'https://www.theculturefactor.com/country-comparison-tool?countries=poland' },
    dimensions: [
      { id: 'powerDistance', name: 'Power distance', score: 68, low: 'Flat, equal', high: 'Hierarchical', example: 'Bosses decide and titles matter, and people expect the state to take the lead, yet street protest and strikes have repeatedly toppled leaders.' },
      { id: 'individualism', name: 'Individualism', score: 60, low: 'Group & family first', high: 'Self first', example: 'Family ties are strong and Sunday lunch is sacred, but people value personal initiative, as the huge number of small businesses shows.' },
      { id: 'achievement', name: 'Achievement drive', score: 64, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Hard work and status count, and Poles are among the longest-working people in the EU; success is expected to be visible.' },
      { id: 'uncertainty', name: 'Uncertainty avoidance', score: 93, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'Among the highest scores in the world: a taste for formal rules, paperwork and stable jobs, balanced by a famous talent for improvising when the rules fail.' },
      { id: 'longTerm', name: 'Long-term orientation', score: 38, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'People respect tradition and history and expect quick results, and saving rates are low compared with Germany.' },
      { id: 'indulgence', name: 'Indulgence', score: 29, low: 'Restrained', high: 'Enjoys life freely', example: 'A restrained, sometimes pessimistic national mood: Poles joke about their own complaining (“Polish hell”) while taking family feasts and holidays seriously.' },
      {
        id: 'trust',
        name: 'Trust in strangers',
        score: 24,
        low: 'Careful with strangers',
        high: 'Most people can be trusted',
        year: '2022',
        example: 'About one in four trust strangers: well below Germany and Scandinavia, in line with most of Central Europe, though neighbours and family are trusted deeply.',
        note: 'Share of people (24.1%) who say "most people can be trusted" rather than "you need to be very careful" (World Values Survey / European Values Study, 2022). Earlier values were 17% (1998), 18% (2004), 23% (2010) and 22% (2014).',
        source: { name: 'Our World in Data, Trust in others (Integrated Values Surveys)', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' },
      },
    ],
    traits: [
      { title: 'Hospitality as a duty', text: 'A guest is expected to be fed more than they can eat, and at Christmas Eve (Wigilia) an extra place is set for an unexpected stranger.' },
      { title: 'Faith and the Church', text: 'Church attendance is among the highest in Europe, though falling fast among the young; Pope John Paul II, a Pole, is a national hero and Poland still marks every Corpus Christi with processions.' },
      { title: 'Name days and “sto lat”', text: 'Name days (imieniny) are celebrated as much as birthdays, and “Sto lat” (“a hundred years”) is sung at every party.' },
      { title: 'Improvisation', text: 'The Polish word “kombinować” means to find a way round a problem; decades of shortages and partitions made flexibility a national skill.' },
      { title: 'Historical memory', text: 'Insurrections, partitions, the Second World War and Solidarity are living memory: 1 August (Warsaw Uprising) and 11 November are marked with sirens, flags and marches.' },
      { title: 'Mushrooms and the countryside', text: 'Mushroom picking in autumn, allotment gardens, and trips to the lakes and mountains are national pastimes, and many city dwellers still have family farms.' },
    ],
  },
};
