import type { Culture, Source } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import empanada from './dishes/empanada.jpg';
import pasteldechoclo from './dishes/pasteldechoclo.jpg';
import lecheasada from './dishes/lecheasada.jpg';
import mote from './drinks/mote.jpg';
import terremoto from './drinks/terremoto.jpg';
import carmenere from './drinks/carmenere.jpg';

const FB: Source = { name: 'CIA World Factbook: Chile', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/south-america/ci.json' };

export const culture: Culture = {
customs: { title: 'Customs', stats: [
{ label: 'Languages', value: 'Spanish', note: 'The official language. Mapudungun, Aymara, Quechua and Rapa Nui are also spoken.', confidence: 'official', source: FB },
{ label: 'National day', value: '18 September', note: 'Marks the first national government of 1810; the celebrations are called Fiestas Patrias.', confidence: 'official', source: FB },
{ label: 'UNESCO World Heritage sites', value: '7', year: '2026', note: 'All are listed for their cultural value.', confidence: 'official', source: { name: 'Wikipedia: List of World Heritage Sites in Chile', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Chile' } },
] },
heritage,
dress,
gastronomy: {
about: 'Farm cooking of maize, beans and squash joined to Spanish meats and wine, with plenty of seafood from the long coast.',
ranking: { rank: 50, of: 100, score: 4.0, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ course: 'starter', name: 'Empanada de pino', detail: 'A baked pastry filled with chopped beef, onion, egg and an olive.', image: empanada, imageCredit: 'J B from Champaign, IL, USA, CC BY 2.0' },
{ course: 'main', name: 'Pastel de choclo', detail: 'A pie of beef and chicken under a sweet maize crust, baked in clay.', image: pasteldechoclo, imageCredit: 'Paloma Baytelman from Santiago, Chile, CC BY-SA 2.0' },
{ course: 'dessert', name: 'Leche asada', detail: 'A baked milk and egg custard with caramel.', image: lecheasada, imageCredit: 'Maythiare330, CC BY-SA 4.0' },
],
drinks: [
{ name: 'Carménère', kind: 'Wine', detail: 'A red grape from Bordeaux that was rediscovered in Chile in 1994.', image: carmenere, imageCredit: 'Lebowskyclone, CC BY-SA 3.0' },
{ name: 'Mote con huesillo', kind: 'Soft drink', detail: 'Sweet juice with dried peach and cooked wheat, sold on summer streets.', image: mote, imageCredit: 'Nellu Mazilu from Mobile, Terra, Sol, Milky Way, CC BY 2.0' },
{ name: 'Terremoto', kind: 'Cocktail', detail: 'Young white wine with pineapple ice cream; the name means earthquake.', image: terremoto, imageCredit: 'David Berkowitz from New York, NY, USA, CC BY 2.0' },
],
},
music: [
{ name: 'Cueca', detail: 'The national dance, a courtship played out with handkerchiefs.' },
{ name: 'Nueva canción', detail: 'Folk song with a social voice, led by Violeta Parra and Víctor Jara.' },
{ name: 'Tonada', detail: 'A gentle sung melody of the countryside.' },
{ name: 'Cumbia', detail: 'The Chilean style fills parties and festivals.' },
{ name: 'Rock and pop', detail: 'Bands such as Los Jaivas and Los Prisioneros are national favourites.' },
{ name: 'Classical', detail: 'The pianist Claudio Arrau became world famous.' },
],
history: [
{ year: '1541', event: 'Pedro de Valdivia founds Santiago.' },
{ year: '1818', event: 'Independence from Spain is declared, and won at the Battle of Maipú.' },
{ year: '1884', event: 'The War of the Pacific ends with Chile gaining the nitrate-rich north.' },
{ year: '1888', event: 'Chile annexes Easter Island.' },
{ year: '1960', event: 'The strongest earthquake ever measured strikes near Valdivia.' },
{ year: '1973', event: 'A military coup brings Augusto Pinochet to power.' },
{ year: '1990', event: 'Democracy returns after a 1988 vote against Pinochet.' },
{ year: '2019', event: 'Mass protests lead to two attempts at a new constitution.' },
],
behaviour: {
source: { name: 'Geert Hofstede, dimension data matrix (6 dimensions)', url: 'https://geerthofstede.com/research-and-vsm/dimension-data-matrix/' },
dimensions: [
{ id: 'powerDistance', name: 'Power distance', score: 63, low: 'Flat, equal', high: 'Hierarchical', example: 'Rank and family background carry weight.' },
{ id: 'individualism', name: 'Individualism', score: 23, low: 'Group & family first', high: 'Self first', example: 'Family and close circles come first.' },
{ id: 'achievement', name: 'Achievement drive', score: 28, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Modesty and good relations are valued.' },
{ id: 'uncertainty', name: 'Uncertainty avoidance', score: 86, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'Rules, paperwork and secure jobs matter a lot.' },
{ id: 'longTerm', name: 'Long-term orientation', score: 31, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Custom is respected and quick results liked.' },
{ id: 'indulgence', name: 'Indulgence', score: 68, low: 'Restrained', high: 'Enjoys life freely', example: 'Weekend barbecues and holidays are cherished.' },
{ id: 'trust', name: 'Trust in strangers', score: 13, low: 'Careful with strangers', high: 'Most people can be trusted', year: '2022', note: 'Share saying "most people can be trusted" (Integrated Values Surveys).', example: 'Few say most people can be trusted.', source: { name: 'Our World in Data: self-reported trust attitudes', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' } },
],
traits: [
{ title: 'Once', text: 'A light evening meal of bread, avocado and tea often replaces dinner.' },
{ title: 'Asado', text: 'Barbecues gather family and friends.' },
{ title: 'Fiestas Patrias', text: 'In September, fairs fill with dancing, kites and food.' },
{ title: 'Poetry', text: 'Gabriela Mistral and Pablo Neruda both won the Nobel Prize.' },
{ title: 'Quake calm', text: 'Strong tremors are a fact of life, and buildings and drills reflect it.' },
{ title: 'Own slang', text: 'Fast speech and words like “po” mark Chilean Spanish.' },
],
},
};
