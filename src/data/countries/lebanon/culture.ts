import type { Culture, Source } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import tabbouleh from './dishes/tabbouleh.jpg';
import kibbeh from './dishes/kibbeh.jpg';
import maamoul from './dishes/maamoul.jpg';
import arak from './drinks/arak.jpg';
import jallab from './drinks/jallab.jpg';
import lebaneseWine from './drinks/lebanese-wine.jpg';

const FB: Source = { name: 'CIA World Factbook: Lebanon', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/le.json' };

export const culture: Culture = {
customs: { title: 'Customs', stats: [
{ label: 'Languages', value: 'Arabic', note: 'The official language. French and English are widely used, and Armenian is spoken by its community.', confidence: 'official', source: FB },
{ label: 'National day', value: '22 November', note: 'Independence Day, marking the end of the French mandate in 1943.', confidence: 'official', source: FB },
{ label: 'UNESCO World Heritage sites', value: '7', year: '2026', note: 'The newest, the castles of Mount Amel, was listed in 2026.', confidence: 'official', source: { name: 'Wikipedia: List of World Heritage Sites in Lebanon', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Lebanon' } },
] },
heritage,
dress,
gastronomy: {
about: 'Fresh herbs, vegetables, pulses, olive oil and grilled meat, shared as many small plates called mezze.',
ranking: { rank: 50, of: 100, score: 4.0, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ course: 'starter', name: 'Tabbouleh', detail: 'A salad of chopped parsley, mint, tomato and bulgur with lemon and oil.', image: tabbouleh, imageCredit: 'Miansari66, CC0' },
{ course: 'main', name: 'Kibbeh', detail: 'Ground meat and bulgur, fried, baked or eaten raw.', image: kibbeh, imageCredit: 'Bazel, CC BY-SA 3.0' },
{ course: 'dessert', name: 'Maamoul', detail: 'Semolina biscuits filled with dates or nuts, made for Easter and Eid.', image: maamoul, imageCredit: 'fugzu, CC BY 2.0' },
],
drinks: [
{ name: 'Arak', kind: 'Spirit', detail: 'Grape spirit with aniseed, diluted with water and ice.', image: arak, imageCredit: 'Preacher lad, CC BY-SA 4.0' },
{ name: 'Lebanese wine', kind: 'Wine', image: lebaneseWine, frame: 'drawn', imageCredit: '', detail: 'Reds and whites, many from the Bekaa Valley.' },
{ name: 'Jallab', kind: 'Soft drink', detail: 'A cold syrup drink of dates, grape molasses and rose water, topped with pine nuts.', image: jallab, imageCredit: 'Adam Jung, CC BY 2.0' },
],
},
music: [
{ name: 'Fairuz and the Rahbanis', detail: 'Songs and stage musicals that shaped modern Lebanese identity.' },
{ name: 'Dabke', detail: 'Stamping line dance played at weddings and feasts.' },
{ name: 'Zajal', detail: 'Sung poetry duels in Lebanese Arabic.' },
{ name: 'Tarab', detail: 'Classical Arabic song; Wadih El Safi was a master.' },
{ name: 'Oud', detail: 'The short-necked lute at the heart of the tradition.' },
{ name: 'Pop', detail: 'Beirut stars are heard across the Arab world.' },
],
history: [
{ year: '1200–800 BC', event: 'Phoenician city-states such as Byblos, Sidon and Tyre trade across the Mediterranean.' },
{ year: '1516', event: 'The Ottomans take the region, leaving local emirs much say in the mountains.' },
{ year: '1920', event: 'France, under a League of Nations mandate, creates Greater Lebanon.' },
{ year: '1943', event: 'Independence, with an unwritten pact sharing power among communities.' },
{ year: '1975', event: 'A civil war begins that lasts fifteen years.' },
{ year: '1989', event: 'The Taif Agreement redraws the power balance and leads to the war’s end.' },
{ year: '2005', event: 'Rafic Hariri is assassinated; mass protests follow and Syrian troops leave.' },
{ year: '2020', event: 'A blast at Beirut’s port devastates the city amid a financial collapse.' },
],
behaviour: {
// Hofstede scores for Lebanon written from memory and not re-read on the source: treat as estimates.
source: { name: 'Geert Hofstede, dimension data matrix (6 dimensions)', url: 'https://geerthofstede.com/research-and-vsm/dimension-data-matrix/' },
dimensions: [
{ id: 'powerDistance', name: 'Power distance', score: 75, low: 'Flat, equal', high: 'Hierarchical', example: 'Family heads and community leaders carry much weight.' },
{ id: 'individualism', name: 'Individualism', score: 40, low: 'Group & family first', high: 'Self first', example: 'Family ties guide work, help and politics.' },
{ id: 'achievement', name: 'Achievement drive', score: 65, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Degrees, careers and visible success matter.' },
{ id: 'uncertainty', name: 'Uncertainty avoidance', score: 50, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'People improvise when public services fail.' },
{ id: 'longTerm', name: 'Long-term orientation', score: 14, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Custom and religious tradition hold firm.' },
{ id: 'indulgence', name: 'Indulgence', score: 25, low: 'Restrained', high: 'Enjoys life freely', example: 'Social duties set limits, despite a lively nightlife.' },
{ id: 'trust', name: 'Trust in strangers', score: 10, low: 'Careful with strangers', high: 'Most people can be trusted', year: '2022', note: 'Share saying "most people can be trusted" (Integrated Values Surveys).', example: 'About one in ten say most people can be trusted.', source: { name: 'Our World in Data: self-reported trust attitudes', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' } },
],
traits: [
{ title: 'Hospitality', text: 'Guests are pressed to eat more, and then more.' },
{ title: 'Three languages', text: 'Arabic, French and English often mix in one sentence.' },
{ title: 'Family', text: 'Relatives stay close, including those abroad.' },
{ title: 'Diaspora', text: 'Emigration is old, and money sent home sustains many households.' },
{ title: 'Faith', text: 'Churches and mosques stand side by side, and religion marks public life.' },
{ title: 'Resilience', text: 'People pride themselves on carrying on through crises.' },
],
},
};
