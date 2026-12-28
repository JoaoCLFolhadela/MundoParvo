import type { Culture, Source } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import compose from './dishes/compose.jpg';
import romazava from './dishes/romazava.jpg';
import koba from './dishes/koba.jpg';
import thb from './drinks/thb.jpg';
import ranonampango from './drinks/ranonampango.jpg';
import rhumArrange from './drinks/rhum-arrange.jpg';

const FB: Source = { name: 'CIA World Factbook: Madagascar', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ma.json' };
const HOF: Source = { name: 'Geert Hofstede, dimension data matrix (Madagascar not covered)', url: 'https://geerthofstede.com/research-and-vsm/dimension-data-matrix/' };

export const culture: Culture = {
customs: { title: 'Customs', stats: [
{ label: 'Languages', value: 'Malagasy, French', note: 'Malagasy, an Austronesian language, is spoken by almost everyone, in several dialects. French is used by a minority.', confidence: 'official', source: FB },
{ label: 'National day', value: '26 June', note: 'Independence from France in 1960.', confidence: 'official', source: FB },
{ label: 'UNESCO World Heritage sites', value: '3', year: '2026', note: 'One cultural and two natural.', confidence: 'official', source: { name: 'Wikipedia: List of World Heritage Sites in Madagascar', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Madagascar' } },
] },
heritage,
dress,
gastronomy: {
about: 'Rice at nearly every meal, with a side dish of greens, meat or fish, and Asian, African and French touches.',
ranking: { rank: 50, of: 100, score: 3.5, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ course: 'starter', name: 'Composé', detail: 'A cold salad of macaroni and blanched vegetables, a highland take on a French one.', image: compose, imageCredit: '' },
{ course: 'main', name: 'Romazava', detail: 'A broth of beef and leafy greens, with flowers that leave the mouth tingling; often called the national dish.', image: romazava, imageCredit: 'Z thomas, CC BY-SA 4.0' },
{ course: 'dessert', name: 'Koba', detail: 'Ground peanuts, sugar and rice flour wrapped in banana leaves, boiled for many hours and sliced.', image: koba, imageCredit: '' },
],
drinks: [
{ name: 'Ranon’ampango', kind: 'Hot drink', image: ranonampango, frame: 'drawn', imageCredit: '', detail: 'Water boiled with the toasted rice left at the bottom of the pot.' },
{ name: 'Three Horses Beer', kind: 'Beer', detail: 'The local pale lager, found everywhere.', image: thb, imageCredit: 'Diorit at German Wikipedia, Public domain' },
{ name: 'Rhum arrangé', kind: 'Spirit', image: rhumArrange, frame: 'drawn', imageCredit: '', detail: 'Rum steeped with fruit and spices such as vanilla.' },
],
},
music: [
{ name: 'Salegy', detail: 'Fast, driving dance music from the northwest.' },
{ name: 'Hiragasy', detail: 'Highland troupes mixing song, dance and speeches in open-air shows.' },
{ name: 'Valiha', detail: 'A tube zither made from bamboo, the best-known instrument.' },
{ name: 'Tsapiky', detail: 'Very quick electric guitar music from the southwest.' },
{ name: 'Beko', detail: 'Unaccompanied many-voiced singing of the deep south.' },
{ name: 'Kabosy', detail: 'Songs played on a small, boxy guitar.' },
],
history: [
{ year: '1st millennium', event: 'Seafarers from island Southeast Asia and people from East Africa settle the island.' },
{ year: '1787', event: 'Andrianampoinimerina takes power and goes on to reunite the highland kingdom of Imerina.' },
{ year: '1896', event: 'France makes Madagascar a colony and soon ends the monarchy.' },
{ year: '1947', event: 'A nationalist uprising is crushed with great loss of life.' },
{ year: '1960', event: 'Independence, with Philibert Tsiranana as first President.' },
{ year: '1975', event: 'Didier Ratsiraka takes charge and sets up a socialist republic.' },
{ year: '2009', event: 'After mass protests, Andry Rajoelina replaces President Ravalomanana with army backing.' },
{ year: '2025', event: 'Youth-led protests and an army mutiny end Rajoelina’s rule; Colonel Randrianirina takes office.' },
],
// No published Hofstede scores or survey trust figure for Madagascar: all seven scores are estimates.
behaviour: {
source: HOF,
dimensions: [
{ id: 'powerDistance', name: 'Power distance', score: 70, low: 'Flat, equal', high: 'Hierarchical', example: 'Age and rank decide who speaks first.' },
{ id: 'individualism', name: 'Individualism', score: 22, low: 'Group & family first', high: 'Self first', example: 'Fihavanana, the bond of kinship and goodwill, comes before personal gain.' },
{ id: 'achievement', name: 'Achievement drive', score: 40, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Keeping harmony often matters more than standing out.' },
{ id: 'uncertainty', name: 'Uncertainty avoidance', score: 60, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'Taboos called fady guide what should not be done.' },
{ id: 'longTerm', name: 'Long-term orientation', score: 30, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Duties to ancestors shape important choices.' },
{ id: 'indulgence', name: 'Indulgence', score: 45, low: 'Restrained', high: 'Enjoys life freely', example: 'Big family gatherings mix feasting with careful manners.' },
{ id: 'trust', name: 'Trust in strangers', score: 20, low: 'Careful with strangers', high: 'Most people can be trusted', example: 'Trust rests mainly on family and neighbours.' },
],
traits: [
{ title: 'Fihavanana', text: 'A much-valued ideal of kinship, solidarity and getting along.' },
{ title: 'Ancestors', text: 'The dead stay part of the family and are consulted and honoured.' },
{ title: 'Turning of the bones', text: 'In the highlands, famadihana reopens family tombs to rewrap the dead, with music and feasting.' },
{ title: 'Fady', text: 'Local taboos, on foods, days or places, that visitors are asked to respect.' },
{ title: 'Kabary', text: 'Formal speech-making, rich in proverbs, is an admired art.' },
{ title: 'Mora mora', text: '"Slowly, slowly": an easy pace that does not like to be rushed.' },
],
},
};
