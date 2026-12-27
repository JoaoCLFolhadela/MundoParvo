import type { Culture, Source } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import lumpia from './dishes/lumpia.jpg';
import adobo from './dishes/adobo.jpg';
import halohalo from './dishes/halohalo.jpg';
import lambanog from './drinks/lambanog.jpg';
import calamansi from './drinks/calamansi.jpg';
import barako from './drinks/barako.jpg';

const FB: Source = { name: 'CIA World Factbook: Philippines', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/rp.json' };
const HOF = 'https://geerthofstede.com/research-and-vsm/dimension-data-matrix/';

export const culture: Culture = {
customs: { title: 'Customs', stats: [
{ label: 'Languages', value: 'Filipino, English', note: 'Filipino is based on Tagalog. Cebuano, Ilocano, Hiligaynon and many other languages are spoken at home.', confidence: 'official', source: FB },
{ label: 'National day', value: '12 June', note: 'Independence Day, marking the 1898 declaration against Spain.', confidence: 'official', source: FB },
{ label: 'UNESCO World Heritage sites', value: '6', year: '2026', note: 'Three cultural and three natural.', confidence: 'official', source: { name: 'UNESCO: Philippines', url: 'https://whc.unesco.org/en/statesparties/ph' } },
] },
heritage,
dress,
gastronomy: {
about: 'Built on rice, with sour, salty and sweet flavours from native, Chinese, Spanish and American kitchens.',
ranking: { rank: 50, of: 100, score: 4.0, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ course: 'starter', name: 'Lumpia', detail: 'Thin crisp rolls of pork and vegetables, a party favourite.', image: lumpia, imageCredit: 'Roderick Suñaz Sumalinog, CC BY-SA 4.0' },
{ course: 'main', name: 'Adobo', detail: 'Chicken or pork simmered in vinegar, soy sauce and garlic.', image: adobo, imageCredit: 'Joy D. Ganaden, CC BY-SA 4.0' },
{ course: 'dessert', name: 'Halo-halo', detail: 'Shaved ice with milk, sweet beans, fruit, jelly and purple yam.', image: halohalo, imageCredit: 'Herbertkikoy, CC BY-SA 4.0' },
],
drinks: [
{ name: 'Lambanog', kind: 'Spirit', detail: 'A strong clear spirit distilled from coconut sap.', image: lambanog, imageCredit: 'Unknown author, CC BY-SA 4.0' },
{ name: 'Calamansi juice', kind: 'Soft drink', detail: 'A sharp, sweetened drink from a tiny local citrus.', image: calamansi, imageCredit: 'Krzysztof Ziarnek, Kenraiz, CC BY-SA 4.0' },
{ name: 'Kapeng barako', kind: 'Hot drink', detail: 'A strong coffee from Liberica beans grown around Batangas.', image: barako, imageCredit: 'Yvette Tan, CC BY 2.0' },
],
},
music: [
{ name: 'OPM', detail: 'Original Pilipino Music, the home-grown pop of ballads and love songs.' },
{ name: 'Kundiman', detail: 'Tender love songs that also carried patriotic feeling.' },
{ name: 'Rondalla', detail: 'Ensembles of plucked strings.' },
{ name: 'Kulintang', detail: 'Rows of small gongs played in Mindanao.' },
{ name: 'Manila sound', detail: 'Breezy 1970s pop mixing disco and funk.' },
{ name: 'Pinoy rock', detail: 'Bands such as Eraserheads are household names.' },
],
history: [
{ year: '1521', event: 'Magellan arrives and is killed at Mactan.' },
{ year: '1565', event: 'Legazpi begins Spanish rule, later centred on Manila.' },
{ year: '1896', event: 'Revolution against Spain breaks out; José Rizal is executed.' },
{ year: '1898', event: 'Independence is declared, but Spain hands the islands to the United States.' },
{ year: '1942', event: 'Japan occupies the islands during the Second World War.' },
{ year: '1946', event: 'The United States recognises independence.' },
{ year: '1972', event: 'Ferdinand Marcos declares martial law.' },
{ year: '1986', event: 'The People Power revolution ends his rule.' },
],
behaviour: {
source: { name: 'Geert Hofstede, dimension data matrix (6 dimensions)', url: HOF },
dimensions: [
{ id: 'powerDistance', name: 'Power distance', score: 94, low: 'Flat, equal', high: 'Hierarchical', example: 'Elders and bosses are addressed with marked respect.' },
{ id: 'individualism', name: 'Individualism', score: 32, low: 'Group & family first', high: 'Self first', example: 'Family duty guides many choices, including working abroad.' },
{ id: 'achievement', name: 'Achievement drive', score: 64, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Degrees and career success bring pride to the whole family.' },
{ id: 'uncertainty', name: 'Uncertainty avoidance', score: 44, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'Plans bend easily, and people improvise.' },
{ id: 'longTerm', name: 'Long-term orientation', score: 27, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Feasts and traditions are kept up, even when money is tight.' },
{ id: 'indulgence', name: 'Indulgence', score: 42, low: 'Restrained', high: 'Enjoys life freely', example: 'Joy and restraint sit side by side.' },
{ id: 'trust', name: 'Trust in strangers', score: 5, low: 'Careful with strangers', high: 'Most people can be trusted', year: '2022', note: 'Share saying "most people can be trusted" (Integrated Values Surveys).', example: 'Very few say most people can be trusted.', source: { name: 'Our World in Data: self-reported trust attitudes', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' } },
],
traits: [
{ title: 'Bayanihan', text: 'Neighbours pitching in together, once even to carry a whole house.' },
{ title: 'Pakikisama', text: 'Getting along and keeping harmony matter a great deal.' },
{ title: 'Utang na loob', text: 'A debt of gratitude that is remembered and repaid.' },
{ title: 'Hospitality', text: 'Guests are pressed to eat before anything else.' },
{ title: 'Fiestas', text: 'Towns honour their patron saints with processions and food.' },
{ title: 'Karaoke', text: 'Singing is a favourite pastime at home and at parties.' },
],
},
};
