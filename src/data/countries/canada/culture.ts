import type { Culture, Source } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import peasoup from './dishes/peasoup.jpg';
import poutine from './dishes/poutine.jpg';
import nanaimo from './dishes/nanaimo.jpg';
import whisky from './drinks/whisky.jpg';
import icewine from './drinks/icewine.jpg';
import caesar from './drinks/caesar.jpg';

const FB: Source = { name: 'CIA World Factbook: Canada', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/north-america/ca.json' };

export const culture: Culture = {
customs: { title: 'Customs', stats: [
{ label: 'Languages', value: 'English, French', note: 'Both are official. New Brunswick is the only officially bilingual province, and French is the official language of Quebec. Many Indigenous and immigrant languages are spoken.', confidence: 'official', source: FB },
{ label: 'National day', value: '1 July', note: 'Canada Day, marking Confederation in 1867.', confidence: 'official', source: FB },
{ label: 'UNESCO World Heritage sites', value: '22', year: '2026', note: 'The newest, Anticosti Island and Tr’ondëk-Klondike, were listed in 2023.', confidence: 'official', source: { name: 'Wikipedia: List of World Heritage Sites in Canada', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Canada' } },
] },
heritage,
dress,
gastronomy: {
about: 'Built on Indigenous foods, French and British home cooking and the dishes of later immigrants, with strong regional fare from seafood to maple syrup.',
ranking: { rank: 50, of: 100, score: 4.0, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ course: 'starter', name: 'French Canadian pea soup', detail: 'A thick soup of dried peas and salt pork from Quebec.', image: peasoup, imageCredit: 'User:Opalaisen, CC BY-SA 4.0' },
{ course: 'main', name: 'Poutine', detail: 'Chips topped with fresh cheese curds and hot gravy, born in rural Quebec.', image: poutine, imageCredit: 'Camelia.boban, CC BY-SA 4.0' },
{ course: 'dessert', name: 'Nanaimo bar', detail: 'A no-bake square of crumb base, custard filling and chocolate, named for a city in British Columbia.', image: nanaimo, imageCredit: 'Stephanie Spencer, CC BY 2.5' },
],
drinks: [
{ name: 'Canadian whisky', kind: 'Whisky', detail: 'Usually light and smooth, often called rye though mostly made from maize.', image: whisky, imageCredit: 'Original uploader was Hammersbach at en.wikipedia, CC BY-SA 3.0' },
{ name: 'Icewine', kind: 'Wine', detail: 'A sweet wine pressed from grapes frozen on the vine; Ontario is a leading maker.', image: icewine, imageCredit: 'Mya, CC BY 2.0' },
{ name: 'Caesar', kind: 'Cocktail', detail: 'Vodka with tomato and clam juice and spice, invented in Calgary in 1969.', image: caesar, imageCredit: 'A Minty Penguin, CC BY-SA 4.0' },
],
},
music: [
{ name: 'French Canadian folk', detail: 'Fiddles, foot tapping and call-and-answer songs in Quebec.' },
{ name: 'Celtic fiddle', detail: 'Cape Breton and Newfoundland keep lively Scottish and Irish traditions.' },
{ name: 'Inuit throat singing', detail: 'Usually two women trade rhythmic sounds face to face.' },
{ name: 'Powwow drum and song', detail: 'Group singing around a large drum at First Nations gatherings.' },
{ name: 'Singer-songwriters', detail: 'Leonard Cohen, Joni Mitchell, Neil Young and Gordon Lightfoot.' },
{ name: 'Quebec chanson and pop', detail: 'A French-language scene from Félix Leclerc to Céline Dion.' },
{ name: 'Rap and R&B from Toronto', detail: 'Drake and The Weeknd are among the most streamed artists anywhere.' },
],
history: [
{ year: 'Before 1000', event: 'Indigenous peoples live across the land for many thousands of years.' },
{ year: 'c. 1000', event: 'Norse seafarers settle briefly at L’Anse aux Meadows.' },
{ year: '1534', event: 'Jacques Cartier explores the Gulf of St Lawrence for France.' },
{ year: '1608', event: 'Samuel de Champlain founds Quebec City.' },
{ year: '1763', event: 'France cedes New France to Britain after the Seven Years’ War.' },
{ year: '1812–1815', event: 'War with the United States; American invasions are turned back.' },
{ year: '1867', event: 'Confederation unites Ontario, Quebec, Nova Scotia and New Brunswick.' },
{ year: '1885', event: 'The Canadian Pacific Railway is completed; the North-West Resistance is crushed and Louis Riel hanged.' },
{ year: '1914–1918', event: 'Canada fights in the First World War, with a famous victory at Vimy Ridge in 1917.' },
{ year: '1931', event: 'The Statute of Westminster gives Canada legislative independence.' },
{ year: '1939–1945', event: 'Canadians fight in the Second World War.' },
{ year: '1949', event: 'Newfoundland joins Confederation and Canada joins NATO at its founding.' },
{ year: '1982', event: 'The constitution is brought home, with the Charter of Rights and Freedoms.' },
{ year: '1995', event: 'Quebec votes very narrowly to stay in Canada.' },
{ year: '1999', event: 'Nunavut becomes a territory.' },
{ year: '2015', event: 'The Truth and Reconciliation Commission reports on the harm of residential schools.' },
{ year: '2025', event: 'Amid a trade war with the United States, Mark Carney leads the Liberals to a fourth straight win.' },
{ year: '2026', event: 'Alberta votes to stay in Canada.' },
],
behaviour: {
source: { name: 'Geert Hofstede, dimension data matrix (6 dimensions)', url: 'https://geerthofstede.com/research-and-vsm/dimension-data-matrix/' },
dimensions: [
{ id: 'powerDistance', name: 'Power distance', score: 39, low: 'Flat, equal', high: 'Hierarchical', example: 'Bosses are usually called by their first names and are expected to consult.' },
{ id: 'individualism', name: 'Individualism', score: 80, low: 'Group & family first', high: 'Self first', example: 'People are expected to look after themselves and their close family.' },
{ id: 'achievement', name: 'Achievement drive', score: 52, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Ambition is welcome, but boasting is not, and life outside work counts.' },
{ id: 'uncertainty', name: 'Uncertainty avoidance', score: 48, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'Open to new ideas and different ways of doing things.' },
{ id: 'longTerm', name: 'Long-term orientation', score: 36, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Planning often follows yearly and quarterly results.' },
{ id: 'indulgence', name: 'Indulgence', score: 68, low: 'Restrained', high: 'Enjoys life freely', example: 'Leisure and the outdoors are openly enjoyed.' },
{ id: 'trust', name: 'Trust in strangers', score: 47, low: 'Careful with strangers', high: 'Most people can be trusted', year: '2022', note: 'Share saying "most people can be trusted" (Integrated Values Surveys).', example: 'Nearly half say most people can be trusted, a high share for a large country.', source: { name: 'Our World in Data: self-reported trust attitudes', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' } },
],
traits: [
{ title: 'Politeness', text: 'Saying sorry and thank you often is a national habit, and a national joke.' },
{ title: 'Ice hockey', text: 'Children learn to skate early, and big games stop the country.' },
{ title: 'The outdoors', text: 'Lakes, cottages, canoes and camping fill the short summer.' },
{ title: 'Many cultures', text: 'Multiculturalism has been official policy since 1971.' },
{ title: 'Two languages', text: 'French and English shape politics, schools and labels on every product.' },
{ title: 'Not American', text: 'Many define themselves partly by how they differ from their southern neighbour.' },
],
},
};
