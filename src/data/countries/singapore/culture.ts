import type { Culture, Source } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import satay from './dishes/satay.jpg';
import chickenrice from './dishes/chickenrice.jpg';
import icekacang from './dishes/icekacang.jpg';
import kopi from './drinks/kopi.jpg';
import sling from './drinks/sling.jpg';
import bandung from './drinks/bandung.jpg';

const FB: Source = { name: 'CIA World Factbook: Singapore', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/sn.json' };

export const culture: Culture = {
customs: { title: 'Customs', stats: [
{ label: 'Languages', value: 'English, Mandarin, Malay, Tamil', note: 'All four are official. Malay is also the national language, and English is used for government and school.', confidence: 'official', source: FB },
{ label: 'National day', value: '9 August', note: 'Marks separation from Malaysia in 1965.', confidence: 'official', source: FB },
{ label: 'UNESCO World Heritage sites', value: '1', year: '2026', note: 'The Botanic Gardens, listed in 2015.', confidence: 'official', source: { name: 'National Heritage Board', url: 'https://www.nhb.gov.sg/what-we-do/our-work/sector-development/unesco/singapore-botanic-gardens' } },
] },
heritage,
dress,
gastronomy: {
about: 'Chinese, Malay, Indian and Peranakan cooking side by side, eaten above all at open-air hawker centres.',
ranking: { rank: 50, of: 100, score: 4.0, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ course: 'starter', name: "Satay", detail: "Small skewers of marinated meat grilled over charcoal, with peanut sauce.", image: satay, imageCredit: 'Jkr2255, CC BY-SA 4.0' },
{ course: 'main', name: "Hainanese chicken rice", detail: "Poached chicken over rice cooked in its stock, with chilli and ginger sauces.", image: chickenrice, imageCredit: 'No machine-readable author provided. Terence assumed (based , CC BY 2.5' },
{ course: 'dessert', name: "Ice kachang", detail: "A mound of shaved ice with bright syrups over red beans and jellies.", image: icekacang, imageCredit: 'Andrew Bogott, CC BY-SA 3.0' },
],
drinks: [
{ name: "Singapore Sling", kind: 'Cocktail', detail: "A pink gin cocktail created at the Raffles Hotel in the early 1900s.", image: sling, imageCredit: 'Paul2520, CC BY 4.0' },
{ name: "Kopi", kind: 'Hot drink', detail: "Strong coffee from beans roasted with butter, usually with condensed milk.", image: kopi, imageCredit: 'ReySussy, CC BY-SA 4.0' },
{ name: "Bandung", kind: 'Soft drink', detail: "Milk flavoured and coloured with rose syrup, served cold.", image: bandung, imageCredit: 'Kyle Lam, CC BY-SA 2.0' },
],
},
music: [
{ name: "Xinyao", detail: "Songs in Mandarin written and sung by students from the late 1970s." },
{ name: "Mandopop", detail: "Stars such as JJ Lin and Stefanie Sun are loved across the Chinese-speaking world." },
{ name: "Malay song", detail: "From old film songs by P. Ramlee to today’s pop." },
{ name: "Chinese opera", detail: "Street stages still play during the Hungry Ghost Festival." },
{ name: "Indian music", detail: "Tamil film songs and classical traditions fill festivals." },
{ name: "Orchestras", detail: "The Singapore Symphony and the Singapore Chinese Orchestra." },
],
history: [
{ year: '1299', event: "Legend and chronicle place the founding of the port of Singapura around this time." },
{ year: '1819', event: "Stamford Raffles sets up a British trading post." },
{ year: '1867', event: "Singapore becomes part of a Crown colony, the Straits Settlements." },
{ year: '1942', event: "Japan captures the island and occupies it until 1945." },
{ year: '1959', event: "Self-government begins with Lee Kuan Yew as prime minister." },
{ year: '1963', event: "Singapore joins the new federation of Malaysia." },
{ year: '1965', event: "Singapore leaves Malaysia and becomes independent." },
{ year: '2024', event: "Lawrence Wong becomes the fourth prime minister." },
],
// Temperament scores, checked 28 Dec 2026. All six confirmed (Cyborlink).
behaviour: {
source: { name: 'Cyborlink, Hofstede scores', url: 'https://cyborlink.com/besite/singapore.htm' },
dimensions: [
{ id: 'powerDistance', name: 'Power distance', score: 74, low: 'Flat, equal', high: 'Hierarchical', example: "Seniority and official authority are respected." },
{ id: 'individualism', name: 'Individualism', score: 20, low: 'Group & family first', high: 'Self first', example: "Family and group duties come before personal wishes." },
{ id: 'achievement', name: 'Achievement drive', score: 48, low: 'Consensus, quality of life', high: 'Competition, success', example: "Success matters, but open boasting is avoided." },
{ id: 'uncertainty', name: 'Uncertainty avoidance', score: 8, low: 'Relaxed with risk', high: 'Needs rules & security', example: "Among the lowest scores anywhere: change is taken in stride." },
{ id: 'longTerm', name: 'Long-term orientation', score: 72, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: "Saving and planning far ahead are normal." },
{ id: 'indulgence', name: 'Indulgence', score: 46, low: 'Restrained', high: 'Enjoys life freely', example: "Leisure is balanced against duty." },
{ id: 'trust', name: 'Trust in strangers', score: 34, low: 'Careful with strangers', high: 'Most people can be trusted', year: '2022', note: 'Share saying "most people can be trusted" (Integrated Values Surveys).', example: 'About one in three say most people can be trusted.', source: { name: 'Our World in Data: self-reported trust attitudes', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' } },
],
traits: [
{ title: "Hawker centres", text: "Cheap, good meals at shared tables bring everyone together." },
{ title: "Order and rules", text: "Fines and clear rules keep streets clean and orderly." },
{ title: "Kiasu", text: "A half-joking fear of losing out, seen in queues and study habits." },
{ title: "Singlish", text: "A playful everyday English mixed with Malay and Chinese words." },
{ title: "Many faiths", text: "Temples, mosques and churches stand close, and several faiths have public holidays." },
{ title: "Study and work", text: "Exams and careers carry great weight." },
],
},
};
