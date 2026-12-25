import type { Culture } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import samosa from './dishes/samosa.jpg';
import biryani from './dishes/biryani.jpg';
import gulabjamun from './dishes/gulabjamun.jpg';
import chai from './drinks/chai.jpg';
import lassi from './drinks/lassi.jpg';
import feni from './drinks/feni.jpg';

export const culture: Culture = {
customs: { title: 'Customs', stats: [
{ label: "Languages", value: "Hindi, English", note: "The official languages of the central government. The constitution lists 22 languages; Hindi is the mother tongue of about 44%.", confidence: "official", source: {"name": "CIA World Factbook: India", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/south-asia/in.json"} },
{ label: "National day", value: "26 January", note: "Republic Day, marking the constitution of 1950. Independence Day is 15 August.", confidence: "official", source: {"name": "CIA World Factbook: India", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/south-asia/in.json"} },
{ label: "UNESCO World Heritage sites", value: "45", year: "2026", note: "The newest, Sarnath, was listed in 2026.", confidence: "official", source: {"name": "Wikipedia: List of World Heritage Sites in India", "url": "https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_India"} },
] },
heritage,
dress,
gastronomy: {
about: 'Many regional cuisines built on rice, wheat, pulses and a deep use of spices, with a strong vegetarian tradition.',
ranking: { rank: 12, of: 100, score: 4.0, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ course: 'starter', name: "Samosa", detail: "A crisp fried pastry filled with spiced potato and peas.", image: samosa, imageCredit: 'Moheen Reeyad, CC BY-SA 4.0' },
{ course: 'main', name: "Biryani", detail: "Rice layered with spiced meat or vegetables and cooked slowly; Hyderabad’s is famous.", image: biryani, imageCredit: 'Mahi Tatavarty, CC BY-SA 4.0' },
{ course: 'dessert', name: "Gulab jamun", detail: "Soft fried milk dumplings soaked in rose-scented syrup.", image: gulabjamun, imageCredit: 'Sapra5379, CC BY-SA 4.0' },
],
drinks: [
{ name: "Masala chai", kind: "Hot drink", detail: "Black tea boiled with milk, sugar and spices.", image: chai, imageCredit: 'Dadhichbittu007, CC BY-SA 4.0' },
{ name: "Lassi", kind: "Soft drink", detail: "A cool yoghurt drink, sweet or salted.", image: lassi, imageCredit: 'Raksanand, CC BY-SA 4.0' },
{ name: "Feni", kind: "Spirit", detail: "A strong Goan spirit from cashew fruit or coconut palm sap.", image: feni, imageCredit: 'Horsten at English Wikipedia, Public domain' },
],
},
music: [
{ name: "Hindustani classical", detail: "The raga tradition of the north, with sitar and tabla." },
{ name: "Carnatic", detail: "The classical music of the south, rich in song." },
{ name: "Film music", detail: "Songs from Hindi, Tamil and other films dominate popular listening." },
{ name: "Qawwali", detail: "Sufi devotional singing with driving handclaps." },
{ name: "Bhajan", detail: "Hindu devotional songs." },
{ name: "Bhangra", detail: "Lively Punjabi dance music with the dhol drum." },
{ name: "Baul", detail: "Songs of the wandering mystics of Bengal." },
],
history: [
{ year: "c. 2600 BCE", event: "Cities of the Indus Valley civilisation flourish." },
{ year: "c. 1500–500 BCE", event: "The Vedas are composed." },
{ year: "c. 500 BCE", event: "The Buddha and Mahavira teach." },
{ year: "c. 260 BCE", event: "Emperor Ashoka turns to Buddhism after the Kalinga war." },
{ year: "4th–6th centuries", event: "The Gupta empire, a high age of learning and art." },
{ year: "1206", event: "The Delhi Sultanate is founded." },
{ year: "1526", event: "Babur wins at Panipat and founds the Mughal empire." },
{ year: "1757", event: "The East India Company wins at Plassey." },
{ year: "1857", event: "A great rebellion shakes British rule." },
{ year: "1858", event: "The British Crown takes direct control." },
{ year: "1930", event: "Gandhi leads the Salt March." },
{ year: "1947", event: "Independence, and a violent partition with Pakistan." },
{ year: "1950", event: "The constitution takes effect and India becomes a republic." },
{ year: "1971", event: "War with Pakistan leads to the birth of Bangladesh." },
{ year: "1975", event: "Indira Gandhi declares an Emergency, lasting until 1977." },
{ year: "1991", event: "Reforms open the economy." },
{ year: "2014", event: "Narendra Modi becomes prime minister." },
{ year: "2023", event: "A spacecraft lands near the Moon’s south pole." },
{ year: "2024", event: "The BJP loses its majority but Modi stays on." },
],
behaviour: {
source: { name: 'Geert Hofstede, dimension data matrix (6 dimensions)', url: 'https://geerthofstede.com/research-and-vsm/dimension-data-matrix/' },
dimensions: [
{ id: "powerDistance", name: "Power distance", score: 77, low: "Flat, equal", high: "Hierarchical", example: "Seniors and bosses are addressed with marked respect." },
{ id: "individualism", name: "Individualism", score: 48, low: "Group & family first", high: "Self first", example: "Family duty and personal ambition pull side by side." },
{ id: "achievement", name: "Achievement drive", score: 56, low: "Consensus, quality of life", high: "Competition, success", example: "Exams and careers are fiercely competitive." },
{ id: "uncertainty", name: "Uncertainty avoidance", score: 40, low: "Relaxed with risk", high: "Needs rules & security", example: "People improvise readily when plans change." },
{ id: "longTerm", name: "Long-term orientation", score: 51, low: "Tradition, quick results", high: "Pragmatic, saves", example: "Saving for children’s schooling and weddings is common, alongside deep tradition." },
{ id: "indulgence", name: "Indulgence", score: 26, low: "Restrained", high: "Enjoys life freely", example: "Social norms often hold back open self-indulgence." },
{ id: 'trust', name: 'Trust in strangers', score: 17, low: 'Careful with strangers', high: 'Most people can be trusted', year: '2022', note: 'Share saying "most people can be trusted" (Integrated Values Surveys).', example: 'Trust goes first to family and community.', source: { name: 'Our World in Data: self-reported trust attitudes', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' } },
],
traits: [
{ title: "Family", text: "Several generations often share a home, and marriages are widely arranged by families." },
{ title: "Hospitality", text: "Guests are welcomed warmly and pressed to eat." },
{ title: "Namaste", text: "A greeting with joined palms is used widely." },
{ title: "Festivals", text: "Diwali, Holi, Eid, Christmas and many regional feasts fill the year." },
{ title: "Cricket", text: "By far the most followed sport." },
{ title: "Faith", text: "Temples, mosques, gurdwaras and churches are part of daily life." },
],
},
};
