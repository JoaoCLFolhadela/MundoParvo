import type { Culture } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import sambousek from './dishes/sambousek.jpg';
import kabsa from './dishes/kabsa.jpg';
import luqaimat from './dishes/luqaimat.jpg';
import qahwa from './drinks/qahwa.jpg';
import sobia from './drinks/sobia.jpg';
import karkade from './drinks/karkade.jpg';

export const culture: Culture = { customs: { title: "Customs", stats: [
{ label: "Languages", value: "Arabic", note: "The official language. Regional dialects include Najdi, Hejazi and Gulf Arabic.", confidence: "official", source: { name: "CIA World Factbook: Saudi Arabia", url: "https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/sa.json" } },
{ label: "National day", value: "23 September", note: "Marks the naming of the kingdom in 1932. Founding Day, 22 February, marks the first Saudi state of 1727.", confidence: "official", source: { name: "CIA World Factbook: Saudi Arabia", url: "https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/sa.json" } },
{ label: "UNESCO World Heritage sites", value: "8", year: "2026", confidence: "official", source: { name: "Wikipedia: List of World Heritage Sites in Saudi Arabia", url: "https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Saudi_Arabia" } },
] }, heritage: heritage, dress: dress, gastronomy: { about: "Built on rice, lamb, chicken, wheat and dates, seasoned with spices that came along old trade and pilgrim routes.", ranking: { rank: 50, of: 100, score: 4.0, edition: "2026/27", hidden: true, source: { name: "TasteAtlas (rank and score not read; placeholder kept hidden)", url: "https://www.tasteatlas.com/best/cuisines" } }, dishes: [
{ course: "starter", name: "Sambousek", detail: "Crisp fried pastry parcels of meat or cheese, a Ramadan favourite.", image: sambousek, imageCredit: 'Miansari66, CC0' },
{ course: "main", name: "Kabsa", detail: "Spiced rice cooked in meat broth and topped with chicken or lamb, often seen as the national dish.", image: kabsa, imageCredit: 'Miansari66, CC0' },
{ course: "dessert", name: "Luqaimat", detail: "Small fried dough balls drizzled with date syrup.", image: luqaimat, imageCredit: 'elif ayse, CC BY 2.0' },
], drinks: [
{ name: "Gahwa", kind: "Hot drink", detail: "Light Arabic coffee with cardamom, poured into small cups and served with dates.", image: qahwa, imageCredit: 'Canbel, CC BY-SA 4.0' },
{ name: "Sobia", kind: "Soft drink", detail: "A sweet, cool drink of barley, oats or bread, popular in the Hejaz in Ramadan.", image: sobia, imageCredit: 'موسى, CC BY-SA 3.0' },
{ name: "Karkadeh", kind: "Soft drink", detail: "A deep red hibiscus drink, served cold or hot.", image: karkade, imageCredit: 'Emna Mizouni, CC BY-SA 4.0' },
] }, music: [
{ name: "Ardah", detail: "A sword dance with drums and chanted poetry, performed at national celebrations." },
{ name: "Samri", detail: "Seated or swaying rows singing poetry to frame drums, in the central region." },
{ name: "Mizmar", detail: "A lively stick dance with drums from the Hejaz." },
{ name: "Khaliji", detail: "The popular music of the Gulf, with layered hand-clapping rhythms." },
{ name: "Talal Maddah", detail: "A singer who shaped modern Saudi song." },
{ name: "Mohammed Abdu", detail: "Often called the artist of the Arabs." },
], history: [
{ year: "1st century", event: "The Nabataeans carve tombs at Hegra." },
{ year: "c. 570", event: "Muhammad is born in Mecca." },
{ year: "622", event: "Muhammad moves to Medina; the Islamic calendar begins." },
{ year: "632", event: "Muhammad dies, with much of Arabia united under Islam." },
{ year: "1727", event: "The first Saudi state rises at Diriyah." },
{ year: "1744", event: "Muhammad ibn Saud allies with the preacher Muhammad ibn Abd al-Wahhab." },
{ year: "1818", event: "Ottoman and Egyptian forces destroy Diriyah." },
{ year: "1902", event: "Abdulaziz Al Saud retakes Riyadh." },
{ year: "1932", event: "The Kingdom of Saudi Arabia is proclaimed." },
{ year: "1938", event: "Oil is found in large quantity at Dammam." },
{ year: "1973", event: "An Arab oil embargo sends prices soaring." },
{ year: "1979", event: "Militants seize the Grand Mosque in Mecca." },
{ year: "1990", event: "Foreign troops arrive after Iraq invades Kuwait." },
{ year: "1992", event: "The Basic Law of Governance is issued." },
{ year: "2015", event: "Salman becomes king and a war in Yemen begins." },
{ year: "2016", event: "Vision 2030 is launched." },
{ year: "2018", event: "Women are allowed to drive; journalist Jamal Khashoggi is killed in Istanbul." },
{ year: "2023", event: "Saudi Arabia and Iran restore relations." },
{ year: "2026", event: "Iran and Yemen’s Houthis strike Saudi oil facilities during a regional war." },
], behaviour: { source: { name: "Geert Hofstede, dimension data matrix (6 dimensions)", url: "https://geerthofstede.com/research-and-vsm/dimension-data-matrix/" }, dimensions: [
{ id: "powerDistance", name: "Power distance", score: 95, low: "Flat, equal", high: "Hierarchical", note: "Older estimate, partly shared with other Arab countries.", example: "Age, rank and family standing carry great weight." },
{ id: "individualism", name: "Individualism", score: 25, low: "Group & family first", high: "Self first", note: "Older estimate, partly shared with other Arab countries.", example: "Family and tribe shape marriage, work and favours." },
{ id: "achievement", name: "Achievement drive", score: 60, low: "Consensus, quality of life", high: "Competition, success", note: "Older estimate, partly shared with other Arab countries.", example: "Status and success are openly valued." },
{ id: "uncertainty", name: "Uncertainty avoidance", score: 80, low: "Relaxed with risk", high: "Needs rules & security", note: "Older estimate, partly shared with other Arab countries.", example: "Custom and clear rules are relied on." },
{ id: "longTerm", name: "Long-term orientation", score: 36, low: "Tradition, quick results", high: "Pragmatic, saves", note: "Older estimate, partly shared with other Arab countries.", example: "Tradition and religion are strong guides." },
{ id: "indulgence", name: "Indulgence", score: 52, low: "Restrained", high: "Enjoys life freely", note: "Older estimate, partly shared with other Arab countries.", example: "Private hospitality is lavish and public entertainment has grown fast." },
{ id: "trust", name: "Trust in strangers", score: 51, low: "Careful with strangers", high: "Most people can be trusted", year: "2004", note: "Share saying \"most people can be trusted\" (Integrated Values Surveys).", source: { name: "Our World in Data: self-reported trust attitudes", url: "https://ourworldindata.org/grapher/self-reported-trust-attitudes" }, example: "About half said most people can be trusted, a high share, though the survey is old." },
], traits: [
{ title: "Hospitality", text: "Guests are offered coffee and dates, and refusing can seem impolite." },
{ title: "Faith", text: "Daily prayers, Ramadan and the pilgrimage shape the rhythm of life." },
{ title: "Family", text: "Large families and tribal ties remain central." },
{ title: "Falcons and camels", text: "Falconry and camel racing keep desert traditions alive." },
{ title: "Football", text: "A passion; the country is due to host the 2034 World Cup." },
{ title: "Night life, Saudi style", text: "In the heat, shopping and socialising run late into the night." },
] } };
