import type { Culture } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import tequenos from './dishes/tequenos.jpg';
import pabellon from './dishes/pabellon.jpg';
import quesillo from './dishes/quesillo.jpg';
import papelon from './drinks/papelon.jpg';
import chicha from './drinks/chicha.jpg';
import ron from './drinks/ron.jpg';

export const culture: Culture = {
customs: { title: 'Customs', stats: [
{ label: "Languages", value: "Spanish", note: "Spanish is official throughout. The constitution also makes Indigenous languages official for Indigenous peoples.", confidence: 'official', source: { name: "CIA World Factbook: Venezuela", url: "https://raw.githubusercontent.com/factbook/factbook.json/master/south-america/ve.json" }, },
{ label: "National day", value: "5 July", note: "Independence Day, marking the declaration of 1811.", confidence: 'official', source: { name: "CIA World Factbook: Venezuela", url: "https://raw.githubusercontent.com/factbook/factbook.json/master/south-america/ve.json" }, },
{ label: "UNESCO World Heritage sites", value: "3", year: "2026", note: "Coro, Canaima and the university campus of Caracas.", confidence: 'official', source: { name: "Wikipedia: List of World Heritage Sites in Venezuela", url: "https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Venezuela" }, },
] },
heritage,
dress,
gastronomy: {
about: 'Maize arepas at almost any hour, with Indigenous, Spanish and African roots and Caribbean, Andean and plains variations.',
ranking: { rank: 50, of: 100, score: 4.0, edition: '2026/27', hidden: true, source: { name: "TasteAtlas (rank and score not read; placeholder kept hidden)", url: "https://www.tasteatlas.com/best/cuisines" } },
dishes: [
{ course: "starter", name: "Tequeños", detail: "Sticks of white cheese wrapped in dough and fried, a fixture of parties.", image: tequenos, imageCredit: "Benoît Prieur, CC0" },
{ course: "main", name: "Pabellón criollo", detail: "Shredded beef, black beans, rice and fried plantain on one plate.", image: pabellon, imageCredit: "Wilfredo Rodríguez (Wilfredor), CC BY-SA 4.0" },
{ course: "dessert", name: "Quesillo", detail: "A caramel custard, richer than a plain flan.", image: quesillo, imageCredit: "Alfredo, CC BY-SA 3.0" },
],
drinks: [
{ name: "Papelón con limón", kind: "Soft drink", detail: "Raw cane sugar dissolved in water with lime, served cold.", image: papelon, imageCredit: "Muago, CC0" },
{ name: "Chicha", kind: "Soft drink", detail: "A thick, sweet, milky rice drink, often dusted with cinnamon.", image: chicha, imageCredit: "Crescendo, CC BY-SA 4.0" },
{ name: "Ron de Venezuela", kind: "Spirit", detail: "Aged cane rum with a protected designation of origin.", image: ron, imageCredit: "Der Kreole, CC BY-SA 4.0" },
],
},
music: [
{ name: "Joropo", detail: "Harp, cuatro and maracas from the plains, the national dance." },
{ name: "Gaita zuliana", detail: "Festive Christmas-season music from Zulia." },
{ name: "Venezuelan waltz", detail: "Lilting salon and guitar pieces." },
{ name: "Calipso de El Callao", detail: "Carnival calypso from a gold-mining town." },
{ name: "Drum music", detail: "Afro-Venezuelan drumming of the coast, strong at the feast of Saint John." },
{ name: "Salsa", detail: "A favourite, with stars such as Oscar D’León." },
{ name: "Classical", detail: "El Sistema trains children in orchestras and produced conductor Gustavo Dudamel." },
],
history: [
{ year: "1498", event: "Columbus reaches the mainland coast on his third voyage." },
{ year: "1811", event: "Venezuela declares independence from Spain." },
{ year: "1821", event: "Simón Bolívar’s victory at Carabobo largely secures it." },
{ year: "1830", event: "Venezuela leaves Gran Colombia and becomes a separate republic." },
{ year: "1922", event: "A great gusher near Lake Maracaibo opens the oil age." },
{ year: "1958", event: "The dictatorship of Marcos Pérez Jiménez falls and elected government follows." },
{ year: "1999", event: "Under Hugo Chávez a new constitution is adopted." },
{ year: "2026", event: "United States forces capture Nicolás Maduro; Delcy Rodríguez takes over as acting president." },
],
// Temperament scores, checked 28 Dec 2026. All six confirmed (Cyborlink).
behaviour: {
source: { name: 'Cyborlink, Hofstede scores', url: 'https://cyborlink.com/besite/venezuela.htm' },
dimensions: [
{ id: "powerDistance", name: "Power distance", score: 81, low: "Flat, equal", high: "Hierarchical", example: "Leaders are expected to take charge, and rank matters." },
{ id: "individualism", name: "Individualism", score: 12, low: "Group & family first", high: "Self first", example: "Loyalty to family and friends comes before the individual." },
{ id: "achievement", name: "Achievement drive", score: 73, low: "Consensus, quality of life", high: "Competition, success", example: "Winning and status are openly prized." },
{ id: "uncertainty", name: "Uncertainty avoidance", score: 76, low: "Relaxed with risk", high: "Needs rules & security", example: "People look for security, though rules bend in practice." },
{ id: "longTerm", name: "Long-term orientation", score: 16, low: "Tradition, quick results", high: "Pragmatic, saves", example: "The present and quick results tend to come first." },
{ id: "indulgence", name: "Indulgence", score: 100, low: "Restrained", high: "Enjoys life freely", example: "Music, humour and celebration are a large part of life." },
{ id: 'trust', name: 'Trust in strangers', score: 14, low: 'Careful with strangers', high: 'Most people can be trusted', year: '2022', note: 'Share saying "most people can be trusted" (Integrated Values Surveys).', example: 'Only about one in seven say most people can be trusted.', source: { name: "Our World in Data: self-reported trust attitudes", url: "https://ourworldindata.org/grapher/self-reported-trust-attitudes" } },
],
traits: [
{ title: "Familiarity", text: "People move quickly to first names, jokes and nicknames." },
{ title: "Family", text: "Relatives stay close, now often across borders." },
{ title: "Baseball", text: "The great national sport, with many players in the US major leagues." },
{ title: "Pageants", text: "Beauty contests are followed with passion, and Venezuela has many world titles." },
{ title: "Christmas", text: "Hallacas are made by the whole household, to the sound of gaitas." },
{ title: "Resourcefulness", text: "Years of shortages made improvising a daily skill." },
],
},
};
