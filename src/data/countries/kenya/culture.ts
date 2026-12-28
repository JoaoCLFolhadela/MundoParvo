import type { Culture, Source } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import samosa from './dishes/samosa.jpg';
import nyamachoma from './dishes/nyamachoma.jpg';
import mahamri from './dishes/mahamri.jpg';
import chai from './drinks/chai.jpg';
import tusker from './drinks/tusker.jpg';
import dawa from './drinks/dawa.jpg';

const FB: Source = { name: 'CIA World Factbook: Kenya', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ke.json' };

export const culture: Culture = {
customs: { title: 'Customs', stats: [
{ label: 'Languages', value: 'Swahili, English', note: 'Both official. Dozens of other languages are spoken at home, and young city people mix them in the slang called Sheng.', confidence: 'official', source: FB },
{ label: 'National day', value: '12 December', note: 'Jamhuri Day, marking independence in 1963 and the republic in 1964.', confidence: 'official', source: FB },
{ label: 'UNESCO World Heritage sites', value: '8', year: '2026', note: 'The newest, Gedi, was listed in 2024.', confidence: 'official', source: { name: 'Wikipedia: List of World Heritage Sites in Kenya', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Kenya' } },
] },
heritage,
dress,
gastronomy: {
about: 'Built on maize, beans, greens and grilled meat, with Swahili coast cooking shaped by Arab and Indian spice.',
ranking: { rank: 50, of: 100, score: 4.0, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ course: 'starter', name: 'Samosa', detail: 'Crisp fried pastry triangles filled with spiced meat or vegetables.', image: samosa, imageCredit: 'Ryan Snyder, CC BY 2.0' },
{ course: 'main', name: 'Nyama choma', detail: 'Charcoal-roasted goat or beef, shared with ugali and a tomato and onion salad.', image: nyamachoma, imageCredit: 'Samuel Kiongo, CC BY-SA 4.0' },
{ course: 'dessert', name: 'Mahamri', detail: 'Soft fried sweet bread scented with coconut and cardamom.', image: mahamri, imageCredit: 'The original uploader was ChildofMidnight at English Wikiped, CC BY 2.0' },
],
drinks: [
{ name: 'Tusker', kind: 'Beer', detail: 'The best-known Kenyan lager, with an elephant on the label.', image: tusker, imageCredit: 'Thisisjustmynewusername, CC BY-SA 4.0' },
{ name: 'Dawa', kind: 'Cocktail', image: dawa, frame: 'drawn', imageCredit: '', detail: 'Vodka, lime and honey; the name means medicine in Swahili.' },
{ name: 'Chai', kind: 'Hot drink', detail: 'Strong tea boiled with milk and sugar, drunk all day.', image: chai, imageCredit: 'Kaethe17, CC BY 4.0' },
],
},
music: [
{ name: 'Benga', detail: 'Fast, bright guitar music born among the Luo.' },
{ name: 'Taarab', detail: 'Swahili sung poetry of the coast, with Arab and Indian colour.' },
{ name: 'Genge', detail: 'Nairobi rap and dance music in Swahili and Sheng.' },
{ name: 'Gengetone', detail: 'A raw, youthful club sound of the late 2010s.' },
{ name: 'Gospel', detail: 'Hugely popular in churches and on the radio.' },
{ name: 'Mugithi', detail: 'Kikuyu one-man guitar sets for dancing.' },
],
history: [
{ year: '900s', event: 'Swahili towns grow on the coast, trading across the Indian Ocean.' },
{ year: '1498', event: 'Vasco da Gama calls at Mombasa and Malindi.' },
{ year: '1895', event: 'Britain declares a protectorate and soon builds a railway inland.' },
{ year: '1920', event: 'The territory becomes the Colony of Kenya.' },
{ year: '1952', event: 'The Mau Mau uprising brings a state of emergency and harsh repression.' },
{ year: '1963', event: 'Independence; Jomo Kenyatta leads the new country.' },
{ year: '2007', event: 'A disputed election sets off violence that kills over a thousand people.' },
{ year: '2010', event: 'A new constitution shares power with the counties.' },
],
behaviour: {
source: { name: 'Geert Hofstede, dimension data matrix (East Africa group)', url: 'https://geerthofstede.com/research-and-vsm/dimension-data-matrix/' },
dimensions: [
{ id: 'powerDistance', name: 'Power distance', score: 64, low: 'Flat, equal', high: 'Hierarchical', note: 'Shared score for East Africa.', example: 'Elders and office holders are addressed with respect.' },
{ id: 'individualism', name: 'Individualism', score: 27, low: 'Group & family first', high: 'Self first', note: 'Shared score for East Africa.', example: 'Relatives pool money for school fees, weddings and funerals.' },
{ id: 'achievement', name: 'Achievement drive', score: 41, low: 'Consensus, quality of life', high: 'Competition, success', note: 'Shared score for East Africa.', example: 'Hard work is prized, and so is getting along.' },
{ id: 'uncertainty', name: 'Uncertainty avoidance', score: 52, low: 'Relaxed with risk', high: 'Needs rules & security', note: 'Shared score for East Africa.', example: 'People improvise readily but value faith and custom.' },
{ id: 'longTerm', name: 'Long-term orientation', score: 32, low: 'Tradition, quick results', high: 'Pragmatic, saves', note: 'Shared score for East Africa.', example: 'Custom matters and pressing needs often come first.' },
{ id: 'indulgence', name: 'Indulgence', score: 40, low: 'Restrained', high: 'Enjoys life freely', note: 'Shared score for East Africa.', example: 'Enjoyment is balanced by duty and religious restraint.' },
{ id: 'trust', name: 'Trust in strangers', score: 9, low: 'Careful with strangers', high: 'Most people can be trusted', year: '2022', note: 'Share saying "most people can be trusted" (Integrated Values Surveys).', example: 'Very few say most people can be trusted.', source: { name: 'Our World in Data: self-reported trust attitudes', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' } },
],
traits: [
{ title: 'Harambee', text: '"Pull together": neighbours raise money and labour for shared needs.' },
{ title: 'Greetings', text: 'Unhurried greetings and handshakes come before business.' },
{ title: 'Running', text: 'Distance runners from the highlands are national heroes.' },
{ title: 'Hustle', text: 'Side businesses and mobile money are part of daily life.' },
{ title: 'Faith', text: 'Churches and mosques are full and religion is public.' },
{ title: 'Hospitality', text: 'Guests are offered tea or food as a matter of course.' },
],
},
};
