import type { Culture } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import guabao from './dishes/guabao.jpg';
import beefnoodle from './dishes/beefnoodle.jpg';
import pineapplecake from './dishes/pineapplecake.jpg';
import bubbletea from './drinks/bubbletea.jpg';
import oolong from './drinks/oolong.jpg';
import kaoliang from './drinks/kaoliang.jpg';

export const culture: Culture = { customs: { title: 'Customs', stats: [
{ label: 'Languages', value: 'Mandarin', note: 'The common official language. Taiwanese, Hakka and Indigenous languages are also recognised as national languages.', confidence: 'official', source: { name: 'CIA World Factbook: Taiwan', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/tw.json' } },
{ label: 'National day', value: '10 October', note: 'Double Ten Day, marking the 1911 uprising that led to the Republic of China.', confidence: 'official', source: { name: 'CIA World Factbook: Taiwan', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/tw.json' } },
{ label: 'UNESCO World Heritage sites', value: '0', year: '2026', note: 'Taiwan is not part of the UNESCO convention.', confidence: 'official', source: { name: 'Wikipedia: List of potential World Heritage Sites in Taiwan', url: 'https://en.wikipedia.org/wiki/List_of_potential_World_Heritage_Sites_in_Taiwan' } },
] }, heritage, dress, gastronomy: { about: 'Built on the cooking of Fujian and Hakka settlers, with Japanese and mainland Chinese influences, and famous for night markets.', ranking: { rank: 50, of: 100, score: 4.0, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } }, dishes: [
{ course: 'starter', name: 'Gua bao', detail: 'A soft steamed bun folded around braised pork belly, pickled greens and peanut.', image: guabao, imageCredit: 'LeoAlmighty, CC BY 2.0' },
{ course: 'main', name: 'Beef noodle soup', detail: 'Tender beef and wheat noodles in a rich, often spicy, broth.', image: beefnoodle, imageCredit: 'MDRX, CC BY-SA 4.0' },
{ course: 'dessert', name: 'Pineapple cake', detail: 'Small buttery pastry squares with a pineapple filling, a favourite gift.', image: pineapplecake, imageCredit: 'Ocdp, CC0' },
], drinks: [
{ name: 'Bubble tea', kind: 'Soft drink', detail: 'Iced milk tea with chewy tapioca pearls, invented in Taiwan in the 1980s.', image: bubbletea, imageCredit: 'Howief, CC BY-SA 3.0' },
{ name: 'High mountain oolong', kind: 'Hot drink', detail: 'A fragrant, lightly oxidised tea grown high in the central hills.', image: oolong, imageCredit: 'Crisco 1492, CC BY-SA 3.0' },
{ name: 'Kinmen kaoliang', kind: 'Spirit', detail: 'A strong clear spirit distilled from sorghum on Kinmen.', image: kaoliang, imageCredit: 'Gilsinan at English Wikipedia, Public domain' },
] }, music: [
{ name: 'Mandopop', detail: 'Mandarin pop; Teresa Teng and Jay Chou are among its great names.' },
{ name: 'Taiwanese pop', detail: 'Songs in Taiwanese Hokkien, from old ballads to new bands.' },
{ name: 'Indigenous song', detail: 'Rich choral singing, such as the Bunun people’s layered harvest prayer.' },
{ name: 'Hakka mountain songs', detail: 'Call-and-answer songs from the tea hills.' },
{ name: 'Nanguan', detail: 'Slow, refined old ensemble music from southern Fujian.' },
{ name: 'Taiwanese opera', detail: 'Sung theatre performed at temple festivals.' },
], history: [
{ year: 'c. 3000 BC', event: 'Austronesian peoples are farming on the island; their relatives later spread across the Pacific.' },
{ year: '1624', event: 'The Dutch build a base in the south; settlers from Fujian arrive in growing numbers.' },
{ year: '1683', event: 'The Qing empire takes the island from the heirs of Koxinga, who had expelled the Dutch.' },
{ year: '1895', event: 'China cedes Taiwan to Japan after war.' },
{ year: '1947', event: 'Two years after Japan’s defeat brought rule from China, a crushed uprising leaves thousands dead.' },
{ year: '1949', event: 'Losing the civil war, the Republic of China government moves to Taipei.' },
{ year: '1987', event: 'Martial law ends after 38 years, opening the way to democracy.' },
{ year: '1996', event: 'Voters choose their president directly for the first time.' },
], behaviour: { source: { name: 'Hofstede scores, via Cyborlink: Taiwan', url: 'https://cyborlink.com/besite/taiwan.htm' }, dimensions: [
{ id: 'powerDistance', name: 'Power distance', score: 58, low: 'Flat, equal', high: 'Hierarchical', example: 'Age and rank are respected, though people argue politics freely.' },
{ id: 'individualism', name: 'Individualism', score: 17, low: 'Group & family first', high: 'Self first', example: 'Family and close circles shape many choices.' },
{ id: 'achievement', name: 'Achievement drive', score: 45, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Hard study and work sit beside a taste for getting along.' },
{ id: 'uncertainty', name: 'Uncertainty avoidance', score: 69, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'Secure jobs and careful preparation are valued.' },
{ id: 'longTerm', name: 'Long-term orientation', score: 93, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Saving and investing in education are strong habits.' },
{ id: 'indulgence', name: 'Indulgence', score: 49, low: 'Restrained', high: 'Enjoys life freely', example: 'Night markets and karaoke balance long working hours.' },
{ id: 'trust', name: 'Trust in strangers', score: 31, low: 'Careful with strangers', high: 'Most people can be trusted', year: '2022', note: 'Share saying "most people can be trusted" (Integrated Values Surveys).', source: { name: 'Our World in Data: self-reported trust attitudes', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' }, example: 'About three in ten say most people can be trusted.' },
], traits: [
{ title: 'Night markets', text: 'Evenings out revolve around street food stalls.' },
{ title: 'Temple life', text: 'Processions for the sea goddess Mazu draw huge crowds.' },
{ title: 'Friendliness', text: 'Visitors often remark on how readily strangers help.' },
{ title: 'Recycling', text: 'Residents bring sorted rubbish out to meet musical collection trucks.' },
{ title: 'Baseball', text: 'A national passion, with a title at the 2024 Premier12 tournament.' },
{ title: 'Scooters', text: 'Swarms of scooters are the everyday way to get about.' },
] } };
