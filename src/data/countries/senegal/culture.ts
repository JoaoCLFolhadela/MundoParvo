import type { Culture, Source } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
import pastels from './dishes/pastels.jpg';
import thieboudienne from './dishes/thieboudienne.jpg';
import thiakry from './dishes/thiakry.jpg';
import bissap from './drinks/bissap.jpg';
import bouye from './drinks/bouye.jpg';
import ataya from './drinks/ataya.jpg';

const FB: Source = { name: 'CIA World Factbook: Senegal', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/sg.json' };

// Temperament: the five Hofstede scores are the published ones for Senegal. Indulgence has no
// published score and trust in strangers has no survey figure found: both are estimates.
export const culture: Culture = {
customs: { title: 'Customs', stats: [
{ label: 'Languages', value: 'French', note: 'The official language. Wolof is the everyday common tongue; Pulaar, Serer, Jola, Mandinka and Soninke are national languages.', confidence: 'official', source: FB },
{ label: 'National day', value: '4 April', note: 'Independence Day, marking the break with France in 1960.', confidence: 'official', source: FB },
{ label: 'UNESCO World Heritage sites', value: '7', year: '2026', note: 'Five cultural and two natural.', confidence: 'official', source: { name: 'Wikipedia: List of World Heritage Sites in Senegal', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Senegal' } },
] },
heritage,
dress,
gastronomy: {
about: 'Rice, fish, peanuts and millet, with onion and lemon sauces and French and Portuguese touches. Meals are often shared from one large bowl.',
ranking: { rank: 50, of: 100, score: 4.0, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ course: 'starter', name: "Pastels", detail: "Small fried pastries filled with spiced fish, served with a tomato sauce.", image: pastels, imageCredit: '' },
{ course: 'main', name: "Thieboudienne", detail: "Rice cooked in a tomato sauce with fish and vegetables, the national dish.", image: thieboudienne, imageCredit: 'KVDP, Public domain' },
{ course: 'dessert', name: "Thiakry", detail: "Millet grains stirred into sweetened curdled milk.", image: thiakry, imageCredit: 'Atamari, CC BY-SA 3.0' },
],
drinks: [
{ name: "Bissap", kind: "Juice", detail: "A deep red drink of hibiscus flowers, served cold.", image: bissap, frame: 'drawn', imageCredit: '' },
{ name: "Bouye", kind: "Juice", detail: "A creamy drink made from the fruit of the baobab.", image: bouye, frame: 'drawn', imageCredit: '' },
{ name: "Ataya", kind: "Tea", detail: "Strong sweet green tea, poured high and shared in three rounds.", image: ataya, frame: 'drawn', imageCredit: '' },
],
},
music: [
{ name: 'Mbalax', detail: 'Fast, drum-driven pop made famous by Youssou N’Dour.' },
{ name: 'Sabar', detail: 'Wolof drumming and dance at weddings and street parties.' },
{ name: 'Griot song', detail: 'Hereditary singers keep family histories, often with kora or xalam.' },
{ name: 'Afro-Cuban salsa', detail: 'Orchestra Baobab and others blended Cuban rhythms with local song.' },
{ name: 'Acoustic folk', detail: 'Baaba Maal and others sing in Pulaar and other national languages.' },
{ name: 'Hip-hop', detail: 'A lively rap scene, often outspoken on politics.' },
],
history: [
{ year: '11th century', event: 'The kingdom of Takrur, on the Senegal River, is among the first in the region to adopt Islam.' },
{ year: '14th century', event: 'The Jolof Empire unites the Wolof states.' },
{ year: '1444', event: 'Portuguese sailors reach Cap-Vert and the Atlantic slave trade soon follows.' },
{ year: '1659', event: 'The French found Saint-Louis at the river mouth.' },
{ year: '1895', event: 'French West Africa is formed, later governed from Dakar.' },
{ year: '1960', event: 'Independence, with Léopold Sédar Senghor as the first president.' },
{ year: '2000', event: 'Abdoulaye Wade wins, the first peaceful handover to the opposition.' },
{ year: '2024', event: 'Bassirou Diomaye Faye of Pastef is elected president.' },
],
behaviour: {
source: { name: 'Geert Hofstede, dimension data matrix (6 dimensions)', url: 'https://geerthofstede.com/research-and-vsm/dimension-data-matrix/' },
dimensions: [
{ id: 'powerDistance', name: 'Power distance', score: 70, low: 'Flat, equal', high: 'Hierarchical', example: 'Age and rank are shown real respect.' },
{ id: 'individualism', name: 'Individualism', score: 25, low: 'Group & family first', high: 'Self first', example: 'Earnings are often shared across a wide family.' },
{ id: 'achievement', name: 'Achievement drive', score: 45, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Getting along counts as much as getting ahead.' },
{ id: 'uncertainty', name: 'Uncertainty avoidance', score: 55, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'Custom guides life, with room to improvise.' },
{ id: 'longTerm', name: 'Long-term orientation', score: 25, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Tradition and present duties come first.' },
{ id: 'indulgence', name: 'Indulgence', score: 50, low: 'Restrained', high: 'Enjoys life freely', example: 'Lively feasts and music sit beside religious restraint.' },
{ id: 'trust', name: 'Trust in strangers', score: 20, low: 'Careful with strangers', high: 'Most people can be trusted', example: 'Guests are welcomed warmly, while trust rests mostly on family and faith ties.' },
],
traits: [
{ title: 'Teranga', text: 'Generous hospitality: a visitor is offered a place at the bowl.' },
{ title: 'Long greetings', text: 'Asking after health and family comes before any business.' },
{ title: 'Faith', text: 'Sufi brotherhoods shape daily life, and Muslims and Christians share feasts.' },
{ title: 'Joking kinship', text: 'Certain families and peoples tease each other freely, which eases tension.' },
{ title: 'Elegance', text: 'Fine clothes are a point of pride, especially on feast days.' },
{ title: 'Wrestling', text: 'Laamb matches, with their charms and drums, are a national passion.' },
],
},
};
