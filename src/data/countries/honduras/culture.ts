import type { Culture, Source } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import tajadas from './dishes/tajadas.jpg';
import baleada from './dishes/baleada.jpg';
import tresleches from './dishes/tresleches.jpg';
import horchata from './drinks/horchata.jpg';
import coffee from './drinks/coffee.jpg';
import guifiti from './drinks/guifiti.jpg';

const FB: Source = { name: 'CIA World Factbook: Honduras', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/ho.json' };

export const culture: Culture = {
customs: { title: 'Customs', stats: [
{ label: 'Languages', value: 'Spanish', note: 'The official language. Garífuna, Miskito and island English are also spoken.', confidence: 'official', source: FB },
{ label: 'National day', value: '15 September', note: 'Independence from Spain in 1821.', confidence: 'official', source: FB },
{ label: 'UNESCO World Heritage sites', value: '2', year: '2026', note: 'Copán and the Río Plátano reserve.', confidence: 'official', source: { name: 'Wikipedia: List of World Heritage Sites in Honduras', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Honduras' } },
] },
heritage,
dress,
gastronomy: {
about: 'Built on maize, beans and plantain, with coconut and seafood on the Caribbean coast.',
ranking: { rank: 50, of: 100, score: 4.0, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ course: 'starter', name: 'Tajadas', detail: 'Crisp slices of fried green banana, often topped with cabbage and sauce.', image: tajadas, imageCredit: '' },
{ course: 'main', name: 'Baleada', detail: 'A soft wheat tortilla folded over refried beans, cream and cheese.', image: baleada, imageCredit: 'Unknown author, CC BY-SA 3.0' },
{ course: 'dessert', name: 'Tres leches cake', detail: 'Sponge soaked in three kinds of milk.', image: tresleches, imageCredit: '@joefoodie, CC BY 2.0' },
],
drinks: [
{ name: 'Coffee', kind: 'Hot drink', detail: 'Grown in the highlands and drunk sweet, often with pastries.', image: coffee, imageCredit: 'Julius Schorzman, CC BY-SA 2.0' },
{ name: 'Horchata', kind: 'Soft drink', detail: 'A cool drink of rice or seeds with cinnamon.', image: horchata, imageCredit: 'Photocapy, CC BY-SA 2.0' },
{ name: 'Gifiti', kind: 'Liqueur', detail: 'A Garífuna rum steeped with herbs and roots.', image: guifiti, imageCredit: 'Chelsea kristin, CC BY-SA 4.0' },
],
},
music: [
{ name: 'Punta', detail: 'A fast Garífuna drum dance known for its hip movements.' },
{ name: 'Punta rock', detail: 'Punta with electric instruments, popular across the region.' },
{ name: 'Parranda', detail: 'Garífuna songs with guitar, sung going from house to house.' },
{ name: 'Marimba', detail: 'The wooden keyboard heard at fairs and feasts.' },
{ name: 'Xique', detail: 'A lively folk couple dance with stamping steps.' },
{ name: 'Mestizo ballad', detail: 'Guillermo Anderson sang of the coast and country life.' },
],
history: [
{ year: '400s', event: 'Copán rises as a great Maya city.' },
{ year: '1502', event: 'Columbus reaches the coast on his last voyage.' },
{ year: '1537', event: 'The Lenca leader Lempira is killed, ending the main resistance.' },
{ year: '1821', event: 'Independence from Spain.' },
{ year: '1838', event: 'Honduras leaves the Central American federation and stands alone.' },
{ year: '1969', event: 'A brief war is fought with El Salvador.' },
{ year: '1982', event: 'A new constitution restores civilian rule after years of military government.' },
{ year: '2009', event: 'A coup removes President Manuel Zelaya.' },
],
// Hofstede publishes no Honduras scores and the trust surveys used elsewhere do not cover it:
// all seven are estimates, read from neighbouring countries with similar histories.
behaviour: {
source: { name: 'Atlas reading, set beside Geert Hofstede scores for neighbouring countries', url: 'https://geerthofstede.com/research-and-vsm/dimension-data-matrix/' },
dimensions: [
{ id: 'powerDistance', name: 'Power distance', score: 80, low: 'Flat, equal', high: 'Hierarchical', example: 'Titles such as Licenciado or Ingeniero are used with respect.' },
{ id: 'individualism', name: 'Individualism', score: 20, low: 'Group & family first', high: 'Self first', example: 'Relatives share homes, money and help.' },
{ id: 'achievement', name: 'Achievement drive', score: 40, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Getting along often matters more than standing out.' },
{ id: 'uncertainty', name: 'Uncertainty avoidance', score: 60, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'Faith and family are a shelter against an uncertain life.' },
{ id: 'longTerm', name: 'Long-term orientation', score: 25, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Daily needs and custom come before distant plans.' },
{ id: 'indulgence', name: 'Indulgence', score: 70, low: 'Restrained', high: 'Enjoys life freely', example: 'Music, fairs and family meals are enjoyed with gusto.' },
{ id: 'trust', name: 'Trust in strangers', score: 12, low: 'Careful with strangers', high: 'Most people can be trusted', example: 'Crime has taught many to be careful with people they do not know.' },
],
traits: [
{ title: 'Catracho', text: 'Hondurans call themselves catrachos, from the soldiers of General Florencio Xatruch.' },
{ title: 'Family', text: 'Sunday meals and relatives abroad keep families closely tied.' },
{ title: 'Football', text: 'Big matches empty the streets, above all derbies between Olimpia and Motagua.' },
{ title: 'Faith', text: 'Evangelical worship and Catholic feasts fill the calendar.' },
{ title: 'Fairs', text: 'Town patron feasts bring parades, food stalls and dancing; La Ceiba holds a huge May carnival.' },
{ title: 'Courtesy', text: 'Greetings come first, and a polite word opens doors.' },
],
},
};
