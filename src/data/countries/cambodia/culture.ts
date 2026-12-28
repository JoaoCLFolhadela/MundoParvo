import type { Culture, Source } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import pleasachko from './dishes/pleasachko.jpg';
import amok from './dishes/amok.jpg';
import numansom from './dishes/numansom.jpg';
import sugarcane from './drinks/sugarcane.jpg';
import palm from './drinks/palm.jpg';
import icedCoffee from './drinks/iced-coffee.jpg';

const FB: Source = { name: 'CIA World Factbook: Cambodia', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/cb.json' };

export const culture: Culture = {
customs: { title: 'Customs', stats: [
{ label: "Languages", value: "Khmer", note: "The official language, spoken by nearly everyone. Cham, Vietnamese, Chinese and highland languages are also heard.", confidence: 'official', source: FB },
{ label: "National day", value: "9 November", note: "Independence Day, marking the end of French rule in 1953.", confidence: 'official', source: FB },
{ label: "UNESCO World Heritage sites", value: "5", year: "2026", note: "The newest, memorial sites of the Khmer Rouge years, was listed in 2025.", confidence: 'official', source: { name: 'Wikipedia: List of World Heritage Sites in Cambodia', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Cambodia' } },
] },
heritage,
dress,
gastronomy: {
about: 'Rice and freshwater fish at the centre, with lemongrass, galangal, palm sugar and fermented fish paste.',
ranking: { rank: 50, of: 100, score: 4.0, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ course: 'starter', name: 'Plea sach ko', detail: 'A sharp salad of beef cured in lime juice with herbs and peanuts.', image: pleasachko, imageCredit: '' },
{ course: 'main', name: 'Fish amok', detail: 'Fish in a soft coconut curry steamed in banana leaf.', image: amok, imageCredit: 'sharonang, CC0' },
{ course: 'dessert', name: 'Num ansom', detail: 'Sticky rice rolled around banana, wrapped in leaves and boiled, made for festivals.', image: numansom, imageCredit: 'វ៉ង់ វណ្ណលីដា, CC BY-SA 3.0' },
],
drinks: [
{ name: 'Palm juice', kind: 'Palm drink', detail: 'Sweet sap of the sugar palm, drunk fresh or left to ferment.', image: palm, imageCredit: 'Dhruvarahjs at ml.wikipedia, CC BY 3.0' },
{ name: 'Sugarcane juice', kind: 'Juice', detail: 'Pressed at street carts, often with a little citrus.', image: sugarcane, imageCredit: 'Mx. Granger, CC0' },
{ name: 'Iced coffee', kind: 'Coffee', image: icedCoffee, frame: 'drawn', imageCredit: '', detail: 'Strong dark coffee over ice with sweetened condensed milk.' },
],
},
music: [
{ name: 'Pinpeat', detail: 'The court and temple ensemble of xylophones, gongs and reed pipe.' },
{ name: 'Mohori', detail: 'A softer ensemble with strings and flute for entertainment.' },
{ name: 'Wedding music', detail: 'Its own songs mark each step of a Khmer wedding.' },
{ name: 'Chapei', detail: 'Improvised singing to a long-necked lute.' },
{ name: '1960s rock and pop', detail: 'Sinn Sisamouth and Ros Serey Sothea are still much loved.' },
{ name: 'Modern pop and rap', detail: 'A young scene reviving older sounds.' },
],
history: [
{ year: '1st–6th century', event: 'The trading kingdom of Funan flourishes around the Mekong delta.' },
{ year: '802', event: 'Jayavarman II is proclaimed universal ruler, the start of the Angkor period.' },
{ year: '12th century', event: 'Suryavarman II builds Angkor Wat.' },
{ year: '1431', event: 'Angkor is taken by Siamese forces, and power moves south.' },
{ year: '1863', event: 'Cambodia becomes a French protectorate.' },
{ year: '1953', event: 'Independence under Norodom Sihanouk.' },
{ year: '1975', event: 'The Khmer Rouge seize power; some two million people die before their fall in 1979.' },
{ year: '1993', event: 'UN-run elections are held and the monarchy is restored.' },
],
// No published Hofstede scores for Cambodia: all six, and trust, are estimates
behaviour: {
source: { name: 'Geert Hofstede, dimension data matrix (6 dimensions)', url: 'https://geerthofstede.com/research-and-vsm/dimension-data-matrix/' },
dimensions: [
{ id: 'powerDistance', name: "Power distance", score: 80, low: "Flat, equal", high: "Hierarchical", example: "Age and rank decide how people greet and address each other." },
{ id: 'individualism', name: "Individualism", score: 20, low: "Group & family first", high: "Self first", example: "Family duties shape choices about work and money." },
{ id: 'achievement', name: "Achievement drive", score: 40, low: "Consensus, quality of life", high: "Competition, success", example: "Keeping harmony often counts more than winning an argument." },
{ id: 'uncertainty', name: "Uncertainty avoidance", score: 50, low: "Relaxed with risk", high: "Needs rules & security", example: "Custom guides daily life, while many rules are applied flexibly." },
{ id: 'longTerm', name: "Long-term orientation", score: 40, low: "Tradition, quick results", high: "Pragmatic, saves", example: "Ancestor rites and tradition weigh strongly." },
{ id: 'indulgence', name: "Indulgence", score: 45, low: "Restrained", high: "Enjoys life freely", example: "Festivals are lively, though daily manners are reserved." },
{ id: 'trust', name: 'Trust in strangers', score: 10, low: 'Careful with strangers', high: 'Most people can be trusted', note: 'Share saying "most people can be trusted".', example: 'Trust rests mostly on family and people already known.', source: { name: 'Our World in Data: self-reported trust attitudes', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' } },
],
traits: [
{ title: 'Sampeah', text: 'Palms pressed together in greeting, held higher to show more respect.' },
{ title: 'Elders first', text: 'Age sets the forms of address and who is served first.' },
{ title: 'Pagoda life', text: 'The temple is a school, meeting place and festival ground.' },
{ title: 'Keeping face', text: 'Calm speech is valued, and open anger is frowned upon.' },
{ title: 'Heads and feet', text: 'The head is treated with respect, and feet are not pointed at people.' },
],
},
};
