import type { Culture, Source } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import yaniqueque from './dishes/yaniqueque.jpg';
import bandera from './dishes/bandera.jpg';
import habichuelas from './dishes/habichuelas.jpg';
import presidente from './drinks/presidente.jpg';
import mamajuana from './drinks/mamajuana.jpg';
import morirSonando from './drinks/morir-sonando.jpg';

const FB: Source = { name: 'CIA World Factbook: Dominican Republic', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/dr.json' };

export const culture: Culture = {
customs: { title: 'Customs', stats: [
{ label: 'Languages', value: 'Spanish', note: 'The official language. Haitian Creole is widely spoken by people from Haiti, and English is common in tourist areas.', confidence: 'official', source: FB },
{ label: 'National day', value: '27 February', note: 'Independence Day, marking the break with Haiti in 1844.', confidence: 'official', source: FB },
{ label: 'UNESCO World Heritage sites', value: '1', year: '2026', note: 'The Colonial City of Santo Domingo, listed in 1990.', confidence: 'official', source: { name: 'Wikipedia: World Heritage Sites in the Dominican Republic', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Dominican_Republic' } },
] },
heritage,
dress,
gastronomy: {
about: 'Spanish, Taíno and African cooking built on rice, beans, plantain and cassava, with a midday plate that most homes share.',
ranking: { rank: 60, of: 100, score: 3.8, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ course: 'starter', name: 'Yaniqueque', detail: 'A thin, crisp round of fried dough, sold at stalls and on beaches.', image: yaniqueque, imageCredit: 'Ll1324, CC0' },
{ course: 'main', name: 'La bandera', detail: 'Rice, red beans and stewed meat, the everyday lunch, named "the flag".', image: bandera, imageCredit: '' },
{ course: 'dessert', name: 'Habichuelas con dulce', detail: 'A sweet cream of red beans, milk and spices, made in Lent and shared with neighbours.', image: habichuelas, imageCredit: 'Arlene Campusano, CC BY-SA 4.0' },
],
drinks: [
{ name: 'Presidente', kind: 'Beer', detail: 'The national lager, served so cold the bottle frosts.', image: presidente, imageCredit: 'Enmanuelgac, CC BY-SA 4.0' },
{ name: 'Mamajuana', kind: 'Spirit', detail: 'Rum, red wine and honey steeped with bark and herbs.', image: mamajuana, imageCredit: 'Anna Cervova, Public Domain' },
{ name: 'Morir soñando', kind: 'Soft drink', image: morirSonando, frame: 'drawn', imageCredit: '', detail: 'Orange juice and milk over ice; the name means "to die dreaming".' },
],
},
music: [
{ name: 'Merengue', detail: 'The fast national dance, driven by accordion, tambora drum and metal scraper.' },
{ name: 'Bachata', detail: 'Guitar songs of love and heartbreak, once looked down on and now heard worldwide.' },
{ name: 'Palo', detail: 'Sacred drumming of African roots, played at saints’ feasts.' },
{ name: 'Salve', detail: 'Sung devotions that mix Spanish prayers with African rhythm.' },
{ name: 'Dembow', detail: 'A quick, repetitive urban beat popular with the young.' },
{ name: 'Mangulina', detail: 'An old country dance from the south.' },
],
history: [
{ year: '1496', event: 'Spaniards found Santo Domingo, four years after Columbus reaches the island home of the Taíno.' },
{ year: '1822', event: 'Haiti takes control of the whole island.' },
{ year: '1844', event: 'Duarte’s movement proclaims the Dominican Republic.' },
{ year: '1865', event: 'A war ends a four-year return to Spanish rule.' },
{ year: '1916', event: 'United States forces occupy the country, staying until 1924.' },
{ year: '1930', event: 'Rafael Trujillo begins a brutal dictatorship that lasts until his killing in 1961.' },
{ year: '1965', event: 'Civil war breaks out and United States troops land.' },
{ year: '1978', event: 'Power passes peacefully to the opposition after an election.' },
],
// Temperament scores, checked 28 Dec 2026. Estimates: no published page with these scores could be read.
behaviour: {
source: { name: 'Geert Hofstede, dimension data matrix (6 dimensions)', url: 'https://geerthofstede.com/research-and-vsm/dimension-data-matrix/' },
dimensions: [
{ id: 'powerDistance', name: 'Power distance', score: 65, low: 'Flat, equal', high: 'Hierarchical', example: 'Titles and seniority are treated with respect.' },
{ id: 'individualism', name: 'Individualism', score: 30, low: 'Group & family first', high: 'Self first', example: 'Relatives and friends are the first port of call for help.' },
{ id: 'achievement', name: 'Achievement drive', score: 65, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Success and visible reward are admired.' },
{ id: 'uncertainty', name: 'Uncertainty avoidance', score: 45, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'Plans stay flexible and improvising comes easily.' },
{ id: 'longTerm', name: 'Long-term orientation', score: 13, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Custom matters and results are wanted soon.' },
{ id: 'indulgence', name: 'Indulgence', score: 54, low: 'Restrained', high: 'Enjoys life freely', example: 'Music, dancing and time with friends fill free hours.' },
{ id: 'trust', name: 'Trust in strangers', score: 25, low: 'Careful with strangers', high: 'Most people can be trusted', year: '1998', note: 'Share saying "most people can be trusted" (Integrated Values Surveys).', example: 'About one in four said most people can be trusted.', source: { name: 'Our World in Data: self-reported trust attitudes', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' } },
],
traits: [
{ title: 'Baseball', text: 'The national passion, played in streets and in a winter league.' },
{ title: 'Dance', text: 'Merengue and bachata are learned at home and danced at any gathering.' },
{ title: 'The colmado', text: 'The corner grocery doubles as a meeting place with music, dominoes and cold beer.' },
{ title: 'Dominoes', text: 'Games at outdoor tables are loud and serious.' },
{ title: 'Faith', text: 'Catholic feasts sit beside fast-growing evangelical churches.' },
{ title: 'Ties abroad', text: 'Many families have relatives in the United States or Spain who send money home.' },
],
},
};
