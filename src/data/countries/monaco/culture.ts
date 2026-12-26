import type { Culture } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import barbajuan from './dishes/barbajuan.jpg';
import tourte from './dishes/tourte.jpg';
import tarte from './dishes/tarte.jpg';
import drinkOrangerie from './drinks/orangerie.jpg';
import drinkRose from './drinks/rose.jpg';
import drinkPastis from './drinks/pastis.jpg';

const FRANCE = 'Monaco has no Hofstede score, so France’s is used, the closest culture.';

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      { label: 'Languages', value: 'French', confidence: 'official', note: 'French is the official language. Italian and English are widely spoken, and Monégasque, a Ligurian tongue, is taught in schools.' },
      { label: 'National day', value: '19 November', confidence: 'official', note: 'The Prince’s Day, with a mass, parades and fireworks the evening before.' },
      { label: 'UNESCO World Heritage sites', value: '0', year: '2026', confidence: 'official', note: 'Nothing is inscribed.', source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/list/' } },
    ],
  },
  heritage,
  dress,
  gastronomy: {
    about: 'Riviera cooking between Provence and Liguria: chard, fish, olive oil and little fried parcels.',
    ranking: {
      hidden: true,
      rank: 0,
      of: 0,
      score: 0,
      edition: '2026/27',
      source: { name: 'TasteAtlas', url: 'https://www.tasteatlas.com/' },
    },
    dishes: [
      { course: 'starter', name: 'Barbajuan', detail: 'A crisp fried parcel of chard and cheese, called the national dish', image: barbajuan, imageCredit: 'Mx. Granger, CC0, via Wikimedia Commons' },
      { course: 'main', name: 'Tourte de blettes', detail: 'A pie filled with Swiss chard, a staple of the local table', image: tourte, imageCredit: 'Mx. Granger, CC0, via Wikimedia Commons' },
      { course: 'dessert', name: 'Tarte au citron', detail: 'Buttery lemon tart, made with the lemons of the Menton coast', image: tarte, imageCredit: 'Christian Michelides, CC BY-SA 4.0, via Wikimedia Commons' },
    ],
    drinks: [
      { name: 'L’Orangerie', kind: 'Liqueur', detail: 'A liqueur made from the bitter oranges of the principality’s street trees', image: drinkOrangerie, imageCredit: 'Zeynel Cebeci, CC BY-SA 4.0 (bitter oranges)' },
      { name: 'Provence rosé', kind: 'Wine', detail: 'The pale pink wine of the neighbouring hills, poured all summer', image: drinkRose, imageCredit: 'Acabashi, CC BY-SA 4.0' },
      { name: 'Pastis', kind: 'Spirit', detail: 'The aniseed drink of the south, usually lengthened with cold water', image: drinkPastis, imageCredit: 'JIP, CC BY-SA 4.0' },
    ],
  },
  music: [
    { name: 'Monte-Carlo Philharmonic', detail: 'The orchestra dates from the 1850s and 1860s casino bands and plays at the Salle Garnier and the Rainier III hall.' },
    { name: 'Opéra de Monte-Carlo', detail: 'Operas by Massenet and Puccini had premieres here, including Puccini’s "La rondine" in 1917.' },
    { name: 'Ballets de Monte-Carlo', detail: 'The city was a base of Diaghilev’s Ballets Russes in the 1920s; the present company was founded in 1985.' },
    { name: 'Hymne Monégasque', detail: 'The national anthem, with words in Monégasque by Louis Notari.' },
    { name: 'Léo Ferré', detail: 'The singer and poet, one of the great names of French song, was born in Monaco in 1916.' },
    { name: 'Eurovision', detail: 'Monaco won in 1971 with the French singer Séverine and "Un banc, un arbre, une rue".' },
  ],
  history: [
    { year: '1215', event: 'The Genoese begin a fortress on the Rock.' },
    { year: '1297', event: 'Francesco Grimaldi takes the fortress, disguised as a friar.' },
    { year: '1419', event: 'The Grimaldis buy the Rock from the Crown of Aragon.' },
    { year: '1612', event: 'Honoré II takes the title of Prince.' },
    { year: '1641', event: 'The Treaty of Péronne places Monaco under French protection.' },
    { year: '1793', event: 'Revolutionary France annexes the principality.' },
    { year: '1814–1815', event: 'The Grimaldis return, and the Congress of Vienna places them under Sardinian protection.' },
    { year: '1861', event: 'Menton and Roquebrune are ceded to France, which recognises Monaco’s independence.' },
    { year: '1863', event: 'The Société des Bains de Mer is founded to run the casino; Monte-Carlo follows in 1866.' },
    { year: '1911', event: 'The first constitution ends absolute rule, a year after popular unrest.' },
    { year: '1943–1944', event: 'Italian and then German occupation; Jews are deported.' },
    { year: '1949', event: 'Rainier III succeeds his grandfather and begins a 56-year reign.' },
    { year: '1962', event: 'A new constitution gives the vote to women and abolishes the death penalty.' },
    { year: '1993', event: 'Monaco joins the United Nations.' },
    { year: '2005', event: 'Albert II succeeds his father.' },
    { year: '2024', event: 'The Mareterra sea extension opens.' },
  ],
  behaviour: {
    source: { name: 'Hofstede cultural dimensions (The Culture Factor): France, used as the proxy for Monaco', url: 'https://www.theculturefactor.com/country-comparison-tool?countries=france' },
    dimensions: [
      { id: 'powerDistance', name: 'Power distance', score: 68, low: 'Flat, equal', high: 'Hierarchical', note: FRANCE, example: 'Rank and protocol count around the palace and in the formal world of banking and hotels.' },
      { id: 'individualism', name: 'Individualism', score: 71, low: 'Group & family first', high: 'Self first', note: FRANCE, example: 'Discretion is prized and neighbours from 140 countries mostly leave each other be.' },
      { id: 'achievement', name: 'Achievement drive', score: 43, low: 'Consensus, quality of life', high: 'Competition, success', note: FRANCE, example: 'Long lunches and the seaside sit beside a competitive world of finance and yachts.' },
      { id: 'uncertainty', name: 'Uncertainty avoidance', score: 86, low: 'Relaxed with risk', high: 'Needs rules & security', note: FRANCE, example: 'Heavy policing, cameras and detailed residence rules are widely accepted.' },
      { id: 'longTerm', name: 'Long-term orientation', score: 63, low: 'Tradition, quick results', high: 'Pragmatic, saves', note: FRANCE, example: 'The state saves its surpluses in a reserve fund and plans land reclamation decades ahead.' },
      { id: 'indulgence', name: 'Indulgence', score: 48, low: 'Restrained', high: 'Enjoys life freely', note: FRANCE, example: 'Glamorous balls and races sit beside a quiet, orderly daily life.' },
      { id: 'trust', name: 'Trust in strangers', score: 26, low: 'Careful with strangers', high: 'Most people can be trusted', year: '2022', note: 'No survey covers Monaco; this is France’s share of people who say most people can be trusted (26.3%, Integrated Values Surveys).', example: 'Privacy and security come first: the principality is one of the most closely watched places anywhere.', source: { name: 'Our World in Data, Trust in others (France)', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' } },
    ],
    traits: [
      { title: 'Discretion', text: 'Residents value privacy; fame and fortune are treated as ordinary.' },
      { title: 'A minority at home', text: 'Citizens hold priority for jobs and state flats, and guard their identity carefully.' },
      { title: 'Dress codes', text: 'Smart clothes are expected; walking the streets bare-chested or in swimwear away from the beach is banned.' },
      { title: 'Devotion to the dynasty', text: 'The princely family is at the centre of public life, and National Day fills the Rock with flags.' },
      { title: 'A year of events', text: 'The circus festival, the Grand Prix, galas and yacht shows set the calendar.' },
    ],
  },
};
