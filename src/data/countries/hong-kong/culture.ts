import type { Culture, Source } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import hargow from './dishes/hargow.jpg';
import charsiu from './dishes/charsiu.jpg';
import eggtart from './dishes/eggtart.jpg';
import milktea from './drinks/milktea.jpg';
import yuenyeung from './drinks/yuenyeung.jpg';
import herbaltea from './drinks/herbaltea.jpg';

const FB: Source = { name: 'CIA World Factbook: Hong Kong', url: 'https://github.com/factbook/factbook.json' };

export const culture: Culture = {
customs: { title: 'Customs', stats: [
{ label: 'Languages', value: 'Chinese, English', note: 'Both are official. In daily life Chinese mostly means spoken Cantonese and traditional characters; Mandarin is also widely taught.', confidence: 'official', source: { name: 'Basic Law, Article 9', url: 'https://www.basiclaw.gov.hk/en/basiclaw/index.html' } },
{ label: 'National day', value: '1 October', note: 'China’s National Day. 1 July, marking the 1997 handover, is also a holiday.', confidence: 'official', source: FB },
{ label: 'UNESCO World Heritage sites', value: '0', year: '2026', note: 'China has many, but none is in Hong Kong.', confidence: 'official', source: { name: 'Wikipedia: List of World Heritage Sites in China', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_China' } },
] },
heritage,
dress,
gastronomy: {
about: 'Cantonese cooking with fresh seafood, roast meats and dim sum, joined by British and other foreign habits in busy tea restaurants.',
ranking: { rank: 50, of: 100, score: 4.0, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ course: 'starter', name: 'Har gow', detail: 'Steamed shrimp dumplings in a thin, clear wrapper, a test of a dim sum kitchen.', image: hargow, imageCredit: 'Maksym Kozlenko, CC BY-SA 4.0' },
{ course: 'main', name: 'Char siu', detail: 'Pork glazed sweet and roasted until the edges char, served over rice.', image: charsiu, imageCredit: 'Simon Shek, CC BY-SA 3.0' },
{ course: 'dessert', name: 'Egg tart', detail: 'Warm egg custard in a flaky or biscuit-like pastry case.', image: eggtart, imageCredit: 'LNAM Haoi, CC BY-SA 4.0' },
],
drinks: [
{ name: 'Milk tea', kind: 'Hot drink', detail: 'Strong black tea strained through cloth and smoothed with evaporated milk.', image: milktea, imageCredit: 'Nikoletic126, CC0' },
{ name: 'Yuenyeung', kind: 'Hot drink', detail: 'Coffee and milk tea mixed in one cup, also served iced.', image: yuenyeung, imageCredit: 'OhanaUnited Talk page, CC BY-SA 3.0' },
{ name: 'Herbal tea', kind: 'Hot drink', detail: 'Bitter “cooling” brews sold in shops to counter the heat.', image: herbaltea, imageCredit: 'Peachyeung316, CC BY-SA 4.0' },
],
},
music: [
{ name: 'Cantopop', detail: 'Pop sung in Cantonese, which swept Asia from the 1970s to the 1990s.' },
{ name: 'Cantonese opera', detail: 'Bright costumes and high singing, staged at temple festivals and theatres.' },
{ name: 'Naamyam', detail: 'Slow sung storytelling in Cantonese, once heard in teahouses.' },
{ name: 'Film songs', detail: 'Theme tunes from a prolific cinema and television industry.' },
{ name: 'Indie rock', detail: 'A lively band scene in small venues.' },
{ name: 'Classical', detail: 'The Hong Kong Philharmonic and the Chinese Orchestra are the main ensembles.' },
],
history: [
{ year: '1842', event: 'China cedes Hong Kong Island to Britain after the First Opium War; Kowloon follows in 1860.' },
{ year: '1898', event: 'Britain leases the New Territories for 99 years.' },
{ year: '1941', event: 'Japan invades and occupies the colony until 1945.' },
{ year: '1953', event: 'A vast squatter fire at Shek Kip Mei spurs a public housing programme.' },
{ year: '1984', event: 'Britain and China agree the terms of the return.' },
{ year: '1997', event: 'Sovereignty passes to China as a Special Administrative Region.' },
{ year: '2019', event: 'Months of mass protests begin over an extradition bill.' },
{ year: '2020', event: 'China enacts a national security law for Hong Kong.' },
],
behaviour: {
source: { name: 'Hofstede scores for Hong Kong, via Cyborlink', url: 'https://cyborlink.com/besite/hong_kong.htm' },
dimensions: [
{ id: 'powerDistance', name: 'Power distance', score: 68, low: 'Flat, equal', high: 'Hierarchical', example: 'Seniority and titles are respected at work.' },
{ id: 'individualism', name: 'Individualism', score: 25, low: 'Group & family first', high: 'Self first', example: 'Family duty weighs heavily in choices about money and care.' },
{ id: 'achievement', name: 'Achievement drive', score: 57, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Long hours and hard competition in school and work.' },
{ id: 'uncertainty', name: 'Uncertainty avoidance', score: 29, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'Quick to adapt and willing to take a business chance.' },
{ id: 'longTerm', name: 'Long-term orientation', score: 61, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Saving and investing in education are prized.' },
{ id: 'indulgence', name: 'Indulgence', score: 17, low: 'Restrained', high: 'Enjoys life freely', example: 'Self-control and duty often come before leisure.' },
{ id: 'trust', name: 'Trust in strangers', score: 36, low: 'Careful with strangers', high: 'Most people can be trusted', year: '2022', note: 'Share saying "most people can be trusted" (Integrated Values Surveys).', example: 'About a third say most people can be trusted.', source: { name: 'Our World in Data: self-reported trust attitudes', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' } },
],
traits: [
{ title: 'Speed', text: 'People walk, eat and do business fast.' },
{ title: 'Food as company', text: 'Friends and family gather over dim sum or a shared hotpot.' },
{ title: 'Festivals', text: 'Lunar New Year, the Mid-Autumn Festival and dragon boat races fill the calendar.' },
{ title: 'Feng shui', text: 'Luck and building layout are taken seriously, even by big firms.' },
{ title: 'East and West', text: 'Temples and churches, Cantonese and English sit side by side.' },
{ title: 'Outdoors', text: 'Weekend hikers fill the country parks close to the towers.' },
],
},
};
