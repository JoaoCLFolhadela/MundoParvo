import type { Culture, Source } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import buuz from './dishes/buuz.jpg';
import khorkhog from './dishes/khorkhog.jpg';
import boov from './dishes/boov.jpg';
import airag from './drinks/airag.jpg';
import suuteitsai from './drinks/suuteitsai.jpg';
import mongolianVodka from './drinks/mongolian-vodka.jpg';

const FB: Source = { name: 'CIA World Factbook: Mongolia', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/mg.json' };

export const culture: Culture = {
customs: { title: 'Customs', stats: [
{ label: 'Languages', value: 'Mongolian', note: 'The official language, mostly written in Cyrillic. Kazakh is widely spoken in the far west.', confidence: 'official', source: FB },
{ label: 'National day', value: '11 July', note: 'Marks the 1921 revolution and opens the Naadam games.', confidence: 'official', source: FB },
{ label: 'UNESCO World Heritage sites', value: '7', year: '2026', note: 'The newest, cemeteries of Xiongnu nobles, was listed in 2026.', confidence: 'official', source: { name: 'Wikipedia: List of World Heritage Sites in Mongolia', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Mongolia' } },
] },
heritage,
dress,
gastronomy: {
about: 'A herders’ table of meat and dairy, rich in summer with white foods and in winter with mutton.',
ranking: { rank: 90, of: 100, score: 3.5, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ course: 'starter', name: 'Buuz', detail: 'Steamed dumplings filled with mutton or beef, made by the hundred for the Lunar New Year.', image: buuz, imageCredit: 'Mizu_Basyo, CC BY-SA 3.0' },
{ course: 'main', name: 'Khorkhog', detail: 'Mutton cooked with hot stones inside a sealed can.', image: khorkhog, imageCredit: 'Vidor, Public domain' },
{ course: 'dessert', name: 'Ul boov', detail: 'Long fried biscuits stacked in tiers and topped with sweets for the New Year.', image: boov, imageCredit: 'Satdeep Gill, CC BY-SA 4.0' },
],
drinks: [
{ name: 'Airag', kind: 'Fermented milk', detail: 'Lightly alcoholic, sour mare’s milk, the drink of summer.', image: airag, imageCredit: 'A.Savin, CC BY-SA 3.0' },
{ name: 'Süütei tsai', kind: 'Hot drink', detail: 'Salted milk tea, offered to every guest.', image: suuteitsai, imageCredit: 'user:takoradee, CC BY-SA 3.0' },
{ name: 'Mongolian vodka', kind: 'Spirit', image: mongolianVodka, frame: 'drawn', imageCredit: '', detail: 'Clear grain spirit; herders also distil a mild one from fermented milk.' },
],
},
music: [
{ name: 'Throat singing', detail: 'Khöömii: one singer sounds a low drone and a high whistling tune at once.' },
{ name: 'Long song', detail: 'Urtiin duu draws each syllable out over wide, ornamented melodies.' },
{ name: 'Horsehead fiddle', detail: 'The morin khuur, two strings and a carved horse’s head.' },
{ name: 'Epic recitation', detail: 'Bards sing long tales of heroes.' },
{ name: 'Folk rock', detail: 'Bands such as The Hu mix old instruments with heavy rock.' },
{ name: 'Hip-hop', detail: 'A lively scene in Ulaanbaatar since the 1990s.' },
],
history: [
{ year: '209 BC', event: 'Modu Chanyu forges the Xiongnu into a great steppe empire.' },
{ year: '1206', event: 'Temüjin is proclaimed Chinggis Khaan and unites the Mongols.' },
{ year: '1271', event: 'Kublai Khan founds the Yuan dynasty in China.' },
{ year: '1691', event: 'The Khalkha nobles submit to the Qing.' },
{ year: '1911', event: 'Mongolia declares independence as the Qing fall.' },
{ year: '1921', event: 'A revolution backed by Soviet Russia takes power.' },
{ year: '1990', event: 'Peaceful protests end one-party rule.' },
{ year: '1992', event: 'A democratic constitution is adopted.' },
],
behaviour: {
// Hofstede publishes no full official set for Mongolia: the six scores below are estimates.
source: { name: 'Geert Hofstede’s six dimensions', url: 'https://geerthofstede.com/research-and-vsm/dimension-data-matrix/' },
dimensions: [
{ id: 'powerDistance', name: 'Power distance', score: 55, low: 'Flat, equal', high: 'Hierarchical', example: 'Elders are greeted first and served first.' },
{ id: 'individualism', name: 'Individualism', score: 40, low: 'Group & family first', high: 'Self first', example: 'Kin and old school friends help one another.' },
{ id: 'achievement', name: 'Achievement drive', score: 40, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Wrestling and racing are prized, and modesty too.' },
{ id: 'uncertainty', name: 'Uncertainty avoidance', score: 50, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'Herding life rewards adapting to sudden weather.' },
{ id: 'longTerm', name: 'Long-term orientation', score: 55, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Old customs live beside quick practical change.' },
{ id: 'indulgence', name: 'Indulgence', score: 45, low: 'Restrained', high: 'Enjoys life freely', example: 'Feasts and songs mark holidays after hard seasons.' },
{ id: 'trust', name: 'Trust in strangers', score: 26, low: 'Careful with strangers', high: 'Most people can be trusted', year: '2022', note: 'Share saying "most people can be trusted" (Integrated Values Surveys).', example: 'About one in four say most people can be trusted.', source: { name: 'Our World in Data: self-reported trust attitudes', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' } },
],
traits: [
{ title: 'Hospitality', text: 'Travellers at a ger are offered tea and food without being asked their business.' },
{ title: 'Horses', text: 'Children ride early, and child jockeys race across the steppe.' },
{ title: 'Ger life', text: 'The round felt tent still houses many, even on the edges of the capital.' },
{ title: 'Three games of men', text: 'Wrestling, horse racing and archery fill the Naadam festival.' },
{ title: 'Tsagaan Sar', text: 'The Lunar New Year brings family visits, dumplings and greetings to elders.' },
{ title: 'Respect for nature', text: 'Stone cairns are circled and mountains honoured.' },
],
},
};
