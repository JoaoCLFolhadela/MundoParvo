import type { Culture, Source } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import dumplings from './dishes/jiaozi.jpg';
import duck from './dishes/duck.jpg';
import tangyuan from './dishes/tangyuan.jpg';
import tea from './drinks/tea.jpg';
import baijiu from './drinks/baijiu.jpg';
import huangjiu from './drinks/huangjiu.jpg';
import soymilk from './drinks/soymilk.jpg';

const FB: Source = { name: 'CIA World Factbook (final edition): China', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/ch.json' };

export const culture: Culture = { customs: { title: 'Customs', stats: [
{ label: 'Languages', value: 'Mandarin Chinese', note: 'Standard Mandarin is the national language. Cantonese, Wu, Min, Hakka and other forms of Chinese are widely spoken, and languages such as Tibetan, Uyghur, Mongolian and Zhuang have regional standing. Human rights groups report that schooling in minority languages has been sharply reduced.', confidence: 'official', source: FB },
{ label: 'National day', value: '1 October', note: 'The founding of the People’s Republic in 1949. It opens a week of holiday.', confidence: 'official', source: FB },
{ label: 'UNESCO World Heritage sites', value: '61', year: '2026', note: '42 cultural, 15 natural and 4 mixed, second only to Italy. The newest, the porcelain works of Jingdezhen, was listed in 2026.', confidence: 'official', source: { name: 'Wikipedia: List of World Heritage Sites in China', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_China' } },
] }, heritage: heritage, dress: dress, gastronomy: { about: 'Many regional kitchens, from fiery Sichuan to delicate Cantonese, built on rice or wheat, fresh vegetables, pork and fish, and quick cooking over high heat.', ranking: { rank: 4, of: 100, score: 4.4, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } }, dishes: [
{ course: 'starter', name: 'Jiaozi', detail: 'Crescent dumplings filled with minced meat and vegetables, boiled, steamed or pan-fried; a New Year favourite in the north.', image: dumplings, imageCredit: 'Yeepunchmen, CC BY-SA 4.0' },
{ course: 'main', name: 'Peking duck', detail: 'Roast duck with crisp skin, carved thin and rolled in pancakes with scallion and sweet bean sauce.', image: duck, imageCredit: 'City Foodsters, CC BY 2.0' },
{ course: 'dessert', name: 'Tangyuan', detail: 'Glutinous rice balls, often filled with black sesame, served in warm water or syrup at the Lantern Festival.', image: tangyuan, imageCredit: 'cherrylet, CC BY 2.0' },
], drinks: [
{ name: 'Tea', kind: 'Hot drink', detail: 'Green, oolong, black, white and dark pu-erh teas, drunk all day.', image: tea, imageCredit: 'Difference engine, CC BY-SA 4.0' },
{ name: 'Baijiu', kind: 'Spirit', detail: 'A strong clear spirit, mostly from sorghum, poured for toasts at banquets.', image: baijiu, imageCredit: 'Badagnani, CC BY 3.0' },
{ name: 'Huangjiu', kind: 'Grain wine', detail: 'Amber wine brewed from rice or millet; Shaoxing wine is the best known and is also used in cooking.', image: huangjiu, imageCredit: 'Bernt Rostad, CC BY 2.0' },
{ name: 'Soy milk', kind: 'Soft drink', detail: 'A breakfast drink, hot or cold, often with fried dough sticks.', image: soymilk, imageCredit: 'Kjokkenutstyr, CC BY-SA 2.0' },
] }, music: [
{ name: 'Traditional instruments', detail: 'The guzheng zither, pipa lute, erhu fiddle, dizi flute and the ancient guqin.' },
{ name: 'Chinese opera', detail: 'Peking opera, Kunqu and Cantonese opera join singing, speech, mime and acrobatics.' },
{ name: 'Folk songs', detail: 'Regional traditions such as the hua’er of the northwest and the Grand Song of the Dong people.' },
{ name: 'Revolutionary songs', detail: 'Patriotic and Party songs, still sung at ceremonies and by choirs in parks.' },
{ name: 'Mandopop', detail: 'Mandarin pop, shared with Taiwan and the wider Chinese-speaking world.' },
], history: [
{ year: 'c. 1250 BC', event: 'The earliest known Chinese writing appears on oracle bones of the late Shang dynasty.' },
{ year: '551 BC', event: 'Traditional birth year of Confucius.' },
{ year: '221 BC', event: 'Qin Shi Huang unifies the country and takes the title of emperor.' },
{ year: '202 BC – AD 220', event: 'The Han dynasty expands the empire, and trade flows along the Silk Roads.' },
{ year: '618–907', event: 'The Tang dynasty, a high point of poetry and open exchange.' },
{ year: '960–1279', event: 'The Song dynasty sees printing, paper money, gunpowder weapons and the compass spread.' },
{ year: '1271–1368', event: 'Mongol rule under the Yuan dynasty, founded by Kublai Khan.' },
{ year: '1368–1644', event: 'The Ming dynasty builds the Forbidden City and much of today’s Great Wall.' },
{ year: '1644–1912', event: 'The Qing dynasty, founded by the Manchus, enlarges the empire.' },
{ year: '1839–1842', event: 'The First Opium War ends with Hong Kong ceded to Britain.' },
{ year: '1912', event: 'The empire falls and the Republic of China is proclaimed.' },
{ year: '1937–1945', event: 'War of resistance against Japan, with many millions dead.' },
{ year: '1949', event: 'Mao Zedong proclaims the People’s Republic; the Nationalist government retreats to Taiwan.' },
{ year: '1958–1962', event: 'The Great Leap Forward leads to a famine in which tens of millions die.' },
{ year: '1966–1976', event: 'The Cultural Revolution brings persecution and turmoil.' },
{ year: '1978', event: 'Deng Xiaoping begins “reform and opening up”, followed by decades of fast growth.' },
{ year: '1989', event: 'The army crushes the Tiananmen Square protests, killing hundreds or more.' },
{ year: '1997 and 1999', event: 'Hong Kong and Macau return to Chinese rule.' },
{ year: '2001', event: 'China joins the World Trade Organization.' },
{ year: '2012', event: 'Xi Jinping becomes leader of the Communist Party.' },
{ year: '2020', event: 'The Covid-19 pandemic, first identified in Wuhan in late 2019, spreads worldwide; strict controls last until late 2022.' },
], behaviour: { source: { name: 'Geert Hofstede, dimension data matrix (6 dimensions)', url: 'https://geerthofstede.com/research-and-vsm/dimension-data-matrix/' }, dimensions: [
{ id: 'powerDistance', name: 'Power distance', score: 80, low: 'Flat, equal', high: 'Hierarchical', example: 'Titles and seniority count, and people are often addressed by their position, such as Director Wang.' },
{ id: 'individualism', name: 'Individualism', score: 20, low: 'Group & family first', high: 'Self first', example: 'Family and close circles come first; adult children are expected to look after their parents.' },
{ id: 'achievement', name: 'Achievement drive', score: 66, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Fierce competition in school, above all for the gaokao university entrance exam.' },
{ id: 'uncertainty', name: 'Uncertainty avoidance', score: 30, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'Flexibility is prized; rules may be read to fit the situation, and starting a small business is common.' },
{ id: 'longTerm', name: 'Long-term orientation', score: 87, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Households save a large share of income, often for schooling and housing.' },
{ id: 'indulgence', name: 'Indulgence', score: 24, low: 'Restrained', high: 'Enjoys life freely', example: 'Duty and modesty are valued over open self-indulgence.' },
{ id: 'trust', name: 'Trust in strangers', score: 63, low: 'Careful with strangers', high: 'Most people can be trusted', year: '2022', example: 'Unusually high in surveys, though studies suggest many answer with people they know in mind.', note: 'Share saying "most people can be trusted" (Integrated Values Surveys). Surveys in a one-party state may also be affected by caution in answering.', source: { name: 'Our World in Data: self-reported trust attitudes', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' } },
], traits: [
{ title: 'Face', text: 'Keeping one’s own and others’ dignity matters, so open criticism in public is avoided.' },
{ title: 'Guanxi', text: 'Networks of mutual obligation open doors in business and daily life.' },
{ title: 'Eating together', text: 'Dishes are shared from the middle of the table, and hosts insist guests have more.' },
{ title: 'Red envelopes', text: 'Money in red packets is given at New Year and weddings, now often by phone.' },
{ title: 'Morning parks', text: 'Parks fill with tai chi, calligraphy with water and group dancing.' },
{ title: 'Lucky numbers', text: 'Eight is prized and four avoided, because it sounds like the word for death.' },
] } };
