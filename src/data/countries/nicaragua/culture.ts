import type { Culture, Source } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import quesillo from './dishes/quesillo.jpg';
import nacatamal from './dishes/nacatamal.jpg';
import pioquinto from './dishes/pioquinto.jpg';
import pinolillo from './drinks/pinolillo.jpg';
import macua from './drinks/macua.jpg';
import florDeCana from './drinks/flor-de-cana.jpg';

const FB: Source = { name: 'CIA World Factbook: Nicaragua', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/nu.json' };
const HOF: Source = { name: 'Geert Hofstede, dimension data matrix (neighbouring countries)', url: 'https://geerthofstede.com/research-and-vsm/dimension-data-matrix/' };

export const culture: Culture = {
customs: { title: 'Customs', stats: [
{ label: 'Languages', value: 'Spanish', note: 'On the Caribbean coast Miskito, English Creole and other community languages also have official use.', confidence: 'official', source: FB },
{ label: 'National day', value: '15 September', note: 'Independence Day, marking the break with Spain in 1821.', confidence: 'official', source: FB },
{ label: 'UNESCO World Heritage sites', value: '2', year: '2026', note: 'Both are in León.', confidence: 'official', source: { name: 'Wikipedia: List of World Heritage Sites in Nicaragua', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Nicaragua' } },
] },
heritage,
dress,
gastronomy: {
about: 'Maize and beans are the base, with Indigenous and Spanish roots and coconut cooking on the Caribbean coast.',
ranking: { rank: 50, of: 100, score: 4.0, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank not read; kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ course: 'starter', name: 'Quesillo', detail: 'Soft cheese wrapped in a tortilla with pickled onion and sour cream.', image: quesillo, imageCredit: '' },
{ course: 'main', name: 'Nacatamal', detail: 'A large maize parcel with pork, rice and potato, steamed in plantain leaves.', image: nacatamal, imageCredit: 'MiguelRamirez77, CC BY-SA 4.0' },
{ course: 'dessert', name: 'Pío Quinto', detail: 'Sponge cake soaked in rum syrup under a custard with cinnamon.', image: pioquinto, imageCredit: '' },
],
drinks: [
{ name: 'Pinolillo', kind: 'Cold drink', detail: 'Toasted ground maize and cacao stirred into water or milk.', image: pinolillo, imageCredit: 'LittleT889, CC BY-SA 4.0' },
{ name: 'Macuá', kind: 'Cocktail', image: macua, frame: 'drawn', imageCredit: '', detail: 'White rum with guava and lemon juice.' },
{ name: 'Flor de Caña', kind: 'Rum', image: florDeCana, frame: 'drawn', imageCredit: '', detail: 'The best-known rum, made at Chichigalpa.' },
],
},
music: [
{ name: 'Marimba', detail: 'The wooden keyboard at the heart of Pacific folk music, especially in Masaya.' },
{ name: 'Son nica', detail: 'A national song style shaped by Camilo Zapata.' },
{ name: 'Palo de Mayo', detail: 'Lively Creole May dance music from Bluefields.' },
{ name: 'Chicheros', detail: 'Brass and drum bands that play at town festivals.' },
{ name: 'Testimonial song', detail: 'Songs of the revolution years, led by Carlos Mejía Godoy.' },
{ name: 'Mazurka of the north', detail: 'Fiddle and guitar dances from the highlands.' },
],
history: [
{ year: '1524', event: 'Francisco Hernández de Córdoba founds Granada and León for Spain.' },
{ year: '1821', event: 'Central America declares independence from Spain.' },
{ year: '1856', event: 'The American adventurer William Walker makes himself president; he is driven out in 1857.' },
{ year: '1912', event: 'United States marines arrive and stay, with one short break, until 1933.' },
{ year: '1937', event: 'Anastasio Somoza García becomes president, starting over four decades of family rule.' },
{ year: '1979', event: 'The Sandinista revolution overthrows the Somozas; war with the Contra rebels follows.' },
{ year: '1990', event: 'Violeta Chamorro defeats Ortega at the polls.' },
{ year: '2018', event: 'Mass protests are crushed, with hundreds killed.' },
],
behaviour: {
// No Hofstede scores are published for Nicaragua: the six dimensions are estimated from its Central American neighbours.
source: HOF,
dimensions: [
{ id: 'powerDistance', name: 'Power distance', score: 75, low: 'Flat, equal', high: 'Hierarchical', example: 'Bosses and elders are addressed with marked respect.' },
{ id: 'individualism', name: 'Individualism', score: 18, low: 'Group & family first', high: 'Self first', example: 'Relatives share homes, costs and money sent from abroad.' },
{ id: 'achievement', name: 'Achievement drive', score: 40, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Good relations count for as much as getting ahead.' },
{ id: 'uncertainty', name: 'Uncertainty avoidance', score: 80, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'Familiar people and customs are preferred to risk.' },
{ id: 'longTerm', name: 'Long-term orientation', score: 25, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Tradition and present needs come first.' },
{ id: 'indulgence', name: 'Indulgence', score: 70, low: 'Restrained', high: 'Enjoys life freely', example: 'Saints’ festivals fill towns with music and dancing.' },
{ id: 'trust', name: 'Trust in strangers', score: 4, low: 'Careful with strangers', high: 'Most people can be trusted', year: '2022', note: 'Share saying "most people can be trusted" (Integrated Values Surveys).', example: 'Very few say most people can be trusted.', source: { name: 'Our World in Data: self-reported trust attitudes', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' } },
],
traits: [
{ title: 'Poetry', text: 'Rubén Darío is a national hero, and writing verse is widely admired.' },
{ title: 'Baseball', text: 'The most loved sport, with a winter league and full town stadiums.' },
{ title: 'Satire', text: 'The old play El Güegüense celebrates outwitting authority with wordplay.' },
{ title: 'La Purísima', text: 'In early December homes build altars to the Virgin and hand out sweets to singers.' },
{ title: 'Vos', text: 'People commonly say vos rather than tú.' },
{ title: 'Family ties', text: 'Many households depend on relatives working abroad.' },
],
},
};
