import type { Culture, Source } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import aloko from './dishes/aloko.jpg';
import cassavaleaf from './dishes/cassavaleaf.jpg';
import thiakry from './dishes/thiakry.jpg';
import bissap from './drinks/bissap.jpg';
import gingerJuice from './drinks/ginger-juice.jpg';
import attaya from './drinks/attaya.jpg';

const FB: Source = { name: 'CIA World Factbook: Guinea', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/gv.json' };

export const culture: Culture = {
customs: { title: 'Customs', stats: [
{ label: 'Languages', value: 'French and 8 local', note: 'The 2025 constitution made Susu, Fula, Malinke, Kissi, Kpelle, Toma, Landuma and Badiaranke official beside French, which stays the working language.', confidence: 'official', source: { name: 'Wikipedia: Guinea', url: 'https://en.wikipedia.org/wiki/Guinea#Languages' } },
{ label: 'National day', value: '2 October', note: 'Independence from France in 1958.', confidence: 'official', source: FB },
{ label: 'UNESCO World Heritage sites', value: '1', year: '2026', note: 'Mount Nimba, shared with Ivory Coast, listed as in danger since 1992.', confidence: 'official', source: { name: 'Wikipedia: List of World Heritage Sites in Guinea', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Guinea' } },
] },
heritage,
dress,
gastronomy: {
about: 'Rice at the centre, with sauces of leaves, peanuts or palm oil, plus cassava, fonio, plantain and fish from the coast.',
ranking: { rank: 50, of: 100, score: 4.0, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ course: 'starter', name: 'Aloko', detail: 'Fried ripe plantain, often with a hot pepper sauce, sold at street stalls.', image: aloko, imageCredit: '' },
{ course: 'main', name: 'Rice with cassava leaf sauce', detail: 'Pounded cassava leaves stewed with palm oil or peanut and often smoked fish.', image: cassavaleaf, imageCredit: '' },
{ course: 'dessert', name: 'Thiakry', detail: 'Steamed millet grains folded into sweetened sour milk or yoghurt.', image: thiakry, imageCredit: 'Atamari, CC BY-SA 3.0' },
],
drinks: [
{ name: 'Ginger juice', kind: 'Soft drink', image: gingerJuice, frame: 'drawn', imageCredit: '', detail: 'Fiery pressed ginger, sweetened and served cold.' },
{ name: 'Bissap', kind: 'Soft drink', detail: 'A deep red drink of hibiscus flowers.', image: bissap, imageCredit: 'Emna Mizouni, CC BY-SA 4.0' },
{ name: 'Attaya', kind: 'Hot drink', image: attaya, frame: 'drawn', imageCredit: '', detail: 'Strong sweet green tea, brewed slowly in rounds among friends.' },
],
},
music: [
{ name: 'Griot song', detail: 'Hereditary singers, the jeli, keep family histories in music.' },
{ name: 'Kora', detail: 'A harp-lute of 21 strings from the Mande world.' },
{ name: 'Balafon', detail: 'A wooden xylophone. The old Sosso-Bala of Niagassola is honoured by UNESCO.' },
{ name: 'Djembe', detail: 'The goblet drum; Guinean masters such as Mamady Keïta spread it worldwide.' },
{ name: 'Bembeya Jazz', detail: 'A state-backed dance band of the 1960s that modernised Mande tunes.' },
{ name: 'Mory Kanté', detail: 'His song Yé ké yé ké was a hit across Europe in the late 1980s.' },
],
history: [
{ year: '1235', event: 'Sundiata Keita defeats the Sosso and builds the Mali Empire, which includes Upper Guinea.' },
{ year: '1720s', event: 'Fula Muslims found the Imamate of Fouta Djallon.' },
{ year: '1898', event: 'The French capture Samory Touré, who had resisted them for years.' },
{ year: '1958', event: 'Guinea votes No to de Gaulle’s community and becomes independent under Sékou Touré.' },
{ year: '1984', event: 'Touré dies and Colonel Lansana Conté takes power.' },
{ year: '2010', event: 'Alpha Condé wins the first freely contested presidential election.' },
{ year: '2021', event: 'Colonel Mamady Doumbouya overthrows Condé.' },
{ year: '2026', event: 'Doumbouya is sworn in as elected president under a new constitution.' },
],
// No published Hofstede scores for Guinea, and no trust survey: all seven are estimates,
// the six dimensions leaning on the published West Africa regional scores.
behaviour: {
source: { name: 'Geert Hofstede, dimension data matrix (6 dimensions)', url: 'https://geerthofstede.com/research-and-vsm/dimension-data-matrix/' },
dimensions: [
{ id: 'powerDistance', name: 'Power distance', score: 77, low: 'Flat, equal', high: 'Hierarchical', example: 'Elders and office holders are addressed with marked respect.' },
{ id: 'individualism', name: 'Individualism', score: 20, low: 'Group & family first', high: 'Self first', example: 'Earnings are often shared across a wide family.' },
{ id: 'achievement', name: 'Achievement drive', score: 46, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Success counts, and so does keeping good relations.' },
{ id: 'uncertainty', name: 'Uncertainty avoidance', score: 54, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'Custom guides much, while daily life calls for improvising.' },
{ id: 'longTerm', name: 'Long-term orientation', score: 9, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Tradition and present duties come first.' },
{ id: 'indulgence', name: 'Indulgence', score: 78, low: 'Restrained', high: 'Enjoys life freely', example: 'Music, dance and long visits fill free time.' },
{ id: 'trust', name: 'Trust in strangers', score: 15, low: 'Careful with strangers', high: 'Most people can be trusted', example: 'Trust rests mostly on family, neighbours and known contacts.' },
],
traits: [
{ title: 'Greetings', text: 'Long greetings asking after family and health come before any business.' },
{ title: 'Hospitality', text: 'A visitor is offered water and often invited to share the meal.' },
{ title: 'Joking cousins', text: 'Certain family names may tease each other freely, which eases tension.' },
{ title: 'Faith', text: 'Friday prayers and Muslim feasts set much of the rhythm of life.' },
{ title: 'Football', text: 'The national team, the Syli Nationale, draws passionate support.' },
{ title: 'Right hand', text: 'Food and gifts are passed with the right hand.' },
],
},
};
