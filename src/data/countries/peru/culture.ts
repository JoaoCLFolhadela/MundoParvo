import type { Culture, Source } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import causa from './dishes/causa.jpg';
import ceviche from './dishes/ceviche.jpg';
import suspiro from './dishes/suspiro.jpg';
import piscosour from './drinks/piscosour.jpg';
import chichamorada from './drinks/chichamorada.jpg';
import emoliente from './drinks/emoliente.jpg';

const FB: Source = { name: 'CIA World Factbook: Peru', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/south-america/pe.json' };

export const culture: Culture = {
customs: { title: 'Customs', stats: [
{ label: 'Languages', value: 'Spanish, Quechua, Aymara', note: 'Spanish is spoken by most. Quechua, Aymara and other native languages are also official where they predominate.', confidence: 'official', source: FB },
{ label: 'National day', value: '28 July', note: 'Independence, proclaimed in Lima in 1821. The holiday runs into the 29th.', confidence: 'official', source: FB },
{ label: 'UNESCO World Heritage sites', value: '13', year: '2026', confidence: 'official', source: { name: 'Wikipedia: List of World Heritage Sites in Peru', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Peru' } },
] },
heritage,
dress,
gastronomy: {
about: 'Andean potatoes, maize and chillies meet Pacific fish and Spanish, African, Chinese and Japanese cooking.',
ranking: { rank: 50, of: 100, score: 4.0, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ course: 'starter', name: 'Causa limeña', detail: 'Cold layers of yellow potato mashed with chilli and lime, filled with chicken, tuna or seafood.', image: causa, imageCredit: 'spersper, CC BY 2.0' },
{ course: 'main', name: 'Ceviche', detail: 'Raw fish cured in lime with chilli and red onion, served with sweet potato and maize.', image: ceviche, imageCredit: 'Picanteria karol, CC BY-SA 4.0' },
{ course: 'dessert', name: 'Suspiro de limeña', detail: 'A rich milk caramel under a cloud of port meringue.', image: suspiro, imageCredit: 'Luisfranciscopm, CC BY-SA 4.0' },
],
drinks: [
{ name: 'Pisco sour', kind: 'Cocktail', detail: 'Grape brandy shaken with lime, syrup, egg white and bitters.', image: piscosour, imageCredit: 'Dtarazona, CC BY-SA 4.0' },
{ name: 'Chicha morada', kind: 'Soft drink', detail: 'Purple maize boiled with pineapple peel and spices, served cold.', image: chichamorada, imageCredit: 'Dtarazona, CC BY-SA 4.0' },
{ name: 'Emoliente', kind: 'Hot drink', detail: 'A thick herbal brew of barley and flaxseed, sold from street carts.', image: emoliente, imageCredit: 'MiguelAlanCS, CC BY-SA 4.0' },
],
},
music: [
{ name: 'Marinera', detail: 'A courtship dance with handkerchiefs, the showpiece of the north coast.' },
{ name: 'Huayno', detail: 'The everyday song and dance of the Andes.' },
{ name: 'Música criolla', detail: 'Coastal waltzes with guitar and cajón; Chabuca Granda is its best-loved writer.' },
{ name: 'Afro-Peruvian', detail: 'Rhythms such as the festejo, driven by the cajón.' },
{ name: 'Cumbia peruana', detail: 'Also called chicha, mixing cumbia with Andean tunes and electric guitar.' },
{ name: 'Andean pipes', detail: 'Panpipes and flutes, heard in highland festivals.' },
],
history: [
{ year: 'c. 3000 BC', event: 'Caral rises, among the oldest cities in the Americas.' },
{ year: '1438', event: 'Pachacuti takes power and the Inca begin building a great empire from Cusco.' },
{ year: '1532', event: 'Francisco Pizarro seizes the Inca ruler Atahualpa.' },
{ year: '1780', event: 'Túpac Amaru II leads a great rising against Spanish rule.' },
{ year: '1821', event: 'José de San Martín proclaims independence in Lima.' },
{ year: '1879', event: 'The War of the Pacific begins; Peru loses land in the south to Chile.' },
{ year: '1980', event: 'Democracy returns as the Shining Path begins a long, bloody insurgency.' },
{ year: '2000', event: 'Alberto Fujimori’s rule collapses amid a corruption scandal.' },
],
behaviour: {
source: { name: 'Geert Hofstede, dimension data matrix (6 dimensions)', url: 'https://geerthofstede.com/research-and-vsm/dimension-data-matrix/' },
dimensions: [
{ id: 'powerDistance', name: 'Power distance', score: 64, low: 'Flat, equal', high: 'Hierarchical', example: 'Rank and family name can open doors.' },
{ id: 'individualism', name: 'Individualism', score: 16, low: 'Group & family first', high: 'Self first', example: 'Family and friends come first and help each other out.' },
{ id: 'achievement', name: 'Achievement drive', score: 42, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Good relationships matter as much as winning.' },
{ id: 'uncertainty', name: 'Uncertainty avoidance', score: 87, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'Many rules and papers, though not all are followed.' },
{ id: 'longTerm', name: 'Long-term orientation', score: 25, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Traditions and feast days are held dear.' },
{ id: 'indulgence', name: 'Indulgence', score: 46, low: 'Restrained', high: 'Enjoys life freely', example: 'Lively festivals sit beside everyday restraint.' },
{ id: 'trust', name: 'Trust in strangers', score: 4, low: 'Careful with strangers', high: 'Most people can be trusted', year: '2022', note: 'Share saying "most people can be trusted" (Integrated Values Surveys).', example: 'Very few say most people can be trusted, among the lowest shares surveyed.', source: { name: 'Our World in Data: self-reported trust attitudes', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' } },
],
traits: [
{ title: 'Food pride', text: 'Cooking is a national passion and a common topic of talk.' },
{ title: 'Ayni', text: 'In Andean villages neighbours return help with help.' },
{ title: 'Festivals', text: 'Saints’ days and Andean rites fill the calendar, often together.' },
{ title: 'Football', text: 'The national team draws the whole country together.' },
{ title: 'Regional roots', text: 'Coast, highlands and forest each keep their own ways.' },
{ title: 'Making do', text: 'Street trade and small family businesses are everywhere.' },
],
},
};
