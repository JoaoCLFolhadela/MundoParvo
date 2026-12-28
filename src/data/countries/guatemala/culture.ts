import type { Culture, Source } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import chuchitos from './dishes/chuchitos.jpg';
import pepian from './dishes/pepian.jpg';
import rellenitos from './dishes/rellenitos.jpg';
import rum from './drinks/rum.jpg';
import gallo from './drinks/gallo.jpg';
import atol from './drinks/atol.jpg';

const FB: Source = { name: 'CIA World Factbook: Guatemala', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/gt.json' };

export const culture: Culture = {
customs: { title: 'Customs', stats: [
{ label: 'Languages', value: 'Spanish', note: 'The only official language. The state also recognises 21 Maya languages, Xinca and Garifuna; K’iche’ and Q’eqchi’ are the largest.', confidence: 'official', source: FB },
{ label: 'National day', value: '15 September', note: 'Independence from Spain in 1821.', confidence: 'official', source: FB },
{ label: 'UNESCO World Heritage sites', value: '4', year: '2026', note: 'The newest, Tak’alik Ab’aj, was listed in 2023.', confidence: 'official', source: { name: 'Wikipedia: List of World Heritage Sites in Guatemala', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Guatemala' } },
] },
heritage,
dress,
gastronomy: {
about: 'Maya maize, beans, squash and chillies joined with Spanish meats and spices, and tortillas come with nearly every meal.',
ranking: { rank: 50, of: 100, score: 4.0, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ course: 'starter', name: 'Chuchitos', detail: 'Small firm maize tamales with meat and tomato sauce, wrapped in corn husks.', image: chuchitos, imageCredit: '' },
{ course: 'main', name: 'Pepián', detail: 'A thick stew of meat in a sauce of roasted seeds and chillies.', image: pepian, imageCredit: 'erwin.flores69, CC BY 2.0' },
{ course: 'dessert', name: 'Rellenitos', detail: 'Fried balls of mashed plantain filled with sweet black beans.', image: rellenitos, imageCredit: 'David Amsler, CC BY 2.0' },
],
drinks: [
{ name: 'Rum', kind: 'Spirit', detail: 'Dark rum made from sugarcane and aged in the cool highlands.', image: rum, imageCredit: 'George Arriola, CC BY-SA 2.0' },
{ name: 'Gallo', kind: 'Beer', detail: 'The best-known lager, with a rooster on its label.', image: gallo, imageCredit: 'Manuelacarvajal, CC BY-SA 4.0' },
{ name: 'Atol de elote', kind: 'Hot drink', detail: 'A thick, sweet drink of fresh maize.', image: atol, imageCredit: 'ottmarliebert.com, CC BY-SA 2.0' },
],
},
music: [
{ name: 'Marimba', detail: 'The national instrument, a wooden keyboard often played by several people at once.' },
{ name: 'Son guatemalteco', detail: 'A traditional dance tune, played on marimba at feasts.' },
{ name: 'Maya music', detail: 'Drum and reed flute pieces heard at village festivals.' },
{ name: 'Garifuna music', detail: 'Drumming and song, such as punta, on the Caribbean coast.' },
{ name: 'Pop and rock', detail: 'Singers such as Ricardo Arjona and Gaby Moreno are known abroad.' },
{ name: 'Holy Week marches', detail: 'Solemn brass band music that accompanies processions.' },
],
history: [
{ year: '250–900', event: 'Tikal and other Maya cities flourish in the northern forests.' },
{ year: '1524', event: 'Pedro de Alvarado leads the Spanish conquest of the highlands.' },
{ year: '1821', event: 'Central America declares independence from Spain.' },
{ year: '1871', event: 'A liberal revolution opens the way for a coffee economy.' },
{ year: '1944', event: 'A popular uprising begins ten years of democratic reform.' },
{ year: '1954', event: 'A coup backed by the United States removes President Jacobo Árbenz.' },
{ year: '1996', event: 'Peace accords end a 36-year civil war in which most victims were Maya.' },
{ year: '2023', event: 'Bernardo Arévalo wins the presidency on an anti-corruption platform.' },
],
behaviour: {
// Long-term orientation and indulgence have no published Hofstede score for Guatemala: our own estimates.
source: { name: 'Geert Hofstede, dimension data matrix', url: 'https://geerthofstede.com/research-and-vsm/dimension-data-matrix/' },
dimensions: [
{ id: 'powerDistance', name: 'Power distance', score: 95, low: 'Flat, equal', high: 'Hierarchical', example: 'Rank and family name carry great weight.' },
{ id: 'individualism', name: 'Individualism', score: 6, low: 'Group & family first', high: 'Self first', example: 'Family and community come before the single person.' },
{ id: 'achievement', name: 'Achievement drive', score: 37, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Getting along matters more than standing out.' },
{ id: 'uncertainty', name: 'Uncertainty avoidance', score: 99, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'Custom, faith and familiar ways are trusted over the unknown.' },
{ id: 'longTerm', name: 'Long-term orientation', score: 25, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Old customs are kept with pride.' },
{ id: 'indulgence', name: 'Indulgence', score: 65, low: 'Restrained', high: 'Enjoys life freely', example: 'Town feasts, music and fireworks are frequent and lively.' },
{ id: 'trust', name: 'Trust in strangers', score: 18, low: 'Careful with strangers', high: 'Most people can be trusted', year: '2022', note: 'Share saying "most people can be trusted" (Integrated Values Surveys).', example: 'Fewer than one in five say most people can be trusted.', source: { name: 'Our World in Data: self-reported trust attitudes', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' } },
],
traits: [
{ title: 'Politeness', text: 'Greetings and courteous forms of address matter, and blunt refusals are avoided.' },
{ title: 'Chapín', text: 'The friendly nickname Guatemalans use for themselves.' },
{ title: 'Family', text: 'Several generations often live close and help one another.' },
{ title: 'Faith', text: 'Catholic processions, lively evangelical churches and Maya rites are all part of daily life.' },
{ title: 'Weaving', text: 'Many Maya women weave on a backstrap loom, passing patterns down.' },
{ title: 'Fireworks', text: 'Firecrackers mark birthdays, feast days and Christmas.' },
],
},
};
