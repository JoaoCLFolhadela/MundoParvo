import type { Culture, Source } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import empanadas from './dishes/empanadas.jpg';
import chivito from './dishes/chivito.jpg';
import chaja from './dishes/chaja.jpg';
import mate from './drinks/mate.jpg';
import tannat from './drinks/tannat.jpg';
import medioymedio from './drinks/medioymedio.jpg';

const FB: Source = { name: 'CIA World Factbook: Uruguay', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/south-america/uy.json' };

export const culture: Culture = {
customs: { title: 'Customs', stats: [
{ label: 'Languages', value: 'Spanish', note: 'The River Plate kind, with "vos" for "you". Portuguese-mixed speech is heard along the Brazilian border, and Uruguayan Sign Language is recognised by law.', confidence: 'official', source: FB },
{ label: 'National day', value: '25 August', note: 'Marks the declaration of independence in 1825.', confidence: 'official', source: FB },
{ label: 'UNESCO World Heritage sites', value: '3', year: '2026', note: 'All three are cultural. The newest, the church at Atlántida, was listed in 2021.', confidence: 'official', source: { name: 'Wikipedia: List of World Heritage Sites in Uruguay', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Uruguay' } },
] },
heritage,
dress,
gastronomy: {
about: 'Built on beef from the open range, with strong Spanish and Italian habits from the immigrants.',
ranking: { rank: 50, of: 100, score: 4.0, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ course: 'starter', name: 'Empanadas', detail: 'Folded pastries filled with beef, ham and cheese or sweetcorn.', image: empanadas, imageCredit: 'Oscaroyarzo, CC BY-SA 4.0' },
{ course: 'main', name: 'Chivito', detail: 'A piled-high steak sandwich with ham, cheese, egg and salad.', image: chivito, imageCredit: 'https://www.flickr.com/photos/mattrubens/, CC BY-SA 2.0' },
{ course: 'dessert', name: 'Chajá', detail: 'Sponge, cream, meringue and peaches, created in Paysandú.', image: chaja, imageCredit: 'Muago, CC0' },
],
drinks: [
{ name: 'Mate', kind: 'Hot drink', detail: 'Bitter yerba tea sipped through a metal straw, carried everywhere with a flask.', image: mate, imageCredit: 'adrian, https://www.flickr.com/photos/acanti/, CC BY 2.0' },
{ name: 'Tannat', kind: 'Red wine', detail: 'A dark, firm wine from a French grape that became the national one.', image: tannat, imageCredit: 'Viala et Verlorel, Public domain' },
{ name: 'Medio y medio', kind: 'Wine', detail: 'Half sparkling and half still white wine, linked with Montevideo’s Port Market.', image: medioymedio, imageCredit: 'Eduardo Ruggieri, CC BY-SA 3.0' },
],
},
music: [
{ name: 'Candombe', detail: 'Afro-Uruguayan drumming on three drums, on UNESCO’s list of living heritage.' },
{ name: 'Tango', detail: 'Born on both banks of the Río de la Plata.' },
{ name: 'Murga', detail: 'Carnival choirs that sing satire in costume.' },
{ name: 'Milonga', detail: 'A lively folk song and dance, older cousin of the tango.' },
{ name: 'Canto popular', detail: 'Guitar songs of the countryside and of protest, with Alfredo Zitarrosa.' },
{ name: 'Rock and pop', detail: 'A busy scene, including Jorge Drexler’s songwriting.' },
],
history: [
{ year: '1680', event: 'The Portuguese found Colonia del Sacramento, which Spain fights to take.' },
{ year: '1726', event: 'The Spanish complete the founding of Montevideo.' },
{ year: '1811', event: 'José Artigas leads the rising against Spanish rule.' },
{ year: '1825', event: 'Independence from Brazil is declared, and war follows.' },
{ year: '1830', event: 'The first constitution is sworn.' },
{ year: '1903', event: 'José Batlle y Ordóñez takes office and begins building a welfare state.' },
{ year: '1973', event: 'A coup starts a dictatorship that lasts until 1985.' },
{ year: '2005', event: 'The Broad Front governs for the first time.' },
],
behaviour: {
source: { name: 'Geert Hofstede, dimension data matrix (6 dimensions)', url: 'https://geerthofstede.com/research-and-vsm/dimension-data-matrix/' },
dimensions: [
{ id: 'powerDistance', name: 'Power distance', score: 61, low: 'Flat, equal', high: 'Hierarchical', example: 'Rank counts, though manners are plain.' },
{ id: 'individualism', name: 'Individualism', score: 36, low: 'Group & family first', high: 'Self first', example: 'Family and old friends come first.' },
{ id: 'achievement', name: 'Achievement drive', score: 38, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Modesty is liked more than showing off.' },
{ id: 'uncertainty', name: 'Uncertainty avoidance', score: 100, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'People value secure jobs and clear rules.' },
{ id: 'longTerm', name: 'Long-term orientation', score: 26, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Habits and tradition weigh heavily.' },
{ id: 'indulgence', name: 'Indulgence', score: 53, low: 'Restrained', high: 'Enjoys life freely', example: 'Leisure with friends matters, without excess.' },
{ id: 'trust', name: 'Trust in strangers', score: 14, low: 'Careful with strangers', high: 'Most people can be trusted', year: '2022', note: 'Share saying "most people can be trusted" (Integrated Values Surveys).', example: 'Few say most people can be trusted.', source: { name: 'Our World in Data: self-reported trust attitudes', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' } },
],
traits: [
{ title: 'Mate in hand', text: 'A gourd and a flask go to the beach, the office and the bus stop.' },
{ title: 'Sunday asado', text: 'Family and friends gather round slow-grilled meat.' },
{ title: 'Football', text: 'A small country that has won two World Cups.' },
{ title: 'Calm pace', text: 'People are known for being relaxed, modest and unhurried.' },
{ title: 'Secular habits', text: 'Church and state have been apart for over a century.' },
{ title: 'Long carnival', text: 'Montevideo’s carnival runs for weeks of stages and drums.' },
],
},
};
