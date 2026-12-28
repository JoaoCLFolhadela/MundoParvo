import type { Culture } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import tostones from './dishes/tostones.jpg';
import ropavieja from './dishes/ropavieja.jpg';
import flan from './dishes/flan.jpg';
import mojito from './drinks/mojito.jpg';
import daiquiri from './drinks/daiquiri.jpg';
import cafecito from './drinks/cafecito.jpg';

export const culture: Culture = { customs: { title: "Customs", stats: [
{ label: "Languages", value: "Spanish", note: "The only official language. Haitian Creole is spoken by some families in the east.", confidence: "official", source: { name: "CIA World Factbook: Cuba", url: "https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/cu.json" } },
{ label: "National day", value: "1 January", note: "Triumph of the Revolution, when Batista fled in 1959.", confidence: "official", source: { name: "CIA World Factbook: Cuba", url: "https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/cu.json" } },
{ label: "UNESCO World Heritage sites", value: "9", year: "2026", note: "Seven cultural and two natural.", confidence: "official", source: { name: "Wikipedia: List of World Heritage Sites in Cuba", url: "https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Cuba" } },
] }, heritage: heritage, dress: dress, gastronomy: { about: "Spanish, African and Caribbean cooking built on rice, beans, pork and root vegetables, shaped by decades of rationing.", ranking: { rank: 50, of: 100, score: 4.0, edition: "2026/27", hidden: true, source: { name: "TasteAtlas (rank and score not read; placeholder kept hidden)", url: "https://www.tasteatlas.com/best/cuisines" } }, dishes: [
{ course: "starter", name: "Tostones", detail: "Slices of green plantain fried, flattened and fried again.", image: tostones, imageCredit: "AMartiniouk, CC BY-SA 3.0" },
{ course: "main", name: "Ropa vieja", detail: "Shredded beef stewed with tomato, peppers and onion, served with rice and beans.", image: ropavieja, imageCredit: "TGrey89, CC0" },
{ course: "dessert", name: "Flan", detail: "A firm baked custard under dark caramel.", image: flan, imageCredit: "Popo le Chien, CC BY-SA 3.0" },
], drinks: [
{ name: "Mojito", kind: "Cocktail", detail: "White rum with mint, lime, sugar and soda.", image: mojito, imageCredit: "Ralf Roletschek, CC BY-SA 3.0" },
{ name: "Daiquiri", kind: "Cocktail", detail: "Rum, lime juice and sugar shaken with ice, named after a village near Santiago.", image: daiquiri, imageCredit: "Will Shenton, CC BY-SA 3.0" },
{ name: "Cafecito", kind: "Hot drink", detail: "A tiny, strong, very sweet coffee, shared with visitors.", image: cafecito, imageCredit: "Colinkb7, CC BY-SA 3.0" },
] }, music: [
{ name: "Son", detail: "The blend of Spanish guitar and African rhythm at the root of salsa." },
{ name: "Rumba", detail: "Drums, song and dance born in Havana and Matanzas." },
{ name: "Danzón", detail: "A stately ballroom dance, counted as the national dance." },
{ name: "Bolero", detail: "Slow love songs that began in Santiago." },
{ name: "Mambo and cha-cha-chá", detail: "Dance crazes that swept the world in the 1950s." },
{ name: "Nueva trova", detail: "Poetic songs of Silvio Rodríguez and Pablo Milanés." },
{ name: "Timba", detail: "Fast, dense Cuban dance music of the 1990s." },
], history: [
{ year: "1492", event: "Columbus lands, and Spain soon colonises the island." },
{ year: "1868", event: "The Ten Years War for independence from Spain begins." },
{ year: "1902", event: "Cuba becomes a republic after Spanish and then United States rule." },
{ year: "1959", event: "Fidel Castro’s revolution drives out Fulgencio Batista." },
{ year: "1962", event: "The Missile Crisis brings the world close to nuclear war." },
{ year: "1991", event: "The Soviet collapse starts years of severe hardship, the Special Period." },
{ year: "2019", event: "A new constitution keeps one-party rule and allows private property." },
{ year: "2026", event: "Oil supplies are cut off under United States pressure, and blackouts spread." },
// Temperament scores, checked 28 Dec 2026. Estimates: the Dominican Republic’s figures stand in.
], behaviour: { source: { name: "The Culture Factor (Hofstede), country comparison", url: "https://www.theculturefactor.com/country-comparison-tool" }, dimensions: [
{ id: "powerDistance", name: "Power distance", score: 65, low: "Flat, equal", high: "Hierarchical", note: "Not measured for Cuba; this is the score of the neighbouring Dominican Republic.", example: "Big decisions tend to come from the top." },
{ id: "individualism", name: "Individualism", score: 30, low: "Group & family first", high: "Self first", note: "Not measured for Cuba; this is the score of the neighbouring Dominican Republic.", example: "Family and neighbours swap goods and favours." },
{ id: "achievement", name: "Achievement drive", score: 65, low: "Consensus, quality of life", high: "Competition, success", note: "Not measured for Cuba; this is the score of the neighbouring Dominican Republic.", example: "Pride in success at sport, medicine and the arts." },
{ id: "uncertainty", name: "Uncertainty avoidance", score: 45, low: "Relaxed with risk", high: "Needs rules & security", note: "Not measured for Cuba; this is the score of the neighbouring Dominican Republic.", example: "People improvise to get round shortages." },
{ id: "longTerm", name: "Long-term orientation", score: 13, low: "Tradition, quick results", high: "Pragmatic, saves", note: "Not measured for Cuba; this is the score of the neighbouring Dominican Republic.", example: "Daily needs come before distant plans." },
{ id: "indulgence", name: "Indulgence", score: 54, low: "Restrained", high: "Enjoys life freely", note: "Not measured for Cuba; this is the score of the neighbouring Dominican Republic.", example: "Music and company are enjoyed even in hard times." },
{ id: "trust", name: "Trust in strangers", score: 25, low: "Careful with strangers", high: "Most people can be trusted", note: "No survey covers Cuba; this is the neighbouring Dominican Republic’s share who say most people can be trusted (25.2%, Integrated Values Surveys).", example: "Trust rests on family, friends and the block.", year: "1998", source: { name: "Our World in Data, Trust in others (Dominican Republic)", url: "https://ourworldindata.org/grapher/self-reported-trust-attitudes" } },
], traits: [
{ title: "Resolver", text: "The knack of finding a way to get what is needed." },
{ title: "Warmth", text: "Greetings are close and talk is lively." },
{ title: "Baseball", text: "The national game, played in every street." },
{ title: "Music everywhere", text: "Bands and speakers fill porches and squares." },
{ title: "The queue", text: "Asking who is last is a daily ritual." },
{ title: "Family ties", text: "Several generations often share a home, with relatives abroad helping." },
] } };
