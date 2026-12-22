import type { Culture } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish photos: Wikimedia Commons, credited in each dish's tooltip
import borscht from './dishes/borscht.jpg';
import varenyky from './dishes/varenyky.jpg';
import kyivCake from './dishes/kyiv-cake.jpg';
// Drink photos: Wikimedia Commons, credited in each drink
import drinkNalyvka from './drinks/nalyvka.jpg';

const FACTBOOK = { name: 'CIA World Factbook (final edition, Jan 2026): Ukraine', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/up.json' };

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'Ukrainian',
        note: 'Ukrainian is the only state language (Constitution, 1996). Russian was spoken at home by about 30% in the 2001 census and is still widely used, especially in the east and south, though many have switched to Ukrainian since 2022. Crimean Tatar, Hungarian, Romanian, Polish and Bulgarian are minority languages protected by law.',
        confidence: 'official',
        source: FACTBOOK,
      },
      { label: 'National day', value: '24 August', note: 'Independence Day, marking the 1991 declaration of independence. Unity Day (22 January) marks the 1918 declaration and the 1919 unification of eastern and western Ukraine.', confidence: 'official', source: FACTBOOK },
      {
        label: 'UNESCO World Heritage sites',
        value: '8',
        year: '2026',
        note: '7 cultural and 1 natural (a share of the Carpathian beech forests), several shared with other countries. Kyiv’s Saint Sophia and Lavra, Lviv and Odesa are on the List of World Heritage in Danger because of the war, and UNESCO added the Crimean site Tauric Chersonese to the danger list in July 2026.',
        confidence: 'official',
        source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/ua' },
      },
    ],
  },
  heritage,
  dress,
  gastronomy: {
    about: 'Borscht with pampushky, varenyky dumplings, salo, holubtsi cabbage rolls and black bread; Ukrainian borscht is UNESCO heritage.',
    ranking: {
      hidden: true,
      rank: 49,
      of: 100,
      score: 4.1,
      edition: '2026/27',
      source: { name: 'TasteAtlas, rank not read from the page (guess)', url: 'https://www.tasteatlas.com/ukraine' },
    },
    dishes: [
      { course: 'starter', name: 'Borscht', detail: 'Beetroot soup with cabbage, potato, carrot and often beef or pork, served hot with sour cream and garlic pampushky buns. Ukrainian borscht cooking was added to UNESCO’s list of heritage in need of urgent safeguarding in 2022', image: borscht, imageCredit: 'Juerg Vollmer, CC BY-SA 2.0' },
      { course: 'main', name: 'Varenyky', detail: 'Boiled dumplings stuffed with potato, cheese, cabbage, mushrooms or sour cherries, served with sour cream or fried onions. A staple of Ukrainian home cooking and Sunday dinners', image: varenyky, imageCredit: 'Loyna, CC BY-SA 3.0' },
      { course: 'dessert', name: 'Kyiv cake', detail: 'A layered cake of airy hazelnut meringue and buttercream, created in Kyiv in 1956 at the Karl Marx confectionery factory, now a Roshen product and a classic gift', image: kyivCake, imageCredit: 'Mrnotwo, public domain' },
    ],
    drinks: [
      { name: 'Horilka', kind: 'Spirit', detail: 'Ukrainian vodka, often with honey and pepper (z pertsem)' },
      { name: 'Uzvar', kind: 'Soft drink', detail: 'Smoked dried-fruit drink served at Christmas Eve supper' },
      { name: 'Nalyvka', kind: 'Liqueur', detail: 'Sweet home-made fruit liqueur of cherry or plum', image: drinkNalyvka, imageCredit: 'Unknown author, CC BY-SA 3.0' },
    ],
  },
  music: [
    { name: 'Kobzars & bandura', detail: 'Blind minstrels (kobzars) sang epic dumy songs to the bandura, a plucked lute-zither, and the tradition survives in the Kyiv Bandurist Capella. The kobza and bandura are national symbols.' },
    { name: 'Carols & choral song', detail: 'Mykola Leontovych’s "Shchedryk" (1916) became the world’s "Carol of the Bells"; Ukraine has a deep church-choir tradition from Bortniansky to Skoryk.' },
    { name: 'Hutsul & Carpathian folk', detail: 'The trembita, a 3 m alpenhorn, the sopilka flute and fast kolomyika dances from the Hutsul highlands.' },
    { name: 'Eurovision and pop', detail: 'Ruslana won Eurovision in 2004, Jamala in 2016 and Kalush Orchestra in 2022 with a hip-hop and folk song; Okean Elzy leads the rock scene.' },
    { name: 'Ethno-electronic', detail: 'Go_A, ONUKA, DakhaBrakha and Ukrainian folk-electronic groups blend village singing with modern beats and tour worldwide.' },
  ],
  history: [
    { year: '5400–2700 BC', event: 'The Trypillia culture builds some of the largest settlements in prehistoric Europe on Ukrainian soil.' },
    { year: '882', event: 'Oleg of Novgorod takes Kyiv and makes it the capital of Kyivan Rus.' },
    { year: '988', event: 'Prince Volodymyr the Great adopts Christianity and baptises Kyiv.' },
    { year: '1037', event: 'Yaroslav the Wise founds Saint Sophia Cathedral in Kyiv at the height of Rus.' },
    { year: '1240', event: 'Mongol armies under Batu Khan sack Kyiv; the Rus lands split between neighbours.' },
    { year: '1569', event: 'The Union of Lublin puts most Ukrainian lands under the Polish–Lithuanian Commonwealth.' },
    { year: '1648', event: 'Bohdan Khmelnytsky leads a Cossack uprising and founds the Cossack Hetmanate.' },
    { year: '1654', event: 'The Pereiaslav agreement places the Hetmanate under the Russian tsar, a pact later contested.' },
    { year: '1772–1795', event: 'The Polish partitions divide western Ukraine between Austria and Russia, which already holds the east.' },
    { year: '1917–1921', event: 'After the Russian revolution Ukraine declares independence (1918), but the Soviet Red Army prevails.' },
    { year: '1932–1933', event: 'The Holodomor, a man-made famine, kills millions in Soviet Ukraine.' },
    { year: '1941–1944', event: 'Nazi Germany occupies Ukraine; millions of civilians, including most of its Jews, are killed.' },
    { year: '1986', event: 'The Chernobyl nuclear disaster contaminates large areas of northern Ukraine and Belarus.' },
    { year: '1991', event: 'Ukraine declares independence on 24 August; 90.3% back it in a referendum on 1 December.' },
    { year: '2004', event: 'The Orange Revolution overturns a rigged presidential election.' },
    { year: '2014', event: 'The Maidan revolution ousts President Yanukovych; Russia occupies and annexes Crimea and backs war in Donbas.' },
    { year: '2022', event: 'Russia launches a full-scale invasion on 24 February; Ukraine becomes an EU candidate in June.' },
    { year: '2026', event: 'The war enters its fifth year; US-mediated talks and short truces are proposed in December.' },
  ],
  behaviour: {
    source: { name: 'Hofstede cultural dimensions (The Culture Factor)', url: 'https://www.theculturefactor.com/country-comparison-tool?countries=ukraine' },
    dimensions: [
      { id: 'powerDistance', name: 'Power distance', score: 92, low: 'Flat, equal', high: 'Hierarchical', note: 'Scores as published by Hofstede Insights for Ukraine; the figures were not re-read on the site in this session, so treat them as estimates. They predate 2014 and 2022, which may have changed attitudes.', example: 'Decisions rest with leaders and connections matter; yet Ukrainians have twice overthrown rulers in street revolutions (2004, 2014).' },
      { id: 'individualism', name: 'Individualism', score: 25, low: 'Group & family first', high: 'Self first', example: 'Family, friends and neighbours form tight support networks, and volunteer groups funded much of the early defence effort.' },
      { id: 'achievement', name: 'Achievement drive', score: 27, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Modesty, quality of life and solidarity are valued over open competition.' },
      { id: 'uncertainty', name: 'Uncertainty avoidance', score: 95, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'Among the highest in the world: a strong wish for rules, documents and certainty, though people improvise well under pressure.' },
      { id: 'longTerm', name: 'Long-term orientation', score: 55, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Pragmatic: a mix of respect for tradition and willingness to adapt and make do.' },
      { id: 'indulgence', name: 'Indulgence', score: 18, low: 'Restrained', high: 'Enjoys life freely', example: 'A restrained, sceptical culture where leisure comes second to duty, though feasts, music and humour are central.' },
      {
        id: 'trust',
        example: 'Fewer than three in ten trust strangers, but trust in volunteers, the army and close networks is high.',
        name: 'Trust in strangers',
        score: 28,
        low: 'Careful with strangers',
        high: 'Most people can be trusted',
        year: '2020',
        note: 'Share of people who say "most people can be trusted" rather than "you need to be very careful" (World Values Survey / European Values Study). The exact Ukrainian figure was not re-read this session, so about three in ten is an estimate from the published series.',
        source: { name: 'Our World in Data, Trust in others (Integrated Values Surveys)', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' },
      },
    ],
    traits: [
      { title: 'Hospitality and the table', text: 'Guests are met with bread and salt (korovai) and fed generously: borscht, varenyky, salo and horilka are the staples of any gathering.' },
      { title: 'Embroidery as identity', text: 'The vyshyvanka, the embroidered shirt, carries regional patterns and is worn on festivals and since 2022 as a sign of national pride.' },
      { title: 'Resilience and dark humour', text: 'A tradition of ironic jokes and storytelling, from Cossack satire to wartime memes, helps people live with hardship and uncertainty.' },
      { title: 'Volunteerism', text: 'Since 2014 and especially 2022, volunteer networks fund and deliver drones, vehicles, food and aid, and ordinary people organise much of civil defence.' },
      { title: 'Pysanky and ritual year', text: 'Easter eggs painted in wax-resist patterns, Christmas carols (koliada) and the midsummer Ivan Kupala wreath festival keep an old rural calendar alive.' },
      { title: 'Language and identity shift', text: 'Many once-Russian-speaking Ukrainians have moved to Ukrainian in public life since 2022, while regional and church identities stay varied.' },
    ],
  },
};
