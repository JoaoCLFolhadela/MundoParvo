import type { Culture } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish photos: Wikimedia Commons, credited in each dish's tooltip
import placinta from './dishes/placinta.jpg';
import sarmale from './dishes/sarmale.jpg';
import cozonac from './dishes/cozonac.jpg';

const FACTBOOK = { name: 'CIA World Factbook (final edition, Jan 2026): Moldova', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/md.json' };
const CENSUS = { name: 'National Bureau of Statistics (Moldova): 2024 census, final results (via MoldPres)', url: 'https://www.moldpres.md/eng/society/final-findings-of-2024-census-in-moldova-national-statistics-bureau-presents-data-on-ethnic-cultural-ristics-of-the-population' };

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'Romanian (Moldovan), Russian',
        note: 'The state language is Romanian, which the Constitution called "Moldovan" until a 2023 law and a 2013 court ruling settled the name. In the 2024 census 48.1% named Moldovan as their mother tongue, 31.8% Romanian, 11.6% Russian, 3.6% Gagauz, 3.0% Ukrainian and 1.2% Bulgarian. Russian is the common language between ethnic groups and is widely spoken in Chișinău, Bălți and the Transnistrian region; Gagauz is official in Gagauzia.',
        confidence: 'official',
        source: CENSUS,
      },
      { label: 'National day', value: '27 August', note: 'Independence Day: marks the declaration of independence from the Soviet Union in 1991. Language Day is on 31 August, the date in 1989 when Romanian was made the state language in the Latin script.', confidence: 'official', source: FACTBOOK },
      {
        label: 'UNESCO World Heritage sites',
        value: '1',
        year: '2026',
        note: 'The Struve Geodetic Arc (2005), a chain of triangulation points from Norway to the Black Sea, shared with nine other countries; Moldova has one point, near Rudi. Old Orhei is on the tentative list.',
        confidence: 'official',
        source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/md' },
      },
    ],
  },
  heritage,
  dress,
  gastronomy: {
    about: 'Peasant food of corn and dairy: mămăligă polenta with cheese and sour cream, stuffed cabbage, and plenty of wine.',
    ranking: {
      hidden: true,
      rank: 90,
      of: 100,
      score: 3.6,
      edition: '2026/27',
      source: { name: 'TasteAtlas, 100 Best Cuisines in the World (placeholder: Moldova’s rank, field size and score were not read from TasteAtlas, which could not be opened)', url: 'https://www.tasteatlas.com/best/cuisines' },
    },
    dishes: [
      { course: 'starter', name: 'Plăcinte', detail: 'Thin folded pastry baked or pan-fried and filled with white cheese, potato, cabbage or pumpkin; sold at roadside stalls and bakeries across the country and eaten at any time of day', image: placinta, imageCredit: 'Public domain, via Wikimedia Commons' },
      { course: 'main', name: 'Sarmale with mămăligă', detail: 'Cabbage or vine leaves rolled around minced pork and rice, simmered in tomato and served with polenta (mămăligă), sour cream and chilli; the dish of weddings, Christmas and Easter', image: sarmale, imageCredit: 'Themightyquill, CC BY-SA 2.5' },
      { course: 'dessert', name: 'Cozonac', detail: 'Rich sweet yeast bread swirled with ground walnuts, cocoa and raisins, baked for Easter and Christmas and sliced thick with coffee or wine', image: cozonac, imageCredit: 'Vvssmmaann, CC BY-SA 4.0' },
    ],
    drinks: [
      { name: 'Fetească Neagră', kind: 'Wine', detail: 'Local red grape; Moldova has one of the highest shares of vineyards' },
      { name: 'Divin', kind: 'Spirit', detail: 'Moldovan brandy aged in oak' },
      { name: 'Cricova sparkling', kind: 'Wine', detail: 'Sparkling wine aged in 120 km of underground tunnels' },
    ],
  },
  music: [
    { name: 'Doina', detail: 'A free-rhythm, improvised lament sung or played on violin and nai, shared with Romania; the oldest layer of folk music.' },
    { name: 'Lăutari', detail: 'Professional village bands of violin, accordion, cimbalom (țambal) and double bass, hired for weddings, who play fast hora and sârba dances.' },
    { name: 'Nai and cobza', detail: 'The nai (panpipes) and cobza (lute) are national symbols; the panpipe virtuoso Gheorghe Zamfir and Moldovan ensembles brought them abroad.' },
    { name: 'Folk-rock and Eurovision', detail: 'Zdob și Zdub, a band mixing punk with folk, represented Moldova at Eurovision in 2005 and 2022, finishing 6th and 7th.' },
    { name: 'Pop', detail: 'O-Zone’s "Dragostea din tei" (2003), written in Chișinău, was a worldwide hit and one of the best-known Moldovan songs.' },
  ],
  history: [
    { year: '1359', event: 'Voivode Bogdan I breaks away from Hungarian control and founds the Principality of Moldavia between the Carpathians and the Dniester.' },
    { year: '1457–1504', event: 'Stephen the Great rules, wins most of his wars against the Ottomans and builds dozens of monasteries; he is Moldova’s national hero.' },
    { year: '1538', event: 'The Principality accepts Ottoman overlordship; its southern strip around Bender (Tighina) falls under direct Ottoman control.' },
    { year: '1812', event: 'By the Treaty of Bucharest the Ottomans cede the land between the Prut and the Dniester, renamed Bessarabia, to the Russian Empire.' },
    { year: '1918', event: 'After the Russian Revolution, the Bessarabian assembly votes on 27 March to unite with Romania.' },
    { year: '1924', event: 'The Soviet Union creates the Moldavian Autonomous Republic on the left bank of the Dniester, in today’s Transnistria.' },
    { year: '1940', event: 'Under the Molotov–Ribbentrop pact the Soviet Union annexes Bessarabia and creates the Moldavian Soviet Socialist Republic.' },
    { year: '1949', event: 'Mass deportations to Siberia send thousands of Moldovans, part of Stalin’s drive to collectivise farming.' },
    { year: '1989', event: 'The Supreme Soviet makes Moldovan, written in Latin letters, the state language on 31 August.' },
    { year: '1991', event: 'Moldova declares independence on 27 August; the Transnistrian region declares its own republic a year earlier.' },
    { year: '1992', event: 'A short war between Moldova and Transnistrian forces, backed by Russia’s 14th Army, ends with a ceasefire on 21 July; Russian troops stay.' },
    { year: '1994', event: 'A new Constitution declares Moldova neutral and gives Gagauzia, in the south, a special autonomous status.' },
    { year: '2001', event: 'The Communist Party wins an absolute majority, the first Communist return to power in the former Soviet space.' },
    { year: '2009', event: 'Protests against alleged election fraud in April turn violent in Chișinău; a pro-European coalition takes over.' },
    { year: '2014', event: 'Moldova signs an Association Agreement with the EU; a bank fraud of about a billion dollars is revealed.' },
    { year: '2022', event: 'Russia invades Ukraine; Moldova takes in refugees and, on 23 June, wins EU candidate status alongside Ukraine.' },
    { year: '2024', event: 'A referendum on EU membership passes with 50.5% on 20 October, and Maia Sandu wins re-election in November.' },
    { year: '2026', event: 'Accession talks with the EU open in June; Vasile Tofan becomes Prime Minister on 22 July.' },
  ],
  behaviour: {
    source: { name: 'Hofstede cultural dimensions (The Culture Factor): Moldova not scored; estimated from Romania and Ukraine', url: 'https://www.theculturefactor.com/country-comparison-tool?countries=romania%2Cukraine' },
    dimensions: [
      { id: 'powerDistance', name: 'Power distance', score: 91, low: 'Flat, equal', high: 'Hierarchical', year: 'estimate', note: 'Hofstede has no Moldova score. Estimate: average of Romania (90) and Ukraine (92).', example: 'Authority is expected to decide: ministers, directors and mayors are addressed by title, and ordinary people rarely contest an official.' },
      { id: 'individualism', name: 'Individualism', score: 28, low: 'Group & family first', high: 'Self first', year: 'estimate', note: 'Estimate: average of Romania (30) and Ukraine (25).', example: 'Family and godparents come first: a quarter of income arrives from relatives abroad, and grandparents often raise the children left behind.' },
      { id: 'achievement', name: 'Achievement drive', score: 35, low: 'Consensus, quality of life', high: 'Competition, success', year: 'estimate', note: 'Estimate: average of Romania (42) and Ukraine (27).', example: 'Hospitality and long meals matter more than speed: a guest is fed and given wine before anything is discussed.' },
      { id: 'uncertainty', name: 'Uncertainty avoidance', score: 93, low: 'Relaxed with risk', high: 'Needs rules & security', year: 'estimate', note: 'Estimate: average of Romania (90) and Ukraine (95).', example: 'People distrust institutions and lean on informal networks, savings in cash and stable state jobs.' },
      { id: 'longTerm', name: 'Long-term orientation', score: 54, low: 'Tradition, quick results', high: 'Pragmatic, saves', year: 'estimate', note: 'Estimate: average of Romania (52) and Ukraine (55).', example: 'Emigrants build large houses at home over many years of work abroad, a long-term bet on returning.' },
      { id: 'indulgence', name: 'Indulgence', score: 19, low: 'Restrained', high: 'Enjoys life freely', year: 'estimate', note: 'Estimate: average of Romania (20) and Ukraine (18).', example: 'Pessimistic and restrained in daily life, yet generous and festive at weddings and on wine days.' },
      {
        id: 'trust',
        example: 'About one in seven trusts strangers: close to Romania and Ukraine, and well below Western Europe.',
        name: 'Trust in strangers',
        score: 14,
        low: 'Careful with strangers',
        high: 'Most people can be trusted',
        year: '2010',
        note: 'Share of people (14.1%) who say "most people can be trusted" rather than "you need to be very careful" (World Values Survey, 2010). Earlier values were 21.8% (1998) and 14.1% (2004); no later survey was found.',
        source: { name: 'Our World in Data, Trust in others (Integrated Values Surveys)', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' },
      },
    ],
    traits: [
      { title: 'Hospitality and wine', text: 'Almost every rural family makes its own wine, and guests are always offered a glass; National Wine Day in early October fills Chișinău.' },
      { title: 'Mărțișor in March', text: 'On 1 March people give each other a small red-and-white string tied with a charm, to bring luck in spring; it is shared with Romania and Bulgaria.' },
      { title: 'Orthodox calendar', text: 'More than nine in ten are Orthodox: Easter, with painted eggs and cozonac, and Christmas are the main feasts, and the Monday after Easter is a day to visit the cemetery.' },
      { title: 'Life abroad', text: 'Nearly everyone has a relative working abroad, in Italy, Romania, Russia or Germany; the remittances and the long distance shape family life.' },
      { title: 'Two languages, many identities', text: 'People mix Romanian and Russian in the same sentence; the question of being Moldovan or Romanian, and of looking west or east, divides families as much as parties.' },
      { title: 'Hora and the village fair', text: 'The hora circle dance, fairs at the monasteries and the wine festivals keep rural traditions alive, even as villages empty.' },
    ],
  },
};
