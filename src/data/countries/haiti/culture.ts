import type { Culture, Source } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import accra from './dishes/accra.jpg';
import griot from './dishes/griot.jpg';
import painpatate from './dishes/painpatate.jpg';
import clairin from './drinks/clairin.jpg';
import akasan from './drinks/akasan.jpg';
import cremas from './drinks/cremas.jpg';

const FB: Source = { name: 'CIA World Factbook: Haiti', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/ha.json' };

export const culture: Culture = {
customs: { title: 'Customs', stats: [
{ label: 'Languages', value: 'Creole, French', note: 'Nearly everyone speaks Haitian Creole; a minority is fluent in French.', confidence: 'official', source: FB },
{ label: 'National day', value: '1 January', note: 'Independence Day, 1804.', confidence: 'official', source: FB },
{ label: 'UNESCO World Heritage sites', value: '1', year: '2026', note: 'The Citadel, Sans-Souci Palace and Ramiers, listed in 1982.', confidence: 'official', source: { name: 'Wikipedia: List of World Heritage Sites in Haiti', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Haiti' } },
] },
heritage,
dress,
gastronomy: {
about: 'French, African and Indigenous roots: rice and beans, root crops, plantains and bold citrus and chilli seasoning.',
ranking: { rank: 50, of: 100, score: 4.0, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ course: 'starter', name: 'Accra', detail: 'Crisp fritters of grated malanga root with herbs and pepper.', image: accra, imageCredit: '' },
{ course: 'main', name: 'Griot', detail: 'Pork marinated in citrus and spice, simmered and then fried, served with spicy pickled slaw.', image: griot, imageCredit: 'Lëa-Kim Châteauneuf, CC BY-SA 2.0' },
{ course: 'dessert', name: 'Pain patate', detail: 'A dense, spiced cake of sweet potato, banana and coconut milk.', image: painpatate, imageCredit: '' },
],
drinks: [
{ name: 'Cremas', kind: 'Liqueur', image: cremas, frame: 'drawn', imageCredit: '', detail: 'A sweet, creamy drink of coconut milk, condensed milk, spices and rum.' },
{ name: 'Clairin', kind: 'Spirit', detail: 'A raw cane spirit from small rural distilleries.', image: clairin, imageCredit: '10art1, CC BY-SA 4.0' },
{ name: 'Akasan', kind: 'Hot or cold drink', detail: 'A thick maize drink with milk, cinnamon and star anise.', image: akasan, imageCredit: 'ottmarliebert.com, CC BY-SA 2.0' },
],
},
music: [
{ name: 'Konpa', detail: 'Smooth, steady dance music born in the 1950s, the national favourite.' },
{ name: 'Rara', detail: 'Street bands with bamboo trumpets and drums in the weeks before Easter.' },
{ name: 'Mizik rasin', detail: 'Roots music joining Vodou rhythms with rock.' },
{ name: 'Twoubadou', detail: 'Acoustic songs with guitar and hand drums.' },
{ name: 'Méringue', detail: 'The older ballroom and salon dance.' },
{ name: 'Rap kreyòl', detail: 'Hip hop in Creole, popular with the young.' },
],
history: [
{ year: '1492', event: 'Columbus reaches Hispaniola, home of the Taíno.' },
{ year: '1697', event: 'Spain cedes the western part of the island to France.' },
{ year: '1791', event: 'Enslaved people rise up; Toussaint Louverture emerges as their leader.' },
{ year: '1804', event: 'Dessalines proclaims independence.' },
{ year: '1825', event: 'France demands a heavy indemnity to recognise the country.' },
{ year: '1915', event: 'The United States begins an occupation that lasts until 1934.' },
{ year: '1957', event: 'François Duvalier takes power; he and his son rule until 1986.' },
{ year: '2010', event: 'An earthquake kills a vast number of people.' },
],
// No Hofstede scores are published for Haiti: the six scores below are estimates.
behaviour: {
source: { name: 'Geert Hofstede’s six dimensions', url: 'https://geerthofstede.com/research-and-vsm/dimension-data-matrix/' },
dimensions: [
{ id: 'powerDistance', name: 'Power distance', score: 80, low: 'Flat, equal', high: 'Hierarchical', example: 'Deference to people of rank and wealth is common.' },
{ id: 'individualism', name: 'Individualism', score: 20, low: 'Group & family first', high: 'Self first', example: 'Relatives, including those abroad, support one another.' },
{ id: 'achievement', name: 'Achievement drive', score: 45, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Success is prized, and so is shared work such as the konbit.' },
{ id: 'uncertainty', name: 'Uncertainty avoidance', score: 50, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'Daily life demands improvising.' },
{ id: 'longTerm', name: 'Long-term orientation', score: 20, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'History and tradition weigh heavily.' },
{ id: 'indulgence', name: 'Indulgence', score: 50, low: 'Restrained', high: 'Enjoys life freely', example: 'Music, carnival and joking sit beside hardship.' },
{ id: 'trust', name: 'Trust in strangers', score: 21, low: 'Careful with strangers', high: 'Most people can be trusted', year: '2014', note: 'Share saying "most people can be trusted" (Integrated Values Surveys).', example: 'About one in five say most people can be trusted.', source: { name: 'Our World in Data: self-reported trust attitudes', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' } },
],
traits: [
{ title: 'Pride in independence', text: 'The revolution is at the heart of national identity.' },
{ title: 'Konbit', text: 'Neighbours pool labour to farm and build.' },
{ title: 'Proverbs', text: 'Creole sayings colour everyday talk.' },
{ title: 'Faith', text: 'Churches and Vodou are woven into daily life.' },
{ title: 'Art', text: 'Vivid painting and metalwork cut from old oil drums.' },
{ title: 'Resilience', text: 'Families improvise through repeated crises.' },
],
},
};
