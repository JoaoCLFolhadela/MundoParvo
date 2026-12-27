import type { Culture, Source } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import kizaka from './dishes/kizaka.jpg';
import muamba from './dishes/muamba.jpg';
import cocada from './dishes/cocada.jpg';
import kissangua from './drinks/kissangua.jpg';
import cuca from './drinks/cuca.jpg';
import maruvo from './drinks/maruvo.jpg';

const FB: Source = { name: 'CIA World Factbook: Angola', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ao.json' };

export const culture: Culture = {
customs: { title: 'Customs', stats: [
{ label: 'Languages', value: 'Portuguese', note: 'The only official language. Umbundu, Kikongo, Kimbundu, Chokwe and others are widely spoken.', confidence: 'official', source: FB },
{ label: 'National day', value: '11 November', note: 'Independence from Portugal in 1975.', confidence: 'official', source: FB },
{ label: 'UNESCO World Heritage sites', value: '1', year: '2026', note: 'M’banza-Kongo, listed in 2017.', confidence: 'official', source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/ao' } },
] },
heritage,
dress,
gastronomy: {
about: 'Cassava and maize porridge, palm oil, fish and leafy greens, with strong Portuguese touches.',
ranking: { rank: 90, of: 100, score: 3.5, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ course: 'starter', name: 'Kizaka', detail: 'Pounded cassava leaves, often cooked with ground peanuts.', image: kizaka, imageCredit: 'Ludmila.bose, CC BY-SA 4.0' },
{ course: 'main', name: 'Muamba de galinha', detail: 'Chicken stewed with palm paste, okra and garlic, eaten with funge.', image: muamba, imageCredit: 'Rui Gabriel Correia, CC BY-SA 3.0' },
{ course: 'dessert', name: 'Cocada amarela', detail: 'A yellow pudding of coconut, egg yolks, sugar and cinnamon.', image: cocada, imageCredit: 'Mysticgabian, CC0' },
],
drinks: [
{ name: 'Kissangua', kind: 'Soft drink', detail: 'A traditional drink made from maize flour, loved in the south.', image: kissangua, imageCredit: 'Edgar freire, CC BY-SA 3.0' },
{ name: 'Cuca', kind: 'Beer', detail: 'The oldest beer brand in the country, brewed in Luanda.', image: cuca, imageCredit: 'Erik Cleves Kristensen, CC BY 2.0' },
{ name: 'Maruvo', kind: 'Palm wine', detail: 'Fresh sap of the palm, fermented within hours.', image: maruvo, imageCredit: 'Umasoyee, CC BY 4.0' },
],
},
music: [
{ name: 'Semba', detail: 'The lively dance music at the root of many Angolan styles.' },
{ name: 'Kizomba', detail: 'A slow, close partner dance now popular around the world.' },
{ name: 'Kuduro', detail: 'Fast electronic beats and acrobatic dancing from Luanda.' },
{ name: 'Rebita', detail: 'A courtly circle dance of couples from the coast.' },
{ name: 'Angolan merengue', detail: 'A guitar-driven dance style of the independence era.' },
{ name: 'Songs of Bonga', detail: 'The gravel-voiced singer who carried semba abroad.' },
],
history: [
{ year: '1483', event: 'Portuguese sailors under Diogo Cão reach the Kingdom of Kongo.' },
{ year: '1576', event: 'Luanda is founded and becomes a great port of the slave trade.' },
{ year: '1624', event: 'Njinga takes power in Ndongo and resists the Portuguese for decades.' },
{ year: '1641', event: 'The Dutch seize Luanda and hold it until 1648.' },
{ year: '1961', event: 'The armed struggle for independence begins.' },
{ year: '1975', event: 'Independence, followed at once by civil war.' },
{ year: '2002', event: 'The civil war ends after the death of UNITA leader Jonas Savimbi.' },
{ year: '2017', event: 'João Lourenço succeeds José Eduardo dos Santos after 38 years.' },
],
behaviour: {
source: { name: 'The Culture Factor (Hofstede), country comparison', url: 'https://www.theculturefactor.com/country-comparison-tool' },
dimensions: [
{ id: 'powerDistance', name: 'Power distance', score: 83, low: 'Flat, equal', high: 'Hierarchical', example: 'Elders and bosses are addressed with marked respect.' },
{ id: 'individualism', name: 'Individualism', score: 18, low: 'Group & family first', high: 'Self first', example: 'The wider family shares burdens and opportunities.' },
{ id: 'achievement', name: 'Achievement drive', score: 20, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Good relations and time together count for much.' },
{ id: 'uncertainty', name: 'Uncertainty avoidance', score: 60, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'Formal papers and set procedures carry weight.' },
{ id: 'longTerm', name: 'Long-term orientation', score: 15, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Custom and present needs come before distant plans.' },
{ id: 'indulgence', name: 'Indulgence', score: 83, low: 'Restrained', high: 'Enjoys life freely', example: 'Music, dancing and weekend parties are central to social life.' },
{ id: 'trust', name: 'Trust in strangers', score: 11, low: 'Careful with strangers', high: 'Most people can be trusted', year: '2010', note: 'No survey covers Angola; this is neighbouring Zambia’s share who say most people can be trusted (10.8%, Integrated Values Surveys).', example: 'Trust rests first on family, church and neighbours.', source: { name: 'Our World in Data, Trust in others (Zambia)', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' } },
],
traits: [
{ title: 'Family', text: 'Large households and cousins counted as brothers and sisters are common.' },
{ title: 'Dance', text: 'From semba to kuduro, dancing fills parties and streets.' },
{ title: 'Greetings', text: 'People take time to greet and ask after one another’s families.' },
{ title: 'Faith', text: 'Churches of many kinds are central to community life.' },
{ title: 'Youth', text: 'Most people are young, and slang and style change fast in Luanda.' },
{ title: 'Basketball', text: 'A source of national pride, with many African titles.' },
],
},
};
