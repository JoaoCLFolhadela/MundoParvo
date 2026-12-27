import type { Culture, Source } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import whitebait from './dishes/whitebait.jpg';
import hangi from './dishes/hangi.jpg';
import pavlova from './dishes/pavlova.jpg';
import sauvignon from './drinks/sauvignon.jpg';
import lp from './drinks/lp.jpg';
import flatwhite from './drinks/flatwhite.jpg';

const FB: Source = { name: 'CIA World Factbook: New Zealand', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/nz.json' };
const HOF: Source = { name: 'Geert Hofstede, dimension data matrix (6 dimensions)', url: 'https://geerthofstede.com/research-and-vsm/dimension-data-matrix/' };

export const culture: Culture = {
customs: { title: 'Customs', stats: [
{ label: 'Languages', value: 'Māori, NZ Sign', note: 'These two are official by law. English, spoken by nearly everyone, is official in practice.', confidence: 'official', source: FB },
{ label: 'National day', value: '6 February', note: 'Waitangi Day, marking the treaty signed in 1840.', confidence: 'official', source: FB },
{ label: 'UNESCO World Heritage sites', value: '3', year: '2026', note: 'Tongariro, Te Wahipounamu and the Sub-Antarctic Islands.', confidence: 'official', source: { name: 'Wikipedia: List of World Heritage Sites in New Zealand', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_New_Zealand' } },
] },
heritage,
dress,
gastronomy: {
about: 'British home cooking meets Māori earth ovens, fresh seafood, lamb and dairy, with strong Pacific and Asian influences.',
ranking: { rank: 50, of: 100, score: 4.0, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ course: 'starter', name: 'Whitebait fritter', detail: 'Tiny young fish bound with egg and fried, a spring treat.', image: whitebait, imageCredit: 'Inanga at English Wikipedia, Public domain' },
{ course: 'main', name: 'Hāngī', detail: 'Meat and vegetables slowly cooked on hot stones in a pit, the Māori way.', image: hangi, imageCredit: 'einalem, CC BY-SA 2.0' },
{ course: 'dessert', name: 'Pavlova', detail: 'Crisp meringue with a soft middle, topped with cream and fruit. Australia claims it too.', image: pavlova, imageCredit: 'Hazel Fowler, Public domain' },
],
drinks: [
{ name: 'Sauvignon blanc', kind: 'Wine', detail: 'Sharp, fruity white wine, above all from Marlborough.', image: sauvignon, imageCredit: 'Ras / Juha Makkonen, CC BY-SA 4.0' },
{ name: 'L&P', kind: 'Soft drink', detail: 'A lemon fizz first made with mineral water from Paeroa.', image: lp, imageCredit: 'Yvanyblog, CC BY-SA 4.0' },
{ name: 'Flat white', kind: 'Hot drink', detail: 'Espresso with silky milk. New Zealand and Australia both claim it.', image: flatwhite, imageCredit: 'GeorgeMichaelFarewell, CC BY-SA 4.0' },
],
},
music: [
{ name: 'Waiata', detail: 'Māori song, from laments to lively action songs.' },
{ name: 'Haka', detail: 'Chanted group performance with stamping and fierce gestures.' },
{ name: 'Dunedin sound', detail: 'Jangly guitar bands of the 1980s student scene.' },
{ name: 'Pop and rock', detail: 'Split Enz, Crowded House and Lorde reached the world.' },
{ name: 'Pacific and dub', detail: 'Reggae, dub and hip hop with a strong island flavour.' },
{ name: 'Opera', detail: 'Kiri Te Kanawa became a world-famous soprano.' },
],
history: [
{ year: 'c. 1300', event: 'Polynesian voyagers settle the islands and become the Māori.' },
{ year: '1642', event: 'Abel Tasman sights the coast.' },
{ year: '1769', event: 'James Cook begins mapping the islands.' },
{ year: '1840', event: 'Māori chiefs and the British Crown sign the Treaty of Waitangi.' },
{ year: '1845', event: 'The New Zealand Wars begin; much Māori land is later seized.' },
{ year: '1893', event: 'Women win the right to vote.' },
{ year: '1947', event: 'Parliament takes full legal independence from Britain.' },
{ year: '1987', event: 'A law makes the country nuclear free.' },
],
behaviour: {
source: HOF,
dimensions: [
{ id: 'powerDistance', name: 'Power distance', score: 22, low: 'Flat, equal', high: 'Hierarchical', example: 'Bosses are called by their first names and staff expect to be asked.' },
{ id: 'individualism', name: 'Individualism', score: 79, low: 'Group & family first', high: 'Self first', example: 'People are expected to stand on their own feet, though Māori life puts the wider family first.' },
{ id: 'achievement', name: 'Achievement drive', score: 58, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Success is welcome, but boasting about it is not.' },
{ id: 'uncertainty', name: 'Uncertainty avoidance', score: 49, low: 'Relaxed with risk', high: 'Wants rules', example: 'A do-it-yourself habit of trying things and fixing them along the way.' },
{ id: 'longTerm', name: 'Long-term orientation', score: 33, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Practical and fond of results that show soon.' },
{ id: 'indulgence', name: 'Indulgence', score: 75, low: 'Restraint', high: 'Enjoys life', example: 'Free time, sport and the outdoors matter a great deal.' },
{ id: 'trust', name: 'Trust in strangers', score: 57, low: 'Careful with strangers', high: 'Most people can be trusted', year: '2022', note: 'Share who say “most people can be trusted” in the latest survey wave.', source: { name: 'Our World in Data, Trust in others (Integrated Values Surveys)', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' }, example: 'More than half say most people can be trusted, very high by world standards.' },
],
traits: [
{ title: 'Kiwi modesty', text: 'Showing off is frowned upon; quiet competence is admired.' },
{ title: 'Fix it yourself', text: 'People pride themselves on making do and mending.' },
{ title: 'Manaakitanga', text: 'A Māori value of hospitality and care for guests.' },
{ title: 'Outdoors life', text: 'Tramping, sailing, fishing and the beach are everyday pastimes.' },
{ title: 'Rugby', text: 'The national side’s results can set the mood of the country.' },
{ title: 'Informality', text: 'Easy manners and little fuss about rank.' },
],
},
};
