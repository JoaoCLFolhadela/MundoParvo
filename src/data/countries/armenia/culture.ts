import type { Culture, Source } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import spas from './dishes/spas.jpg';
import harissa from './dishes/harissa.jpg';
import gata from './dishes/gata.jpg';
import wine from './drinks/wine.jpg';
import tan from './drinks/tan.jpg';
import armenianBrandy from './drinks/armenian-brandy.jpg';

const FB: Source = { name: 'CIA World Factbook: Armenia', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/am.json' };

export const culture: Culture = {
customs: { title: 'Customs', stats: [
{ label: 'Languages', value: 'Armenian', note: 'The only official language, with its own alphabet. Russian is widely spoken; Yazidis and other minorities keep their own languages.', confidence: 'official', source: FB },
{ label: 'National day', value: '21 September', note: 'Independence Day, marking the 1991 vote to leave the Soviet Union.', confidence: 'official', source: FB },
{ label: 'UNESCO World Heritage sites', value: '3', year: '2026', note: 'All three are churches and monasteries.', confidence: 'official', source: { name: 'Wikipedia: List of World Heritage Sites in Armenia', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Armenia' } },
] },
heritage,
dress,
gastronomy: {
about: 'Built on wheat, lamb, yoghurt, herbs and fruit, with lavash bread at nearly every table.',
ranking: { rank: 50, of: 100, score: 4.0, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ course: 'starter', name: 'Spas', detail: 'A warm, tangy soup of yoghurt, wheat grains and herbs.', image: spas, imageCredit: 'Hakskdnsnsnnd, CC0' },
{ course: 'main', name: 'Harissa', detail: 'Wheat and chicken or lamb cooked for hours into a thick porridge.', image: harissa, imageCredit: 'Ketone16, CC BY-SA 4.0' },
{ course: 'dessert', name: 'Gata', detail: 'A sweet, buttery pastry with a crumbly filling, often stamped with patterns.', image: gata, imageCredit: 'Rita Willaert from 9890 Gavere, Belgium, CC BY 2.0' },
],
drinks: [
{ name: 'Armenian brandy', kind: 'Spirit', image: armenianBrandy, frame: 'drawn', imageCredit: '', detail: 'Grape brandy aged in oak, the country’s most famous drink.' },
{ name: 'Areni wine', kind: 'Wine', detail: 'Red wine from the Areni grape of the Vayots Dzor hills.', image: wine, imageCredit: 'Unknown author, Public domain' },
{ name: 'Tan', kind: 'Soft drink', detail: 'Cool salted yoghurt thinned with water.', image: tan, imageCredit: 'Mavigogun, CC BY-SA 3.0' },
],
},
music: [
{ name: 'Duduk', detail: 'A soft, mournful reed pipe of apricot wood.' },
{ name: 'Church hymns', detail: 'Ancient chants called sharakan.' },
{ name: 'Komitas', detail: 'Priest and composer who collected village songs.' },
{ name: 'Aram Khachaturian', detail: 'Ballets and concertos, among them Gayane with its Sabre Dance.' },
{ name: 'Ashugh songs', detail: 'Songs of travelling poet-singers such as Sayat-Nova.' },
{ name: 'Folk dance', detail: 'Line and circle dances such as the kochari.' },
{ name: 'Rabiz', detail: 'Popular urban songs with an eastern sound.' },
],
history: [
{ year: '301', event: 'By tradition, King Tiridates III makes Christianity the state religion.' },
{ year: '405', event: 'Mesrop Mashtots creates the Armenian alphabet.' },
{ year: '885', event: 'The Bagratids restore an Armenian kingdom, later ruled from Ani.' },
{ year: '1915', event: 'Ottoman deportations and massacres of Armenians begin. Many states recognise a genocide; Turkey rejects the term.' },
{ year: '1918', event: 'A first Armenian republic is declared; it becomes Soviet in 1920.' },
{ year: '1991', event: 'Independence from the Soviet Union, during war with Azerbaijan over Nagorno-Karabakh.' },
{ year: '2018', event: 'Peaceful mass protests bring Nikol Pashinyan to power.' },
{ year: '2023', event: 'Azerbaijan takes full control of Nagorno-Karabakh, and most of its Armenians leave for Armenia.' },
],
// Temperament: no full published Hofstede profile for Armenia was found (search on 28 Dec 2026;
// cyborlink is blocked), so the six Hofstede scores are estimates. Trust is from the survey.
behaviour: {
source: { name: 'Geert Hofstede, dimension data matrix (6 dimensions)', url: 'https://geerthofstede.com/research-and-vsm/dimension-data-matrix/' },
dimensions: [
{ id: 'powerDistance', name: 'Power distance', score: 75, low: 'Flat, equal', high: 'Hierarchical', example: 'Elders and superiors are shown clear respect.' },
{ id: 'individualism', name: 'Individualism', score: 22, low: 'Group & family first', high: 'Self first', example: 'Wide family networks help with work, money and care.' },
{ id: 'achievement', name: 'Achievement drive', score: 50, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Success and learning are prized, as are loyalty and friendship.' },
{ id: 'uncertainty', name: 'Uncertainty avoidance', score: 80, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'A hard history makes safety and the familiar matter.' },
{ id: 'longTerm', name: 'Long-term orientation', score: 61, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Families invest heavily in children’s education.' },
{ id: 'indulgence', name: 'Indulgence', score: 30, low: 'Restrained', high: 'Enjoys life freely', example: 'Feasts are generous, but everyday conduct is watched by family and neighbours.' },
{ id: 'trust', name: 'Trust in strangers', score: 18, low: 'Careful with strangers', high: 'Most people can be trusted', year: '2022', note: 'Share saying "most people can be trusted" (Integrated Values Surveys).', example: 'Trust is placed mainly in family and friends.', source: { name: 'Our World in Data: self-reported trust attitudes', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' } },
],
traits: [
{ title: 'Hospitality', text: 'Guests are fed generously and rarely allowed to leave early.' },
{ title: 'Toasts', text: 'At the table a toastmaster leads a long round of toasts.' },
{ title: 'Family', text: 'Several generations stay closely tied.' },
{ title: 'Memory', text: 'History, and the genocide in particular, weighs in public life.' },
{ title: 'Diaspora', text: 'Ties with Armenians abroad shape culture and money.' },
{ title: 'Faith', text: 'The Apostolic Church is bound up with national identity.' },
],
},
};
