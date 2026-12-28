import type { Culture, Source } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import bolani from './dishes/bolani.jpg';
import palaw from './dishes/palaw.jpg';
import firni from './dishes/firni.jpg';
import greentea from './drinks/greentea.jpg';
import doogh from './drinks/doogh.jpg';
import sheerchai from './drinks/sheerchai.jpg';

const FB: Source = { name: "CIA World Factbook: Afghanistan", url: "https://raw.githubusercontent.com/factbook/factbook.json/master/south-asia/af.json" };

export const culture: Culture = {
customs: { title: 'Customs', stats: [
{ label: 'Languages', value: 'Dari, Pashto', note: 'Most people speak Dari as a first or second language. Uzbek, Turkmen, Balochi, Pashai, Nuristani and Pamir languages are also spoken.', confidence: 'official', source: FB },
{ label: 'National day', value: '19 August', note: 'Independence Day, marking the end of British control of foreign affairs in 1919.', confidence: 'official', source: FB },
{ label: "UNESCO World Heritage sites", value: "2", year: "2026", confidence: 'official', source: { name: "Wikipedia: List of World Heritage Sites in Afghanistan", url: "https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Afghanistan" } },
] },
heritage,
dress,
gastronomy: {
about: 'Rice, wheat bread, lamb, yoghurt and dried fruit, with flavours shared with Persia, Central Asia and South Asia, and great care for guests.',
ranking: { rank: 50, of: 100, score: 4.0, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ course: 'starter', name: "Bolani", detail: "Thin flatbread filled with leek or potato and fried crisp, often with yoghurt.", image: bolani, imageCredit: 'Tunshi, CC BY-SA 4.0' },
{ course: 'main', name: "Kabuli palaw", detail: "Rice with lamb, topped with sweet carrot strips and raisins; the national dish.", image: palaw, imageCredit: 'Jost Wagner, CC BY-SA 1.0' },
{ course: 'dessert', name: "Firni", detail: "A cool milk pudding scented with cardamom and scattered with pistachios.", image: firni, imageCredit: 'Sumit Surai, CC BY-SA 4.0' },
],
drinks: [
{ name: "Green tea", kind: "Hot drink", detail: "Poured all day for family and guests, often with cardamom.", image: greentea, imageCredit: 'Alessandro Martini, CC0' },
{ name: "Doogh", kind: "Yoghurt drink", detail: "Salted yoghurt and water with mint, sometimes with cucumber.", image: doogh, imageCredit: 'Schekinov Alexey Victorovich, CC BY-SA 4.0' },
{ name: "Sheer chai", kind: "Hot drink", detail: "Pink milk tea made with green tea leaves, served on festive mornings.", image: sheerchai, imageCredit: 'Jamee937, CC BY-SA 4.0' },
],
},
music: [
{ name: "Rubab", detail: "A short-necked lute, the national instrument." },
{ name: "Attan", detail: "A circling group dance to drums, strongly tied to Pashtuns." },
{ name: "Ghazal", detail: "Sung love and mystical poetry from the old Kabul school." },
{ name: "Landay", detail: "Two-line Pashto folk poems, often made by women." },
{ name: "Dambura songs", detail: "Two-stringed lute music of Hazaras and northerners." },
{ name: "Today", detail: "The Taliban forbid music in public; many performers now work abroad." },
],
history: [
{ year: "6th century BC", event: "The land, including Bactria, becomes part of the Persian Empire." },
{ year: "330 BC", event: "Alexander the Great begins his campaigns here; Greek-Bactrian kingdoms follow." },
{ year: "2nd century", event: "The Kushan Empire spreads Buddhism and art along the Silk Road." },
{ year: "1747", event: "Ahmad Shah Durrani founds the Afghan state." },
{ year: "1919", event: "Afghanistan wins full independence after a third war with Britain." },
{ year: "1979", event: "Soviet forces invade, beginning decades of war." },
{ year: "2001", event: "A United States-led invasion removes the first Taliban government." },
{ year: "2021", event: "Foreign forces leave and the Taliban return to power." },
],
// Temperament: no Hofstede scores or trust survey are published for Afghanistan.
// All seven scores are estimates, judged from neighbouring Pakistan and Iran and from
// descriptions of tribal, religious and family life.
behaviour: {
source: { name: 'Geert Hofstede, dimension data matrix (6 dimensions)', url: 'https://geerthofstede.com/research-and-vsm/dimension-data-matrix/' },
dimensions: [
{ id: 'powerDistance', name: "Power distance", score: 80, low: "Flat, equal", high: "Hierarchical", example: "Elders and religious leaders are given great weight." },
{ id: 'individualism', name: "Individualism", score: 18, low: "Group & family first", high: "Self first", example: "Family, clan and village come before the individual." },
{ id: 'achievement', name: "Achievement drive", score: 55, low: "Consensus, quality of life", high: "Competition, success", example: "Honour and reputation matter alongside getting ahead." },
{ id: 'uncertainty', name: "Uncertainty avoidance", score: 75, low: "Relaxed with risk", high: "Needs rules & security", example: "Custom and religion offer firm rules in unsteady times." },
{ id: 'longTerm', name: "Long-term orientation", score: 20, low: "Tradition, quick results", high: "Pragmatic, saves", example: "Tradition guides choices, and daily needs come first." },
{ id: 'indulgence', name: "Indulgence", score: 15, low: "Restrained", high: "Enjoys life freely", example: "Public leisure and entertainment are tightly limited." },
{ id: 'trust', name: 'Trust in strangers', score: 12, low: 'Careful with strangers', high: 'Most people can be trusted', example: 'Guests are honoured, yet trust rests mainly on kin after decades of war.' },
],
traits: [
{ title: "Hospitality", text: "A guest is fed and sheltered generously, even by poor households." },
{ title: "Poetry", text: "Verses by Rumi, born in the Balkh region by many accounts, and Pashtun poets are quoted in daily talk." },
{ title: "Pashtunwali", text: "The Pashtun code of honour, refuge and hospitality." },
{ title: "Faith", text: "Prayer times and religious festivals shape the day and the year." },
{ title: "Buzkashi", text: "Horsemen fight over a goat or calf carcass in this fierce game." },
{ title: "Cricket", text: "The men’s team has risen fast and draws huge joy." },
],
},
};
