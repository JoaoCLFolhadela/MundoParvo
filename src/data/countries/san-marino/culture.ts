import type { Culture } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Photos: Wikimedia Commons, credited on each dish and drink
import ceci from './dishes/ceci.jpg';
import rabbit from './dishes/rabbit.jpg';
import tremonti from './dishes/tremonti.jpg';
import brugneto from './drinks/brugneto.jpg';
import mistra from './drinks/mistra.jpg';
import moscato from './drinks/moscato.jpg';

const italy = 'San Marino has no score of its own; this is Italy’s, the closest culture.';

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      { label: 'Languages', value: 'Italian', confidence: 'official', note: 'Italian is official. Sammarinese, a form of Romagnol, is also spoken, mostly by older people.' },
      { label: 'National day', value: '3 September', confidence: 'official', note: 'Feast of Saint Marinus and the founding of the republic, traditionally in the year 301, with a crossbow contest.' },
      { label: 'UNESCO World Heritage sites', value: '1', year: '2026', confidence: 'official', note: 'San Marino Historic Centre and Mount Titano (2008).', source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/sm' } },
    ],
  },
  heritage,
  dress,
  gastronomy: {
    about: 'Close to the cooking of Romagna and Marche: flatbreads, pasta and pulses, roast meats and nutty cakes.',
    ranking: {
      hidden: true,
      rank: 0,
      of: 0,
      score: 0,
      edition: '2026/27',
      source: { name: 'TasteAtlas, San Marino', url: 'https://www.tasteatlas.com/best-rated-dishes-in-san-marino' },
    },
    dishes: [
      { course: 'starter', name: 'Pasta e ceci', detail: 'Thick chickpea and pasta soup scented with garlic and rosemary', image: ceci, imageCredit: 'Rollopack, CC BY-SA 4.0, via Wikimedia Commons' },
      { course: 'main', name: 'Roast rabbit with fennel', detail: 'Rabbit roasted with fennel, a country dish for feast days', image: rabbit, imageCredit: 'F Ceragioli, CC BY-SA 4.0, via Wikimedia Commons' },
      { course: 'dessert', name: 'Torta Tre Monti', detail: 'Thin wafers layered with cream, named after the three towers', image: tremonti, imageCredit: 'Mooonswimmer, CC BY 4.0, via Wikimedia Commons' },
    ],
    drinks: [
      { name: 'Brugneto', kind: 'Wine', detail: 'Cask-aged red from Sangiovese grapes, made by the country’s wine cooperative', image: brugneto, imageCredit: 'Ted-m, attribution licence, via Wikimedia Commons' },
      { name: 'Mistrà', kind: 'Liqueur', detail: 'A dry aniseed spirit, also known across central Italy', image: mistra, imageCredit: 'Nicholas Gemini, CC BY-SA 3.0, via Wikimedia Commons' },
      { name: 'Moscato', kind: 'Wine', detail: 'Sweet white wine for desserts (the bottle shown is an Italian one)', image: moscato, imageCredit: 'Agne27, CC BY-SA 3.0, via Wikimedia Commons' },
    ],
  },
  music: [
    { name: 'National anthem', detail: 'A wordless piece by Federico Consolo, in use since 1894 and based on a much older choral chant.' },
    { name: 'Military band', detail: 'A uniformed brass band accompanies state ceremonies and parades.' },
    { name: 'Francesco Maria Marini', detail: 'A 17th-century composer, the best-known early musician from the republic.' },
    { name: 'Little Tony', detail: 'A rock and roll singer who held Sammarinese citizenship, had a British hit around 1960 and appeared ten times at the Sanremo festival.' },
    { name: 'Eurovision', detail: 'San Marino has entered since 2008 and reached the final a handful of times, often with guest singers from abroad.' },
  ],
  history: [
    { year: '301', event: 'By tradition the stonemason Marinus founds a Christian community on Monte Titano.' },
    { year: '1243', event: 'The first two consuls, forerunners of the Captains Regent, take office for six months.' },
    { year: '1463', event: 'The Pope grants Fiorentino, Montegiardino and Serravalle, and Faetano joins: the borders have not changed since.' },
    { year: '1503', event: 'Cesare Borgia occupies the republic for a few months.' },
    { year: '1600', event: 'The statutes that still underpin the constitution come into force.' },
    { year: '1631', event: 'The Papacy recognises San Marino’s independence.' },
    { year: '1739', event: 'Cardinal Alberoni occupies the country; the Pope restores its freedom on 5 February 1740.' },
    { year: '1797', event: 'Napoleon offers more territory; San Marino politely declines.' },
    { year: '1849', event: 'Giuseppe Garibaldi and his followers find refuge as they flee Austrian troops.' },
    { year: '1861', event: 'Abraham Lincoln accepts honorary citizenship.' },
    { year: '1862', event: 'A treaty of friendship with the new Kingdom of Italy secures independence.' },
    { year: '1906', event: 'A general assembly of family heads ends rule by a closed council and brings elections.' },
    { year: '1944', event: 'The neutral state is bombed by Allied aircraft while sheltering some 100,000 refugees.' },
    { year: '1945', event: 'A left-wing coalition of Communists and Socialists takes office and governs until 1957.' },
    { year: '1988', event: 'Joins the Council of Europe.' },
    { year: '1992', event: 'Becomes a member of the United Nations.' },
    { year: '2008', event: 'The historic centre and Mount Titano are listed by UNESCO.' },
    { year: '2022', event: 'Abortion becomes legal after a referendum the year before.' },
  ],
  behaviour: {
    source: { name: 'Hofstede cultural dimensions: Italy, used as the proxy for San Marino', url: 'https://www.theculturefactor.com/country-comparison-tool?countries=italy' },
    dimensions: [
      { id: 'powerDistance', name: 'Power distance', score: 50, low: 'Flat, equal', high: 'Hierarchical', note: italy, example: 'Heads of state change every six months, so no one holds the top post for long.' },
      { id: 'individualism', name: 'Individualism', score: 76, low: 'Group & family first', high: 'Self first', note: italy, example: 'Small family businesses are common, though family and town ties run deep.' },
      { id: 'achievement', name: 'Achievement drive', score: 70, low: 'Consensus, quality of life', high: 'Competition, success', note: italy, example: 'Enterprise is prized: there is roughly one active firm for every six or seven residents.' },
      { id: 'uncertainty', name: 'Uncertainty avoidance', score: 75, low: 'Relaxed with risk', high: 'Needs rules & security', note: italy, example: 'Old statutes and careful procedure still shape public life.' },
      { id: 'longTerm', name: 'Long-term orientation', score: 61, low: 'Tradition, quick results', high: 'Pragmatic, saves', note: italy, example: 'Ancient ceremonies are kept while taxes and treaties are adjusted pragmatically.' },
      { id: 'indulgence', name: 'Indulgence', score: 30, low: 'Restrained', high: 'Enjoys life freely', note: italy, example: 'Festivals and food matter, within fairly traditional manners.' },
      { id: 'trust', name: 'Trust in strangers', score: 27, low: 'Careful with strangers', high: 'Most people can be trusted', note: italy, example: 'People tend to rely on those they know, easy in a place this small.' },
    ],
    traits: [
      { title: 'Liberty as a motto', text: 'The word Libertas sits on the arms and flag, and independence is a matter of everyday pride.' },
      { title: 'Ceremony', text: 'Twice a year the whole town turns out to see new Captains Regent invested with uniforms, salutes and a Mass.' },
      { title: 'Everyone knows everyone', text: 'With nine small townships, politicians are neighbours and families are connected.' },
      { title: 'Crossbows', text: 'Crossbow teams have practised and competed for centuries and still shoot in medieval dress.' },
      { title: 'Open doors', text: 'There are no border checks; Italians work, shop and study back and forth daily.' },
      { title: 'Stamps and coins', text: 'The republic’s own stamps and euro coins are collected around the world.' },
    ],
  },
};
