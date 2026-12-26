import type { Culture, Source } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import byrek from './dishes/byrek.jpg';
import flia from './dishes/flia.jpg';
import baklava from './dishes/baklava.jpg';
import boza from './dishes/boza.jpg';

const FACTBOOK: Source = {
  name: 'CIA World Factbook (final edition, Jan 2026): Kosovo',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/kv.json',
};
const ALBANIA: Source = {
  name: 'Hofstede cultural dimensions (The Culture Factor): Albania, used for Kosovo',
  url: 'https://www.theculturefactor.com/country-comparison-tool?countries=albania',
};
const NEIGHBOUR = 'Kosovo has no score of its own; this is Albania’s.';

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      { label: 'Languages', value: 'Albanian, Serbian', note: 'Both are official. Turkish, Bosnian and Romani are official in some municipalities.', confidence: 'official', source: FACTBOOK },
      { label: 'National day', value: '17 February', note: 'Independence Day, marking the declaration of 2008.', confidence: 'official', source: FACTBOOK },
      { label: 'UNESCO World Heritage sites', value: '0', year: '2026', note: 'Kosovo is not a UNESCO member. The Medieval Monuments in Kosovo are inscribed under Serbia.', confidence: 'official', source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/list/724' } },
    ],
  },
  heritage,
  dress,
  gastronomy: {
    about: 'Home cooking of the Balkans with an Ottoman accent: pies and flija, peppers in cream, slow-baked meat and vegetables, plenty of dairy.',
    ranking: {
      rank: 75,
      of: 100,
      score: 3.9,
      edition: '2026/27',
      hidden: true,
      source: { name: 'TasteAtlas (rank and score are a guess, not read from the site)', url: 'https://www.tasteatlas.com/kosovo' },
    },
    dishes: [
      { course: 'starter', name: 'Byrek (pite)', detail: 'Thin layered pastry filled with cheese, spinach or meat, baked in a wide tin or folded into triangles', image: byrek, imageCredit: 'RoyalHeritageAlb, CC0' },
      { course: 'main', name: 'Flija', detail: 'Layers of batter and cream added one at a time and browned under a metal lid heaped with embers; a dish for gatherings that takes hours', image: flia, imageCredit: 'Arbenllapashtica, CC0' },
      { course: 'dessert', name: 'Bakllava', detail: 'Layered pastry with walnuts and syrup, a must at weddings and Eid', image: baklava, imageCredit: 'BlerimBalaj, CC BY-SA 3.0' },
    ],
    drinks: [
      { name: 'Peja beer', kind: 'Beer', detail: 'Lager brewed in Peja since 1971' },
      { name: 'Rahovec wine', kind: 'Wine', detail: 'Reds and whites from the vineyards around Rahovec' },
      { name: 'Boza', kind: 'Soft drink', detail: 'A thick, sweet-sour drink of fermented grain', image: boza, imageCredit: 'FoPen, CC BY-SA 3.0' },
    ],
  },
  music: [
    { name: 'Çifteli', detail: 'A two-stringed long-necked lute, the sound of Albanian folk song.' },
    { name: 'Epic songs with lahuta', detail: 'Singers accompany long heroic tales on a one-stringed fiddle.' },
    { name: 'Valle dances', detail: 'Line and circle dances led by a dancer waving a handkerchief, with drum and pipes at weddings.' },
    { name: 'Rugova sword dance', detail: 'Men of the Rugova valley dance a mock duel with swords.' },
    { name: 'Pop', detail: 'A lively Albanian-language pop and hip-hop scene, and world stars with Kosovar roots such as Dua Lipa and Rita Ora.' },
  ],
  history: [
    { year: '1st–6th c.', event: 'The area is Roman; Ulpiana is its main town.' },
    { year: '12th–14th c.', event: 'Kosovo is at the heart of the medieval Serbian state, and its great monasteries are built.' },
    { year: '1389', event: 'The Battle of Kosovo pits a Serbian-led army against the Ottomans.' },
    { year: '1455', event: 'Ottoman rule begins and lasts more than four centuries; most Albanians gradually become Muslim.' },
    { year: '1690', event: 'After a failed Habsburg campaign, many Serbs move north in the Great Migration.' },
    { year: '1878', event: 'The League of Prizren forms to defend Albanian lands.' },
    { year: '1912–1913', event: 'Serbia and Montenegro take Kosovo in the Balkan Wars.' },
    { year: '1945', event: 'Kosovo becomes an autonomous region of Serbia within socialist Yugoslavia.' },
    { year: '1974', event: 'A new constitution gives the province wide self-rule.' },
    { year: '1989', event: 'Serbia under Slobodan Milošević removes that autonomy.' },
    { year: '1998–1999', event: 'War between Serbian forces and the Kosovo Liberation Army; mass expulsions end after NATO’s bombing campaign.' },
    { year: '1999', event: 'The United Nations takes over administration; many Serbs and Roma flee.' },
    { year: '2008', event: 'Kosovo declares independence on 17 February. Serbia and a number of states do not recognise it.' },
    { year: '2010', event: 'The International Court of Justice advises that the declaration did not break international law.' },
    { year: '2013', event: 'Pristina and Belgrade sign the Brussels Agreement on normalising relations.' },
    { year: '2024', event: 'Visa-free travel to the Schengen area begins.' },
    { year: '2025–2026', event: 'Political deadlock brings two early elections; a new government and president are in place by October 2026.' },
  ],
  behaviour: {
    source: ALBANIA,
    dimensions: [
      { id: 'powerDistance', name: 'Power distance', score: 90, low: 'Flat, equal', high: 'Hierarchical', note: NEIGHBOUR, example: 'Party leaders, elders and heads of family carry great weight.' },
      { id: 'individualism', name: 'Individualism', score: 27, low: 'Group & family first', high: 'Self first', note: NEIGHBOUR, example: 'Large families stay close, and relatives abroad send money home.' },
      { id: 'achievement', name: 'Achievement drive', score: 80, low: 'Consensus, quality of life', high: 'Competition, success', note: NEIGHBOUR, example: 'A big family house and success abroad are marks of standing.' },
      { id: 'uncertainty', name: 'Uncertainty avoidance', score: 70, low: 'Relaxed with risk', high: 'Needs rules & security', note: NEIGHBOUR, example: 'After war and upheaval, people lean on people they know more than on institutions.' },
      { id: 'longTerm', name: 'Long-term orientation', score: 56, low: 'Tradition, quick results', high: 'Pragmatic, saves', note: NEIGHBOUR, example: 'Families save to build and to educate children, while keeping old customs.' },
      { id: 'indulgence', name: 'Indulgence', score: 15, low: 'Restrained', high: 'Enjoys life freely', note: NEIGHBOUR, example: 'A modest, restrained code at home, with long coffees and evening strolls outside it.' },
      {
        id: 'trust', name: 'Trust in strangers', score: 11, low: 'Careful with strangers', high: 'Most people can be trusted', year: '2010',
        note: 'Share who say most people can be trusted (10.5%).',
        source: { name: 'Our World in Data, Trust in others (Integrated Values Surveys)', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' },
        example: 'Trust runs through family and acquaintances, not strangers.',
      },
    ],
    traits: [
      { title: 'Besa', text: 'A promise or word of honour that must be kept, above all to protect a guest.' },
      { title: 'Hospitality', text: 'A visitor is offered coffee, food and the best seat before any business.' },
      { title: 'The diaspora summer', text: 'Each summer relatives come home from Germany and Switzerland, filling roads, cafés and wedding halls.' },
      { title: 'Café life', text: 'Meeting over a macchiato is a daily ritual, especially in Pristina.' },
      { title: 'Fond of allies', text: 'Gratitude for 1999 shows in American flags and streets named after Western leaders.' },
    ],
  },
};
