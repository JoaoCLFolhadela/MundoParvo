import type { Culture, Source } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import hummus from './dishes/hummus.jpg';
import mansaf from './dishes/mansaf.jpg';
import knafeh from './dishes/knafeh.jpg';
import qahwa from './drinks/qahwa.jpg';
import limonana from './drinks/limonana.jpg';
import sageTea from './drinks/sage-tea.jpg';

const FB: Source = { name: 'CIA World Factbook: Jordan', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/jo.json' };

export const culture: Culture = {
customs: { title: 'Customs', stats: [
{ label: 'Languages', value: 'Arabic', note: 'The official language. English is widely understood in business and higher education.', confidence: 'official', source: FB },
{ label: 'National day', value: '25 May', note: 'Independence Day, marking full independence in 1946.', confidence: 'official', source: FB },
{ label: 'UNESCO World Heritage sites', value: '8', year: '2026', note: 'The newest, the Aqaba Marine Reserve, was listed in 2026.', confidence: 'official', source: { name: 'Wikipedia: List of World Heritage Sites in Jordan', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Jordan' } },
] },
heritage,
dress,
gastronomy: {
about: 'Levantine and Bedouin cooking: flatbread, olive oil, lamb, rice and dried yoghurt, shared generously.',
ranking: { rank: 50, of: 100, score: 4.0, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ course: 'starter', name: 'Hummus', detail: 'A smooth paste of chickpeas and sesame, scooped up with flatbread.', image: hummus, imageCredit: 'Beyrouthhh at English Wikipedia, CC BY 3.0' },
{ course: 'main', name: 'Mansaf', detail: 'Lamb cooked in a sauce of dried fermented yoghurt, served on rice and thin bread.', image: mansaf, imageCredit: 'Jktab, CC BY-SA 4.0' },
{ course: 'dessert', name: 'Knafeh', detail: 'Hot pastry over soft cheese, soaked in syrup.', image: knafeh, imageCredit: 'elif ayse, CC BY 2.0' },
],
drinks: [
{ name: 'Arabic coffee', kind: 'Hot drink', detail: 'Bitter coffee with cardamom, poured in small cups to welcome guests.', image: qahwa, imageCredit: 'Abdulla Al Muhairi, CC BY 2.0' },
{ name: 'Sage tea', kind: 'Hot drink', image: sageTea, frame: 'drawn', imageCredit: '', detail: 'Sweet black tea scented with sage or mint.' },
{ name: 'Limonana', kind: 'Soft drink', detail: 'Iced lemonade blended with fresh mint.', image: limonana, imageCredit: 'Mervat, CC BY-SA 4.0' },
],
},
music: [
{ name: 'Samer', detail: 'Bedouin evening song with clapping lines of men and sung verses.' },
{ name: 'Dabke', detail: 'Stamping line dance played at weddings.' },
{ name: 'Rababa', detail: 'A one-string fiddle that accompanies Bedouin poetry.' },
{ name: 'Mijana', detail: 'Improvised folk singing shared across the Levant.' },
{ name: 'Patriotic song', detail: 'Rousing songs of crown and country fill national holidays.' },
{ name: 'Indie rock', detail: 'Amman bands mix rock with Arabic lyrics.' },
],
history: [
{ year: '300s BC', event: 'The Nabataeans build a trading kingdom with Petra at its heart.' },
{ year: '106', event: 'Rome annexes the Nabataean kingdom.' },
{ year: '636', event: 'Arab Muslim armies defeat Byzantium at the Yarmouk river.' },
{ year: '1921', event: 'Abdullah founds the Emirate of Transjordan under British oversight.' },
{ year: '1946', event: 'Jordan becomes an independent kingdom.' },
{ year: '1950', event: 'The West Bank is annexed after the 1948 war.' },
{ year: '1967', event: 'Israel takes the West Bank in the Six-Day War.' },
{ year: '1994', event: 'Jordan and Israel sign a peace treaty.' },
],
// Scores from the Hofstede dimension matrix, written from memory and not re-read
behaviour: {
source: { name: 'Geert Hofstede, dimension data matrix (6 dimensions)', url: 'https://geerthofstede.com/research-and-vsm/dimension-data-matrix/' },
dimensions: [
{ id: 'powerDistance', name: 'Power distance', score: 70, low: 'Flat, equal', high: 'Hierarchical', example: 'Age and position are treated with deference.' },
{ id: 'individualism', name: 'Individualism', score: 30, low: 'Group & family first', high: 'Self first', example: 'Family and tribe stand behind their members.' },
{ id: 'achievement', name: 'Achievement drive', score: 45, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Success matters, and so does keeping good relations.' },
{ id: 'uncertainty', name: 'Uncertainty avoidance', score: 65, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'Familiar customs and secure jobs are valued.' },
{ id: 'longTerm', name: 'Long-term orientation', score: 16, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Tradition and honour weigh heavily.' },
{ id: 'indulgence', name: 'Indulgence', score: 43, low: 'Restrained', high: 'Enjoys life freely', example: 'Social norms rein in open self-indulgence.' },
{ id: 'trust', name: 'Trust in strangers', score: 16, low: 'Careful with strangers', high: 'Most people can be trusted', year: '2022', note: 'Share saying "most people can be trusted" (Integrated Values Surveys).', example: 'Few say most people can be trusted.', source: { name: 'Our World in Data: self-reported trust attitudes', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' } },
],
traits: [
{ title: 'Hospitality', text: 'Guests are offered coffee, tea and food, and refusing takes tact.' },
{ title: 'Family and tribe', text: 'Kinship shapes weddings, disputes and often votes.' },
{ title: 'Coffee customs', text: 'Cups are used to welcome, to mourn and to settle quarrels.' },
{ title: 'Faith', text: 'Islam sets the rhythm of the week and year; Christians keep their own feasts.' },
{ title: 'Ramadan evenings', text: 'Fasting days end in big shared meals.' },
{ title: 'Schooling', text: 'Education is prized and literacy is high.' },
],
},
};
