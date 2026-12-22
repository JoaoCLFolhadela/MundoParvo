import type { Culture } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish photos: Wikimedia Commons, credited in each dish's tooltip
import smorrebrod from './dishes/smorrebrod.jpg';
import stegtFlaesk from './dishes/stegt-flaesk.jpg';
import aebleskiver from './dishes/aebleskiver.jpg';
// Drink photos: Wikimedia Commons, credited in each drink
import drinkGlogg from './drinks/glogg.jpg';

const FACTBOOK: { name: string; url: string } = { name: 'CIA World Factbook (final edition, Jan 2026): Denmark', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/da.json' };

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'Danish',
        note: 'Danish is the official language. Faroese and Greenlandic (Kalaallisut) are official in their territories, and German is a recognised minority language in South Jutland. English is widely spoken as a second language.',
        confidence: 'official',
        source: FACTBOOK,
      },
      { label: 'National day', value: '5 June', note: 'Constitution Day, marking the first constitution of 1849 that ended absolute monarchy. Many shops close in the afternoon.', confidence: 'official', source: FACTBOOK },
      {
        label: 'UNESCO World Heritage sites',
        value: '13',
        year: '2026',
        note: '8 cultural and 5 natural for the Kingdom: 10 in Denmark proper and 3 in Greenland. The newest are Møns Klint (2025) and the fish fossils of the western Limfjord (2026).',
        confidence: 'official',
        source: { name: 'Wikipedia: List of World Heritage Sites in Denmark', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Denmark' },
      },
    ],
  },
  heritage,
  dress,
  gastronomy: {
    about: 'Open rye sandwiches (smørrebrød), pork, pickled herring and pastries, and lately the New Nordic kitchen of foraging and fermentation.',
    ranking: {
      rank: 50,
      of: 100,
      score: 4.07,
      edition: '2026/27',
      source: { name: 'TasteAtlas, 100 Best Cuisines in the World', url: 'https://www.tasteatlas.com/tag/top100?orderby=rating' },
    },
    dishes: [
      { course: 'starter', name: 'Smørrebrød', detail: 'Open rye-bread sandwiches with toppings such as pickled herring, liver pâté, roast beef with remoulade or fried plaice; a lunch tradition eaten with a snaps', image: smorrebrod, imageCredit: 'Nillerdk, CC BY-SA 3.0' },
      { course: 'main', name: 'Stegt flæsk med persillesovs', detail: 'Crisp fried pork belly with boiled potatoes and creamy parsley sauce, voted Denmark’s national dish in 2014', image: stegtFlaesk, imageCredit: 'ChildofMidnight (en.wikipedia), CC BY 2.0' },
      { course: 'dessert', name: 'Æbleskiver', detail: 'Round, fluffy pancake balls cooked in a special pan and dusted with sugar, served with jam; eaten at Christmas', image: aebleskiver, imageCredit: 'Christian Ursilva, CC BY-SA 4.0' },
    ],
    drinks: [
      { name: 'Akvavit', kind: 'Spirit', detail: 'Caraway spirit taken as an ice-cold snaps with herring and a skål' },
      { name: 'Gløgg', kind: 'Hot drink', detail: 'Mulled wine with raisins and almonds, the drink of December', image: drinkGlogg, imageCredit: 'Tiia Monto, CC BY-SA 4.0' },
      { name: 'Carlsberg', kind: 'Beer', detail: 'Copenhagen lager; its lab first isolated pure lager yeast in 1883' },
    ],
  },
  music: [
    { name: 'Classical', detail: 'Carl Nielsen, Denmark’s best-known composer, wrote six symphonies and many songs sung in schools; the Royal Danish Orchestra has played since 1448.' },
    { name: 'Jazz', detail: 'Copenhagen’s Café Montmartre drew American jazz exiles such as Ben Webster and Dexter Gordon in the 1960s, and the Copenhagen Jazz Festival is held every July.' },
    { name: 'Rock & pop', detail: 'Metallica’s Lars Ulrich is Danish; Aqua, Lukas Graham, MØ and Volbeat have sold across the world.' },
    { name: 'Electronic', detail: 'Trentemøller and other Danish producers helped shape Nordic electronic music, and Copenhagen’s clubs and the Distortion street festival keep the scene alive.' },
    { name: 'Folk & festivals', detail: 'The Roskilde Festival, started in 1971 and run by a charity, is one of Europe’s largest music festivals, with over 100,000 people each summer.' },
  ],
  history: [
    { year: 'c. 965', event: 'Harald Bluetooth unites Denmark and converts it to Christianity, recorded on the Jelling stones.' },
    { year: '793–1066', event: 'The Viking Age: Danish raiders and settlers reach England, where Cnut the Great rules a North Sea empire in 1016–1035.' },
    { year: '1397', event: 'The Kalmar Union joins Denmark, Norway and Sweden under one monarch.' },
    { year: '1523', event: 'Sweden leaves the Kalmar Union under Gustav Vasa; Denmark and Norway remain united until 1814.' },
    { year: '1536', event: 'Christian III introduces the Lutheran Reformation; the state church remains today.' },
    { year: '1660', event: 'Absolute monarchy is introduced under Frederick III, lasting nearly 190 years.' },
    { year: '1801', event: 'The British fleet destroys much of the Danish navy at the Battle of Copenhagen; a second attack in 1807 takes the rest.' },
    { year: '1814', event: 'By the Treaty of Kiel Denmark loses Norway to Sweden; it keeps Iceland, Greenland and the Faroes.' },
    { year: '1849', event: 'A new Constitution makes Denmark a constitutional monarchy, signed on 5 June.' },
    { year: '1864', event: 'Prussia and Austria defeat Denmark; it loses Schleswig, Holstein and Lauenburg, a third of its territory.' },
    { year: '1915', event: 'Women gain the vote with a new Constitution.' },
    { year: '1920', event: 'North Schleswig returns to Denmark after a plebiscite.' },
    { year: '1940–1945', event: 'Germany occupies Denmark; in October 1943 most Danish Jews are smuggled to Sweden in a rescue organised by civilians.' },
    { year: '1949', event: 'Denmark is a founding member of NATO.' },
    { year: '1973', event: 'Denmark joins the European Economic Community, now the EU, with Britain and Ireland.' },
    { year: '1989', event: 'Denmark is the first country to give legal recognition to same-sex couples (registered partnership).' },
    { year: '2000', event: 'The Øresund Bridge opens, joining Copenhagen to Malmö in Sweden; Danes vote against adopting the euro.' },
    { year: '2024', event: 'Margrethe II abdicates after 52 years and her son Frederik X becomes king.' },
  ],
  behaviour: {
    source: { name: 'Hofstede cultural dimensions (The Culture Factor)', url: 'https://www.theculturefactor.com/country-comparison-tool?countries=denmark' },
    dimensions: [
      { id: 'powerDistance', name: 'Power distance', score: 18, low: 'Flat, equal', high: 'Hierarchical', example: 'Bosses are addressed by first name, ministers cycle to work and everyone is expected to be heard in a meeting.' },
      { id: 'individualism', name: 'Individualism', score: 74, low: 'Group & family first', high: 'Self first', example: 'People value independence and privacy, yet join clubs (foreninger) in huge numbers and trust the welfare state to catch them.' },
      { id: 'achievement', name: 'Achievement drive', score: 16, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Among the lowest scores in the world: modest, equal and focused on work-life balance, with the Law of Jante telling you not to think you are special.' },
      { id: 'uncertainty', name: 'Uncertainty avoidance', score: 23, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'Relaxed about change and risk: few written rules are needed, because trust fills the gaps, and people accept new ideas easily.' },
      { id: 'longTerm', name: 'Long-term orientation', score: 35, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Respect for tradition, such as Christmas and national symbols, with a short-term, results-focused mindset in business.' },
      { id: 'indulgence', name: 'Indulgence', score: 70, low: 'Restrained', high: 'Enjoys life freely', example: 'Hygge, candles, cake and friends: a deliberate cult of coziness, and a relaxed attitude to alcohol and leisure.' },
      {
        id: 'trust',
        example: 'About three in four trust strangers, among the highest in the world.',
        name: 'Trust in strangers',
        score: 74,
        low: 'Careful with strangers',
        high: 'Most people can be trusted',
        year: '2022',
        note: 'Share of people (73.9%) who say "most people can be trusted" rather than "you need to be very careful" (World Values Survey, 2022). Earlier readings were 55.5% (1993), 64.1% (2004) and 74.9% (2010).',
        source: { name: 'Our World in Data, Trust in others (Integrated Values Surveys)', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' },
      },
    ],
    traits: [
      { title: 'Hygge', text: 'The Danish art of cozy togetherness: candles, warm drinks, blankets and friends, especially in the dark winter months.' },
      { title: 'Trust and equality', text: 'High trust in strangers, institutions and each other; the Law of Jante, a Danish-Norwegian code of modesty, tells you not to think you are better than others.' },
      { title: 'Cycling', text: 'Bikes are everywhere: Copenhagen has more bicycles than cars and about half of commuters pedal to work or school all year.' },
      { title: 'Welfare and taxes', text: 'High taxes pay for free health care and schooling and generous benefits, and most Danes accept the deal as fair.' },
      { title: 'Design and toys', text: 'Danish design, Lego and furniture by Arne Jacobsen and Hans Wegner made simple, practical forms famous worldwide.' },
      { title: 'Flags and birthdays', text: 'The Dannebrog, believed to be the oldest national flag in continuous use, flies on birthdays and at Christmas, and is on birthday cakes and trees.' },
    ],
  },
};
