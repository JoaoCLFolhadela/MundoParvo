import type { Culture, Source } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import sambusa from './dishes/sambusa.jpg';
import dorowat from './dishes/dorowat.jpg';
import himbasha from './dishes/himbasha.jpg';
import buna from './drinks/buna.jpg';
import tej from './drinks/tej.jpg';
import tella from './drinks/tella.jpg';

const FB: Source = { name: 'CIA World Factbook: Ethiopia', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/et.json' };

export const culture: Culture = {
customs: { title: 'Customs', stats: [
{ label: 'Languages', value: 'Amharic and four more', note: 'Amharic, Oromo, Somali, Tigrinya and Afar are federal working languages. Dozens of others are spoken.', confidence: 'official', source: FB },
{ label: 'National day', value: '28 May', note: 'Marks the fall of the Derg military regime in 1991.', confidence: 'official', source: FB },
{ label: 'UNESCO World Heritage sites', value: '12', year: '2026', note: 'Ten cultural and two natural.', confidence: 'official', source: { name: 'Wikipedia: List of World Heritage Sites in Ethiopia', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Ethiopia' } },
] },
heritage,
dress,
gastronomy: {
about: 'Spiced stews eaten by hand with injera, a sour flatbread of teff, with rich vegan fare for the many fasting days.',
ranking: { rank: 50, of: 100, score: 4.0, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ course: 'starter', name: 'Sambusa', detail: 'Crisp fried pastry triangles filled with lentils or meat.', image: sambusa, imageCredit: 'Moheen Reeyad, CC BY-SA 4.0' },
{ course: 'main', name: 'Doro wat', detail: 'A dark, fiery chicken stew with berbere spice and boiled eggs, served on injera.', image: dorowat, imageCredit: 'stu_spivack, CC BY-SA 2.0' },
{ course: 'dessert', name: 'Himbasha', detail: 'A lightly sweet, patterned flatbread shared at celebrations.', image: himbasha, imageCredit: 'Temesgen Woldezion (edited by Merhawie Woldezion), CC BY-SA 2.5' },
],
drinks: [
{ name: 'Buna', kind: 'Coffee', detail: 'Coffee roasted, ground and brewed in a clay pot during a slow ceremony.', image: buna, imageCredit: 'sameffron, CC BY-SA 2.0' },
{ name: 'Tej', kind: 'Honey wine', detail: 'Golden fermented honey, drunk from a round glass flask.', image: tej, frame: 'whole', imageCredit: 'Ji-Elle, CC BY-SA 3.0' },
{ name: 'Tella', kind: 'Beer', detail: 'A cloudy home brew of grain with a hop-like leaf.', image: tella, imageCredit: 'Ji-Elle, CC BY-SA 3.0' },
],
},
music: [
{ name: 'Ethio-jazz', detail: 'Mulatu Astatke’s blend of jazz with Ethiopian scales.' },
{ name: 'Azmari songs', detail: 'Wandering singers with witty verses and a one-string fiddle.' },
{ name: 'Orthodox chant', detail: 'Ancient church song said to go back to Saint Yared.' },
{ name: 'Eskista', detail: 'Highland dance music with quick shoulder movements.' },
{ name: 'Oromo pop', detail: 'Songs in Oromo that often carry political feeling.' },
{ name: 'Tizita', detail: 'A slow, nostalgic mode and song form.' },
],
history: [
{ year: 'c. 330', event: 'King Ezana of Aksum adopts Christianity.' },
{ year: 'c. 1200', event: 'The Zagwe kings rule; the churches of Lalibela are cut.' },
{ year: '1270', event: 'The Solomonic dynasty takes the throne.' },
{ year: '1896', event: 'Menelik II defeats Italy at Adwa.' },
{ year: '1936', event: 'Italy occupies the country until 1941.' },
{ year: '1974', event: 'The Derg overthrows Emperor Haile Selassie.' },
{ year: '1991', event: 'Rebels topple the Derg; a federal state follows.' },
{ year: '2020', event: 'War breaks out in Tigray, ending with a 2022 peace deal.' },
],
behaviour: {
source: { name: 'Geert Hofstede, dimension data matrix (East Africa region)', url: 'https://geerthofstede.com/research-and-vsm/dimension-data-matrix/' },
dimensions: [
{ id: 'powerDistance', name: 'Power distance', score: 64, low: 'Flat, equal', high: 'Hierarchical', note: 'Measured for East Africa as a group, not Ethiopia alone.', example: 'Elders and officials are addressed with marked respect.' },
{ id: 'individualism', name: 'Individualism', score: 27, low: 'Group & family first', high: 'Self first', note: 'Measured for East Africa as a group.', example: 'Family and neighbours share costs of funerals and feasts.' },
{ id: 'achievement', name: 'Achievement drive', score: 41, low: 'Consensus, quality of life', high: 'Competition, success', note: 'Measured for East Africa as a group.', example: 'Modesty is usually valued over boasting.' },
{ id: 'uncertainty', name: 'Uncertainty avoidance', score: 52, low: 'Relaxed with risk', high: 'Needs rules & security', note: 'Measured for East Africa as a group.', example: 'Custom guides much of life, with room to improvise.' },
{ id: 'longTerm', name: 'Long-term orientation', score: 32, low: 'Tradition, quick results', high: 'Pragmatic, saves', note: 'Measured for East Africa as a group.', example: 'Old calendar, feasts and fasts still set the rhythm.' },
{ id: 'indulgence', name: 'Indulgence', score: 40, low: 'Restrained', high: 'Enjoys life freely', note: 'Measured for East Africa as a group.', example: 'Long fasts are followed by generous feasting.' },
{ id: 'trust', name: 'Trust in strangers', score: 12, low: 'Careful with strangers', high: 'Most people can be trusted', year: '2022', note: 'Share saying "most people can be trusted" (Integrated Values Surveys).', example: 'Few say most people can be trusted.', source: { name: 'Our World in Data: self-reported trust attitudes', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' } },
],
traits: [
{ title: 'Coffee ceremony', text: 'Guests are invited to stay for three rounds.' },
{ title: 'Gursha', text: 'Placing a bite of food in a friend’s mouth is a mark of affection.' },
{ title: 'Own calendar', text: 'The year has thirteen months and runs seven to eight years behind the Western one.' },
{ title: 'Running', text: 'Distance runners are national heroes.' },
{ title: 'Faith', text: 'Fasts, feasts and pilgrimages shape daily life for Christians and Muslims.' },
{ title: 'Pride in Adwa', text: 'Victory at Adwa is remembered each year.' },
],
},
};
