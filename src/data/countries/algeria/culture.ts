import type { Culture, Source } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import chorba from './dishes/chorba.jpg';
import couscous from './dishes/couscous.jpg';
import makroud from './dishes/makroud.jpg';
import selecto from './drinks/selecto.jpg';
import lben from './drinks/lben.jpg';
import mintTea from './drinks/mint-tea.jpg';

const FB: Source = { name: 'CIA World Factbook: Algeria', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ag.json' };
const NEIGHBOUR = 'Algeria has not been scored; these are the figures for neighbouring Morocco.';

export const culture: Culture = {
customs: { title: 'Customs', stats: [
{ label: 'Languages', value: 'Arabic, Tamazight', note: 'Both are official. Most people speak Algerian Arabic, and French is widely used in business and study.', confidence: 'official', source: FB },
{ label: 'National day', value: '5 July', note: 'Independence Day, 1962. 1 November marks the start of the war of independence.', confidence: 'official', source: FB },
{ label: 'UNESCO World Heritage sites', value: '7', year: '2026', note: 'The newest, the Casbah of Algiers, was listed in 1992.', confidence: 'official', source: { name: 'Wikipedia: List of World Heritage Sites in Algeria', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Algeria' } },
] },
heritage,
dress,
gastronomy: {
about: 'Amazigh, Arab, Andalusian, Ottoman and French threads meet, built on semolina, bread, lamb, chickpeas and dates.',
ranking: { rank: 50, of: 100, score: 4.0, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ course: 'starter', name: "Chorba frik", detail: "A tomato soup with lamb and cracked green wheat, a fixture of Ramadan.", image: chorba, imageCredit: 'Slothtysloth, CC BY-SA 4.0' },
{ course: 'main', name: "Couscous", detail: "Steamed semolina with vegetables, chickpeas and meat, the Friday dish.", image: couscous, imageCredit: 'ABDERRAHMANE benamer, CC BY-SA 4.0' },
{ course: 'dessert', name: "Makroud", detail: "Semolina pastry filled with dates, fried and dipped in honey.", image: makroud, imageCredit: 'Credits to Mourad Ben Abdallah / Wikimedia Commons, Public domain' },
],
drinks: [
{ name: "Mint tea", kind: "Hot drink", image: mintTea, frame: 'drawn', imageCredit: '', detail: "Green tea with fresh mint and sugar, poured from a height." },
{ name: "Selecto", kind: "Soft drink", detail: "An apple-flavoured soda from Hamoud Boualem, a firm founded in Algiers in the 1800s.", image: selecto, imageCredit: 'Estr4ng3d, CC BY-SA 4.0' },
{ name: "Lben", kind: "Cultured milk", detail: "Tangy buttermilk, often drunk with couscous.", image: lben, imageCredit: 'Sabah HAANA, CC BY-SA 4.0' },
],
},
music: [
{ name: 'Raï', detail: 'Born in Oran and carried abroad by singers such as Khaled; listed by UNESCO.' },
{ name: 'Chaabi', detail: 'The popular song of Algiers, with El Hadj M’Hamed El Anka as its master.' },
{ name: 'Andalusian music', detail: 'Classical suites passed down from medieval Spain.' },
{ name: 'Kabyle song', detail: 'Poetic songs in the Kabyle language, from Idir to Aït Menguellet.' },
{ name: 'Tuareg music', detail: 'Drum songs of the far south and today’s desert guitar.' },
{ name: 'Diwan', detail: 'Trance music with deep roots south of the Sahara.' },
],
history: [
{ year: '202 BC', event: 'Massinissa unites Numidia into a strong Berber kingdom.' },
{ year: '600s–700s', event: 'Arab armies arrive, and Islam spreads.' },
{ year: '1516', event: 'The Barbarossa brothers take Algiers, which soon joins the Ottoman Empire.' },
{ year: '1830', event: 'France takes Algiers and begins a long, violent conquest.' },
{ year: '1954', event: 'The National Liberation Front starts the war of independence.' },
{ year: '1962', event: 'Algeria becomes independent.' },
{ year: '1992', event: 'An election is halted and a decade of civil war follows.' },
{ year: '2019', event: 'The Hirak protests end President Bouteflika’s twenty-year rule.' },
],
behaviour: {
source: { name: 'Geert Hofstede, dimension data matrix (Morocco’s scores)', url: 'https://geerthofstede.com/research-and-vsm/dimension-data-matrix/' },
dimensions: [
{ id: 'powerDistance', name: "Power distance", score: 70, low: "Flat, equal", high: "Hierarchical", note: NEIGHBOUR, example: "Age, rank and office are shown marked respect." },
{ id: 'individualism', name: "Individualism", score: 46, low: "Group & family first", high: "Self first", note: NEIGHBOUR, example: "Family ties and favours matter in work and daily life." },
{ id: 'achievement', name: "Achievement drive", score: 53, low: "Consensus, quality of life", high: "Competition, success", note: NEIGHBOUR, example: "Success counts, and so do hospitality and honour." },
{ id: 'uncertainty', name: "Uncertainty avoidance", score: 68, low: "Relaxed with risk", high: "Needs rules & security", note: NEIGHBOUR, example: "Custom, religion and official papers give firm guideposts." },
{ id: 'longTerm', name: "Long-term orientation", score: 14, low: "Tradition, quick results", high: "Pragmatic, saves", note: NEIGHBOUR, example: "Tradition and the memory of the past carry great weight." },
{ id: 'indulgence', name: "Indulgence", score: 25, low: "Restrained", high: "Enjoys life freely", note: NEIGHBOUR, example: "Public behaviour tends to be modest and reserved." },
{ id: 'trust', name: 'Trust in strangers', score: 17, low: 'Careful with strangers', high: 'Most people can be trusted', year: '2014', note: 'Share saying "most people can be trusted" (Integrated Values Surveys).', example: 'Few say most people can be trusted; trust runs through family and neighbours.', source: { name: 'Our World in Data: self-reported trust attitudes', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' } },
],
traits: [
{ title: 'Hospitality', text: 'A guest is fed generously, often with dates and milk on arrival.' },
{ title: 'Football', text: 'National team wins fill the streets with flags and car horns.' },
{ title: 'Ramadan evenings', text: 'After the fast is broken, cafés and streets stay lively late into the night.' },
{ title: 'Friday couscous', text: 'Families gather over a shared dish after prayers.' },
{ title: 'Pride in independence', text: 'The war of liberation remains central to national memory.' },
],
},
};
