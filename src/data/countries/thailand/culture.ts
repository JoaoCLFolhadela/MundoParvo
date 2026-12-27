import type { Culture } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import somtam from './dishes/somtam.jpg';
import greencurry from './dishes/greencurry.jpg';
import mangorice from './dishes/mangorice.jpg';
import chayen from './drinks/chayen.jpg';
import krachiap from './drinks/krachiap.jpg';
import sato from './drinks/sato.jpg';


export const culture: Culture = {
customs: { title: 'Customs', stats: [
{ label: 'Languages', value: 'Thai', note: 'The official language. Isan, northern and southern speech, Malay and hill languages are also spoken.', confidence: 'official', source: { name: 'CIA World Factbook: Thailand', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/th.json' } },
{ label: 'National day', value: '5 December', note: 'The birthday of the late King Bhumibol, also kept as Father’s Day. The present King’s birthday, 28 July, is a holiday too.', confidence: 'official', source: { name: 'Wikipedia: Public holidays in Thailand', url: 'https://en.wikipedia.org/wiki/Public_holidays_in_Thailand' } },
{ label: 'UNESCO World Heritage sites', value: '9', year: '2026', note: 'The newest, Wat Phra Mahathat in Nakhon Si Thammarat, was listed in 2026.', confidence: 'official', source: { name: 'Wikipedia: List of World Heritage Sites in Thailand', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Thailand' } },
] },
heritage,
dress,
gastronomy: {
about: 'A balance of hot, sour, salty and sweet, built on rice, fresh herbs, chilli and fish sauce, with strong regional styles.',
ranking: { rank: 50, of: 100, score: 4.0, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ course: 'starter', name: 'Som tam', detail: 'Shredded green papaya pounded with chilli, lime, fish sauce and peanuts.', image: somtam, imageCredit: 'Takeaway, CC BY-SA 3.0' },
{ course: 'main', name: 'Green curry', detail: 'Chicken or fish simmered in coconut milk with green chilli paste and Thai basil.', image: greencurry, imageCredit: 'Takeaway, CC BY-SA 3.0' },
{ course: 'dessert', name: 'Mango sticky rice', detail: 'Ripe mango beside sticky rice soaked in sweet coconut milk.', image: mangorice, imageCredit: 'Dennis Wong from Hong Kong, Hong Kong, CC BY 2.0' },
],
drinks: [
{ name: 'Thai iced tea', kind: 'Cold tea', detail: 'Strong black tea with condensed milk over ice, bright orange.', image: chayen, imageCredit: 'Takeaway, CC BY-SA 3.0' },
{ name: 'Nam krachiap', kind: 'Herbal drink', detail: 'A deep red, tart drink brewed from roselle flowers.', image: krachiap, imageCredit: 'Mbopar at English Wikipedia, Public domain' },
{ name: 'Sato', kind: 'Rice wine', detail: 'A cloudy country wine brewed from sticky rice, above all in the northeast.', image: sato, imageCredit: 'Napareetc, CC BY-SA 4.0' },
],
},
music: [
{ name: 'Piphat', detail: 'Classical ensemble of xylophones, gongs and a reed pipe.' },
{ name: 'Luk thung', detail: 'Country songs about rural life and longing.' },
{ name: 'Mor lam', detail: 'Fast northeastern singing with the khaen mouth organ.' },
{ name: 'Luk krung', detail: 'Smooth city ballads of the mid 20th century.' },
{ name: 'Songs for life', detail: 'Folk rock with social themes, led by the band Carabao.' },
{ name: 'T-pop', detail: 'Today’s Thai pop, with a growing following abroad.' },
],
history: [
{ year: '1238', event: 'The kingdom of Sukhothai is founded, by tradition.' },
{ year: '1350', event: 'Ayutthaya is founded and grows into a great trading kingdom.' },
{ year: '1767', event: 'A Burmese army destroys Ayutthaya.' },
{ year: '1782', event: 'Rama I founds the Chakri dynasty and makes Bangkok the capital.' },
{ year: '1932', event: 'A peaceful revolt ends absolute monarchy.' },
{ year: '1997', event: 'The Asian financial crisis begins with the fall of the baht.' },
{ year: '2014', event: 'The army takes power in a coup and rules until 2019.' },
{ year: '2025', event: 'Same-sex marriage becomes legal.' },
],
behaviour: {
source: { name: 'Geert Hofstede, dimension data matrix (6 dimensions)', url: 'https://geerthofstede.com/research-and-vsm/dimension-data-matrix/' },
dimensions: [
{ id: 'powerDistance', name: 'Power distance', score: 64, low: 'Flat, equal', high: 'Hierarchical', example: 'Age and rank shape how people greet and address each other.' },
{ id: 'individualism', name: 'Individualism', score: 20, low: 'Group & family first', high: 'Self first', example: 'Loyalty to family and one’s circle counts for much.' },
{ id: 'achievement', name: 'Achievement drive', score: 34, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Harmony and enjoying work are valued over showing off.' },
{ id: 'uncertainty', name: 'Uncertainty avoidance', score: 64, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'Customs and clear roles are kept to avoid surprises.' },
{ id: 'longTerm', name: 'Long-term orientation', score: 32, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Respect for tradition is strong.' },
{ id: 'indulgence', name: 'Indulgence', score: 45, low: 'Restrained', high: 'Enjoys life freely', example: 'Fun matters, within what is polite.' },
{ id: 'trust', name: 'Trust in strangers', score: 29, low: 'Careful with strangers', high: 'Most people can be trusted', example: 'Fewer than one in three say most people can be trusted.', year: '2022', note: 'Share saying "most people can be trusted" (Integrated Values Surveys).', source: { name: 'Our World in Data: self-reported trust attitudes', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' } },
],
traits: [
{ title: 'The wai', text: 'A greeting with palms pressed together and a slight bow.' },
{ title: 'Sanuk', text: 'Life and work should have some fun in them.' },
{ title: 'Keeping cool', text: 'Staying calm and avoiding open anger is admired.' },
{ title: 'Respect for elders', text: 'People often call each other older or younger sibling.' },
{ title: 'Buddhist merit', text: 'Giving food to monks at dawn is a daily sight.' },
{ title: 'Feet and head', text: 'The head is treated with respect and feet are not pointed at people or images.' },
],
},
};
