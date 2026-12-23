import type { Culture } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import empanada from './dishes/empanada.jpg';
import asado from './dishes/asado.jpg';
import dulcedeleche from './dishes/dulcedeleche.jpg';
import mate from './drinks/mate.jpg';
import malbec from './drinks/malbec.jpg';
import fernet from './drinks/fernet.jpg';
import submarino from './drinks/submarino.jpg';

export const culture: Culture = { customs: { title: "Customs", stats: [
{ label: "Languages", value: "Spanish", note: "Spoken by nearly everyone, with a distinctive use of \"vos\". Guaraní, Quechua and Mapudungun are among the Indigenous languages.", confidence: "official", source: { name: "CIA World Factbook: Argentina", url: "https://raw.githubusercontent.com/factbook/factbook.json/master/south-america/ar.json" } },
{ label: "National day", value: "25 May", note: "May Revolution of 1810. Independence Day is 9 July.", confidence: "official", source: { name: "CIA World Factbook: Argentina", url: "https://raw.githubusercontent.com/factbook/factbook.json/master/south-america/ar.json" } },
{ label: "UNESCO World Heritage sites", value: "12", year: "2026", note: "Several are shared with other countries.", confidence: "official", source: { name: "Wikipedia: List of World Heritage Sites in Argentina", url: "https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Argentina" } },
] }, heritage, dress, gastronomy: { about: "Beef from the grill, Italian pasta and pizza, Spanish stews and sweet dulce de leche, washed down with wine and mate.", ranking: { rank: 50, of: 100, score: 4.0, edition: "2026/27", hidden: true, source: { name: "TasteAtlas (rank and score not read; placeholder kept hidden)", url: "https://www.tasteatlas.com/best/cuisines" } }, dishes: [
{ course: "starter", name: "Empanadas", detail: "Folded pastries filled with beef, chicken or cheese, different in each province.", image: empanada, imageCredit: 'Carlosdisogra, CC BY-SA 3.0' },
{ course: "main", name: "Asado", detail: "Beef and sausages grilled slowly over wood embers, a weekend ritual.", image: asado, imageCredit: 'Wikimedia Commons, Attribution' },
{ course: "dessert", name: "Dulce de leche", detail: "Milk and sugar cooked down to a thick caramel, spread on almost anything.", image: dulcedeleche, imageCredit: 'audinou from Paris, France, CC BY 2.0' },
], drinks: [
{ name: "Mate", kind: "Hot drink", detail: "Bitter infusion of yerba leaves, sipped through a metal straw and shared.", image: mate, imageCredit: 'No machine-readable author provided. Jorgealfonso assumed (b, CC BY-SA 2.5' },
{ name: "Malbec", kind: "Wine", detail: "Deep red wine, the pride of Mendoza.", image: malbec, imageCredit: 'Ian L, CC BY 2.0' },
{ name: "Fernet and cola", kind: "Cocktail", detail: "A bitter herbal spirit topped with cola, a Córdoba favourite.", image: fernet, imageCredit: 'Will Shenton, CC BY-SA 3.0' },
{ name: "Submarino", kind: "Hot drink", detail: "A bar of chocolate melted into a glass of hot milk.", image: submarino, imageCredit: 'Beatrice Murch from Buenos Aires, Argentina, CC BY-SA 2.0' },
] }, music: [
{ name: "Tango", detail: "Born around the Río de la Plata, made famous by Carlos Gardel." },
{ name: "Folklore", detail: "Zambas and chacareras of the interior, with guitar and drum." },
{ name: "Chamamé", detail: "Accordion music of the north-east." },
{ name: "Cuarteto", detail: "Fast dance music from Córdoba." },
{ name: "Rock nacional", detail: "Spanish-language rock of Charly García, Spinetta and Soda Stereo." },
{ name: "Cumbia villera", detail: "Cumbia from the poor districts of Buenos Aires." },
{ name: "Classical", detail: "Alberto Ginastera and the Teatro Colón opera house." },
], history: [
{ year: "Before 1500", event: "Indigenous peoples live across the land; the Incas rule the north-west." },
{ year: "1516", event: "Juan Díaz de Solís reaches the Río de la Plata." },
{ year: "1580", event: "Juan de Garay founds Buenos Aires for good." },
{ year: "1776", event: "Spain creates the Viceroyalty of the Río de la Plata." },
{ year: "1810", event: "The May Revolution removes the viceroy." },
{ year: "1816", event: "Independence is declared at Tucumán." },
{ year: "1853", event: "A federal constitution is adopted." },
{ year: "1880s", event: "Mass immigration from Europe begins to transform the country." },
{ year: "1912", event: "The Sáenz Peña Law brings secret, compulsory voting for men." },
{ year: "1946", event: "Juan Perón becomes president." },
{ year: "1947", event: "Women win the right to vote." },
{ year: "1976", event: "A military dictatorship begins; thousands of people disappear." },
{ year: "1982", event: "War with Britain over the Falkland Islands ends in defeat." },
{ year: "1983", event: "Democracy returns." },
{ year: "2001", event: "A severe economic crisis leads to default and unrest." },
{ year: "2022", event: "Argentina wins its third football World Cup." },
{ year: "2023", event: "Javier Milei is elected president." },
], behaviour: { source: { name: "Geert Hofstede, dimension data matrix (6 dimensions)", url: "https://geerthofstede.com/research-and-vsm/dimension-data-matrix/" }, dimensions: [
{ id: "powerDistance", name: "Power distance", score: 49, low: "Flat, equal", high: "Hierarchical", example: "Bosses are questioned as often as obeyed." },
{ id: "individualism", name: "Individualism", score: 46, low: "Group & family first", high: "Self first", example: "Family and friends weigh heavily, alongside a strong sense of self." },
{ id: "achievement", name: "Achievement drive", score: 56, low: "Consensus, quality of life", high: "Competition, success", example: "Winning matters, in football and beyond." },
{ id: "uncertainty", name: "Uncertainty avoidance", score: 86, low: "Relaxed with risk", high: "Needs rules & security", example: "Repeated crises make people seek safety, such as saving in dollars." },
{ id: "longTerm", name: "Long-term orientation", score: 20, low: "Tradition, quick results", high: "Pragmatic, saves", example: "Unstable money favours spending now." },
{ id: "indulgence", name: "Indulgence", score: 62, low: "Restrained", high: "Enjoys life freely", example: "Late dinners and long talks are part of daily life." },
{ id: "trust", name: "Trust in strangers", score: 19, low: "Careful with strangers", high: "Most people can be trusted", year: "2022", note: "Share saying \"most people can be trusted\" (Integrated Values Surveys).", example: "About one in five say most people can be trusted.", source: { name: "Our World in Data: self-reported trust attitudes", url: "https://ourworldindata.org/grapher/self-reported-trust-attitudes" } },
], traits: [
{ title: "Warmth", text: "A kiss on the cheek is the usual greeting, between men too." },
{ title: "Football", text: "A national passion; the country has won three World Cups." },
{ title: "Asado", text: "Friends and family gather round the grill for hours." },
{ title: "Sharing mate", text: "One gourd passes round the whole group." },
{ title: "Late nights", text: "Dinner often starts after nine." },
{ title: "Talk therapy", text: "Seeing a psychologist is very common, especially in Buenos Aires." },
] } };
