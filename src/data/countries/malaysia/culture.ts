import type { Culture, Source } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import satay from './dishes/satay.jpg';
import nasilemak from './dishes/nasilemak.jpg';
import cendol from './dishes/cendol.jpg';
import tehtarik from './drinks/tehtarik.jpg';
import bandung from './drinks/bandung.jpg';
import tuak from './drinks/tuak.jpg';

const FB: Source = { name: 'CIA World Factbook: Malaysia', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/my.json' };

export const culture: Culture = {
customs: { title: 'Customs', stats: [
{ label: 'Languages', value: 'Malay', note: 'The one official language. English, Chinese languages, Tamil and many native languages such as Iban and Kadazan are widely spoken.', confidence: 'official', source: FB },
{ label: 'National day', value: '31 August', note: 'Merdeka Day, marking independence from Britain in 1957.', confidence: 'official', source: FB },
{ label: 'UNESCO World Heritage sites', value: '6', year: '2026', note: 'The newest, the forest park of the national forestry institute, was listed in 2025.', confidence: 'official', source: { name: 'Wikipedia: List of World Heritage Sites in Malaysia', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Malaysia' } },
] },
heritage,
dress,
gastronomy: {
about: 'Malay, Chinese, Indian and Bornean kitchens side by side, rich in coconut milk, chilli, spices and rice.',
ranking: { rank: 50, of: 100, score: 4.0, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ course: 'starter', name: 'Satay', detail: 'Skewers of marinated meat grilled over charcoal, with peanut sauce.', image: satay, imageCredit: 'Sharon Hahn Darlin, CC BY 2.0' },
{ course: 'main', name: 'Nasi lemak', detail: 'Rice cooked in coconut milk with sambal, fried anchovies, peanuts, egg and cucumber.', image: nasilemak, imageCredit: 'Meandkancil2020, CC BY-SA 4.0' },
{ course: 'dessert', name: 'Cendol', detail: 'Shaved ice with green rice-flour jelly, coconut milk and palm sugar.', image: cendol, imageCredit: 'Wiki Farazi, CC0' },
],
drinks: [
{ name: 'Teh tarik', kind: 'Hot drink', detail: 'Milk tea poured from a height between two mugs until frothy.', image: tehtarik, imageCredit: 'Yu Chu Chin, CC BY-SA 4.0' },
{ name: 'Air bandung', kind: 'Soft drink', detail: 'Pink milk flavoured with rose syrup.', image: bandung, imageCredit: 'Kyle Lam, CC BY-SA 2.0' },
{ name: 'Tuak', kind: 'Rice wine', detail: 'A home brew of Sarawak’s Iban, poured at the harvest festival.', image: tuak, imageCredit: 'Jpatokal, CC BY-SA 4.0' },
],
},
music: [
{ name: 'Dikir barat', detail: 'Group singing and clapping from Kelantan, led by a quick-witted soloist.' },
{ name: 'Zapin', detail: 'Dance music with Arab roots, led by the gambus lute.' },
{ name: 'Joget', detail: 'A lively dance with a touch of Portuguese rhythm.' },
{ name: 'Sape', detail: 'A boat-shaped lute of Borneo with a gentle, flowing sound.' },
{ name: 'Gamelan', detail: 'Court ensembles of gongs and metal keys, known in Terengganu and Pahang.' },
{ name: 'P. Ramlee', detail: 'Film star and songwriter whose tunes are still sung.' },
],
history: [
{ year: 'c. 1400', event: 'Parameswara founds Melaka, soon a great trading sultanate.' },
{ year: '1511', event: 'The Portuguese conquer Melaka; the Dutch take it in 1641.' },
{ year: '1786', event: 'The British settle Penang and later spread across the peninsula.' },
{ year: '1941', event: 'Japan invades and occupies the country until 1945.' },
{ year: '1957', event: 'The Federation of Malaya becomes independent.' },
{ year: '1963', event: 'Malaysia forms with Sabah, Sarawak and Singapore, which leaves in 1965.' },
{ year: '1969', event: 'Deadly riots in Kuala Lumpur lead to policies favouring Malays and natives.' },
{ year: '2018', event: 'Voters change the governing coalition for the first time since independence.' },
],
// Temperament scores, checked 28 Dec 2026. All six confirmed (Cyborlink).
behaviour: {
source: { name: 'Cyborlink, Hofstede scores', url: 'https://cyborlink.com/besite/malaysia.htm' },
dimensions: [
{ id: 'powerDistance', name: 'Power distance', score: 100, low: 'Flat, equal', high: 'Hierarchical', example: 'Royal and honorary titles are used with care.' },
{ id: 'individualism', name: 'Individualism', score: 26, low: 'Group & family first', high: 'Self first', example: 'Family and community ties come first.' },
{ id: 'achievement', name: 'Achievement drive', score: 50, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Ambition and harmony carry about equal weight.' },
{ id: 'uncertainty', name: 'Uncertainty avoidance', score: 36, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'Plans and timings can stay flexible.' },
{ id: 'longTerm', name: 'Long-term orientation', score: 41, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Custom and religion weigh heavily.' },
{ id: 'indulgence', name: 'Indulgence', score: 57, low: 'Restrained', high: 'Enjoys life freely', example: 'Eating out at all hours and festival open houses are much loved.' },
{ id: 'trust', name: 'Trust in strangers', score: 20, low: 'Careful with strangers', high: 'Most people can be trusted', year: '2022', note: 'Share saying "most people can be trusted" (Integrated Values Surveys).', example: 'About one in five say most people can be trusted.', source: { name: 'Our World in Data: self-reported trust attitudes', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' } },
],
traits: [
{ title: 'Open house', text: 'At festivals, families of every faith welcome guests to eat.' },
{ title: 'Politeness', text: 'Soft speech and saving face matter; blunt refusals are avoided.' },
{ title: 'Food talk', text: 'Where to eat next is a favourite subject, day or night.' },
{ title: 'Right hand', text: 'Food and gifts are offered with the right hand, and shoes come off indoors.' },
{ title: 'Badminton', text: 'Big matches draw the whole country to its screens.' },
{ title: 'Mixing tongues', text: 'Everyday talk blends Malay, English and Chinese words.' },
],
},
};
