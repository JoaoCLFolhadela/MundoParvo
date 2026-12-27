import type { Culture, Source } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import ash from './dishes/ash.jpg';
import chelowkabab from './dishes/chelowkabab.jpg';
import sholezard from './dishes/sholezard.jpg';
import chai from './drinks/chai.jpg';
import doogh from './drinks/doogh.jpg';
import sekanjabin from './drinks/sekanjabin.jpg';

const FB: Source = { name: 'CIA World Factbook: Iran', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/ir.json' };

export const culture: Culture = {
customs: { title: 'Customs', stats: [
{ label: 'Languages', value: 'Persian', note: 'The only official language. Azerbaijani, Kurdish, Gilaki, Mazandarani, Luri, Balochi and Arabic are also widely spoken.', confidence: 'official', source: FB },
{ label: 'National day', value: '1 April', note: 'Islamic Republic Day, marking the 1979 vote for the new state.', confidence: 'official', source: FB },
{ label: 'UNESCO World Heritage sites', value: '30', year: '2026', note: 'The newest, Alamut Castle and its fortresses, was listed in 2026.', confidence: 'official', source: { name: 'Wikipedia: List of World Heritage Sites in Iran', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Iran' } },
] },
heritage,
dress,
gastronomy: {
about: 'Fragrant rice, grilled meat and slow stews with herbs, saffron, dried limes and sour fruit, eaten with flatbread and yoghurt.',
ranking: { rank: 50, of: 100, score: 4.0, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ course: 'starter', name: 'Ash reshteh', detail: 'A thick soup of herbs, beans and noodles topped with whey and fried mint.', image: ash, imageCredit: 'AilinParsa, CC BY-SA 3.0' },
{ course: 'main', name: 'Chelow kabab', detail: 'Saffron rice with grilled skewers of meat and tomato, counted as the national dish.', image: chelowkabab, imageCredit: 'Taylor and Kevin, CC BY 2.0' },
{ course: 'dessert', name: 'Sholeh zard', detail: 'Saffron rice pudding with rose water, patterned with cinnamon.', image: sholezard, imageCredit: 'Rye-96, CC BY-SA 4.0' },
],
drinks: [
{ name: 'Chai', kind: 'Hot drink', detail: 'Black tea in small glasses, often sipped with a sugar cube held in the mouth.', image: chai, imageCredit: 'CREDIT_chai' },
{ name: 'Doogh', kind: 'Soft drink', detail: 'A salty yoghurt drink with dried mint.', image: doogh, imageCredit: 'Schekinov Alexey Victorovich, CC BY-SA 4.0' },
{ name: 'Sekanjabin', kind: 'Soft drink', detail: 'A mint and vinegar syrup served cold, often with grated cucumber.', image: sekanjabin, imageCredit: 'Rye-96, CC BY-SA 4.0' },
],
},
music: [
{ name: 'Radif', detail: 'The classical repertoire passed from master to pupil.' },
{ name: 'Tasnif', detail: 'Composed songs setting Persian poetry.' },
{ name: 'Regional folk', detail: 'Kurdish, Azerbaijani, Lur and Gilaki songs and dances.' },
{ name: 'Bandari', detail: 'Lively dance music from the southern ports.' },
{ name: 'Ta’zieh', detail: 'Sung passion plays of Shia mourning.' },
{ name: 'Persian pop', detail: 'Made both at home and by exiles, above all in Los Angeles.' },
{ name: 'Rap', detail: 'A large underground scene that often runs into censorship.' },
],
history: [
{ year: 'c. 550 BC', event: 'Cyrus the Great founds the Achaemenid Persian Empire.' },
{ year: '224', event: 'The Sasanians begin four centuries of rule.' },
{ year: '651', event: 'The Arab conquest ends the Sasanian state, and Islam gradually spreads.' },
{ year: '1501', event: 'The Safavids take power and make Shia Islam the state faith.' },
{ year: '1906', event: 'A constitutional revolution creates the first parliament.' },
{ year: '1953', event: 'A coup backed by Britain and the US removes Prime Minister Mosaddegh.' },
{ year: '1979', event: 'Revolution overthrows the Shah and founds the Islamic Republic.' },
{ year: '2026', event: 'War with the US and Israel begins, and Supreme Leader Ali Khamenei is killed.' },
],
behaviour: {
source: { name: 'Geert Hofstede, dimension data matrix (6 dimensions)', url: 'https://geerthofstede.com/research-and-vsm/dimension-data-matrix/' },
dimensions: [
{ id: 'powerDistance', name: 'Power distance', score: 58, low: 'Flat, equal', high: 'Hierarchical', example: 'Age and position are treated with respect.' },
{ id: 'individualism', name: 'Individualism', score: 41, low: 'Group & family first', high: 'Self first', example: 'Family ties shape jobs, homes and marriages.' },
{ id: 'achievement', name: 'Achievement drive', score: 43, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Relationships weigh as much as winning.' },
{ id: 'uncertainty', name: 'Uncertainty avoidance', score: 59, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'Rules matter, though people improvise around them.' },
{ id: 'longTerm', name: 'Long-term orientation', score: 14, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Tradition and custom carry great weight.' },
{ id: 'indulgence', name: 'Indulgence', score: 40, low: 'Restrained', high: 'Enjoys life freely', example: 'Public life is restrained; private gatherings are freer.' },
{ id: 'trust', name: 'Trust in strangers', score: 15, low: 'Careful with strangers', high: 'Most people can be trusted', year: '2022', note: 'Share saying "most people can be trusted" (Integrated Values Surveys).', example: 'Few say most people can be trusted.', source: { name: 'Our World in Data: self-reported trust attitudes', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' } },
],
traits: [
{ title: 'Hospitality', text: 'Guests are pressed to eat more and stay longer.' },
{ title: 'Taarof', text: 'A polite dance of offering and refusing before anyone accepts.' },
{ title: 'Poetry', text: 'Lines from Hafez and Saadi slip into everyday talk.' },
{ title: 'Picnics', text: 'Families spread rugs in parks and by roadsides, above all after Nowruz.' },
{ title: 'Learning', text: 'Education is highly prized, and many graduates are women.' },
{ title: 'Two lives', text: 'What is said and worn at home often differs from public life.' },
],
},
};
