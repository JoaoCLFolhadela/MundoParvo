import type { Culture } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import miso from './dishes/miso.jpg';
import sushi from './dishes/sushi.jpg';
import dorayaki from './dishes/dorayaki.jpg';
import sake from './drinks/sake.jpg';
import tea from './drinks/tea.jpg';
import shochu from './drinks/shochu.jpg';
import ramune from './drinks/ramune.jpg';

export const culture: Culture = { customs: { title: 'Customs', stats: [
{ label: 'Languages', value: 'Japanese', note: 'Japanese is used almost everywhere; no law names it official. Ainu and the Ryukyuan languages are endangered.', confidence: 'official', source: { name: 'CIA World Factbook (final edition): Japan', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/ja.json' } },
{ label: 'National day', value: '23 February', note: 'The birthday of Emperor Naruhito. It moves with each reign.', confidence: 'official', source: { name: 'CIA World Factbook (final edition): Japan', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/ja.json' } },
{ label: 'UNESCO World Heritage sites', value: '27', year: '2026', note: '22 cultural and 5 natural. The newest, the ancient capitals of Asuka and Fujiwara, was listed in 2026.', confidence: 'official', source: { name: 'Wikipedia: List of World Heritage Sites in Japan', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Japan' } },
] }, heritage: heritage, dress: dress, gastronomy: { about: 'Rice, fish, soybeans and seasonal vegetables, seasoned with dashi stock, soy sauce and miso, and served with great care for looks.', ranking: { rank: 3, of: 100, score: 4.5, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } }, dishes: [
{ course: 'starter', name: 'Miso soup', detail: 'Dashi stock with fermented soybean paste, often with tofu and wakame seaweed; served with almost any meal.', image: miso, imageCredit: 'Ocdp, CC0' },
{ course: 'main', name: 'Sushi', detail: 'Vinegared rice with raw or cooked seafood, egg or vegetables; the hand-pressed style took shape in Edo (Tokyo) in the early 1800s.', image: sushi, imageCredit: 'chidorian from Japan, CC BY-SA 2.0' },
{ course: 'dessert', name: 'Dorayaki', detail: 'Two small sponge pancakes around sweet red bean paste.', image: dorayaki, imageCredit: 'Ocdp, CC BY-SA 3.0' },
], drinks: [
{ name: 'Sake', kind: 'Rice wine', detail: 'Brewed from rice with koji mould; served cold, warm or hot.', image: sake, imageCredit: 'Intforce, CC BY-SA 4.0' },
{ name: 'Green tea', kind: 'Hot drink', detail: 'Unoxidised tea, from everyday sencha to the powdered matcha of the tea ceremony.', image: tea, imageCredit: 'Alessandro Martini, CC0' },
{ name: 'Shochu', kind: 'Spirit', detail: 'Distilled from sweet potato, barley or rice, a speciality of Kyushu.', image: shochu, imageCredit: 'publicdomainq.net, CC0' },
{ name: 'Ramune', kind: 'Soft drink', detail: 'A summer lemonade in a bottle sealed by a glass marble.', image: ramune, imageCredit: 'katorisi, CC BY 3.0' },
] }, music: [
{ name: 'Gagaku', detail: 'The ancient court music and dance, played on reed instruments, flutes and drums.' },
{ name: 'Traditional instruments', detail: 'Koto zither, three-stringed shamisen, shakuhachi flute and taiko drums.' },
{ name: 'Enka', detail: 'Sentimental ballads with a wavering vocal style.' },
{ name: 'J-pop', detail: 'One of the largest music markets in the world, with idol groups and artists such as Hikaru Utada and Yoasobi.' },
{ name: 'Classical and film', detail: 'Composers Toru Takemitsu, Ryuichi Sakamoto and Joe Hisaishi are known worldwide.' },
], history: [
{ year: 'c. 300 BC', event: 'Wet rice farming spreads from the continent in the Yayoi period, after thousands of years of Jomon hunter-gatherers.' },
{ year: '538 or 552', event: 'Buddhism arrives from the Korean kingdom of Baekje.' },
{ year: '710', event: 'A permanent capital is built at Nara.' },
{ year: '794', event: 'The capital moves to Heian-kyo, today’s Kyoto.' },
{ year: '1192', event: 'Minamoto no Yoritomo is named shogun; warriors rule for almost seven centuries.' },
{ year: '1274 and 1281', event: 'Two Mongol invasions are repelled, helped by storms.' },
{ year: '1603', event: 'Tokugawa Ieyasu founds the Edo shogunate; the country is later largely closed to foreigners.' },
{ year: '1853–54', event: 'US warships under Commodore Perry force the ports open.' },
{ year: '1868', event: 'The Meiji Restoration returns rule to the Emperor and begins rapid modernisation.' },
{ year: '1889', event: 'The Meiji Constitution creates a parliament.' },
{ year: '1894–1905', event: 'Victories over China and Russia; Taiwan becomes a colony, and Korea follows in 1910.' },
{ year: '1923', event: 'The Great Kanto earthquake kills about 105,000 people.' },
{ year: '1937–1945', event: 'War with China, then the Pacific War from 1941; it ends after atomic bombs on Hiroshima and Nagasaki.' },
{ year: '1947', event: 'A new constitution under US occupation makes the Emperor a symbol and renounces war.' },
{ year: '1964', event: 'Tokyo hosts the Olympics and the first bullet train runs.' },
{ year: '1991', event: 'The asset price bubble bursts, opening years of slow growth.' },
{ year: '2011', event: 'An earthquake and tsunami strike the northeast and cause the Fukushima nuclear disaster.' },
{ year: '2025', event: 'Sanae Takaichi becomes the first woman Prime Minister.' },
], behaviour: { source: { name: 'Geert Hofstede, dimension data matrix (6 dimensions)', url: 'https://geerthofstede.com/research-and-vsm/dimension-data-matrix/' }, dimensions: [
{ id: 'powerDistance', name: 'Power distance', score: 54, low: 'Flat, equal', high: 'Hierarchical', example: 'Rank and age are marked in speech and bowing, yet decisions are often built up by consensus.' },
{ id: 'individualism', name: 'Individualism', score: 46, low: 'Group & family first', high: 'Self first', example: 'Loyalty to the class, team or firm runs deep, though looser than in much of East Asia.' },
{ id: 'achievement', name: 'Achievement drive', score: 95, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Among the highest in the world: fierce group competition, long hours and pride in craft.' },
{ id: 'uncertainty', name: 'Uncertainty avoidance', score: 92, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'Drills, manuals and careful planning, in a land of earthquakes.' },
{ id: 'longTerm', name: 'Long-term orientation', score: 88, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Firms think in decades, and very old family businesses are common.' },
{ id: 'indulgence', name: 'Indulgence', score: 42, low: 'Restrained', high: 'Enjoys life freely', example: 'Restraint in public, with release at festivals, karaoke and after-work drinks.' },
{ id: 'trust', name: 'Trust in strangers', score: 34, low: 'Careful with strangers', high: 'Most people can be trusted', year: '2022', example: 'About one in three say most people can be trusted: above the world average, well below Scandinavia.', note: 'Share saying "most people can be trusted" (Integrated Values Surveys; fieldwork before 2022).', source: { name: 'Our World in Data: self-reported trust attitudes', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' } },
], traits: [
{ title: 'Bowing and politeness', text: 'Greetings are a bow, and the language has layers of polite forms.' },
{ title: 'Shoes off', text: 'Outdoor shoes come off at the door of homes, many inns and some restaurants and schools.' },
{ title: 'Reading the air', text: 'People are expected to sense a mood and avoid open confrontation.' },
{ title: 'Seasons', text: 'Cherry blossom picnics in spring and maple viewing in autumn are national habits.' },
{ title: 'Bathing', text: 'Hot springs and public baths are a much loved ritual; wash before getting in.' },
{ title: 'Gifts', text: 'Travellers bring back omiyage, local sweets, for family and colleagues.' },
] } };
