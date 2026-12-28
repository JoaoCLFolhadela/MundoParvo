import type { Culture, Source } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import akara from './dishes/akara.jpg';
import amiwo from './dishes/amiwo.jpg';
import yovodoko from './dishes/yovodoko.jpg';
import bissap from './drinks/bissap.jpg';
import tchouk from './drinks/tchouk.jpg';
import sodabi from './drinks/sodabi.jpg';

const FB: Source = { name: 'CIA World Factbook: Benin', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/bn.json' };

export const culture: Culture = {
customs: { title: 'Customs', stats: [
{ label: 'Languages', value: 'French', note: 'The official language. Some fifty others are spoken, Fon and Yoruba widely in the south and Bariba and Fulfulde in the north.', confidence: 'official', source: FB },
{ label: 'National day', value: '1 August', note: 'Independence from France in 1960.', confidence: 'official', source: FB },
{ label: 'UNESCO World Heritage sites', value: '3', year: '2026', note: 'Two cultural and one natural, two of them shared with neighbours.', confidence: 'official', source: { name: 'Wikipedia: List of World Heritage Sites in Benin', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Benin' } },
] },
heritage,
dress,
gastronomy: {
about: 'Maize dough in the south and pounded yam in the north, eaten with tomato, peanut or leaf sauces, fish, chicken or cheese.',
ranking: { rank: 50, of: 100, score: 4.0, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ course: 'starter', name: 'Akara', detail: 'Fritters of crushed black-eyed peas fried in palm or peanut oil.', image: akara, imageCredit: 'AkinkuotuFunmi, CC BY-SA 4.0' },
{ course: 'main', name: 'Amiwo with chicken', detail: 'Red maize dough cooked with tomato, onion and pepper, a dish for guests and feasts.', image: amiwo, imageCredit: 'Adoscam, CC BY-SA 4.0' },
{ course: 'dessert', name: 'Yovo doko', detail: 'Small round sweet fritters sold by the roadside.', image: yovodoko, imageCredit: 'Afrolems ; cropped by Off-shell, CC BY-SA 4.0' },
],
drinks: [
{ name: 'Sodabi', kind: 'Spirit', image: sodabi, frame: 'drawn', imageCredit: '', detail: 'Clear, strong liquor distilled from palm wine.' },
{ name: 'Bissap', kind: 'Cold drink', detail: 'Deep red hibiscus flowers steeped and sweetened.', image: bissap, imageCredit: 'Emna Mizouni, CC BY-SA 4.0' },
{ name: 'Tchoukoutou', kind: 'Beer', detail: 'Cloudy sorghum beer of the north, served in calabashes.', image: tchouk, imageCredit: 'Jwbtravel, Public domain' },
],
},
music: [
{ name: 'Vodun drumming', detail: 'Drums, bells and chants that call each spirit in its own rhythm.' },
{ name: 'Zinli', detail: 'Stately Fon drum music from Abomey, tied to royal mourning.' },
{ name: 'Tchinkoumé', detail: 'Mourning music played with calabashes on water, later made popular as tchink system.' },
{ name: 'Afro-funk', detail: 'Orchestre Poly-Rythmo of Cotonou mixed Vodun rhythms with funk in the 1970s.' },
{ name: 'Brass bands', detail: 'Gangbé Brass Band carries local rhythms on horns.' },
{ name: 'World pop', detail: 'Angélique Kidjo, born in Benin, is a winner of several Grammy awards.' },
],
history: [
{ year: '1600s', event: 'The kingdom of Dahomey grows up around Abomey.' },
{ year: '1727', event: 'Dahomey takes the port of Ouidah and deepens its part in the Atlantic slave trade.' },
{ year: '1894', event: 'France defeats King Béhanzin and takes control of Dahomey.' },
{ year: '1960', event: 'Dahomey becomes independent; years of coups follow.' },
{ year: '1972', event: 'Mathieu Kérékou seizes power and later declares a Marxist state, renamed Benin in 1975.' },
{ year: '1990', event: 'A national conference opens the way to multi-party democracy.' },
{ year: '2021', event: 'France returns 26 royal treasures taken from Abomey.' },
{ year: '2026', event: 'Romuald Wadagni succeeds Patrice Talon as president.' },
],
behaviour: {
source: { name: 'Geert Hofstede, dimension data matrix (6 dimensions)', url: 'https://geerthofstede.com/research-and-vsm/dimension-data-matrix/' },
// Estimates: no Hofstede scores or trust survey are published for Benin; scores follow the West African regional figures.
dimensions: [
{ id: 'powerDistance', name: 'Power distance', score: 75, low: 'Flat, equal', high: 'Hierarchical', example: 'Elders, chiefs and traditional kings are greeted with marked respect.' },
{ id: 'individualism', name: 'Individualism', score: 20, low: 'Group & family first', high: 'Self first', example: 'The wide family shares costs, child-raising and loyalty.' },
{ id: 'achievement', name: 'Achievement drive', score: 45, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Market trade is keen, yet generosity earns standing.' },
{ id: 'uncertainty', name: 'Uncertainty avoidance', score: 55, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'Custom, faith and divination help people face the unknown.' },
{ id: 'longTerm', name: 'Long-term orientation', score: 15, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Ancestors are honoured and old rites are kept alive.' },
{ id: 'indulgence', name: 'Indulgence', score: 60, low: 'Restrained', high: 'Enjoys life freely', example: 'Festivals, funerals and ceremonies fill streets with dance.' },
{ id: 'trust', name: 'Trust in strangers', score: 12, low: 'Careful with strangers', high: 'Most people can be trusted', note: 'No comparable survey of this is charted for Benin.', example: 'Trust runs through kin, neighbours and faith.' },
],
traits: [
{ title: 'Greetings', text: 'Asking after family and health comes before any business.' },
{ title: 'Vodun', text: 'The old religion of spirits is practised openly and has its own public holiday in January.' },
{ title: 'Market women', text: 'Women run much of the trade, above all in the great markets of the south.' },
{ title: 'Motorbike taxis', text: 'Drivers in coloured shirts, called zémidjan, carry people everywhere in town.' },
{ title: 'Royal memory', text: 'Courts of kings and chiefs still hold ceremonial standing.' },
{ title: 'Masquerades', text: 'Egungun dancers in layered cloth bring the ancestors among the living.' },
],
},
};
