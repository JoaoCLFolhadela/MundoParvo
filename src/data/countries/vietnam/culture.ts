import type { Culture, Source } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import goicuon from './dishes/goicuon.jpg';
import pho from './dishes/pho.jpg';
import che from './dishes/che.jpg';
import caphe from './drinks/caphe.jpg';
import biahoi from './drinks/biahoi.jpg';
import ruoucan from './drinks/ruoucan.jpg';

const FB: Source = { name: 'CIA World Factbook: Vietnam', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/vm.json' };

export const culture: Culture = {
customs: { title: 'Customs', stats: [
{ label: 'Languages', value: 'Vietnamese', note: 'The official language. Many minority languages are spoken in the mountains, and English is the usual second language.', confidence: 'official', source: FB },
{ label: 'National day', value: '2 September', note: 'Independence Day, marking the declaration of 1945.', confidence: 'official', source: FB },
{ label: 'UNESCO World Heritage sites', value: '9', year: '2026', note: 'The newest, a group of Buddhist sites around Yên Tử, was listed in 2025.', confidence: 'official', source: { name: 'Wikipedia: List of World Heritage Sites in Vietnam', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Vietnam' } },
] },
heritage,
dress,
gastronomy: {
about: 'Rice, noodles, fresh herbs and fish sauce, balancing sour, salty, sweet and hot, with clear differences between north, centre and south.',
ranking: { rank: 50, of: 100, score: 4.0, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ course: 'starter', name: 'Gỏi cuốn', detail: 'Fresh rice paper rolls with prawns, pork, herbs and a dipping sauce.', image: goicuon, imageCredit: 'pelican from Tokyo, Japan, CC BY-SA 2.0' },
{ course: 'main', name: 'Phở', detail: 'Rice noodles in a long-simmered broth with beef or chicken and herbs.', image: pho, imageCredit: 'SerraKnightz, CC BY 4.0' },
{ course: 'dessert', name: 'Chè', detail: 'A sweet soup or pudding of beans, fruit, jellies and coconut milk.', image: che, imageCredit: 'Mạnh An, CC BY-SA 3.0' },
],
drinks: [
{ name: 'Cà phê sữa đá', kind: 'Coffee', detail: 'Strong dripped coffee with condensed milk over ice.', image: caphe, imageCredit: 'Mike Verdone, Public domain' },
{ name: 'Bia hơi', kind: 'Beer', detail: 'Light draught beer brewed daily and drunk on low stools at the kerb.', image: biahoi, imageCredit: 'Unknown author, CC BY-SA 2.0' },
{ name: 'Rượu cần', kind: 'Rice wine', detail: 'Fermented in a jar and shared through long straws in the highlands.', image: ruoucan, imageCredit: 'Binh Giang, Public domain' },
],
},
music: [
{ name: 'Quan họ', detail: 'Call-and-answer love songs from Bắc Ninh.' },
{ name: 'Ca trù', detail: 'Old chamber singing with lute and wooden clappers.' },
{ name: 'Nhã nhạc', detail: 'The court music of the emperors at Huế.' },
{ name: 'Đờn ca tài tử', detail: 'Intimate string music and song of the south.' },
{ name: 'Highland gongs', detail: 'Village gong ensembles of the Central Highlands.' },
{ name: 'V-pop', detail: 'Today’s pop, with a fast-growing following.' },
],
history: [
{ year: '938', event: 'Ngô Quyền defeats a Chinese fleet, ending about a thousand years of Chinese rule.' },
{ year: '1010', event: 'The Lý dynasty moves the capital to Thăng Long, today’s Hanoi.' },
{ year: '1428', event: 'Lê Lợi expels the Ming occupiers and founds the Lê dynasty.' },
{ year: '1858', event: 'France attacks Da Nang, the start of its conquest.' },
{ year: '1945', event: 'Ho Chi Minh declares independence.' },
{ year: '1954', event: 'Victory at Điện Biên Phủ; the country is split at the 17th parallel.' },
{ year: '1975', event: 'Saigon falls and the war with the United States-backed South ends.' },
{ year: '1986', event: 'Đổi Mới reforms open the economy.' },
],
behaviour: {
source: { name: 'Hofstede Insights country comparison (2022 export)', url: 'https://fsppm.fulbright.edu.vn/cache/03.2.E.-Hofstede-Insights,-Country-Comparison-2022-02-15-09355467.pdf' },
dimensions: [
{ id: 'powerDistance', name: 'Power distance', score: 70, low: 'Flat, equal', high: 'Hierarchical', example: 'Age and rank decide how people address each other.' },
{ id: 'individualism', name: 'Individualism', score: 20, low: 'Group & family first', high: 'Self first', example: 'Family duty shapes big choices.' },
{ id: 'achievement', name: 'Achievement drive', score: 40, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Keeping harmony matters more than showing off.' },
{ id: 'uncertainty', name: 'Uncertainty avoidance', score: 30, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'Plans change easily and people improvise.' },
{ id: 'longTerm', name: 'Long-term orientation', score: 57, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Saving and studying for the future are valued.' },
{ id: 'indulgence', name: 'Indulgence', score: 35, low: 'Restrained', high: 'Enjoys life freely', example: 'Duty and modesty often come before leisure.' },
{ id: 'trust', name: 'Trust in strangers', score: 28, low: 'Careful with strangers', high: 'Most people can be trusted', year: '2022', note: 'Share saying "most people can be trusted" (Integrated Values Surveys).', example: 'Most people are careful with those they do not know.', source: { name: 'Our World in Data: self-reported trust attitudes', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' } },
],
traits: [
{ title: 'Family and ancestors', text: 'Most homes keep an altar where ancestors are remembered.' },
{ title: 'Street life', text: 'Meals, coffee and business spill on to the pavement.' },
{ title: 'Motorbikes', text: 'Scooters carry whole families and fill the streets.' },
{ title: 'Study', text: 'Schooling and exam results are taken very seriously.' },
{ title: 'Resilience', text: 'Memories of long wars feed a strong sense of endurance.' },
{ title: 'Football fever', text: 'Big wins by the national team fill the streets with flags.' },
],
},
};
