import type { Culture, Source } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import pastel from './dishes/pastel.jpg';
import cachupa from './dishes/cachupa.jpg';
import doce from './dishes/doce.jpg';
import grogue from './drinks/grogue.jpg';
import ponche from './drinks/ponche.jpg';
import strela from './drinks/strela.jpg';

const FB: Source = { name: 'CIA World Factbook: Cabo Verde', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/cv.json' };
const NO_HOF = 'No Hofstede score exists here for Cape Verde; this is Angola’s, another Portuguese-speaking African country.';

export const culture: Culture = {
customs: { title: 'Customs', stats: [
{ label: 'Languages', value: 'Portuguese', note: 'The official language. Cape Verdean Creole, which differs from island to island, is what people speak at home.', confidence: 'official', source: FB },
{ label: 'National day', value: '5 July', note: 'Independence from Portugal in 1975.', confidence: 'official', source: FB },
{ label: 'UNESCO World Heritage sites', value: '1', year: '2026', note: 'Cidade Velha, listed in 2009.', confidence: 'official', source: { name: 'Wikipedia: List of World Heritage Sites in Cabo Verde', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Cabo_Verde' } },
] },
heritage,
dress,
gastronomy: {
about: 'Creole cooking of maize, beans and fresh fish, joining Portuguese and West African habits on islands where food was often scarce.',
ranking: { rank: 50, of: 100, score: 4.0, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ course: 'starter', name: 'Pastel com diabo dentro', detail: 'Crisp fried pastries of maize dough with a spicy fish filling.', image: pastel, imageCredit: 'Adriao, Public domain' },
{ course: 'main', name: 'Cachupa', detail: 'A slow stew of hominy and beans with fish or pork, often fried again for breakfast.', image: cachupa, imageCredit: 'Adriao, Public domain' },
{ course: 'dessert', name: 'Doce de papaia com queijo', detail: 'Sweet papaya preserve served with fresh goat cheese.', image: doce, imageCredit: 'Adriao, Public domain' },
],
drinks: [
{ name: 'Grogue', kind: 'Spirit', detail: 'A strong rum pressed and distilled from sugarcane, above all on Santo Antão.', image: grogue, imageCredit: 'Ji-Elle, CC BY-SA 3.0' },
{ name: 'Ponche', kind: 'Liqueur', detail: 'Grogue sweetened with molasses or condensed milk.', image: ponche, imageCredit: 'Ji-Elle, CC BY-SA 3.0' },
{ name: 'Strela', kind: 'Beer', detail: 'The best-known beer brewed on the islands.', image: strela, imageCredit: 'Adriao, Public domain' },
],
},
music: [
{ name: 'Morna', detail: 'Slow, wistful songs of love, distance and longing.' },
{ name: 'Coladeira', detail: 'A quicker, livelier cousin of the morna for dancing.' },
{ name: 'Funaná', detail: 'Fast dance music of accordion and scraped iron bar from Santiago.' },
{ name: 'Batuque', detail: 'Women drum on folded cloths, sing in turns and dance.' },
{ name: 'Mazurka', detail: 'A European dance kept alive by fiddlers, especially on Santo Antão.' },
{ name: 'Tabanka', detail: 'Drums, conch shells and processions at festivals on Santiago and Maio.' },
],
history: [
{ year: '1456', event: 'Sailors in Portugal’s service sight the uninhabited islands.' },
{ year: '1462', event: 'Settlers found Ribeira Grande, soon a hub of the slave trade.' },
{ year: '1585', event: 'Francis Drake sacks the capital.' },
{ year: '1770', event: 'The seat of government moves to Praia.' },
{ year: '1947', event: 'A great drought brings the last of the deadly famines of the 1940s.' },
{ year: '1975', event: 'Independence from Portugal on 5 July.' },
{ year: '1991', event: 'The first multiparty elections end one-party rule.' },
{ year: '2009', event: 'Cidade Velha joins the World Heritage List.' },
],
behaviour: {
source: { name: 'The Culture Factor (Hofstede), country comparison: Angola', url: 'https://www.theculturefactor.com/country-comparison-tool' },
dimensions: [
{ id: 'powerDistance', name: 'Power distance', score: 83, low: 'Flat, equal', high: 'Hierarchical', note: NO_HOF, example: 'Elders and officials are addressed with respect.' },
{ id: 'individualism', name: 'Individualism', score: 18, low: 'Group & family first', high: 'Self first', note: NO_HOF, example: 'Relatives abroad send money home and help newcomers find their feet.' },
{ id: 'achievement', name: 'Achievement drive', score: 20, low: 'Consensus, quality of life', high: 'Competition, success', note: NO_HOF, example: 'Good relations and time together count for much.' },
{ id: 'uncertainty', name: 'Uncertainty avoidance', score: 60, low: 'Relaxed with risk', high: 'Needs rules & security', note: NO_HOF, example: 'Official papers and set procedures carry weight.' },
{ id: 'longTerm', name: 'Long-term orientation', score: 15, low: 'Tradition, quick results', high: 'Pragmatic, saves', note: NO_HOF, example: 'Custom and present needs weigh heavily beside distant plans.' },
{ id: 'indulgence', name: 'Indulgence', score: 83, low: 'Restrained', high: 'Enjoys life freely', note: NO_HOF, example: 'Music, dancing and feast days fill social life.' },
{ id: 'trust', name: 'Trust in strangers', score: 17, low: 'Careful with strangers', high: 'Most people can be trusted', year: '2022', note: 'No trust survey figure was found for Cape Verde; this is Portugal’s share (16.9%) who say most people can be trusted.', example: 'Trust rests first on family and neighbours.', source: { name: 'Our World in Data: self-reported trust attitudes (Portugal)', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' } },
],
traits: [
{ title: 'Morabeza', text: 'The island word for warm, unhurried hospitality.' },
{ title: 'Sodade', text: 'A longing for people and home far away, born of emigration.' },
{ title: 'Music everywhere', text: 'Song and guitar are part of bars, homes and feasts.' },
{ title: 'Family abroad', text: 'Most families have relatives overseas who stay closely tied to home.' },
{ title: 'Island pride', text: 'Each island keeps its own accent, customs and rivalries.' },
],
},
};
