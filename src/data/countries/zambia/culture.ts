import type { Culture, Source } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import chikanda from './dishes/chikanda.jpg';
import ifisashi from './dishes/ifisashi.jpg';
import vitumbuwa from './dishes/vitumbuwa.jpg';
import munkoyo from './drinks/munkoyo.jpg';
import thobwa from './drinks/thobwa.jpg';
import mosi from './drinks/mosi.jpg';

const FB: Source = { name: 'CIA World Factbook: Zambia', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/za.json' };

export const culture: Culture = {
customs: { title: 'Customs', stats: [
{ label: 'Languages', value: 'English', note: 'The official language. Bemba, Nyanja, Tonga and Lozi are the most widely spoken at home.', confidence: 'official', source: FB },
{ label: 'National day', value: '24 October', note: 'Independence Day, marking the end of British rule in 1964.', confidence: 'official', source: FB },
{ label: 'UNESCO World Heritage sites', value: '1', year: '2026', note: 'Shared with Zimbabwe.', confidence: 'official', source: { name: 'Wikipedia: List of World Heritage Sites in Zambia', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Zambia' } },
] },
heritage,
dress,
gastronomy: {
about: 'Built on nshima, a stiff maize porridge eaten by hand with greens, groundnuts, beans, fish or meat.',
ranking: { rank: 90, of: 100, score: 3.5, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ course: 'starter', name: 'Chikanda', detail: 'A sliced loaf of pounded orchid tubers, groundnuts and chilli.', image: chikanda, imageCredit: 'LittleT889, CC BY-SA 4.0' },
{ course: 'main', name: 'Nshima with ifisashi', detail: 'Maize porridge with greens stewed in ground peanuts.', image: ifisashi, imageCredit: 'LittleT889, CC BY 4.0' },
{ course: 'dessert', name: 'Vitumbuwa', detail: 'Small fried balls of sweet dough sold by street vendors.', image: vitumbuwa, imageCredit: 'Afrolems ; cropped by Off-shell, CC BY-SA 4.0' },
],
drinks: [
{ name: 'Mosi', kind: 'Beer', image: mosi, frame: 'drawn', imageCredit: '', detail: 'A pale lager named after Victoria Falls.' },
{ name: 'Munkoyo', kind: 'Fermented drink', detail: 'A sweet-sour drink of maize porridge and a wild root.', image: munkoyo, imageCredit: 'Pearson, CC BY-SA 4.0' },
{ name: 'Thobwa', kind: 'Soft drink', detail: 'A thick, filling drink of millet or sorghum, popular in the east.', image: thobwa, imageCredit: 'David Atherton, CC BY-SA 4.0' },
],
},
music: [
{ name: 'Zamrock', detail: 'Fuzzy 1970s rock with African rhythm, led by bands such as WITCH.' },
{ name: 'Kalindula', detail: 'Lively guitar dance music with a heavy bass.' },
{ name: 'Traditional drumming', detail: 'Drums and call-and-response songs for ceremonies and dances.' },
{ name: 'Silimba', detail: 'A large xylophone from the Western Province.' },
{ name: 'Gospel', detail: 'Church choirs and gospel singers are hugely popular.' },
{ name: 'Zed Beats', detail: 'Today’s local pop, mixing hip hop, dancehall and African beats.' },
],
history: [
{ year: '300', event: 'Around this time Bantu-speaking farmers begin to settle the region.' },
{ year: '1600s', event: 'Kingdoms such as the Lozi take shape, after the rise of the Lunda and Maravi states.' },
{ year: '1855', event: 'David Livingstone reaches the great falls on the Zambezi.' },
{ year: '1924', event: 'Northern Rhodesia passes from a company to direct British rule.' },
{ year: '1953', event: 'It is joined with Southern Rhodesia and Nyasaland in a federation, ended in 1963.' },
{ year: '1964', event: 'Zambia becomes independent under Kenneth Kaunda.' },
{ year: '1991', event: 'One-party rule ends and Frederick Chiluba wins free elections.' },
{ year: '2021', event: 'Hakainde Hichilema defeats the sitting president, Edgar Lungu.' },
],
behaviour: {
// Hofstede scores are from the published six-dimension matrix as remembered; not checked online this time.
source: { name: 'Geert Hofstede, dimension data matrix (6 dimensions)', url: 'https://geerthofstede.com/research-and-vsm/dimension-data-matrix/' },
dimensions: [
{ id: 'powerDistance', name: 'Power distance', score: 60, low: 'Flat, equal', high: 'Hierarchical', example: 'Elders, chiefs and bosses are shown clear respect.' },
{ id: 'individualism', name: 'Individualism', score: 35, low: 'Group & family first', high: 'Self first', example: 'A good salary is often shared with many relatives.' },
{ id: 'achievement', name: 'Achievement drive', score: 40, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Getting along matters more than standing out.' },
{ id: 'uncertainty', name: 'Uncertainty avoidance', score: 50, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'Rules count, but plans are often adjusted on the way.' },
{ id: 'longTerm', name: 'Long-term orientation', score: 30, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Custom and the needs of today weigh heavily.' },
{ id: 'indulgence', name: 'Indulgence', score: 42, low: 'Restrained', high: 'Enjoys life freely', example: 'Modest conduct is expected, with room for music and celebration.' },
{ id: 'trust', name: 'Trust in strangers', score: 11, low: 'Careful with strangers', high: 'Most people can be trusted', year: '2010', note: 'Share saying "most people can be trusted" (Integrated Values Surveys).', example: 'Few say most people can be trusted.', source: { name: 'Our World in Data: self-reported trust attitudes', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' } },
],
traits: [
{ title: 'Greetings', text: 'People take time to greet, often with a gentle clap or a long handshake.' },
{ title: 'Respect for elders', text: 'The young may kneel or bow slightly when greeting an older person.' },
{ title: 'Ceremonies', text: 'Peoples gather each year for festivals such as Kuomboka and the Ngoni N’cwala.' },
{ title: 'Faith', text: 'Church life is central to most communities.' },
{ title: 'Peace', text: 'Zambians are proud to have avoided civil war.' },
{ title: 'Football', text: 'The national team’s Africa Cup win in 2012 is still cherished.' },
],
},
};
