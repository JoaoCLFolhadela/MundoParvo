import type { Culture, Source } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import locro from './dishes/locro.jpg';
import encebollado from './dishes/encebollado.jpg';
import espumilla from './dishes/espumilla.jpg';
import canelazo from './drinks/canelazo.jpg';
import coladamorada from './drinks/coladamorada.jpg';
import pilsener from './drinks/pilsener.jpg';

const FB: Source = { name: 'CIA World Factbook: Ecuador', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/south-america/ec.json' };
const HOF: Source = { name: 'CORE, Hofstede scores', url: 'https://core.ac.uk/download/353952264.pdf' };
const NEAR = 'Average of the scores for Colombia and Peru.';

export const culture: Culture = {
customs: { title: 'Customs', stats: [
{ label: 'Languages', value: 'Spanish', note: 'The official language. Kichwa and Shuar are official for dealings between cultures.', confidence: 'official', source: FB },
{ label: 'National day', value: '10 August', note: 'Marks Quito’s first call for independence in 1809.', confidence: 'official', source: FB },
{ label: 'UNESCO World Heritage sites', value: '5', year: '2026', note: 'Two natural, two city centres and the Inca road shared with five neighbours.', confidence: 'official', source: { name: 'Wikipedia: List of World Heritage Sites in Ecuador', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Ecuador' } },
] },
heritage,
dress,
gastronomy: {
about: 'Potatoes, maize and pork in the mountains, plantain, fish and seafood on the coast, and cassava and river fish in the Amazon.',
ranking: { rank: 50, of: 100, score: 4.0, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ course: 'starter', name: 'Locro de papa', detail: 'A thick potato and cheese soup served with avocado.', image: locro, imageCredit: 'Matías Repetto/GCBA, CC BY 2.5 ar' },
{ course: 'main', name: 'Encebollado', detail: 'Tuna and cassava soup heaped with pickled red onion, loved on the coast.', image: encebollado, imageCredit: 'Ministerio de Turismo Ecuador from Ecuador, CC BY-SA 2.0' },
{ course: 'dessert', name: 'Espumilla', detail: 'A light whipped cream of guava and egg white, sold in cones.', image: espumilla, imageCredit: 'LittleT889, CC BY 4.0' },
],
drinks: [
{ name: 'Canelazo', kind: 'Hot drink', detail: 'Cane spirit warmed with cinnamon, sugar and fruit on cold Andean nights.', image: canelazo, imageCredit: 'momentcaptured1 from NYC, USA, CC BY 2.0' },
{ name: 'Pilsener', kind: 'Beer', image: pilsener, frame: 'drawn', imageCredit: '', detail: 'The best-known national lager, brewed since 1913.' },
{ name: 'Colada morada', kind: 'Hot drink', detail: 'A thick purple maize and fruit drink for the Day of the Dead.', image: coladamorada, imageCredit: 'Juan Jorge Arellano Lima, Perú, CC BY-SA 2.0' },
],
},
music: [
{ name: 'Pasillo', detail: 'Slow, wistful songs, the national style, honoured by UNESCO.' },
{ name: 'Sanjuanito', detail: 'A lively Andean dance tune with Indigenous roots.' },
{ name: 'Marimba', detail: 'Afro-Ecuadorian drums, voices and wooden keys from Esmeraldas.' },
{ name: 'Bomba', detail: 'Drum music and dance of the Chota valley.' },
{ name: 'Albazo', detail: 'Bright dawn music played at festivals.' },
{ name: 'Tecnocumbia', detail: 'Electric cumbia heard at fairs and on buses.' },
],
history: [
{ year: 'c. 1470', event: 'The Incas conquer the highland peoples.' },
{ year: '1534', event: 'Spaniards found the city of Quito on Inca ruins.' },
{ year: '1809', event: 'Quito makes an early call for self-rule.' },
{ year: '1822', event: 'The Battle of Pichincha ends Spanish rule.' },
{ year: '1830', event: 'Ecuador leaves Gran Colombia and becomes a republic.' },
{ year: '1895', event: 'Eloy Alfaro’s Liberal Revolution separates church and state.' },
{ year: '2000', event: 'The US dollar replaces the sucre after a banking crisis.' },
{ year: '2008', event: 'A new constitution grants rights to nature.' },
],
// Temperament scores, checked 28 Dec 2026. Long-term and indulgence are estimates; the other four are confirmed.
behaviour: {
source: HOF,
dimensions: [
{ id: 'powerDistance', name: 'Power distance', score: 78, low: 'Flat, equal', high: 'Hierarchical', example: 'Titles such as doctor or engineer are used with care.' },
{ id: 'individualism', name: 'Individualism', score: 8, low: 'Group & family first', high: 'Self first', example: 'Family comes first, with relatives helping one another find work.' },
{ id: 'achievement', name: 'Achievement drive', score: 63, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Success and standing are openly valued.' },
{ id: 'uncertainty', name: 'Uncertainty avoidance', score: 67, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'Paperwork and formal rules matter, though ways round them are sought.' },
{ id: 'longTerm', name: 'Long-term orientation', score: 19, low: 'Tradition, quick results', high: 'Pragmatic, saves', note: NEAR, example: 'Feast days and old customs are held dear.' },
{ id: 'indulgence', name: 'Indulgence', score: 65, low: 'Restrained', high: 'Enjoys life freely', note: NEAR, example: 'Town festivals bring music, food and dancing.' },
{ id: 'trust', name: 'Trust in strangers', score: 6, low: 'Careful with strangers', high: 'Most people can be trusted', year: '2022', note: 'Share saying "most people can be trusted" (Integrated Values Surveys).', example: 'Very few say most people can be trusted.', source: { name: 'Our World in Data: self-reported trust attitudes', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' } },
],
traits: [
{ title: 'Courtesy', text: 'People greet each other politely, often with a single kiss on the cheek.' },
{ title: 'Coast and mountains', text: 'A friendly rivalry divides the outgoing coast from the reserved highlands.' },
{ title: 'Markets', text: 'Weekly markets, such as Otavalo’s, remain centres of trade and gossip.' },
{ title: 'Minga', text: 'Neighbours join unpaid to build or repair something for all.' },
{ title: 'Football', text: 'The national team draws the whole country together.' },
{ title: 'Faith', text: 'Catholic processions mix with older Andean customs.' },
],
},
};
