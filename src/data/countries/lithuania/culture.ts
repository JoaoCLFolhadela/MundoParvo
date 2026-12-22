import type { Culture } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish photos: Wikimedia Commons, credited in each dish's tooltip
import saltibarsciai from './dishes/saltibarsciai.jpg';
import cepelinai from './dishes/cepelinai.jpg';
import sakotis from './dishes/sakotis.jpg';
// Drink photos: Wikimedia Commons, credited in each drink
import drinkGira from './drinks/gira.jpg';

const FACTBOOK = { name: 'CIA World Factbook (final edition, Jan 2026): Lithuania', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/lh.json' };

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'Lithuanian',
        note: 'Lithuanian is the only official language and one of the oldest living Indo-European languages. Polish and Russian are each spoken by about 5% of residents.',
        confidence: 'official',
        source: FACTBOOK,
      },
      { label: 'National day', value: '16 February', note: 'Marks the Act of Independence of 1918. Restoration of independence from the USSR on 11 March 1990 is also a public holiday.', confidence: 'official', source: FACTBOOK },
      {
        label: 'UNESCO World Heritage sites',
        value: '5',
        year: '2026',
        note: '4 cultural sites in Lithuania (Vilnius, Kernavė, Struve Arc, Modernist Kaunas) plus the Curonian Spit, a mixed cultural-natural landscape shared with Russia.',
        confidence: 'official',
        source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/lt' },
      },
    ],
  },
  heritage,
  dress,
  gastronomy: {
    about: 'Potatoes reign: cepelinai dumplings, kugelis bake and cold pink beet soup, with rye bread, curd cheese and mushrooms.',
    ranking: {
      hidden: true,
      rank: 33,
      of: 100,
      score: 4.2,
      edition: '2026',
      source: { name: 'TasteAtlas, Lithuanian cuisine page (rank 33 and score 4.20 read from the country page; edition and field size of 100 assumed, not confirmed)', url: 'https://www.tasteatlas.com/lithuania' },
    },
    dishes: [
      { course: 'starter', name: 'Šaltibarščiai', detail: 'Cold pink beetroot soup of kefir or buttermilk, cucumber, dill and spring onion, served with hot boiled potatoes on the side; the national summer dish', image: saltibarsciai, imageCredit: 'Bearas, CC BY-SA 3.0' },
      { course: 'main', name: 'Cepelinai', detail: 'Zeppelin-shaped dumplings of grated and mashed potato stuffed with meat, curd or mushrooms, boiled and served with sour cream and bacon sauce; the best-known Lithuanian dish', image: cepelinai, imageCredit: 'Diliff, CC BY-SA 3.0' },
      { course: 'dessert', name: 'Šakotis', detail: 'A tall, branched egg-and-butter cake baked turning on a spit before an open fire, so that its spikes look like a tree; a fixture at weddings', image: sakotis, imageCredit: 'Sven Teschke, CC BY-SA 3.0 de' },
    ],
    drinks: [
      { name: 'Midus', kind: 'Mead', detail: 'Honey wine, one of the oldest drinks of the Baltic' },
      { name: 'Trauktinė', kind: 'Liqueur', detail: 'Herbal bitters steeped from dozens of plants and roots' },
      { name: 'Gira', kind: 'Soft drink', detail: 'Lithuanian kvass of fermented bread', image: drinkGira, imageCredit: 'Sakateka, CC BY-SA 4.0' },
    ],
  },
  music: [
    { name: 'Sutartinės', detail: 'Polyphonic songs of north-east Lithuania, sung in canon by women in two to four parts; on UNESCO’s intangible heritage list since 2010.' },
    { name: 'Song Festival (Dainų šventė)', detail: 'The mass choral festival first held in 1924 and every four years since; with those of Latvia and Estonia it is on UNESCO’s list (2008).' },
    { name: 'Kanklės and folk', detail: 'The kanklės, a plucked zither, is the national instrument; folklore ensembles also keep the skudučiai pan-flutes and the birbynė reed pipe alive.' },
    { name: 'Classical and Čiurlionis', detail: 'M. K. Čiurlionis (1875–1911) painted and composed in the same visionary style, and his art is the pride of Kaunas. Composer Bronius Kutavičius wrote pagan-themed oratorios.' },
    { name: 'Jazz, rock and pop', detail: 'Vilnius and Kaunas have strong jazz scenes, Lithuania took part in Eurovision from 1994, and singing revolution songs defined 1988–1991.' },
  ],
  history: [
    { year: '1009', event: 'The name Lituae is first recorded in the Annals of Quedlinburg.' },
    { year: '1253', event: 'Mindaugas is crowned king of Lithuania, the only coronation in its history.' },
    { year: '1323', event: 'Grand Duke Gediminas mentions Vilnius as his capital in letters.' },
    { year: '1385', event: 'The Union of Kreva links Lithuania with Poland through the marriage of Jogaila and Jadwiga.' },
    { year: '1410', event: 'Lithuanians and Poles defeat the Teutonic Order at Grunwald (Žalgiris).' },
    { year: '1569', event: 'The Union of Lublin forms the Polish-Lithuanian Commonwealth, then among Europe’s largest states.' },
    { year: '1795', event: 'The third partition of Poland-Lithuania ends the state; most of Lithuania passes to the Russian Empire.' },
    { year: '1863', event: 'An uprising against Russian rule fails; the press ban on printing in Latin letters lasts until 1904.' },
    { year: '1918', event: 'The Council of Lithuania signs the Act of Independence on 16 February.' },
    { year: '1940', event: 'The Soviet Union occupies and annexes Lithuania; Germany takes it in 1941 and over 90% of its Jews are killed in the Holocaust.' },
    { year: '1944–1953', event: 'The Soviets reoccupy Lithuania and put down the forest partisans; tens of thousands are deported to Siberia.' },
    { year: '1989', event: 'On 23 August some two million people form the Baltic Way, a human chain from Vilnius to Tallinn.' },
    { year: '1990', event: 'Lithuania is the first Soviet republic to declare independence, on 11 March.' },
    { year: '1991', event: 'Soviet troops kill 14 people at the Vilnius TV tower on 13 January; the USSR recognises independence in September.' },
    { year: '2004', event: 'Lithuania joins NATO and the European Union.' },
    { year: '2015', event: 'Lithuania adopts the euro on 1 January.' },
    { year: '2025', event: 'Lithuania leaves the Russian-run BRELL power grid and joins the continental European grid in February.' },
  ],
  behaviour: {
    source: { name: 'Hofstede cultural dimensions (The Culture Factor)', url: 'https://www.theculturefactor.com/country-comparison-tool?countries=lithuania' },
    dimensions: [
      { id: 'powerDistance', name: 'Power distance', score: 42, low: 'Flat, equal', high: 'Hierarchical', note: 'Hofstede score for Lithuania, recalled; the comparison page could not be read here.', example: 'Fairly informal at work and a strong belief in equal rights, though trust in the state’s institutions is modest.' },
      { id: 'individualism', name: 'Individualism', score: 60, low: 'Group & family first', high: 'Self first', note: 'Hofstede score for Lithuania, recalled; not re-verified.', example: 'People value self-reliance and private space, with close family ties a strong exception.' },
      { id: 'achievement', name: 'Achievement drive', score: 19, low: 'Consensus, quality of life', high: 'Competition, success', note: 'Hofstede score for Lithuania, recalled; not re-verified.', example: 'One of the lowest in Europe: modesty, consensus and quality of life count for more than standing out.' },
      { id: 'uncertainty', name: 'Uncertainty avoidance', score: 65, low: 'Relaxed with risk', high: 'Needs rules & security', note: 'Hofstede score for Lithuania, recalled; not re-verified.', example: 'A preference for clear rules and plans, and a cautious attitude to change and strangers.' },
      { id: 'longTerm', name: 'Long-term orientation', score: 82, low: 'Tradition, quick results', high: 'Pragmatic, saves', note: 'Hofstede score for Lithuania, recalled; not re-verified.', example: 'Pragmatic and adaptable: a people who survived centuries of foreign rule by bending without breaking.' },
      { id: 'indulgence', name: 'Indulgence', score: 16, low: 'Restrained', high: 'Enjoys life freely', note: 'Hofstede score for Lithuania, recalled; not re-verified.', example: 'Among the most restrained in Europe: reserved in public, with little leisure splurging and a dry, pessimistic humour.' },
      {
        id: 'trust',
        example: 'About one in three trust strangers: the same as Belgium and below the Nordic countries.',
        name: 'Trust in strangers',
        score: 32,
        low: 'Careful with strangers',
        high: 'Most people can be trusted',
        year: '2022',
        note: 'Share of people (31.7%) who say "most people can be trusted" rather than "you need to be very careful" (World Values Survey / European Values Study, 2022). Earlier readings were 30.8% (1993), 21.3% (1998), 23.4% (2004) and 27.8% (2010).',
        source: { name: 'Our World in Data, Trust in others (Integrated Values Surveys)', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' },
      },
    ],
    traits: [
      { title: 'Reserved at first', text: 'Lithuanians tend to be quiet with strangers and slow to smile, but warm and generous once a friendship is made.' },
      { title: 'Nature and mushrooms', text: 'Picking mushrooms and berries in the forest, with forest on a third of the land, is a national pastime, and folk belief holds that trees and groves are sacred.' },
      { title: 'Basketball', text: 'Basketball is the unofficial national religion: Lithuania won EuroBasket in 1937, 1939 and 2003 and took bronze at the Olympics in 1992, 1996 and 2000.' },
      { title: 'Song and memory', text: 'Choirs, folk songs and the Song Festival carried the language through the press ban and Soviet rule, giving the 1988–91 independence movement its name, the Singing Revolution.' },
      { title: 'Midsummer and old pagan roots', text: 'Joninės on 23–24 June has bonfires, wreaths and the search for the fern flower; Lithuania was Europe’s last pagan state, only fully Christianised after 1387.' },
      { title: 'Amber and linen', text: 'Amber from the Baltic coast is the national gem, and linen weaving and wooden roadside shrines remain living crafts.' },
    ],
  },
};
