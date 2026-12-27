import type { Culture, Source } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import fuchka from './dishes/fuchka.jpg';
import shorsheilish from './dishes/shorsheilish.jpg';
import mishtidoi from './dishes/mishtidoi.jpg';
import sevenlayer from './drinks/sevenlayer.jpg';
import borhani from './drinks/borhani.jpg';
import daab from './drinks/daab.jpg';

const FB: Source = { name: 'CIA World Factbook: Bangladesh', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/south-asia/bg.json' };
const HOF: Source = { name: 'Hofstede scores, as cited by Prothom Alo', url: 'https://en.prothomalo.com/opinion/6-D-model-of-culture-and-Bangladesh' };

export const culture: Culture = {
customs: { title: 'Customs', stats: [
{ label: 'Languages', value: 'Bengali', note: 'Also called Bangla, spoken by nearly everyone. English is widely used, and hill peoples have their own languages.', confidence: 'official', source: FB },
{ label: 'National day', value: '26 March', note: 'Independence Day, marking the declaration of 1971. Victory Day is 16 December.', confidence: 'official', source: FB },
{ label: 'UNESCO World Heritage sites', value: '3', year: '2026', note: 'Two cultural and one natural.', confidence: 'official', source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/bd/' } },
] },
heritage,
dress,
gastronomy: {
about: 'Rice and fish are the heart of it, with mustard oil, green chillies and a great love of milk sweets.',
ranking: { rank: 50, of: 100, score: 4.0, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ course: 'starter', name: 'Fuchka', detail: 'Crisp hollow shells filled with spiced potato and chickpeas, with tangy tamarind water.', image: fuchka, imageCredit: 'Sruthi612, CC BY-SA 4.0' },
{ course: 'main', name: 'Shorshe ilish', detail: 'Hilsa fish simmered in a sharp mustard sauce and eaten with rice.', image: shorsheilish, imageCredit: 'রিজওয়ান আহমেদ, CC BY-SA 4.0' },
{ course: 'dessert', name: 'Mishti doi', detail: 'Sweetened yoghurt set in a clay pot; that of Bogura is famous.', image: mishtidoi, imageCredit: 'Kirti Poddar, CC BY 2.0' },
],
drinks: [
{ name: 'Seven-layer tea', kind: 'Hot drink', detail: 'Tea poured in coloured bands, a speciality of Sreemangal.', image: sevenlayer, imageCredit: 'Sufe, CC BY-SA 4.0' },
{ name: 'Borhani', kind: 'Yoghurt drink', detail: 'Spiced yoghurt with mint, served with rich wedding feasts.', image: borhani, imageCredit: 'DarkSpartan, CC BY-SA 4.0' },
{ name: 'Daab', kind: 'Soft drink', detail: 'Water drunk straight from a young green coconut.', image: daab, imageCredit: 'Shameelnurani313, CC BY-SA 4.0' },
],
},
music: [
{ name: 'Baul', detail: 'Songs of wandering mystics, linked with Lalon Shah.' },
{ name: 'Rabindra Sangeet', detail: 'The songs of Rabindranath Tagore.' },
{ name: 'Nazrul Geeti', detail: 'The songs of Kazi Nazrul Islam, from devotion to revolt.' },
{ name: 'Bhatiali', detail: 'Slow boatmen’s songs of the rivers.' },
{ name: 'Bhawaiya', detail: 'Folk songs of the north, about carters and longing.' },
{ name: 'Band music', detail: 'Bengali rock and pop, popular since the 1970s.' },
],
history: [
{ year: '8th century', event: 'The Buddhist Pala kings rise in Bengal.' },
{ year: '1204', event: 'Turkic forces take western Bengal, opening centuries of Muslim rule.' },
{ year: '1757', event: 'The East India Company wins at Plassey and takes control of Bengal.' },
{ year: '1947', event: 'British India is divided, and East Bengal joins Pakistan.' },
{ year: '1952', event: 'Protesters die defending the Bengali language.' },
{ year: '1971', event: 'After a bloody war, Bangladesh wins independence.' },
{ year: '1991', event: 'Elections restore parliamentary democracy after military rule.' },
{ year: '2024', event: 'A student-led uprising ends Sheikh Hasina’s 15 years in power.' },
],
behaviour: {
source: HOF,
dimensions: [
{ id: 'powerDistance', name: 'Power distance', score: 80, low: 'Flat, equal', high: 'Hierarchical', example: 'Age and rank are shown clear respect.' },
{ id: 'individualism', name: 'Individualism', score: 20, low: 'Group & family first', high: 'Self first', example: 'Big choices are often made by the family.' },
{ id: 'achievement', name: 'Achievement drive', score: 55, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Exam results and careers matter a lot.' },
{ id: 'uncertainty', name: 'Uncertainty avoidance', score: 60, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'A secure post, above all in government, is prized.' },
{ id: 'longTerm', name: 'Long-term orientation', score: 47, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Custom and practical needs are weighed together.' },
{ id: 'indulgence', name: 'Indulgence', score: 20, low: 'Restrained', high: 'Enjoys life freely', example: 'Restraint and duty come before pleasure.' },
{ id: 'trust', name: 'Trust in strangers', score: 13, low: 'Careful with strangers', high: 'Most people can be trusted', year: '2022', note: 'Share saying "most people can be trusted" (Integrated Values Surveys).', example: 'Trust rests mainly on family and known circles.', source: { name: 'Our World in Data: self-reported trust attitudes', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' } },
],
traits: [
{ title: 'Adda', text: 'Long, lively chat over tea is a cherished pastime.' },
{ title: 'Hospitality', text: 'Guests are pressed to eat, and then to eat more.' },
{ title: 'Language pride', text: 'Bengali and its poets are at the heart of national feeling.' },
{ title: 'Cricket', text: 'The sport that stops the streets.' },
{ title: 'Festivals', text: 'Eid, Durga Puja and the Bengali New Year fill the calendar.' },
{ title: 'Resilience', text: 'Living with floods and storms has bred quick recovery and self-help.' },
],
},
};
