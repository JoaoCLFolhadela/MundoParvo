import type { Culture, Source } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import urojo from './dishes/urojo.jpg';
import pilau from './dishes/pilau.jpg';
import kashata from './dishes/kashata.jpg';
import konyagi from './drinks/konyagi.jpg';
import mbege from './drinks/mbege.jpg';
import kahawa from './drinks/kahawa.jpg';

const FB: Source = { name: 'CIA World Factbook: Tanzania', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/tz.json' };
const HOF: Source = { name: 'Geert Hofstede, dimension data matrix (East Africa group)', url: 'https://geerthofstede.com/research-and-vsm/dimension-data-matrix/' };
const OWN: Source = { name: 'Geert Hofstede, dimension data matrix (Tanzania)', url: 'https://geerthofstede.com/research-and-vsm/dimension-data-matrix/' };
const GROUP = 'Shared score for East Africa.';

export const culture: Culture = {
customs: { title: 'Customs', stats: [
{ label: 'Languages', value: 'Swahili, English', note: 'Swahili is spoken almost everywhere; English is used in higher education and courts. Arabic is heard in Zanzibar, alongside many local languages.', confidence: 'official', source: FB },
{ label: 'National day', value: '26 April', note: 'Union Day, when Tanganyika and Zanzibar joined in 1964.', confidence: 'official', source: FB },
{ label: 'UNESCO World Heritage sites', value: '7', year: '2026', note: 'Three cultural, three natural and one mixed.', confidence: 'official', source: { name: 'Wikipedia: List of World Heritage Sites in Tanzania', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Tanzania' } },
] },
heritage,
dress,
gastronomy: {
about: 'Maize, cassava, rice, beans and bananas inland; coconut, spices and fish on the Swahili coast, with Arab and Indian touches.',
ranking: { rank: 50, of: 100, score: 4.0, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ course: 'starter', name: 'Urojo', detail: 'Zanzibar’s tangy yellow soup with potato, fritters and chutney.', image: urojo, imageCredit: '' },
{ course: 'main', name: 'Pilau', detail: 'Rice cooked with meat, cumin, cardamom, cloves and cinnamon.', image: pilau, imageCredit: 'Joe.wanjohi, CC BY-SA 4.0' },
{ course: 'dessert', name: 'Kashata', detail: 'Chewy squares of coconut or peanuts set in sugar.', image: kashata, imageCredit: '' },
],
drinks: [
{ name: 'Konyagi', kind: 'Spirit', detail: 'A clear spirit made from sugarcane.', image: konyagi, imageCredit: 'Kipala, CC BY-SA 4.0' },
{ name: 'Mbege', kind: 'Beer', detail: 'A Chagga brew of bananas and millet from the slopes of Kilimanjaro.', image: mbege, imageCredit: 'Ashery Mbilinyi, CC BY-SA 4.0' },
{ name: 'Kahawa', kind: 'Hot drink', image: kahawa, frame: 'drawn', imageCredit: '', detail: 'Strong coffee poured into small cups on coastal streets.' },
],
},
music: [
{ name: 'Taarab', detail: 'Sung Swahili poetry with strings and accordion from Zanzibar; Bi Kidude was a star.' },
{ name: 'Bongo Flava', detail: 'Swahili pop and hip-hop, led today by singers such as Diamond Platnumz.' },
{ name: 'Muziki wa dansi', detail: 'Guitar-led dance bands shaped by Congolese rumba.' },
{ name: 'Ngoma', detail: 'Drumming and dance traditions of the many peoples.' },
{ name: 'Singeli', detail: 'Very fast electronic street music from Dar es Salaam.' },
{ name: 'Kwaya', detail: 'Choral singing, in churches and public life.' },
],
history: [
{ year: 'c. 1300', event: 'Kilwa grows rich as a Swahili trading city.' },
{ year: '1840', event: 'The Sultan of Oman moves his court to Zanzibar.' },
{ year: '1885', event: 'Germany begins to claim the mainland.' },
{ year: '1905', event: 'The Maji Maji uprising breaks out against German rule.' },
{ year: '1961', event: 'Tanganyika becomes independent under Julius Nyerere.' },
{ year: '1964', event: 'Revolution in Zanzibar, then union with Tanganyika.' },
{ year: '1967', event: 'The Arusha Declaration sets out African socialism.' },
{ year: '1992', event: 'Other political parties become legal again.' },
],
// Temperament scores, checked 28 Dec 2026. Long-term and indulgence are estimates; the other four are the East Africa group’s.
behaviour: {
source: HOF,
dimensions: [
{ id: 'powerDistance', name: 'Power distance', score: 64, low: 'Flat, equal', high: 'Hierarchical', note: GROUP, example: 'Younger people greet elders with the respectful “shikamoo”.' },
{ id: 'individualism', name: 'Individualism', score: 27, low: 'Group & family first', high: 'Self first', note: GROUP, example: 'Relatives and neighbours pool money for weddings and funerals.' },
{ id: 'achievement', name: 'Achievement drive', score: 41, low: 'Consensus, quality of life', high: 'Competition, success', note: GROUP, example: 'Getting along often matters more than standing out.' },
{ id: 'uncertainty', name: 'Uncertainty avoidance', score: 52, low: 'Relaxed with risk', high: 'Needs rules & security', note: GROUP, example: 'Plans stay flexible, while custom gives a steady guide.' },
{ id: 'longTerm', name: 'Long-term orientation', score: 34, low: 'Tradition, quick results', high: 'Pragmatic, saves', source: OWN, example: 'Custom matters and pressing needs often come first.' },
{ id: 'indulgence', name: 'Indulgence', score: 38, low: 'Restrained', high: 'Enjoys life freely', source: OWN, example: 'Enjoyment is balanced by duty and religious restraint.' },
{ id: 'trust', name: 'Trust in strangers', score: 8, low: 'Careful with strangers', high: 'Most people can be trusted', year: '2004', note: 'Share saying "most people can be trusted" (Integrated Values Surveys).', example: 'Few say most people can be trusted.', source: { name: 'Our World in Data: self-reported trust attitudes', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' } },
],
traits: [
{ title: 'Greetings', text: 'Unhurried exchanges of news come before any business.' },
{ title: 'Karibu', text: 'Welcome is offered freely, and guests are fed.' },
{ title: 'Pole pole', text: 'Slowly, slowly: patience is valued, on the mountain and off it.' },
{ title: 'Unity', text: 'A shared language and pride in peace bridge many peoples.' },
{ title: 'Faith', text: 'Churches and mosques shape weekly life, and many mix in older customs.' },
{ title: 'Football', text: 'The rivalry of Simba and Young Africans divides Dar es Salaam.' },
],
},
};
