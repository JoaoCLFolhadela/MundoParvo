import type { Culture } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish photos: Wikimedia Commons, credited in each dish's tooltip
import buendnerfleisch from './dishes/buendnerfleisch.jpg';
import fondue from './dishes/fondue.jpg';
import laeckerli from './dishes/laeckerli.jpg';

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'German, French, Italian, Romansh',
        note: 'All four are national languages; the first three are official for the federal government and Romansh for dealings with Romansh speakers. Mother tongues: Swiss German 62.1%, French 22.8%, Italian 8.0%, Romansh 0.5% (2019); English 5.7% and Portuguese 3.5% are also spoken at home.',
        confidence: 'estimate',
        source: { name: 'CIA World Factbook (final edition, Jan 2026)', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/sz.json' },
      },
      { label: 'National day', value: '1 August, Swiss National Day', note: 'Marks the Federal Charter of 1291; celebrated with bonfires and fireworks. Official holiday since 1994.', confidence: 'official' },
      {
        label: 'UNESCO World Heritage sites',
        value: '13',
        year: '2021',
        confidence: 'official',
        note: 'Nine cultural, four natural. Latest list checked; none added since the 2021 beech forests.',
        source: { name: 'Wikipedia: List of World Heritage Sites in Switzerland', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Switzerland' },
      },
    ],
  },
  heritage,
  dress,
  gastronomy: {
    about: 'Cheese and potatoes: fondue, raclette and rösti, with veal in cream sauce, and the world\'s best-known chocolate.',
    ranking: {
      rank: 61,
      of: 100,
      score: 4.0,
      edition: '2026/27',
      source: { name: 'TasteAtlas, 100 Best Cuisines in the World', url: 'https://www.tasteatlas.com/best/cuisines' },
    },
    dishes: [
      { course: 'starter', name: 'Bündnerfleisch', detail: 'Air-dried beef from Graubünden, cured in salt and spices for weeks in the dry mountain air and sliced paper-thin', image: buendnerfleisch, imageCredit: 'A. Savin, Free Art Licence' },
      { course: 'main', name: 'Fondue', detail: 'Melted Gruyère and Vacherin (or other alpine cheese) with white wine and kirsch, eaten from a shared pot with bread. A national dish, promoted by the cheese union in the 1930s', image: fondue, imageCredit: 'Juliano Mendes, CC BY 2.0' },
      { course: 'dessert', name: 'Basler Läckerli', detail: 'Spiced honey and almond biscuits from Basel, glazed in sugar, made since the 14th century', image: laeckerli, imageCredit: 'Manuel Schneider, CC BY-SA 3.0' },
    ],
    drinks: [
      { name: 'Rivella', kind: 'Soft drink', detail: 'Soda made from milk whey since 1952' },
      { name: 'Kirsch', kind: 'Spirit', detail: 'Cherry eau-de-vie from Zug, also poured into fondue' },
      { name: 'Chasselas', kind: 'Wine', detail: 'Light white from the terraced vineyards of Lavaux' },
    ],
  },
  music: [
    { name: 'Yodelling & alphorn', detail: 'Herders\' calls from the Alps, long wooden horns and wordless song. Yodelling joined the UNESCO intangible heritage list in 2019.' },
    { name: 'Volksmusik & Ländler', detail: 'Folk dance music for accordion (Schwyzerörgeli), clarinet and double bass, played in village halls and at costume festivals.' },
    { name: 'Fête des Vignerons', detail: 'Vevey\'s winegrowers\' festival with music and a cast of thousands, held about every 20 years (last in 2019); UNESCO intangible heritage since 2016.' },
    { name: 'Rock, pop & electronic', detail: 'Krokus, Yello ("Oh Yeah"), the dialect rap of Stress, the Bernese rock of Züri West, and the Montreux Jazz Festival, held since 1967.' },
    { name: 'Eurovision', detail: 'Switzerland won the first contest in 1956 (Lys Assia), again with Céline Dion in 1988 and with Nemo\'s "The Code" in 2024.' },
  ],
  history: [
    { year: '1291', event: 'Federal Charter: Uri, Schwyz and Unterwalden swear an alliance, the legendary start of the Confederation.' },
    { year: '1315', event: 'Victory at Morgarten over the Habsburgs strengthens the Swiss league.' },
    { year: '1353', event: 'With Lucerne, Zürich, Glarus, Zug and Bern the league grows to eight cantons.' },
    { year: '1499', event: 'Swabian War: the Confederation wins de facto independence from the Holy Roman Empire.' },
    { year: '1515', event: 'Defeat at Marignano ends Swiss expansion and leads to neutrality in foreign wars.' },
    { year: '1648', event: 'Peace of Westphalia confirms Swiss independence in international law.' },
    { year: '1798', event: 'French invasion creates the short-lived Helvetic Republic.' },
    { year: '1815', event: 'Congress of Vienna guarantees perpetual neutrality and the borders of 22 cantons.' },
    { year: '1847', event: 'The Sonderbund civil war, short and with about 100 dead, between Catholic and liberal cantons.' },
    { year: '1848', event: 'The federal constitution creates the modern federal state, with Bern as its capital.' },
    { year: '1863', event: 'Henry Dunant founds the Red Cross in Geneva.' },
    { year: '1920', event: 'Geneva becomes the seat of the League of Nations; Switzerland joins on neutral terms.' },
    { year: '1971', event: 'Women gain the vote in federal elections.' },
    { year: '1992', event: 'Voters reject joining the European Economic Area; bilateral treaties with the EU follow (1999, 2004).' },
    { year: '2002', event: 'Switzerland joins the United Nations after a referendum.' },
    { year: '2023', event: 'UBS takes over Credit Suisse in a rescue ordered by the government.' },
  ],
  behaviour: {
    source: { name: 'Hofstede cultural dimensions (The Culture Factor)', url: 'https://www.theculturefactor.com/country-comparison-tool?countries=switzerland' },
    dimensions: [
      { id: 'powerDistance', name: 'Power distance', score: 34, low: 'Flat, equal', high: 'Hierarchical', example: 'Power is shared by design: seven equal ministers, strong cantons, and referendums that let voters overrule parliament.' },
      { id: 'individualism', name: 'Individualism', score: 68, low: 'Group & family first', high: 'Self first', example: 'People value privacy and personal responsibility, but cantons, clubs (Vereine) and the militia army tie them to local groups.' },
      { id: 'achievement', name: 'Achievement drive', score: 70, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Quality, performance and success count for a lot, though flaunting wealth is frowned upon.' },
      { id: 'uncertainty', name: 'Uncertainty avoidance', score: 58, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'Punctual trains, tidy recycling and detailed rules; yet less rigid than neighbouring Germany or Austria in daily life.' },
      { id: 'longTerm', name: 'Long-term orientation', score: 74, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Households save a lot, firms plan for decades (family firms, watchmakers) and pension funds are among the largest per person in the world.' },
      { id: 'indulgence', name: 'Indulgence', score: 66, low: 'Restrained', high: 'Enjoys life freely', example: 'Leisure, hiking and good food matter, within a code of order: quiet hours on Sundays and in apartment blocks.' },
      {
        id: 'trust',
        example: 'Nearly six in ten say most people can be trusted, among the highest levels outside Scandinavia, helped by strong local institutions.',
        name: 'Trust in strangers',
        score: 59,
        low: 'Careful with strangers',
        high: 'Most people can be trusted',
        year: '2022',
        note: 'Share of people (58.5%) who say "most people can be trusted" rather than "you need to be very careful" (World Values Survey / European Values Study, 2017–2022 wave). It was 26.5% in 1993 and 52.2% in 2010.',
        source: { name: 'Our World in Data, Trust in others (Integrated Values Surveys)', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' },
      },
    ],
    traits: [
      { title: 'Punctuality and precision', text: 'Trains, meetings and deliveries are expected to run on time; the national image of watches and chocolate rests on exactness.' },
      { title: 'Consensus and compromise', text: 'Power is shared by all big parties and every law may face a referendum, so politicians seek broad agreement before they act.' },
      { title: 'Order and quiet', text: 'Recycling, quiet hours (Nachtruhe) and house rules in apartment blocks are taken seriously and often enforced by neighbours.' },
      { title: 'Local identity first', text: 'People identify first with their canton and commune, and may carry a "home town" (Heimatort) in their passport; the language divide is joked about as the "Röstigraben".' },
      { title: 'A militia nation', text: 'Men serve in the conscript army and keep their service rifle at home; citizens also run municipal offices in their spare time.' },
      { title: 'Discretion', text: 'Privacy and modesty are prized: money, salaries and success are not discussed openly.' },
    ],
  },
};
