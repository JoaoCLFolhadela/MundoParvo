import type { Culture, Source } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish photos: Wikimedia Commons, credited in each dish's tooltip
import shopska from './dishes/shopska-salad.jpg';
import gyuvech from './dishes/gyuvech.jpg';
import mekitsa from './dishes/mekitsa.jpg';
// Drink photos: Wikimedia Commons, credited in each drink
import drinkMavrud from './drinks/mavrud.jpg';

const FACTBOOK: Source = {
  name: 'CIA World Factbook (final edition, Jan 2026): Bulgaria',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/bu.json',
};

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'Bulgarian',
        note: 'Official. The 2021 census gives Bulgarian 77.3%, Turkish 7.9% and Romani 3.5%, with 10.4% unspecified. Bulgarian is written in Cyrillic, which spread from the medieval Bulgarian state, and it lacks noun cases but has a definite article stuck on the end of the noun.',
        confidence: 'official',
        source: FACTBOOK,
      },
      { label: 'National day', value: '3 March', note: 'Liberation Day: marks the Treaty of San Stefano in 1878, which ended five centuries of Ottoman rule.', confidence: 'official', source: FACTBOOK },
      {
        label: 'UNESCO World Heritage sites',
        value: '10',
        year: '2026',
        note: '7 cultural and 3 natural: Pirin National Park, Srebarna Nature Reserve and a share of the Ancient and Primeval Beech Forests. Cultural sites include Rila Monastery, Boyana Church, the Madara Rider and Nessebar.',
        confidence: 'official',
        source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/bg' },
      },
    ],
  },
  heritage,
  dress,
  gastronomy: {
    about: 'Built on yoghurt and white brine cheese: shopska salad, grilled kebapche, stuffed peppers and slow clay-pot stews.',
    ranking: {
      rank: 40,
      of: 100,
      score: 4.0,
      edition: '2026/27',
      source: { name: 'TasteAtlas, 100 Best Cuisines in the World (rank guessed from memory, not read from the page)', url: 'https://www.tasteatlas.com/best/cuisines' },
      hidden: true,
    },
    dishes: [
      { course: 'starter', name: 'Shopska salad', detail: 'Chopped tomatoes, cucumbers, onion and roasted peppers under a snow of grated sirene white cheese, dressed with sunflower oil and vinegar; the national salad, said to have been created in the 1950s and named for the Shopi', image: shopska, imageCredit: 'Popo le Chien, CC0' },
      { course: 'main', name: 'Gyuvech', detail: 'Meat and vegetables baked slowly in a clay pot: lamb or pork with peppers, tomatoes, aubergine, beans and herbs, finished with an egg or cheese; a Balkan stew with Ottoman roots', image: gyuvech, imageCredit: 'Seraphim System, CC BY-SA 4.0' },
      { course: 'dessert', name: 'Mekitsa', detail: 'Fried dough puffs eaten warm with jam, honey, white cheese or powdered sugar; a village breakfast that doubles as a sweet', image: mekitsa, imageCredit: 'Biso (Biser Todorov), CC BY-SA 3.0' },
    ],
    drinks: [
      { name: 'Rakia', kind: 'Spirit', detail: 'Grape or plum brandy, drunk slowly with salad at the start of a meal' },
      { name: 'Ayran', kind: 'Soft drink', detail: 'Cold salted yoghurt drink, the partner of banitsa at breakfast' },
      { name: 'Mavrud', kind: 'Wine', detail: 'Dark, tannic red from an old grape of the Thracian plain', image: drinkMavrud, imageCredit: 'Petar Milošević, CC BY-SA 3.0' },
    ],
  },
  music: [
    { name: 'Folk polyphony', detail: 'Village women’s choirs sing tight, dissonant harmonies in open-throated voice; Le Mystère des Voix Bulgares brought it to the world and won a Grammy in 1990.' },
    { name: 'Asymmetric dances', detail: 'The horo line dance and the kopanitsa use 11/16, 7/8 and other uneven metres that sound off-beat to outsiders but are natural to Bulgarian dancers.' },
    { name: 'Folk instruments', detail: 'The gaida bagpipe, kaval flute, gadulka fiddle and tupan drum carry the sound of the Rhodope and Thrace; the Koprivshtitsa festival gathers them every five years.' },
    { name: 'Chalga & pop-folk', detail: 'A glossy pop-folk style mixing Balkan, Turkish and Roma rhythms; singers such as Preslava and Azis fill clubs and TV, to the disapproval of purists.' },
    { name: 'Opera & classical', detail: 'Bulgarian basses such as Boris Christoff and Nicolai Ghiaurov (born in Bulgaria) led world opera; Sofia Opera keeps the line alive.' },
  ],
  history: [
    { year: '4600 BC', event: 'Craftsmen of the Varna culture bury the dead with gold; the Varna Necropolis holds the oldest worked gold known.' },
    { year: '5th–1st c. BC', event: 'The Thracians, famed horsemen and goldsmiths, build tombs and kingdoms; Rome conquers Thrace and makes it the province of Moesia and Thrace by AD 46.' },
    { year: '681', event: 'Khan Asparuh’s Bulgars, allied with Slavic tribes, found the First Bulgarian Empire south of the Danube, recognised by Byzantium.' },
    { year: '864', event: 'Tsar Boris I converts to Christianity; his realm becomes a centre of Slavic letters.' },
    { year: '893–927', event: 'Under Simeon I the First Empire reaches its greatest extent and Cyrillic literature flourishes at Preslav.' },
    { year: '1018', event: 'Byzantium under Basil II conquers Bulgaria after four decades of war.' },
    { year: '1185', event: 'The brothers Asen and Peter revolt and found the Second Bulgarian Empire, with Tarnovo as capital.' },
    { year: '1396', event: 'The Ottomans take Tarnovo and Vidin; Bulgaria remains under Ottoman rule for almost five centuries.' },
    { year: '1876', event: 'The April Uprising is crushed; reports of massacres turn European opinion against the Ottoman Empire.' },
    { year: '1878', event: 'After the Russo-Turkish War the Treaty of San Stefano creates a large Bulgarian state; the Congress of Berlin cuts it back and Bulgaria becomes an autonomous principality.' },
    { year: '1908', event: 'Prince Ferdinand declares full independence and takes the title of Tsar.' },
    { year: '1944–1946', event: 'The Soviet Army enters in September 1944; the monarchy is abolished by referendum in 1946 and Bulgaria becomes a communist People’s Republic.' },
    { year: '1989', event: 'Todor Zhivkov, ruler since 1954, is ousted on 10 November; one-party rule ends and a new constitution follows in 1991.' },
    { year: '2004', event: 'Bulgaria joins NATO.' },
    { year: '2007', event: 'Bulgaria joins the European Union on 1 January.' },
    { year: '2025', event: 'Land border checks with Schengen states end on 1 January, completing Bulgaria’s Schengen entry.' },
    { year: '2026', event: 'Bulgaria adopts the euro on 1 January and holds a parliamentary election on 19 April that gives Rumen Radev’s Progressive Bulgaria a majority.' },
  ],
  behaviour: {
    source: { name: 'Hofstede cultural dimensions (The Culture Factor)', url: 'https://www.theculturefactor.com/country-comparison-tool?countries=bulgaria' },
    dimensions: [
      { id: 'powerDistance', name: 'Power distance', score: 70, low: 'Flat, equal', high: 'Hierarchical', example: 'People expect those in charge to decide and often distrust institutions; informal networks matter more than formal channels.' },
      { id: 'individualism', name: 'Individualism', score: 50, low: 'Group & family first', high: 'Self first', example: 'Family and close friends come first, yet people also pursue personal careers and choices, especially in the cities.' },
      { id: 'achievement', name: 'Achievement drive', score: 40, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Work is less central than in many countries; people value modesty, good company and time with relatives.' },
      { id: 'uncertainty', name: 'Uncertainty avoidance', score: 85, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'A strong need for rules and security, with distrust of unpredictability, yet much improvisation in daily life when rules fail.' },
      { id: 'longTerm', name: 'Long-term orientation', score: 51, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Neither strongly traditional nor strongly future-minded: people respect customs but adapt when pushed.' },
      { id: 'indulgence', name: 'Indulgence', score: 16, low: 'Restrained', high: 'Enjoys life freely', example: 'A restrained, pessimistic streak: people often downplay good news and keep leisure for family and festivals.' },
      {
        id: 'trust',
        example: 'About one in six trust strangers: among the lowest in Europe.',
        name: 'Trust in strangers',
        score: 17,
        low: 'Careful with strangers',
        high: 'Most people can be trusted',
        year: '2022',
        note: 'Share of people (17.1%) who say "most people can be trusted" rather than "you need to be very careful" (World Values Survey / European Values Study, 2022).',
        source: { name: 'Our World in Data, Trust in others (Integrated Values Surveys)', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' },
      },
    ],
    traits: [
      { title: 'Nodding means no', text: 'Bulgarians shake the head for yes (da) and nod for no (ne), the reverse of most of the world; visitors misread it constantly.' },
      { title: 'Martenitsa', text: 'On 1 March people give each other red-and-white woollen tassels, the martenitsa, wear them until they see a stork or a blossoming tree, then tie them to a branch. It is on UNESCO’s intangible heritage list.' },
      { title: 'Rose oil and yogurt', text: 'The Rose Valley around Kazanlak supplies a large share of the world’s rose oil, and the lactic bacterium Lactobacillus bulgaricus, named after the country, is the culture for yogurt.' },
      { title: 'Hospitality and the table', text: 'Guests are fed generously: a round of salads, grilled meat, rakia (fruit brandy) and toasts of na zdrave. Meals are long and shared.' },
      { title: 'Village festivals', text: 'Kukeri in winter, nestinari fire-dancing in June and lazarki in spring keep pre-Christian ritual alive within Orthodox feast days.' },
      { title: 'Saints and the Church', text: 'Name days matter more than birthdays for many families, and the Orthodox calendar still shapes fasts and holidays; Cyrillic Day on 24 May honours the Slavic alphabet and its creators.' },
    ],
  },
};
