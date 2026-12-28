import type { Culture, Source } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import shafout from './dishes/shafout.jpg';
import saltah from './dishes/saltah.jpg';
import bintalsahn from './dishes/bintalsahn.jpg';
import qishr from './drinks/qishr.jpg';
import adeniTea from './drinks/adeni-tea.jpg';
import yemeniCoffee from './drinks/yemeni-coffee.jpg';

const FB: Source = { name: 'CIA World Factbook: Yemen', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/ym.json' };
// No published Hofstede scores for Yemen: the six scores below are estimated from the figures for the Arab region.
const HOF: Source = { name: 'Geert Hofstede’s model, read from figures for the Arab region', url: 'https://geerthofstede.com/research-and-vsm/dimension-data-matrix/' };

export const culture: Culture = {
customs: { title: 'Customs', stats: [
{ label: 'Languages', value: 'Arabic', note: 'The official language. Socotri is spoken on Socotra and Mahri in the far east.', confidence: 'official', source: FB },
{ label: 'National day', value: '22 May', note: 'Unity Day, marking the union of north and south in 1990.', confidence: 'official', source: FB },
{ label: 'UNESCO World Heritage sites', value: '5', year: '2026', note: 'Several are listed as in danger because of the war.', confidence: 'official', source: { name: 'Wikipedia: List of World Heritage Sites in Yemen', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Yemen' } },
] },
heritage,
dress,
gastronomy: {
about: 'Built on flatbreads, sorghum and wheat, meat stews cooked in stone pots, fenugreek, hot relishes and prized honey.',
ranking: { rank: 50, of: 100, score: 4.0, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ course: 'starter', name: 'Shafout', detail: 'Thin, sour flatbread soaked in herbed yoghurt, a favourite in Ramadan.', image: shafout, imageCredit: '' },
{ course: 'main', name: 'Saltah', detail: 'A meat and vegetable stew topped with whipped fenugreek, served bubbling in a stone pot.', image: saltah, imageCredit: 'Rania al-Bahara, CC BY-SA 4.0' },
{ course: 'dessert', name: 'Bint al-sahn', detail: 'Thin layers of dough baked in a round pan and drenched in butter and honey.', image: bintalsahn, imageCredit: 'Rukn950, CC BY-SA 3.0' },
],
drinks: [
{ name: 'Qishr', kind: 'Hot drink', image: qishr, frame: 'drawn', imageCredit: '', detail: 'Brewed from dried coffee husks with ginger.' },
{ name: 'Adeni tea', kind: 'Hot drink', image: adeniTea, frame: 'drawn', imageCredit: '', detail: 'Strong tea boiled with milk and cardamom, from the port of Aden.' },
{ name: 'Yemeni coffee', kind: 'Hot drink', image: yemeniCoffee, frame: 'drawn', imageCredit: '', detail: 'Coffee from mountain terraces, often brewed with spices.' },
],
},
music: [
{ name: 'Song of Sanaa', detail: 'Refined sung poetry with a lute and a copper tray, honoured by UNESCO.' },
{ name: 'Hadrami song', detail: 'Music of Hadramawt that travelled with traders to the Gulf and Southeast Asia.' },
{ name: 'Lahji song', detail: 'A lively southern style from Lahij.' },
{ name: 'Bara', detail: 'A tribal dance with daggers to the beat of drums.' },
{ name: 'Qanbus', detail: 'The old Yemeni lute, carved from a single piece of wood.' },
{ name: 'Religious chant', detail: 'Sung praise at weddings, feasts and gatherings.' },
],
history: [
{ year: 'c. 800 BC', event: 'The kingdom of Saba grows rich on incense and builds the great works at Marib.' },
{ year: '630s', event: 'Yemen embraces Islam during the Prophet’s lifetime and soon after.' },
{ year: '897', event: 'The first Zaydi imam takes power in the north, starting a line that lasts to 1962.' },
{ year: '1839', event: 'Britain seizes the port of Aden.' },
{ year: '1962', event: 'A coup in the north ends the imamate and starts a civil war.' },
{ year: '1967', event: 'The south wins independence from Britain.' },
{ year: '1990', event: 'North and south unite under President Ali Abdullah Saleh.' },
{ year: '2014', event: 'The Houthis take Sanaa, leading into a long war.' },
],
behaviour: {
source: HOF,
dimensions: [
{ id: 'powerDistance', name: 'Power distance', score: 80, low: 'Flat, equal', high: 'Hierarchical', example: 'Elders and sheikhs are listened to and settle disputes.' },
{ id: 'individualism', name: 'Individualism', score: 30, low: 'Group & family first', high: 'Self first', example: 'Family and tribe come first and look after their own.' },
{ id: 'achievement', name: 'Achievement drive', score: 52, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Honour and standing matter, and so does generosity.' },
{ id: 'uncertainty', name: 'Uncertainty avoidance', score: 68, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'Custom gives firm rules for hospitality, marriage and quarrels.' },
{ id: 'longTerm', name: 'Long-term orientation', score: 25, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Inherited customs are held in high regard.' },
{ id: 'indulgence', name: 'Indulgence', score: 34, low: 'Restrained', high: 'Enjoys life freely', example: 'Public life is modest; enjoyment centres on home gatherings.' },
{ id: 'trust', name: 'Trust in strangers', score: 39, low: 'Careful with strangers', high: 'Most people can be trusted', year: '2014', note: 'Share saying "most people can be trusted" (Integrated Values Surveys).', example: 'More people say strangers can be trusted than in many Arab countries surveyed.', source: { name: 'Our World in Data: self-reported trust attitudes', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' } },
],
traits: [
{ title: 'Hospitality', text: 'Guests are fed generously and protected by custom.' },
{ title: 'Afternoon gatherings', text: 'Friends meet for hours to chew khat, talk and settle business.' },
{ title: 'Tribal ties', text: 'Tribe and family shape loyalty, help and justice.' },
{ title: 'Poetry', text: 'Spoken verse is used to celebrate, mock and make peace.' },
{ title: 'Faith', text: 'Islam shapes the day, the week and the year.' },
{ title: 'Building skill', text: 'Mud and stone towers are raised and repaired by local craft.' },
],
},
};
