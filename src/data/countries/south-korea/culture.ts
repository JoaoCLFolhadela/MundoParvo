import type { Culture, Source } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import pajeon from './dishes/pajeon.jpg';
import bibimbap from './dishes/bibimbap.jpg';
import bingsu from './dishes/bingsu.jpg';
import soju from './drinks/soju.jpg';
import makgeolli from './drinks/makgeolli.jpg';
import sikhye from './drinks/sikhye.jpg';
import boricha from './drinks/boricha.jpg';

const FB: Source = { name: 'CIA World Factbook: South Korea', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/ks.json' };

export const culture: Culture = {
customs: { title: 'Customs', stats: [
{ label: 'Languages', value: 'Korean', note: 'Written in Hangul, an alphabet created in the 1440s. English is widely taught.', confidence: 'official', source: FB },
{ label: 'National day', value: '15 August', note: 'Liberation Day, marking the end of Japanese rule in 1945.', confidence: 'official', source: FB },
{ label: 'UNESCO World Heritage sites', value: '17', year: '2026', note: 'The newest, the Bangucheon rock carvings, was listed in 2025.', confidence: 'official', source: { name: 'Wikipedia: List of World Heritage Sites in South Korea', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_South_Korea' } },
] },
heritage,
dress,
gastronomy: {
about: 'Rice, soup and many small side dishes, with kimchi and fermented pastes at the heart of the table.',
ranking: { rank: 50, of: 100, score: 4.0, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ course: 'starter', name: 'Pajeon', detail: 'A crisp savoury pancake full of spring onions.', image: pajeon, imageCredit: 'by Tales of an LA Addict (Abby) at Flickr, CC BY-SA 2.0' },
{ course: 'main', name: 'Bibimbap', detail: 'Rice topped with vegetables, meat, egg and chilli paste, mixed at the table.', image: bibimbap, imageCredit: 'Sous Chef, CC BY 2.0' },
{ course: 'dessert', name: 'Patbingsu', detail: 'Shaved ice with sweet red beans.', image: bingsu, imageCredit: '국립국어원, CC BY-SA 2.0 kr' },
],
drinks: [
{ name: 'Soju', kind: 'Spirit', detail: 'A clear spirit, shared in small glasses.', image: soju, imageCredit: 'Graham Hills, CC BY 2.0' },
{ name: 'Makgeolli', kind: 'Rice wine', detail: 'A milky, lightly fizzy brew of rice.', image: makgeolli, imageCredit: '국립국어원, CC BY-SA 2.0 kr' },
{ name: 'Sikhye', kind: 'Soft drink', detail: 'A sweet, cold malted rice drink.', image: sikhye, imageCredit: 'User:Drpepper000, CC BY-SA 3.0' },
{ name: 'Boricha', kind: 'Hot drink', detail: 'Roasted barley tea, drunk hot or cold with meals.', image: boricha, imageCredit: '국립국어원, CC BY-SA 2.0 kr' },
],
},
music: [
{ name: 'Pansori', detail: 'A sung story by one singer and a drummer.' },
{ name: 'Gugak', detail: 'Traditional court and folk music.' },
{ name: 'Samul nori', detail: 'Loud, driving music on four percussion instruments.' },
{ name: 'Trot', detail: 'Sentimental popular songs with a swaying beat.' },
{ name: 'K-pop', detail: 'Polished idol groups such as BTS and Blackpink, followed worldwide.' },
{ name: 'Classical', detail: 'Korean soloists are prominent in international competitions.' },
],
history: [
{ year: '2333 BC', event: 'Legendary founding of Gojoseon by Dangun.' },
{ year: '57 BC', event: 'Traditional founding date of Silla, one of the Three Kingdoms.' },
{ year: '668', event: 'Silla, allied with Tang China, completes its conquest of its rivals.' },
{ year: '918', event: 'Goryeo, the source of the name Korea, is founded.' },
{ year: '1392', event: 'The Joseon dynasty begins and rules for five centuries.' },
{ year: '1446', event: 'King Sejong proclaims the Hangul alphabet.' },
{ year: '1592', event: 'Japan invades; Admiral Yi Sun-sin wins at sea.' },
{ year: '1910', event: 'Japan annexes Korea.' },
{ year: '1919', event: 'The March First Movement demands independence.' },
{ year: '1945', event: 'Liberation; the peninsula is divided into Soviet and American zones.' },
{ year: '1948', event: 'The Republic of Korea is founded in the south.' },
{ year: '1950', event: 'The Korean War begins; an armistice follows in 1953.' },
{ year: '1961', event: 'Park Chung Hee seizes power and drives fast industrial growth.' },
{ year: '1980', event: 'The army crushes the Gwangju uprising.' },
{ year: '1987', event: 'Mass protests force direct presidential elections.' },
{ year: '1988', event: 'Seoul hosts the Summer Olympics.' },
{ year: '1997', event: 'A financial crisis forces an IMF rescue.' },
{ year: '2017', event: 'President Park Geun-hye is removed from office.' },
{ year: '2024', event: 'President Yoon declares martial law; the Assembly overturns it within hours.' },
{ year: '2025', event: 'Yoon is removed and Lee Jae Myung is elected.' },
],
behaviour: {
source: { name: 'Geert Hofstede, dimension data matrix (6 dimensions)', url: 'https://geerthofstede.com/research-and-vsm/dimension-data-matrix/' },
dimensions: [
{ id: 'powerDistance', name: 'Power distance', score: 60, low: 'Flat, equal', high: 'Hierarchical', example: 'Age and rank shape how people address each other.' },
{ id: 'individualism', name: 'Individualism', score: 18, low: 'Group & family first', high: 'Self first', example: 'Family, school and company ties count for much.' },
{ id: 'achievement', name: 'Achievement drive', score: 39, low: 'Consensus, quality of life', high: 'Competition, success', example: 'The scale stresses harmony, though school competition is fierce.' },
{ id: 'uncertainty', name: 'Uncertainty avoidance', score: 85, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'Secure jobs and clear credentials are highly prized.' },
{ id: 'longTerm', name: 'Long-term orientation', score: 100, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Heavy investment in education for the long run.' },
{ id: 'indulgence', name: 'Indulgence', score: 29, low: 'Restrained', high: 'Enjoys life freely', example: 'Duty often comes before leisure.' },
{ id: 'trust', name: 'Trust in strangers', score: 33, low: 'Careful with strangers', high: 'Most people can be trusted', year: '2022', note: 'Share saying "most people can be trusted" (Integrated Values Surveys).', example: 'About a third say most people can be trusted.', source: { name: 'Our World in Data: self-reported trust attitudes', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' } },
],
traits: [
{ title: 'Jeong', text: 'A warm bond of affection and loyalty that grows over time.' },
{ title: 'Ppalli-ppalli', text: '“Quickly, quickly”: speed is expected in service and work.' },
{ title: 'Respect for age', text: 'Elders are greeted first and served first.' },
{ title: 'Study', text: 'Exams matter so much that flights pause during the university entrance test.' },
{ title: 'Sharing food', text: 'Dishes go in the middle and are eaten together.' },
{ title: 'Connected life', text: 'Fast internet and phones run through daily life.' },
],
},
};
