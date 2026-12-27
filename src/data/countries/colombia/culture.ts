import type { Culture, Source } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import empanadas from './dishes/empanadas.jpg';
import bandejapaisa from './dishes/bandejapaisa.jpg';
import obleas from './dishes/obleas.jpg';
import tinto from './drinks/tinto.jpg';
import lulada from './drinks/lulada.jpg';
import aguapanela from './drinks/aguapanela.jpg';

const FB: Source = { name: 'CIA World Factbook: Colombia', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/south-america/co.json' };

export const culture: Culture = {
customs: { title: 'Customs', stats: [
{ label: 'Languages', value: 'Spanish', note: 'The official language. Some 65 Indigenous languages are also spoken and are official in their own lands, as is the creole of San Andrés.', confidence: 'official', source: FB },
{ label: 'National day', value: '20 July', note: 'Independence Day, marking the uprising in Bogotá in 1810.', confidence: 'official', source: FB },
{ label: 'UNESCO World Heritage sites', value: '9', year: '2026', note: 'Six cultural, two natural and one mixed.', confidence: 'official', source: { name: 'Wikipedia: List of World Heritage Sites in Colombia', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Colombia' } },
] },
heritage,
dress,
gastronomy: {
about: 'Regional home cooking built on maize, beans, potatoes, plantain and rice, with Indigenous, Spanish and African roots.',
ranking: { rank: 50, of: 100, score: 4.0, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ course: 'starter', name: 'Empanadas', detail: 'Crisp fried maize turnovers filled with potato and meat.', image: empanadas, imageCredit: 'Siliconred, CC BY-SA 4.0' },
{ course: 'main', name: 'Bandeja paisa', detail: 'A heaped platter of beans, rice, meats, fried egg, plantain, avocado and arepa, from Antioquia.', image: bandejapaisa, imageCredit: 'Dtarazona, CC BY-SA 3.0' },
{ course: 'dessert', name: 'Obleas', detail: 'Two thin round wafers sandwiched with milk caramel.', image: obleas, imageCredit: 'Juan de Vojníkov, CC BY-SA 3.0' },
],
drinks: [
{ name: 'Tinto', kind: 'Hot drink', detail: 'A small cup of black coffee, sold on every corner.', image: tinto, imageCredit: 'epSos.de, CC BY 2.0' },
{ name: 'Lulada', kind: 'Fruit drink', detail: 'Mashed lulo fruit with lime, sugar and ice, from Cali.', image: lulada, imageCredit: 'Orcates, Public domain' },
{ name: 'Aguapanela', kind: 'Cane drink', detail: 'Raw cane sugar dissolved in water, hot or cold.', image: aguapanela, imageCredit: 'Mappa Stellae, CC BY-SA 4.0' },
],
},
music: [
{ name: 'Cumbia', detail: 'Drums and flutes from the Caribbean coast, now played across Latin America.' },
{ name: 'Vallenato', detail: 'Accordion songs that tell stories, from around Valledupar.' },
{ name: 'Salsa', detail: 'The pride of Cali, known for very fast footwork.' },
{ name: 'Bambuco', detail: 'String music of the Andes.' },
{ name: 'Joropo', detail: 'Harp and four-string guitar of the eastern plains.' },
{ name: 'Currulao', detail: 'Marimba music of the Afro-Colombian Pacific coast.' },
{ name: 'Reggaeton and pop', detail: 'Medellín is a world centre; Shakira comes from Barranquilla.' },
],
history: [
{ year: '1538', event: 'Gonzalo Jiménez de Quesada founds Bogotá in the Muisca highlands.' },
{ year: '1810', event: 'An uprising in Bogotá begins the break with Spain.' },
{ year: '1819', event: 'Simón Bolívar wins at Boyacá, and Gran Colombia is formed.' },
{ year: '1903', event: 'Panama breaks away with support from the United States.' },
{ year: '1948', event: 'The killing of Jorge Eliécer Gaitán sets off years of bloodshed.' },
{ year: '1964', event: 'The FARC guerrilla war begins.' },
{ year: '1991', event: 'A new constitution widens rights and creates the Constitutional Court.' },
{ year: '2016', event: 'The government and the FARC sign a peace accord.' },
],
behaviour: {
source: { name: 'Geert Hofstede, dimension data matrix (6 dimensions)', url: 'https://geerthofstede.com/research-and-vsm/dimension-data-matrix/' },
dimensions: [
{ id: 'powerDistance', name: 'Power distance', score: 67, low: 'Flat, equal', high: 'Hierarchical', example: 'Titles such as doctor are used freely to show respect.' },
{ id: 'individualism', name: 'Individualism', score: 13, low: 'Group & family first', high: 'Self first', example: 'Family and close circles come first in work and daily life.' },
{ id: 'achievement', name: 'Achievement drive', score: 64, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Success and status are openly admired.' },
{ id: 'uncertainty', name: 'Uncertainty avoidance', score: 80, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'Plenty of paperwork, stamps and formal rules.' },
{ id: 'longTerm', name: 'Long-term orientation', score: 13, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Tradition and present needs outweigh distant plans.' },
{ id: 'indulgence', name: 'Indulgence', score: 83, low: 'Restrained', high: 'Enjoys life freely', example: 'Music, dancing and festivals fill the calendar.' },
{ id: 'trust', name: 'Trust in strangers', score: 5, low: 'Careful with strangers', high: 'Most people can be trusted', year: '2022', note: 'Share saying "most people can be trusted" (Integrated Values Surveys).', example: 'Very few say most people can be trusted, among the lowest shares surveyed.', source: { name: 'Our World in Data: self-reported trust attitudes', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' } },
],
traits: [
{ title: 'Courtesy', text: 'Polite forms and warm greetings open almost every exchange.' },
{ title: 'Regional pride', text: 'People from the coast, the Andes, Cali or Antioquia have strong identities of their own.' },
{ title: 'Dancing', text: 'Knowing how to dance is part of social life from childhood.' },
{ title: 'Coffee', text: 'A small black coffee is offered to visitors and shared at work.' },
{ title: 'Feast days', text: 'Carnivals, fairs and many Monday holidays bring people out.' },
{ title: 'Cycling and football', text: 'Mountain cyclists and the national team unite the country.' },
],
},
};
