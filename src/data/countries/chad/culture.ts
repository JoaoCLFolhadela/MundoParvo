import type { Culture, Source } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import salanga from './dishes/salanga.jpg';
import boule from './dishes/boule.jpg';
import bouillie from './dishes/bouillie.jpg';
import karkanji from './drinks/karkanji.jpg';
import gala from './drinks/gala.jpg';
import biliBili from './drinks/bili-bili.jpg';

const FB: Source = { name: 'CIA World Factbook: Chad', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/cd.json' };

export const culture: Culture = {
customs: { title: 'Customs', stats: [
{ label: 'Languages', value: 'French, Arabic', note: 'Both official. Chadian Arabic is the common tongue of markets; Sara languages are widespread in the south, among more than 120.', confidence: 'official', source: FB },
{ label: 'National day', value: '11 August', note: 'Independence from France in 1960.', confidence: 'official', source: FB },
{ label: 'UNESCO World Heritage sites', value: '2', year: '2026', note: 'The Lakes of Ounianga and the Ennedi Massif.', confidence: 'official', source: { name: 'Wikipedia: List of World Heritage Sites in Chad', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Chad' } },
] },
heritage,
dress,
gastronomy: {
about: 'Built on millet and sorghum, eaten with sauces of okra, leaves, meat or dried fish, often from one shared dish.',
ranking: { rank: 50, of: 100, score: 4.0, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ course: 'starter', name: 'Salanga', detail: 'Small fish from Lake Chad and the rivers, dried or smoked, then fried or added to sauce.', image: salanga, imageCredit: '' },
{ course: 'main', name: 'Boule', detail: 'A firm ball of millet or sorghum, broken by hand and dipped in okra or meat sauce.', image: boule, imageCredit: 'YACOUB DOUNGOUS, CC BY-SA 4.0' },
{ course: 'dessert', name: 'Bouillie', detail: 'A sweet, thin porridge of rice or millet with milk or peanut.', image: bouillie, imageCredit: '' },
],
drinks: [
{ name: 'Gala', kind: 'Beer', image: gala, frame: 'drawn', imageCredit: '', detail: 'A lager brewed in Chad.' },
{ name: 'Karkanji', kind: 'Soft drink', detail: 'A red hibiscus drink with ginger and cloves.', image: karkanji, imageCredit: 'Emna Mizouni, CC BY-SA 4.0' },
{ name: 'Bili-bili', kind: 'Millet beer', image: biliBili, frame: 'drawn', imageCredit: '', detail: 'A cloudy home brew of the south, often served in a calabash.' },
],
},
music: [
{ name: 'Sai', detail: 'A modern style from the south built on traditional rhythms.' },
{ name: 'Kinde', detail: 'A bow harp that accompanies singers.' },
{ name: 'Kakaki', detail: 'A very long metal trumpet sounded for rulers and ceremonies.' },
{ name: 'Balafon', detail: 'A wooden xylophone with gourds under its keys.' },
{ name: 'Hu hu', detail: 'A string instrument that uses calabashes as loudspeakers.' },
{ name: 'Dance bands', detail: 'Groups such as International Challal mixed local tunes with Congolese guitar styles.' },
],
history: [
{ year: 'About 800', event: 'The state of Kanem takes shape north-east of Lake Chad.' },
{ year: '1500s', event: 'The sultanates of Baguirmi and, later, Wadai rise beside Kanem-Bornu.' },
{ year: '1900', event: 'French columns defeat the warlord Rabih near the future capital.' },
{ year: '1940', event: 'Chad is the first African colony to rally to Free France.' },
{ year: '1960', event: 'Independence; years of rebellion and civil war follow.' },
{ year: '1990', event: 'Idriss Déby takes power, overthrowing Hissène Habré.' },
{ year: '2021', event: 'Idriss Déby is killed at the front and his son Mahamat takes over.' },
{ year: '2024', event: 'Mahamat Déby wins a disputed presidential election.' },
],
behaviour: {
source: { name: 'Geert Hofstede, dimension data matrix (6 dimensions)', url: 'https://geerthofstede.com/research-and-vsm/dimension-data-matrix/' },
// Estimates: no Hofstede scores or trust survey are published for Chad; scores follow neighbouring West and Central African countries.
dimensions: [
{ id: 'powerDistance', name: 'Power distance', score: 75, low: 'Flat, equal', high: 'Hierarchical', example: 'Elders, chiefs and religious leaders are heard with deference.' },
{ id: 'individualism', name: 'Individualism', score: 20, low: 'Group & family first', high: 'Self first', example: 'The wide family and the clan share burdens and expect loyalty.' },
{ id: 'achievement', name: 'Achievement drive', score: 45, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Standing comes from providing and from generosity.' },
{ id: 'uncertainty', name: 'Uncertainty avoidance', score: 55, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'Custom and faith guide people through an unsure life.' },
{ id: 'longTerm', name: 'Long-term orientation', score: 20, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Tradition is honoured and daily needs come first.' },
{ id: 'indulgence', name: 'Indulgence', score: 45, low: 'Restrained', high: 'Enjoys life freely', example: 'Modesty is valued, and weddings and feasts are the time to celebrate.' },
{ id: 'trust', name: 'Trust in strangers', score: 15, low: 'Careful with strangers', high: 'Most people can be trusted', note: 'No survey of this has been published for Chad.', example: 'Trust runs through kin, neighbours and faith.' },
],
traits: [
{ title: 'Hospitality', text: 'A guest is offered tea or a share of the meal.' },
{ title: 'Long greetings', text: 'Asking after health and family comes before any business.' },
{ title: 'The shared dish', text: 'Men and women often eat apart, each group from one large dish.' },
{ title: 'Herding', text: 'Camels and cattle are wealth, pride and a way of life.' },
{ title: 'North and south', text: 'A Muslim, pastoral north and a more Christian, farming south shape identity and politics.' },
{ title: 'Faith', text: 'Islam, Christianity and older local beliefs set the calendar.' },
],
},
};
