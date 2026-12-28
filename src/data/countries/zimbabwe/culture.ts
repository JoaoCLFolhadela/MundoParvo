import type { Culture, Source } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import madora from './dishes/madora.jpg';
import sadza from './dishes/sadza.jpg';
import mapopo from './dishes/mapopo.jpg';
import maheu from './drinks/maheu.jpg';
import chibuku from './drinks/chibuku.jpg';
import zambeziLager from './drinks/zambezi-lager.jpg';

const FB: Source = { name: 'CIA World Factbook: Zimbabwe', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/zi.json' };

export const culture: Culture = {
customs: { title: 'Customs', stats: [
{ label: 'Languages', value: '16 official', note: 'Shona, Ndebele and English lead. The others are Chewa, Chibarwe, Kalanga, Khoisan, Nambya, Ndau, Shangani, sign language, Sotho, Tonga, Tswana, Venda and Xhosa.', confidence: 'official', source: FB },
{ label: 'National day', value: '18 April', note: 'Independence Day, marking independence in 1980.', confidence: 'official', source: FB },
{ label: 'UNESCO World Heritage sites', value: '5', year: '2026', note: 'Three cultural and two natural.', confidence: 'official', source: { name: 'Wikipedia: List of World Heritage Sites in Zimbabwe', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Zimbabwe' } },
] },
heritage,
dress,
gastronomy: {
about: 'Built on maize porridge with greens, beans and meat, plus older grains and wild foods.',
ranking: { rank: 90, of: 100, score: 3.5, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ course: 'starter', name: 'Madora', detail: 'Mopane caterpillars, dried and then fried or stewed with tomato.', image: madora, imageCredit: '' },
{ course: 'main', name: 'Sadza nenyama', detail: 'Stiff white maize porridge with meat stew and leafy greens.', image: sadza, imageCredit: 'Paresh Jai from Nairobi, Kenya, CC BY 2.0' },
{ course: 'dessert', name: 'Mapopo candy', detail: 'Chewy sweets of grated papaya cooked in sugar.', image: mapopo, imageCredit: '' },
],
drinks: [
{ name: 'Maheu', kind: 'Soft drink', detail: 'A thick, tangy drink of fermented maize meal.', image: maheu, imageCredit: 'Garble at English Wikipedia, Public domain' },
{ name: 'Chibuku', kind: 'Beer', image: chibuku, frame: 'drawn', imageCredit: '', detail: 'Cloudy sorghum and maize beer, shaken before pouring.' },
{ name: 'Zambezi Lager', kind: 'Beer', image: zambeziLager, frame: 'drawn', imageCredit: '', detail: 'The best-known bottled lager.' },
],
},
music: [
{ name: 'Mbira music', detail: 'Cycling melodies on the thumb piano, played at ceremonies for the ancestors.' },
{ name: 'Chimurenga', detail: 'Thomas Mapfumo’s protest music, born in the liberation war.' },
{ name: 'Sungura', detail: 'Fast guitar dance music, hugely popular since the 1980s.' },
{ name: 'Jit', detail: 'Bright, quick guitar pop, carried abroad by the Bhundu Boys.' },
{ name: 'Tuku music', detail: 'Oliver Mtukudzi’s warm blend of Shona rhythms and pop.' },
{ name: 'Imbube', detail: 'Unaccompanied men’s choirs from Matabeleland.' },
{ name: 'Zimdancehall', detail: 'The local take on Jamaican dancehall, big with the young.' },
],
history: [
{ year: 'c. 1100–1450', event: 'Great Zimbabwe flourishes on the gold and ivory trade.' },
{ year: '1840', event: 'Mzilikazi’s Ndebele settle in the southwest.' },
{ year: '1890', event: 'Cecil Rhodes’s company occupies the land.' },
{ year: '1896', event: 'Ndebele and Shona rise against colonial rule in the First Chimurenga.' },
{ year: '1965', event: 'The white minority government declares independence from Britain.' },
{ year: '1980', event: 'After a long war, Zimbabwe becomes independent under Robert Mugabe.' },
{ year: '2000', event: 'Seizures of white-owned farms begin, followed by economic collapse.' },
{ year: '2017', event: 'The army moves and Mugabe resigns; Mnangagwa takes over.' },
],
// Hofstede publishes no scores for Zimbabwe: the six dimensions are estimated from its neighbours.
behaviour: {
source: { name: 'Geert Hofstede, dimension data matrix (6 dimensions)', url: 'https://geerthofstede.com/research-and-vsm/dimension-data-matrix/' },
dimensions: [
{ id: 'powerDistance', name: 'Power distance', score: 65, low: 'Flat, equal', high: 'Hierarchical', example: 'Elders and office holders are addressed with marked respect.' },
{ id: 'individualism', name: 'Individualism', score: 25, low: 'Group & family first', high: 'Self first', example: 'Earners often support a wide circle of relatives.' },
{ id: 'achievement', name: 'Achievement drive', score: 45, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Schooling is prized, but so is getting along.' },
{ id: 'uncertainty', name: 'Uncertainty avoidance', score: 52, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'Improvising is a daily skill after years of upheaval.' },
{ id: 'longTerm', name: 'Long-term orientation', score: 30, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Custom and respect for ancestors carry weight.' },
{ id: 'indulgence', name: 'Indulgence', score: 30, low: 'Restrained', high: 'Enjoys life freely', example: 'Church and family expectations temper public display.' },
{ id: 'trust', name: 'Trust in strangers', score: 2, low: 'Careful with strangers', high: 'Most people can be trusted', year: '2022', note: 'Share saying "most people can be trusted" (Integrated Values Surveys).', example: 'Very few say most people can be trusted, among the lowest shares surveyed.', source: { name: 'Our World in Data: self-reported trust attitudes', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' } },
],
traits: [
{ title: 'Greetings', text: 'People ask after one another’s night or day before any business.' },
{ title: 'Totems', text: 'Many families share an animal totem and praise each other by it.' },
{ title: 'Schooling', text: 'Literacy is high and education is a matter of family pride.' },
{ title: 'Making do', text: 'Years of shortages have made people quick to improvise and trade.' },
{ title: 'Faith', text: 'White-robed apostolic worshippers in the open air are a familiar sight.' },
{ title: 'Stone carving', text: 'Sculptors turn serpentine into figures sought by collectors abroad.' },
],
},
};
