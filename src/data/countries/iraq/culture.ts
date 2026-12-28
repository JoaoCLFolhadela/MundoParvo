import type { Culture, Source } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import kubba from './dishes/kubba.jpg';
import masgouf from './dishes/masgouf.jpg';
import kleicha from './dishes/kleicha.jpg';
import chai from './drinks/chai.jpg';
import shinina from './drinks/shinina.jpg';
import arak from './drinks/arak.jpg';

const FB: Source = { name: 'CIA World Factbook: Iraq', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/iz.json' };

export const culture: Culture = {
customs: { title: 'Customs', stats: [
{ label: 'Languages', value: 'Arabic, Kurdish', note: 'Turkmen and Syriac are also official where their speakers live, and Armenian and others are spoken.', confidence: 'official', source: FB },
{ label: 'National day', value: '3 October', note: 'Marks the end of the British mandate and entry to the League of Nations in 1932.', confidence: 'official', source: FB },
{ label: 'UNESCO World Heritage sites', value: '6', year: '2026', note: 'The newest, Babylon, was listed in 2019.', confidence: 'official', source: { name: 'Wikipedia: List of World Heritage Sites in Iraq', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Iraq' } },
] },
heritage,
dress,
gastronomy: {
about: 'River fish, rice, lamb, flatbread and dates, with Kurdish, Turkish, Persian and Levantine neighbours all leaving a mark.',
ranking: { rank: 60, of: 100, score: 4.0, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ course: 'starter', name: 'Kubba', detail: 'Shells of bulgur or rice stuffed with spiced meat, fried or simmered in soup.', image: kubba, imageCredit: 'Bazel, CC BY-SA 3.0' },
{ course: 'main', name: 'Masgouf', detail: 'Carp split open and roasted slowly beside a wood fire.', image: masgouf, imageCredit: 'Hill93, CC BY-SA 4.0' },
{ course: 'dessert', name: 'Kleicha', detail: 'Filled biscuits, often with dates, baked for the Eid holidays and other feasts.', image: kleicha, imageCredit: 'Faisal1904, CC BY-SA 4.0' },
],
drinks: [
{ name: 'Chai', kind: 'Hot drink', detail: 'Strong black tea, sometimes with cardamom, in small waisted glasses.', image: chai, imageCredit: 'Mustafa Waad Saeed, CC BY-SA 4.0' },
{ name: 'Shinina', kind: 'Soft drink', detail: 'Cold salted yoghurt thinned with water.', image: shinina, imageCredit: 'Mavigogun, CC BY-SA 3.0' },
{ name: 'Arak', kind: 'Spirit', detail: 'Aniseed spirit that turns cloudy with water; sale is restricted.', image: arak, imageCredit: 'Preacher lad, CC BY-SA 4.0' },
],
},
music: [
{ name: 'Iraqi maqam', detail: 'Classical sung poetry with a small ensemble.' },
{ name: 'Oud', detail: 'Baghdad’s lute school produced masters such as Munir Bashir.' },
{ name: 'Chobi', detail: 'Lively line-dance music for weddings.' },
{ name: 'Rural song', detail: 'Plaintive songs of the south, such as the abudhiyya.' },
{ name: 'Kurdish song', detail: 'Ballads and dance tunes of the mountains.' },
{ name: 'Modern pop', detail: 'Singers such as Kadim Al Sahir are loved across the Arab world.' },
],
history: [
{ year: 'c. 3200 BC', event: 'Writing develops in the cities of Sumer.' },
{ year: 'c. 1750 BC', event: 'Hammurabi of Babylon issues his law code.' },
{ year: '539 BC', event: 'Cyrus of Persia takes Babylon.' },
{ year: '762', event: 'The Abbasids found Baghdad, soon a centre of learning.' },
{ year: '1258', event: 'Mongol armies sack Baghdad.' },
{ year: '1932', event: 'The kingdom of Iraq becomes independent from British rule.' },
{ year: '1979', event: 'Saddam Hussein becomes president; long wars follow.' },
{ year: '2003', event: 'A US-led invasion topples him; years of conflict follow, including the war against ISIS until 2017.' },
],
// Temperament scores, checked 28 Dec 2026. Estimates: no published page with these scores could be read.
behaviour: {
source: { name: 'Geert Hofstede, dimension data matrix (6 dimensions)', url: 'https://geerthofstede.com/research-and-vsm/dimension-data-matrix/' },
dimensions: [
{ id: 'powerDistance', name: 'Power distance', score: 95, low: 'Flat, equal', high: 'Hierarchical', example: 'Age, rank and title command respect.' },
{ id: 'individualism', name: 'Individualism', score: 30, low: 'Group & family first', high: 'Self first', example: 'Family and tribe are the first source of help.' },
{ id: 'achievement', name: 'Achievement drive', score: 70, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Success and standing matter a good deal.' },
{ id: 'uncertainty', name: 'Uncertainty avoidance', score: 85, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'Custom and clear rules give security.' },
{ id: 'longTerm', name: 'Long-term orientation', score: 25, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Tradition carries great weight.' },
{ id: 'indulgence', name: 'Indulgence', score: 17, low: 'Restrained', high: 'Enjoys life freely', example: 'Restraint and duty come before pleasure.' },
{ id: 'trust', name: 'Trust in strangers', score: 11, low: 'Careful with strangers', high: 'Most people can be trusted', year: '2022', note: 'Share saying "most people can be trusted" (Integrated Values Surveys).', example: 'Few say most people can be trusted.', source: { name: 'Our World in Data: self-reported trust attitudes', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' } },
],
traits: [
{ title: 'Hospitality', text: 'Guests are pressed to eat and drink more than they planned.' },
{ title: 'Family', text: 'Large families and tribal ties shape daily life and mutual help.' },
{ title: 'Faith', text: 'Religious feasts and pilgrimages mark the year for many.' },
{ title: 'Poetry', text: 'Verse is widely quoted, and Baghdad’s Mutanabbi Street is a famous book market.' },
{ title: 'Tea houses', text: 'Men gather over tea and dominoes to talk.' },
{ title: 'Football', text: 'The national team draws all communities; it won the 2007 Asian Cup.' },
],
},
};
