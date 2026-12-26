import type { Culture, Source } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import barleySoup from './dishes/barley-soup.jpg';
import kasknopfle from './dishes/kasknopfle.jpg';
import appleFritters from './dishes/apple-fritters.jpg';
import drinkWine from './drinks/wine.jpg';
import drinkBeer from './drinks/beer.jpg';
import drinkJuice from './drinks/juice.jpg';

const SWISS: Source = { name: 'Hofstede cultural dimensions (The Culture Factor): Switzerland, used as the proxy for Liechtenstein', url: 'https://www.theculturefactor.com/country-comparison-tool?countries=switzerland' };
const NOTE = 'There is no score for Liechtenstein, so that of neighbouring Switzerland is used.';

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      { label: 'Languages', value: 'German', note: 'Official language. At home most people speak an Alemannic dialect; Triesenberg keeps a Walser one.', confidence: 'official' },
      { label: 'National day', value: '15 August', note: 'Assumption Day, joined with the birthday of Prince Franz Joseph II, born on 16 August. Speeches and free drinks in the castle gardens, then fireworks.', confidence: 'official' },
      { label: 'UNESCO World Heritage sites', value: '0', year: '2026', confidence: 'official', source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/li' } },
    ],
  },
  heritage,
  dress,
  gastronomy: {
    about: 'Hearty Alpine farm cooking shared with its neighbours: cheese, maize, potatoes and dairy.',
    ranking: { hidden: true, rank: 0, of: 0, score: 0, edition: '2026/27', source: { name: 'TasteAtlas (not checked)', url: 'https://www.tasteatlas.com/liechtenstein' } },
    dishes: [
      { course: 'starter', name: 'Gerstensuppe', detail: 'Barley soup with vegetables and smoked meat, shared across the Alpine Rhine region', image: barleySoup, imageCredit: 'Benreis, CC BY 3.0' },
      { course: 'main', name: 'Käsknöpfle', detail: 'Little dumplings layered with sharp cheese and fried onions, usually with apple sauce; the national dish', image: kasknopfle, imageCredit: 'Abigela 1234, CC BY-SA 4.0' },
      { course: 'dessert', name: 'Öpfelküachli', detail: 'Apple rings dipped in batter, fried and dusted with cinnamon sugar, a regional favourite', image: appleFritters, imageCredit: 'Xocolatl, CC BY-SA 4.0' },
    ],
    drinks: [
      { name: 'Vaduz Pinot noir', kind: 'Wine', detail: 'The main red grape; the prince’s own vineyards lie below the castle', image: drinkWine, imageCredit: 'Extraordinary, CC BY-SA 3.0' },
      { name: 'Local beer', kind: 'Beer', detail: 'Small breweries make lagers and ales for the home market', image: drinkBeer, imageCredit: 'Gaurav Dhwaj Khadka, CC BY-SA 4.0' },
      { name: 'Apple juice', kind: 'Soft drink', detail: 'Pressed from orchard fruit, often mixed with sparkling water', image: drinkJuice, imageCredit: 'Verband der deutschen Fruchtsaftindustrie, CC BY-SA 3.0' },
    ],
  },
  music: [
    { name: 'Oben am jungen Rhein', detail: 'The national anthem, “High on the young Rhine”, written in 1850 by Jakob Josef Jauch to the tune of “God Save the King”.' },
    { name: 'Josef Rheinberger', detail: 'Born in Vaduz in 1839, a composer known above all for organ music and a famous teacher in Munich.' },
    { name: 'Music School', detail: 'Opened in 1963 and housed since 1968 in Vaduz, in the house where Rheinberger was born.' },
    { name: 'Guitar Days', detail: 'A yearly guitar festival with concerts and classes.' },
    { name: 'Village bands and choirs', detail: 'Music societies play at church feasts and village celebrations.' },
    { name: 'Rock and metal', detail: 'Bands such as Elis and Erben der Schöpfung found audiences abroad.' },
  ],
  history: [
    { year: '15 BC', event: 'Romans conquer the Alps; the area becomes part of the province of Raetia.' },
    { year: '1300s', event: 'Walser settlers from Valais move into the mountains around Triesenberg.' },
    { year: '1396', event: 'Vaduz comes directly under the Holy Roman Emperor.' },
    { year: '1712', event: 'The Liechtenstein family completes its purchase of Vaduz, after Schellenberg in 1699.' },
    { year: '1719', event: 'Emperor Charles VI unites the two lands as the Principality of Liechtenstein.' },
    { year: '1806', event: 'The Holy Roman Empire ends and Liechtenstein joins Napoleon’s Confederation of the Rhine as a sovereign state.' },
    { year: '1815', event: 'Joins the German Confederation.' },
    { year: '1866', event: 'The Confederation dissolves and the country is fully independent; the army is disbanded in 1868.' },
    { year: '1921', event: 'A new constitution creates a constitutional monarchy with popular rights.' },
    { year: '1924', event: 'The customs union with Switzerland takes effect.' },
    { year: '1938', event: 'Franz Joseph II becomes prince; he is the first to make Vaduz his permanent home.' },
    { year: '1984', event: 'Women win the national vote.' },
    { year: '1990', event: 'Joins the United Nations.' },
    { year: '1995', event: 'Joins the European Economic Area.' },
    { year: '2003', event: 'Voters widen the prince’s powers.' },
    { year: '2004', event: 'Alois becomes regent.' },
    { year: '2025', event: 'Same-sex marriage begins and Brigitte Haas becomes prime minister.' },
    { year: '2026', event: 'Alois vetoes the law to legalise early abortion.' },
  ],
  behaviour: {
    source: SWISS,
    dimensions: [
      { id: 'powerDistance', name: 'Power distance', score: 34, low: 'Flat, equal', high: 'Hierarchical', note: NOTE, example: 'A prince with real powers sits beside a village style of politics where ministers are easy to meet.' },
      { id: 'individualism', name: 'Individualism', score: 68, low: 'Group & family first', high: 'Self first', note: NOTE, example: 'Privacy and personal responsibility matter, while clubs and communes tie people together.' },
      { id: 'achievement', name: 'Achievement drive', score: 70, low: 'Consensus, quality of life', high: 'Competition, success', note: NOTE, example: 'Precision industry and finance reward skill and hard work, without much show.' },
      { id: 'uncertainty', name: 'Uncertainty avoidance', score: 58, low: 'Relaxed with risk', high: 'Needs rules & security', note: NOTE, example: 'Orderly habits and large public reserves guard against bad times.' },
      { id: 'longTerm', name: 'Long-term orientation', score: 74, low: 'Tradition, quick results', high: 'Pragmatic, saves', note: NOTE, example: 'The state saves heavily and family firms plan across generations.' },
      { id: 'indulgence', name: 'Indulgence', score: 66, low: 'Restrained', high: 'Enjoys life freely', note: NOTE, example: 'Skiing, hiking, festivals and local wine fill free time.' },
      { id: 'trust', name: 'Trust in strangers', score: 59, low: 'Careful with strangers', high: 'Most people can be trusted', year: '2022', note: 'There is no survey for Liechtenstein; this is Switzerland’s share (58.5%) who say most people can be trusted.', example: 'Very low crime and close communities make trust come easily.', source: { name: 'Our World in Data, Trust in others (Integrated Values Surveys), Switzerland', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' } },
    ],
    traits: [
      { title: 'Own identity', text: 'People share a language and much of daily life with their neighbours, yet are keen to be seen as neither Swiss nor Austrian.' },
      { title: 'Everyone knows everyone', text: 'With about 41,000 people, officials and business leaders are rarely more than one introduction away.' },
      { title: 'Highland or Lowland', text: 'The Oberland and Unterland keep separate identities and each elects its own members of parliament.' },
      { title: 'Discretion', text: 'Money and private matters are not paraded, a habit reinforced by banking.' },
      { title: 'Clubs and village life', text: 'Sports, music, costume and carnival societies organise much of social life.' },
      { title: 'Loyal to the princely house', text: 'Most voters have backed the prince’s powers when asked, though the 2026 veto stirred protest.' },
    ],
  },
};
