import type { Culture, Source } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import kopto from './dishes/kopto.jpg';
import dambou from './dishes/dambou.jpg';
import degue from './dishes/degue.jpg';
import fura from './drinks/fura.jpg';
import tea from './drinks/tea.jpg';
import bissap from './drinks/bissap.jpg';

const FB: Source = { name: 'CIA World Factbook: Niger', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ng.json' };

export const culture: Culture = {
customs: { title: 'Customs', stats: [
{ label: 'Languages', value: 'Hausa', note: 'The national language under the 2025 charter, which made French and English working languages. Zarma, Tamajaq, Fulfulde, Kanuri and others are widely spoken.', confidence: 'official', source: { name: 'Wikipedia: Languages of Niger', url: 'https://en.wikipedia.org/wiki/Languages_of_Niger' } },
{ label: 'National day', value: '18 December', note: 'Republic Day, marking the republic proclaimed in 1958. Independence is marked on 3 August.', confidence: 'official', source: FB },
{ label: 'UNESCO World Heritage sites', value: '3', year: '2026', note: 'One cultural and two natural.', confidence: 'official', source: FB },
] },
heritage,
dress,
gastronomy: {
about: 'Built on millet, sorghum, rice, beans and milk, with leafy sauces and meat for feasts.',
ranking: { rank: 100, of: 100, score: 3.5, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ course: 'starter', name: "Kopto", detail: "A salad of boiled moringa leaves dressed with peanut paste, onion and chilli.", image: kopto, imageCredit: '' },
{ course: 'main', name: "Dambou", detail: "Steamed cracked millet or wheat tossed with moringa leaves, oil and spices.", image: dambou, imageCredit: 'Saliousoft, CC BY-SA 4.0' },
{ course: 'dessert', name: "Dégué", detail: "Balls of cooked millet in sweetened sour milk, served cool.", image: degue, imageCredit: 'Atamari, CC BY-SA 3.0' },
],
drinks: [
{ name: "Fura", kind: "Millet drink", detail: "Spiced millet balls crushed into soured milk.", image: fura, imageCredit: 'Umaruyusuf, CC BY-SA 4.0' },
{ name: "Tuareg tea", kind: "Hot drink", detail: "Strong green tea with much sugar, poured from a height in small glasses.", image: tea, imageCredit: 'sky#walker, CC BY-SA 2.0' },
{ name: "Bissap", kind: "Cold drink", detail: "A deep red drink made from hibiscus flowers.", image: bissap, imageCredit: 'Emna Mizouni, CC BY-SA 4.0' },
],
},
music: [
{ name: "Takamba", detail: "Hypnotic lute music from the river and desert peoples, danced while seated." },
{ name: "Tuareg guitar", detail: "Rolling electric desert blues, played by Bombino and Mdou Moctar." },
{ name: "Hausa praise song", detail: "Court singers and drummers honour chiefs and patrons." },
{ name: "Goje music", detail: "A one-string fiddle leads songs and spirit ceremonies." },
{ name: "Tende", detail: "Women’s singing around a drum made from a mortar." },
{ name: "Modern pop and rap", detail: "Niamey groups sing about daily life in several languages." },
],
history: [
{ year: "1449", event: "Agadez becomes the seat of a Tuareg sultanate on the caravan routes." },
{ year: "1800s", event: "Hausa states are shaken by the Sokoto jihad, while the sultanate of Damagaram rises at Zinder." },
{ year: "1922", event: "After long resistance, including a Tuareg revolt, Niger becomes a French colony." },
{ year: "1960", event: "Independence on 3 August, with Hamani Diori as first president." },
{ year: "1974", event: "Seyni Kountché takes power in a coup after a great drought." },
{ year: "1993", event: "The first multiparty presidential election, amid a Tuareg rebellion." },
{ year: "2021", event: "Mohamed Bazoum succeeds Mahamadou Issoufou, a first handover between elected presidents." },
{ year: "2023", event: "The army removes Bazoum and General Tiani takes power." },
],
behaviour: {
// Hofstede publishes no scores for Niger: all seven values below, trust included, are estimates
// modelled on West African neighbours.
source: { name: 'Geert Hofstede, dimension data matrix (no national scores for Niger)', url: 'https://geerthofstede.com/research-and-vsm/dimension-data-matrix/' },
dimensions: [
{ id: 'powerDistance', name: "Power distance", score: 77, low: "Flat, equal", high: "Hierarchical", example: "Age, rank and chiefs are treated with marked respect." },
{ id: 'individualism', name: "Individualism", score: 20, low: "Group & family first", high: "Self first", example: "Family and village obligations come before personal plans." },
{ id: 'achievement', name: "Achievement drive", score: 45, low: "Consensus, quality of life", high: "Competition, success", example: "Good relations often matter as much as getting ahead." },
{ id: 'uncertainty', name: "Uncertainty avoidance", score: 55, low: "Relaxed with risk", high: "Needs rules & security", example: "Custom and faith guide people through uncertain seasons." },
{ id: 'longTerm', name: "Long-term orientation", score: 15, low: "Tradition, quick results", high: "Pragmatic, saves", example: "Tradition is strong and urgent needs come first." },
{ id: 'indulgence', name: "Indulgence", score: 40, low: "Restrained", high: "Enjoys life freely", example: "Festivals are joyful, but modesty is valued day to day." },
{ id: 'trust', name: 'Trust in strangers', score: 15, low: 'Careful with strangers', high: 'Most people can be trusted', note: 'A rough placing: no national survey figure was found.', example: 'Trust rests mainly on kin, neighbours and faith.' },
],
traits: [
{ title: "Greetings", text: "Long exchanges about health and family come before any business." },
{ title: "Tea rounds", text: "Friends sit for hours over small glasses of strong tea." },
{ title: "Joking cousins", text: "Certain peoples and clans tease one another freely, which defuses quarrels." },
{ title: "Faith", text: "Daily prayer and Muslim feasts set the rhythm of life." },
{ title: "Hospitality", text: "Guests are offered water, food and a place to sit." },
{ title: "Endurance", text: "Herders and farmers are used to hard seasons and share in bad years." },
],
},
};
