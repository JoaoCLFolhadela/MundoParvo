import type { Culture } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import saltena from './dishes/saltena.jpg';
import piquemacho from './dishes/piquemacho.jpg';
import cocada from './dishes/cocada.jpg';
import singani from './drinks/singani.jpg';
import chicha from './drinks/chicha.jpg';
import api from './drinks/api.jpg';

export const culture: Culture = { customs: { title: 'Customs', stats: [
{ label: 'Languages', value: 'Spanish + 36 more', note: 'Spanish and all 36 Indigenous languages are official. Quechua, Aymara and Guaraní are the most spoken after Spanish.', confidence: 'official', source: { name: 'Constitution of Bolivia (2009)', url: 'https://www.constituteproject.org/constitution/Bolivia_2009' } },
{ label: 'National day', value: '6 August', note: 'Independence from Spain, declared in 1825.', confidence: 'official', source: { name: 'CIA World Factbook: Bolivia', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/south-america/bl.json' } },
{ label: 'UNESCO World Heritage sites', value: '7', year: '2026', note: 'Six cultural and one natural.', confidence: 'official', source: { name: 'Wikipedia: List of World Heritage Sites in Bolivia', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Bolivia' } },
] }, heritage: heritage, dress: dress, gastronomy: { about: 'Built on potatoes, maize and quinoa from the Andes, with Spanish meats and bakery, and cassava and river fish in the lowlands.', ranking: { rank: 50, of: 100, score: 4.0, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } }, dishes: [
{ course: 'starter', name: 'Salteña', detail: 'A juicy baked pastry of meat or chicken stew, eaten mid-morning.', image: saltena, imageCredit: 'EEJCC, CC BY-SA 4.0' },
{ course: 'main', name: 'Pique macho', detail: 'A heap of beef, sausage, fries, onion and hot peppers, made to share.', image: piquemacho, imageCredit: 'fabulousfabs, CC BY 2.0' },
{ course: 'dessert', name: 'Cocadas', detail: 'Chewy sweets of grated coconut and sugar.', image: cocada, imageCredit: 'Deparpor, CC BY-SA 3.0' },
], drinks: [
{ name: 'Singani', kind: 'Spirit', detail: 'A clear grape brandy from high southern valleys, the national spirit.', image: singani, imageCredit: 'DGFritz, CC BY-SA 3.0' },
{ name: 'Chicha', kind: 'Maize beer', detail: 'A fermented maize drink, much loved in Cochabamba.', image: chicha, imageCredit: 'simenon simenon, CC BY-SA 2.0' },
{ name: 'Api', kind: 'Hot drink', detail: 'A thick, spiced purple maize drink, often taken with fried pastry.', image: api, frame: 'drawn', imageCredit: '' },
] }, music: [
{ name: 'Andean folk', detail: 'Panpipes, quena flutes and the small charango.' },
{ name: 'Morenada', detail: 'A slow, heavy dance music of the great festivals.' },
{ name: 'Caporales', detail: 'Energetic dance music born in La Paz.' },
{ name: 'Cueca', detail: 'A courting dance with waving handkerchiefs.' },
{ name: 'Taquirari', detail: 'Lively song from the eastern lowlands.' },
{ name: 'Mission baroque', detail: 'Music from the Chiquitos missions, revived at a festival.' },
], history: [
{ year: '500–1000', event: 'Tiwanaku, near Lake Titicaca, is at its height.' },
{ year: '1545', event: 'Silver is found at Potosí, which helps fund the Spanish Empire.' },
{ year: '1825', event: 'Independence is declared and the country is named after Bolívar.' },
{ year: '1879–1884', event: 'The War of the Pacific costs Bolivia its coast.' },
{ year: '1932–1935', event: 'The Chaco War with Paraguay loses much of the southeast.' },
{ year: '1952', event: 'A revolution nationalises the tin mines and gives all adults the vote.' },
{ year: '2006', event: 'Evo Morales becomes president, the first from an Indigenous people in modern times.' },
{ year: '2025', event: 'Rodrigo Paz wins a runoff, ending two decades of socialist rule.' },
], 
// Hofstede publishes no scores for Bolivia: the six dimensions are estimated from Peru and Ecuador and other neighbours. Only trust is measured.
behaviour: { source: { name: 'Estimate from neighbouring countries in Geert Hofstede’s data', url: 'https://geerthofstede.com/research-and-vsm/dimension-data-matrix/' }, dimensions: [
{ id: 'powerDistance', name: 'Power distance', score: 78, low: 'Flat, equal', high: 'Hierarchical', example: 'Rank and titles matter, and leaders are expected to lead.' },
{ id: 'individualism', name: 'Individualism', score: 23, low: 'Group & family first', high: 'Self first', example: 'Family, community and godparent ties carry people through hard times.' },
{ id: 'achievement', name: 'Achievement drive', score: 42, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Good relations often count for more than winning.' },
{ id: 'uncertainty', name: 'Uncertainty avoidance', score: 87, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'Ritual, custom and paperwork help tame an uncertain life.' },
{ id: 'longTerm', name: 'Long-term orientation', score: 25, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Old customs, such as offerings to Mother Earth, stay strong.' },
{ id: 'indulgence', name: 'Indulgence', score: 46, low: 'Restrained', high: 'Enjoys life freely', example: 'Restraint in daily life gives way to lavish festivals.' },
{ id: 'trust', name: 'Trust in strangers', score: 9, low: 'Careful with strangers', high: 'Most people can be trusted', year: '2022', note: 'Share saying "most people can be trusted" (Integrated Values Surveys).', source: { name: 'Our World in Data: self-reported trust attitudes', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' }, example: 'Fewer than one in ten say most people can be trusted.' },
], traits: [
{ title: 'Pachamama', text: 'Mother Earth is honoured with offerings, above all in August.' },
{ title: 'Festivals', text: 'Parades with thousands of dancers, such as Oruro’s Carnival.' },
{ title: 'Markets', text: 'Street markets, many run by women, are the heart of daily trade.' },
{ title: 'Community', text: 'Neighbourhood and village groups organise much of life.' },
{ title: 'Coca', text: 'The leaf is chewed or brewed as tea against tiredness and altitude.' },
{ title: 'Courtesy', text: 'Greetings and a measure of formality are expected.' },
] } };
