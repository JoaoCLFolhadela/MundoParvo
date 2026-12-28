import type { Culture, Source } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import soya from './dishes/soya.jpg';
import ndole from './dishes/ndole.jpg';
import puffpuff from './dishes/puffpuff.jpg';
import palmwine from './drinks/palmwine.jpg';
import folere from './drinks/folere.jpg';
import bilbil from './drinks/bilbil.jpg';

const FB: Source = { name: 'CIA World Factbook: Cameroon', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/cm.json' };

export const culture: Culture = {
customs: { title: 'Customs', stats: [
{ label: 'Languages', value: 'French, English', note: 'Both are official. More than 200 local languages are spoken, and Pidgin English and Fula are widely used.', confidence: 'official', source: FB },
{ label: 'National day', value: '20 May', note: 'State Unification Day, marking the end of the federation in 1972.', confidence: 'official', source: FB },
{ label: 'UNESCO World Heritage sites', value: '3', year: '2026', note: 'The newest, in the Mandara Mountains, was listed in 2025.', confidence: 'official', source: { name: 'Wikipedia: List of World Heritage Sites in Cameroon', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Cameroon' } },
] },
heritage,
dress,
gastronomy: {
about: 'Cassava, plantain, maize and millet with rich leaf and peanut sauces, fish on the coast and grilled meat everywhere.',
ranking: { rank: 50, of: 100, score: 4.0, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ course: 'starter', name: 'Soya', detail: 'Skewers of spiced grilled beef sold at roadside stalls in the evening.', image: soya, imageCredit: 'WhisperToMe, CC0' },
{ course: 'main', name: 'Ndolé', detail: 'Bitterleaf stewed with ground peanuts, with meat, fish or prawns.', image: ndole, imageCredit: 'Coco lago, CC BY-SA 4.0' },
{ course: 'dessert', name: 'Puff-puff', detail: 'Round balls of fried dough, sweet and soft, eaten at any hour.', image: puffpuff, imageCredit: 'Afrolems ; cropped by Off-shell, CC BY-SA 4.0' },
],
drinks: [
{ name: 'Palm wine', kind: 'Fermented sap', detail: 'Sap tapped from palm trees, sweet when fresh and stronger by evening.', image: palmwine, imageCredit: 'Dhruvarahjs at ml.wikipedia, CC BY 3.0' },
{ name: 'Foléré', kind: 'Soft drink', detail: 'A deep red, chilled drink of hibiscus flowers, often with ginger or mint.', image: folere, frame: 'drawn', imageCredit: '' },
{ name: 'Bil-bil', kind: 'Millet beer', detail: 'A cloudy home-brewed beer of the north, served in calabashes.', image: bilbil, frame: 'drawn', imageCredit: '' },
],
},
music: [
{ name: 'Makossa', detail: 'Dance music of Douala, carried abroad by Manu Dibango.' },
{ name: 'Bikutsi', detail: 'Fast, driving rhythm of the Beti around Yaoundé.' },
{ name: 'Assiko', detail: 'Guitar and bottle percussion with quick hip movements.' },
{ name: 'Mangambeu', detail: 'Festive rhythm of the Bamileke in the west.' },
{ name: 'Bend skin', detail: 'Lively western style, popular in the 1990s.' },
{ name: 'Gospel and choirs', detail: 'Church singing fills Sundays across the south.' },
],
history: [
{ year: '1472', event: 'Portuguese sailors reach the Wouri river and name it for its prawns.' },
{ year: '1884', event: 'Germany signs treaties with Duala chiefs and creates Kamerun.' },
{ year: '1919', event: 'After the German defeat, France and Britain divide the territory.' },
{ year: '1960', event: 'French Cameroon becomes independent under Ahmadou Ahidjo.' },
{ year: '1961', event: 'The southern part of British Cameroons joins in a federation.' },
{ year: '1972', event: 'The federation gives way to a single state.' },
{ year: '1982', event: 'Paul Biya succeeds Ahidjo as president.' },
{ year: '2017', event: 'Unrest in the English-speaking regions turns into armed conflict.' },
],
// No published Hofstede scores or trust survey figure for Cameroon: every score here is an estimate,
// judged from neighbouring West African countries.
behaviour: {
source: { name: 'Geert Hofstede, dimension data matrix (6 dimensions)', url: 'https://geerthofstede.com/research-and-vsm/dimension-data-matrix/' },
dimensions: [
{ id: 'powerDistance', name: 'Power distance', score: 80, low: 'Flat, equal', high: 'Hierarchical', example: 'Elders, chiefs and bosses are shown great respect.' },
{ id: 'individualism', name: 'Individualism', score: 20, low: 'Group & family first', high: 'Self first', example: 'Earnings are often shared with a wide family.' },
{ id: 'achievement', name: 'Achievement drive', score: 45, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Success matters, and so does looking after one’s own.' },
{ id: 'uncertainty', name: 'Uncertainty avoidance', score: 55, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'People improvise, yet lean on custom and faith.' },
{ id: 'longTerm', name: 'Long-term orientation', score: 15, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Tradition and ancestors carry weight.' },
{ id: 'indulgence', name: 'Indulgence', score: 60, low: 'Restrained', high: 'Enjoys life freely', example: 'Music, dancing and feasts are part of daily life.' },
{ id: 'trust', name: 'Trust in strangers', score: 13, low: 'Careful with strangers', high: 'Most people can be trusted', note: 'How readily people trust those they do not know.', example: 'Trust rests mainly on family, village and faith.' },
],
traits: [
{ title: 'Football', text: 'The Indomitable Lions unite the country like little else.' },
{ title: 'Hospitality', text: 'Guests are fed first and visits need no appointment.' },
{ title: 'Two languages', text: 'French leads in most regions and English in two, each with its own schools and courts.' },
{ title: 'Respect for elders', text: 'Greetings come before business, especially with older people.' },
{ title: 'Tontines', text: 'Savings circles among friends and kin fund weddings, houses and firms.' },
{ title: 'Resourcefulness', text: 'Many juggle several small jobs to get by.' },
],
},
};
