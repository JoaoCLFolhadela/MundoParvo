import type { Culture, Source } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import sambaza from './dishes/sambaza.jpg';
import isombe from './dishes/isombe.jpg';
import mandazi from './dishes/mandazi.jpg';
import tea from './drinks/tea.jpg';
import urwagwa from './drinks/urwagwa.jpg';
import ikivuguto from './drinks/ikivuguto.jpg';

const FB: Source = { name: 'CIA World Factbook: Rwanda', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/rw.json' };
const EAST_AFRICA: Source = { name: 'Hofstede country comparison: East Africa regional scores', url: 'https://geerthofstede.com/research-and-vsm/dimension-data-matrix/' };

export const culture: Culture = {
customs: { title: 'Customs', stats: [
{ label: 'Languages', value: 'Kinyarwanda, English, French, Swahili', note: 'All four are official. Kinyarwanda is spoken by nearly everyone.', confidence: 'official', source: FB },
{ label: 'National day', value: '1 July', note: 'Independence from Belgium in 1962.', confidence: 'official', source: FB },
{ label: 'UNESCO World Heritage sites', value: '2', year: '2026', note: 'Both were listed in 2023.', confidence: 'official', source: { name: 'UNESCO World Heritage Centre: Rwanda', url: 'https://whc.unesco.org/en/statesparties/rw' } },
] },
heritage,
dress,
gastronomy: {
about: 'Built on what the hill farms grow: beans, bananas, sweet potatoes and cassava, with dairy from a long cattle tradition.',
ranking: { rank: 50, of: 100, score: 4.0, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ course: 'starter', name: 'Sambaza', detail: 'Small fish from Lake Kivu, fried until crisp.', image: sambaza, imageCredit: '' },
{ course: 'main', name: 'Isombe', detail: 'Pounded cassava leaves stewed, often with groundnuts, meat or fish.', image: isombe, imageCredit: 'Mutiganda, CC BY-SA 4.0' },
{ course: 'dessert', name: 'Mandazi', detail: 'Lightly sweet fried dough, eaten with tea.', image: mandazi, imageCredit: 'The original uploader was ChildofMidnight at English Wikiped, CC BY 2.0' },
],
drinks: [
{ name: 'Urwagwa', kind: 'Beer', image: urwagwa, frame: 'drawn', imageCredit: '', detail: 'Banana beer brewed with sorghum, shared at family gatherings.' },
{ name: 'Ikivuguto', kind: 'Milk drink', image: ikivuguto, frame: 'drawn', imageCredit: '', detail: 'Thick fermented milk, a mark of hospitality.' },
{ name: 'Rwandan tea', kind: 'Hot drink', detail: 'Black tea from the highlands, often brewed with milk and ginger.', image: tea, imageCredit: 'RebeccaRwanda, CC BY-SA 4.0' },
],
},
music: [
{ name: 'Intore', detail: 'Drum-driven dance music of the old royal court.' },
{ name: 'Royal drumming', detail: 'Ensembles of tuned drums played together.' },
{ name: 'Inanga', detail: 'Songs and tales sung to a trough zither.' },
{ name: 'Umushagiriro', detail: 'A graceful women’s dance with arms raised like cattle horns.' },
{ name: 'Gospel', detail: 'Church choirs with a wide following.' },
{ name: 'Afrobeat and pop', detail: 'Today’s Kigali sound, sung largely in Kinyarwanda.' },
],
history: [
{ year: '1600s', event: 'The kingdom of Rwanda grows under its mwami, or king, and later becomes a regional power.' },
{ year: '1897', event: 'Germany sets up rule over the kingdom as part of German East Africa.' },
{ year: '1916', event: 'Belgian forces take over; colonial rule later hardens the line between Hutu and Tutsi.' },
{ year: '1959', event: 'A violent revolution ends Tutsi dominance, and many Tutsi flee abroad.' },
{ year: '1962', event: 'Rwanda becomes an independent republic.' },
{ year: '1990', event: 'The Rwandan Patriotic Front, led by exiles, invades from Uganda and civil war begins.' },
{ year: '1994', event: 'In the genocide against the Tutsi some 800,000 people or more are killed, moderate Hutu among them, until the Front takes power in July.' },
{ year: '2003', event: 'A new constitution is adopted and Paul Kagame wins the first presidential election after the genocide.' },
],
behaviour: {
source: EAST_AFRICA,
// Estimated: Hofstede publishes no Rwanda scores, so the six dimensions use the East Africa regional ones.
// Trust is the World Values Survey figure for 2012 as recalled, not re-read.
dimensions: [
{ id: 'powerDistance', name: 'Power distance', score: 64, low: 'Flat, equal', high: 'Hierarchical', example: 'Elders and officials are addressed with marked respect.' },
{ id: 'individualism', name: 'Individualism', score: 27, low: 'Group & family first', high: 'Self first', example: 'Family and neighbours are expected to help one another.' },
{ id: 'achievement', name: 'Achievement drive', score: 41, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Public targets matter, and so does getting along.' },
{ id: 'uncertainty', name: 'Uncertainty avoidance', score: 52, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'Order and clear rules are valued.' },
{ id: 'longTerm', name: 'Long-term orientation', score: 32, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Custom and ceremony still shape family life.' },
{ id: 'indulgence', name: 'Indulgence', score: 40, low: 'Restrained', high: 'Enjoys life freely', example: 'Reserve and self-control are admired.' },
{ id: 'trust', name: 'Trust in strangers', score: 17, low: 'Careful with strangers', high: 'Most people can be trusted', year: '2012', note: 'Share saying "most people can be trusted" (World Values Survey).', example: 'Most people are careful with those they do not know.', source: { name: 'Our World in Data: self-reported trust attitudes', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' } },
],
traits: [
{ title: 'Reserve', text: 'A calm, measured manner is often prized over loud display.' },
{ title: 'Cattle and milk', text: 'Cows stand for wealth and friendship, and giving one is a great honour.' },
{ title: 'Umuganda', text: 'A monthly morning of shared work for the neighbourhood.' },
{ title: 'Remembrance', text: 'Each April the country mourns the victims of the genocide.' },
{ title: 'Tidiness', text: 'Clean streets are a source of public pride, above all in Kigali.' },
{ title: 'Faith', text: 'Church life is central for many families.' },
],
},
};
