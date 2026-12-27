import type { Culture, Source } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import taameya from './dishes/taameya.jpg';
import koshary from './dishes/koshary.jpg';
import ummali from './dishes/ummali.jpg';
import stella from './drinks/stella.jpg';
import karkade from './drinks/karkade.jpg';
import sahlab from './drinks/sahlab.jpg';

const FB: Source = { name: 'CIA World Factbook: Egypt', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/eg.json' };

export const culture: Culture = {
customs: { title: 'Customs', stats: [
{ label: 'Languages', value: 'Arabic', note: 'The official language; people speak Egyptian Arabic every day. English and French are widely understood by the educated, and Nubian and Siwi survive locally.', confidence: 'official', source: FB },
{ label: 'National day', value: '23 July', note: 'Revolution Day, marking the officers’ overthrow of the monarchy in 1952.', confidence: 'official', source: FB },
{ label: 'UNESCO World Heritage sites', value: '7', year: '2026', note: 'Six cultural and one natural.', confidence: 'official', source: heritage.source },
] },
heritage,
dress,
gastronomy: {
about: 'Built on beans, lentils, rice, wheat bread and Nile vegetables, much of it cheap, filling and meat-free.',
ranking: { rank: 50, of: 100, score: 4.0, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ course: 'starter', name: 'Taameya', detail: 'Crisp fritters of mashed fava beans and herbs, the Egyptian cousin of falafel.', image: taameya, imageCredit: 'Leslie Seaton from Seattle, WA, USA, CC BY 2.0' },
{ course: 'main', name: 'Koshary', detail: 'Rice, lentils and pasta with tomato sauce, chickpeas and fried onions.', image: koshary, imageCredit: 'Dina Said, CC BY-SA 4.0' },
{ course: 'dessert', name: 'Umm Ali', detail: 'A warm pudding of pastry, milk, nuts and raisins, browned in the oven.', image: ummali, imageCredit: 'Miansari66, CC0' },
],
drinks: [
{ name: 'Stella', kind: 'Beer', detail: 'The best-known local lager, brewed since the 1890s.', image: stella, imageCredit: 'Wusel007, CC BY-SA 3.0' },
{ name: 'Karkade', kind: 'Soft drink', detail: 'Deep red hibiscus tea, served cold or hot.', image: karkade, imageCredit: 'Meutia Chaerani / Indradi Soemardjan http://www.indrani.net, CC BY 2.5' },
{ name: 'Sahlab', kind: 'Hot drink', detail: 'A thick, sweet milk drink topped with nuts and cinnamon for winter.', image: sahlab, imageCredit: 'DesignbyNur, CC BY-SA 3.0' },
],
},
music: [
{ name: 'Classical Arab song', detail: 'Long, rich songs made famous by Umm Kulthum and Abdel Halim Hafez.' },
{ name: 'Shaabi', detail: 'Lively street pop of Cairo’s working neighbourhoods.' },
{ name: 'Mahraganat', detail: 'Loud electronic party music born in the 2000s.' },
{ name: 'Nubian music', detail: 'Warm rhythms of the south, carried abroad by Hamza El Din and Ali Hassan Kuban.' },
{ name: 'Sufi chant', detail: 'Devotional singing at saints’ festivals.' },
{ name: 'Al-Jeel', detail: 'Bright modern pop, with Amr Diab its biggest star.' },
],
history: [
{ year: 'c. 3100 BC', event: 'Upper and Lower Egypt are united under one king.' },
{ year: 'c. 2560 BC', event: 'The Great Pyramid rises at Giza.' },
{ year: '30 BC', event: 'Cleopatra dies and Rome takes over the country.' },
{ year: '641', event: 'Arab armies complete the conquest, bringing Islam and later Arabic.' },
{ year: '1517', event: 'The Ottomans defeat the Mamluk sultans and rule Egypt.' },
{ year: '1869', event: 'The Suez Canal opens; Britain occupies the country in 1882.' },
{ year: '1952', event: 'Army officers overthrow the king; Nasser soon leads the new republic.' },
{ year: '2011', event: 'Mass protests end Hosni Mubarak’s thirty years in power.' },
],
behaviour: {
source: { name: 'Hofstede scores for Egypt (Hofstede Insights), via Cyborlink', url: 'https://www.cyborlink.com/besite/egypt.htm' },
dimensions: [
{ id: 'powerDistance', name: 'Power distance', score: 70, low: 'Flat, equal', high: 'Hierarchical', example: 'Bosses and elders are addressed with titles and rarely contradicted.' },
{ id: 'individualism', name: 'Individualism', score: 25, low: 'Group & family first', high: 'Self first', example: 'Family shapes choices of work, marriage and where to live.' },
{ id: 'achievement', name: 'Achievement drive', score: 45, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Success matters, but so do ties and good manners.' },
{ id: 'uncertainty', name: 'Uncertainty avoidance', score: 80, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'Custom, religion and paperwork give a sense of safety.' },
{ id: 'longTerm', name: 'Long-term orientation', score: 7, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Tradition is a strong guide.' },
{ id: 'indulgence', name: 'Indulgence', score: 4, low: 'Restrained', high: 'Enjoys life freely', example: 'Duty and modest behaviour are expected in public.' },
{ id: 'trust', name: 'Trust in strangers', score: 7, low: 'Careful with strangers', high: 'Most people can be trusted', year: '2022', note: 'Share saying "most people can be trusted" (Integrated Values Surveys).', example: 'Few say most people can be trusted, so introductions count.', source: { name: 'Our World in Data: self-reported trust attitudes', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' } },
],
traits: [
{ title: 'Humour', text: 'Quick jokes and wordplay get people through hard days.' },
{ title: 'Hospitality', text: 'Guests are pressed to eat more, and then more again.' },
{ title: 'Faith', text: 'Religion runs through greetings, feasts and daily speech.' },
{ title: 'Ramadan nights', text: 'Lanterns, shared tables and streets busy until dawn.' },
{ title: 'Football', text: 'The clubs Al Ahly and Zamalek divide the country.' },
{ title: 'Café life', text: 'Tea, shisha, backgammon and talk late into the night.' },
],
},
};
