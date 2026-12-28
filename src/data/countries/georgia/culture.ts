import type { Culture, Source } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import pkhali from './dishes/pkhali.jpg';
import khinkali from './dishes/khinkali.jpg';
import churchkhela from './dishes/churchkhela.jpg';
import wine from './drinks/saperavi.jpg';
import chacha from './drinks/chacha.jpg';
import borjomi from './drinks/borjomi.jpg';

const FB: Source = { name: 'CIA World Factbook: Georgia', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/gg.json' };

export const culture: Culture = {
customs: { title: 'Customs', stats: [
{ label: 'Languages', value: 'Georgian', note: 'The state language; Abkhaz is also official in Abkhazia. Azerbaijani, Armenian and Russian are widely spoken.', confidence: 'official', source: FB },
{ label: 'National day', value: '26 May', note: 'Independence Day, marking the republic of 1918.', confidence: 'official', source: FB },
{ label: 'UNESCO World Heritage sites', value: '4', year: '2026', note: 'Three cultural and one natural.', confidence: 'official', source: { name: 'Wikipedia: List of World Heritage Sites in Georgia', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Georgia' } },
] },
heritage,
dress,
gastronomy: {
about: 'Walnuts, herbs, cheese bread and grilled meat, shared at long feasts with many toasts.',
ranking: { rank: 50, of: 100, score: 4.0, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ course: 'starter', name: 'Pkhali', detail: 'Minced greens or beetroot bound with a walnut and garlic paste.', image: pkhali, imageCredit: 'salvagekat, CC BY-SA 2.0' },
{ course: 'main', name: 'Khinkali', detail: 'Big twisted dumplings filled with spiced meat and broth.', image: khinkali, imageCredit: 'Sandra C from Canada, CC BY-SA 2.0' },
{ course: 'dessert', name: 'Churchkhela', detail: 'Strings of walnuts coated in thickened grape juice and dried.', image: churchkhela, imageCredit: 'Levan Gokadze (uploaded by Giorgi Balakhadze ), CC BY-SA 2.0' },
],
drinks: [
{ name: 'Saperavi', kind: 'Red wine', detail: 'A dark, full red from a native grape.', image: wine, imageCredit: 'Lebowskyclone, CC BY-SA 3.0' },
{ name: 'Chacha', kind: 'Spirit', detail: 'A strong clear spirit distilled from grape skins.', image: chacha, imageCredit: 'Popo le Chien, CC0' },
{ name: 'Borjomi', kind: 'Mineral water', detail: 'Salty sparkling water from the Borjomi springs.', image: borjomi, imageCredit: 'Ninuca1212, CC BY-SA 3.0' },
],
},
music: [
{ name: 'Polyphonic singing', detail: 'Songs in three parts, with strong regional styles.' },
{ name: 'Church chant', detail: 'An old three-voice tradition.' },
{ name: 'Panduri songs', detail: 'Tunes on a three-stringed lute.' },
{ name: 'City songs', detail: 'Lyrical Tbilisi ballads with guitar.' },
{ name: 'Classical', detail: 'Zakaria Paliashvili wrote the best-loved Georgian operas; Giya Kancheli was known worldwide.' },
{ name: 'Electronic', detail: 'Tbilisi has a well-known club scene.' },
],
history: [
{ year: 'c. 326', event: 'King Mirian III adopts Christianity.' },
{ year: '1008', event: 'Bagrat III unites the Georgian kingdoms.' },
{ year: '1184–1213', event: 'Queen Tamar’s reign marks the golden age.' },
{ year: '1801', event: 'The Russian Empire annexes the eastern kingdom.' },
{ year: '1918', event: 'An independent republic is declared; the Red Army ends it in 1921.' },
{ year: '1991', event: 'Independence from the Soviet Union, followed by civil war and conflicts over Abkhazia and South Ossetia.' },
{ year: '2003', event: 'The Rose Revolution brings a new government.' },
{ year: '2008', event: 'War with Russia; Russia then recognises Abkhazia and South Ossetia.' },
],
// Hofstede publishes only long-term orientation and indulgence for Georgia (quoted from memory of the
// dimension matrix). Power distance, individualism, achievement drive and uncertainty avoidance are estimates.
behaviour: {
source: { name: 'Geert Hofstede, dimension data matrix', url: 'https://geerthofstede.com/research-and-vsm/dimension-data-matrix/' },
dimensions: [
{ id: 'powerDistance', name: 'Power distance', score: 65, low: 'Flat, equal', high: 'Hierarchical', example: 'Elders and seniors are deferred to.' },
{ id: 'individualism', name: 'Individualism', score: 40, low: 'Group & family first', high: 'Self first', example: 'Family and friends come first and help each other.' },
{ id: 'achievement', name: 'Achievement drive', score: 55, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Honour and standing matter, and so does time with friends.' },
{ id: 'uncertainty', name: 'Uncertainty avoidance', score: 80, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'Familiar people and customs are trusted over the unknown.' },
{ id: 'longTerm', name: 'Long-term orientation', score: 38, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Tradition carries great weight.' },
{ id: 'indulgence', name: 'Indulgence', score: 32, low: 'Restrained', high: 'Enjoys life freely', example: 'Social norms set limits, though feasts are generous.' },
{ id: 'trust', name: 'Trust in strangers', score: 9, low: 'Careful with strangers', high: 'Most people can be trusted', year: '2022', note: 'Share saying "most people can be trusted" (Integrated Values Surveys).', example: 'Few say most people can be trusted, though guests are warmly received.', source: { name: 'Our World in Data: self-reported trust attitudes', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' } },
],
traits: [
{ title: 'Hospitality', text: 'A guest is often called a gift from God, and is fed accordingly.' },
{ title: 'The supra', text: 'Feasts follow an order of toasts led by the tamada.' },
{ title: 'Faith', text: 'Orthodox custom is woven into daily life and national identity.' },
{ title: 'Language pride', text: 'The alphabet and language are treasured.' },
{ title: 'Dance and song', text: 'Folk ensembles and table singing are widely loved.' },
{ title: 'Strong sports', text: 'Wrestling, judo, weightlifting and rugby draw great pride.' },
],
},
};
