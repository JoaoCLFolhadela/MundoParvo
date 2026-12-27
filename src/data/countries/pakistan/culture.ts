import type { Culture, Source } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import samosa from './dishes/samosa.jpg';
import biryani from './dishes/biryani.jpg';
import gajarhalwa from './dishes/gajarhalwa.jpg';
import sugarcane from './drinks/sugarcane.jpg';
import lassi from './drinks/lassi.jpg';
import doodhpati from './drinks/doodhpati.jpg';

const FB: Source = { name: 'CIA World Factbook: Pakistan', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/south-asia/pk.json' };

export const culture: Culture = {
customs: { title: 'Customs', stats: [
{ label: 'Languages', value: 'Urdu, English', note: 'Urdu is the national language and links the regions, though few speak it as a mother tongue. Punjabi, Pashto, Sindhi, Saraiki and Balochi are widely spoken.', confidence: 'official', source: FB },
{ label: 'National day', value: '23 March', note: 'Pakistan Day, marking the 1940 Lahore Resolution. Independence Day is 14 August.', confidence: 'official', source: FB },
{ label: 'UNESCO World Heritage sites', value: '6', year: '2026', note: 'All cultural.', confidence: 'official', source: { name: 'UNESCO: Pakistan', url: 'https://whc.unesco.org/en/statesparties/pk/' } },
] },
heritage,
dress,
gastronomy: {
about: 'Wheat breads, rice and slow-cooked meat, richly spiced, with Punjabi, Sindhi, Pashtun and Mughal strands.',
ranking: { rank: 50, of: 100, score: 4.0, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ course: 'starter', name: 'Samosa', detail: 'Fried pastry parcels of spiced potato or minced meat.', image: samosa, imageCredit: 'Moheen Reeyad, CC BY-SA 4.0' },
{ course: 'main', name: 'Sindhi biryani', detail: 'Layered rice and meat with potatoes, plums and plenty of spice.', image: biryani, imageCredit: 'Miansari66, Public domain' },
{ course: 'dessert', name: 'Gajar ka halwa', detail: 'Grated carrot slowly cooked in milk and sugar, a winter favourite.', image: gajarhalwa, imageCredit: 'AmanAgrahari01, CC BY-SA 4.0' },
],
drinks: [
{ name: 'Sugarcane juice', kind: 'Soft drink', detail: 'Pressed fresh at street stalls, often with lemon and ginger.', image: sugarcane, imageCredit: 'Food Trails, CC BY-SA 2.0' },
{ name: 'Lassi', kind: 'Soft drink', detail: 'Churned yoghurt drink, sweet or salted, a pride of Punjab.', image: lassi, imageCredit: 'Raksanand, CC BY-SA 4.0' },
{ name: 'Doodh pati', kind: 'Hot drink', detail: 'Strong tea boiled in milk instead of water.', image: doodhpati, imageCredit: 'Miansari66, CC0' },
],
},
music: [
{ name: 'Qawwali', detail: 'Soaring Sufi devotional song; Nusrat Fateh Ali Khan took it round the world.' },
{ name: 'Ghazal', detail: 'Sung poetry of love and longing, with Mehdi Hassan a celebrated voice.' },
{ name: 'Sufi folk', detail: 'Verses of poet-saints such as Bulleh Shah and Shah Abdul Latif, sung at shrines.' },
{ name: 'Bhangra', detail: 'Drum-driven Punjabi dance music.' },
{ name: 'Pashto and Baloch folk', detail: 'Songs carried by the rabab and other long-standing instruments.' },
{ name: 'Pop and rock', detail: 'From Nazia Hassan to the televised sessions of Coke Studio.' },
],
history: [
{ year: 'c. 2600 BC', event: 'Cities of the Indus civilisation, such as Moenjodaro and Harappa, flourish.' },
{ year: 'c. 500 BC', event: 'Gandhara is a crossroads of Persian, Indian and later Greek culture.' },
{ year: '712', event: 'An Arab army under Muhammad bin Qasim conquers Sindh.' },
{ year: '1526', event: 'The Mughal Empire is founded; Lahore becomes one of its great cities.' },
{ year: '1849', event: 'Britain annexes Punjab, completing its hold on most of the region.' },
{ year: '1947', event: 'Independence and partition from India, with vast movements of people and great violence.' },
{ year: '1971', event: 'After war, East Pakistan becomes Bangladesh.' },
{ year: '1998', event: 'Pakistan tests nuclear weapons.' },
],
behaviour: {
source: { name: 'Geert Hofstede, dimension data matrix (6 dimensions)', url: 'https://geerthofstede.com/research-and-vsm/dimension-data-matrix/' },
dimensions: [
{ id: 'powerDistance', name: 'Power distance', score: 55, low: 'Flat, equal', high: 'Hierarchical', example: 'Age and position are treated with respect.' },
{ id: 'individualism', name: 'Individualism', score: 14, low: 'Group & family first', high: 'Self first', example: 'Loyalty to the extended family and kin group comes first.' },
{ id: 'achievement', name: 'Achievement drive', score: 50, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Success and good relations carry similar weight.' },
{ id: 'uncertainty', name: 'Uncertainty avoidance', score: 70, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'Custom and religious rules give a firm guide.' },
{ id: 'longTerm', name: 'Long-term orientation', score: 50, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'No strong lean either way.' },
{ id: 'indulgence', name: 'Indulgence', score: 0, low: 'Restrained', high: 'Enjoys life freely', example: 'Leisure and personal wishes give way to duty.' },
{ id: 'trust', name: 'Trust in strangers', score: 23, low: 'Careful with strangers', high: 'Most people can be trusted', year: '2022', note: 'Share saying "most people can be trusted" (Integrated Values Surveys).', example: 'Roughly one person in four says most people can be trusted.', source: { name: 'Our World in Data: self-reported trust attitudes', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' } },
],
traits: [
{ title: 'Hospitality', text: 'Guests are offered tea and food, and refusing takes some effort.' },
{ title: 'Family', text: 'Several generations often share a home, and elders are consulted on big choices.' },
{ title: 'Faith', text: 'Prayer, Ramadan and the two Eids shape the calendar, and Sufi shrines draw crowds.' },
{ title: 'Cricket', text: 'The great passion; the men’s team won the 1992 World Cup.' },
{ title: 'Truck art', text: 'Lorries and buses are painted in dazzling flowers, birds and verses.' },
{ title: 'Giving', text: 'Charity is widespread, from alms to large volunteer ambulance services.' },
],
},
};
