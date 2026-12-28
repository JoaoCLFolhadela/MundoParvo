import type { Culture } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import kazy from './dishes/kazy.jpg';
import beshbarmak from './dishes/beshbarmak.jpg';
import chakchak from './dishes/chakchak.jpg';
import kumys from './drinks/kumys.jpg';
import shubat from './drinks/shubat.jpg';
import milkTea from './drinks/milk-tea.jpg';

export const culture: Culture = {
customs: { title: 'Customs', stats: [
{"label": "Languages", "value": "Kazakh, Russian", "note": "Kazakh is the state language; Russian is used officially alongside it.", "confidence": "official", "source": {"name": "CIA World Factbook: Kazakhstan", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/central-asia/kz.json"}},
{"label": "National day", "value": "16 December", "note": "Independence Day, 1991. Republic Day, 25 October, is also a holiday.", "confidence": "official", "source": {"name": "CIA World Factbook: Kazakhstan", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/central-asia/kz.json"}},
{"label": "UNESCO World Heritage sites", "value": "7", "year": "2026", "note": "The newest, the rock mosques of Mangystau, was listed in 2026.", "confidence": "official", "source": {"name": "Wikipedia: List of World Heritage Sites in Kazakhstan", "url": "https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Kazakhstan"}},
] },
heritage,
dress,
gastronomy: {
about: 'The food of herders: horse, mutton and milk, joined by breads, noodles and rice from settled neighbours.',
ranking: { rank: 50, of: 100, score: 4.0, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ course: 'starter', name: "Kazy", detail: "Sausage of horse meat and fat, sliced and served to honoured guests.", image: kazy, imageCredit: 'Sara Yeomans, CC BY 2.0' },
{ course: 'main', name: "Beshbarmak", detail: "Boiled meat over wide noodles with onion broth; the name means five fingers.", image: beshbarmak, imageCredit: 'Arthoum, CC BY-SA 4.0' },
{ course: 'dessert', name: "Chak-chak", detail: "Small pieces of fried dough bound with honey.", image: chakchak, imageCredit: 'Solijon Solayev, CC BY-SA 4.0' },
],
drinks: [
{ name: "Kumys", kind: "Fermented milk", detail: "Sour, faintly fizzy mare’s milk.", image: kumys, imageCredit: 'A.Savin, CC BY-SA 3.0' },
{ name: "Shubat", kind: "Fermented milk", detail: "Thick, tangy camel’s milk.", image: shubat, imageCredit: 'Upyernoz on Flickr, CC BY 2.0' },
{ name: "Milk tea", kind: "Hot drink", image: milkTea, frame: 'drawn', imageCredit: '', detail: "Strong tea with milk, poured a little at a time into wide bowls." },
],
},
music: [
{"name": "Kui", "detail": "Instrumental pieces that tell a story, often on the dombra."},
{"name": "Dombra", "detail": "The two-stringed lute at the heart of Kazakh music."},
{"name": "Kobyz", "detail": "A bowed instrument once used by shamans."},
{"name": "Aitys", "detail": "A sung duel in which two poets improvise."},
{"name": "Traditional song", "detail": "Long, soaring songs such as those of Abai."},
{"name": "Q-pop", "detail": "Kazakh pop led by groups such as Ninety One."},
],
history: [
{"year": "1465", "event": "Kerei and Janibek found the Kazakh Khanate."},
{"year": "1731", "event": "The Junior Horde accepts Russian protection, and Russian rule spreads over the next century."},
{"year": "1930s", "event": "Forced settlement and collective farming bring a famine that kills well over a million."},
{"year": "1949", "event": "The Soviet Union begins nuclear tests near Semipalatinsk, which end in 1989."},
{"year": "1991", "event": "Kazakhstan declares independence on 16 December, under Nursultan Nazarbayev."},
{"year": "1997", "event": "The capital moves from Almaty to the city now called Astana."},
{"year": "2019", "event": "Nazarbayev resigns and Tokayev becomes president."},
{"year": "2022", "event": "Fuel price protests turn into deadly unrest."},
],
// Temperament scores, checked 28 Dec 2026. Estimates: no published page with these scores could be read.
behaviour: {
source: { name: 'Hofstede country comparison (The Culture Factor)', url: 'https://www.theculturefactor.com/country-comparison-tool' },
dimensions: [
{"id": "powerDistance", "name": "Power distance", "score": 88, "low": "Flat, equal", "high": "Hierarchical", "example": "Age and rank are shown clear respect."},
{"id": "individualism", "name": "Individualism", "score": 20, "low": "Group & family first", "high": "Self first", "example": "Relatives are expected to help one another."},
{"id": "achievement", "name": "Achievement drive", "score": 50, "low": "Consensus, quality of life", "high": "Competition, success", "example": "Success matters, and so does keeping good relations."},
{"id": "uncertainty", "name": "Uncertainty avoidance", "score": 88, "low": "Relaxed with risk", "high": "Needs rules & security", "example": "Stability and clear rules are valued."},
{"id": "longTerm", "name": "Long-term orientation", "score": 85, "low": "Tradition, quick results", "high": "Pragmatic, saves", "example": "Families plan and save for children’s schooling and weddings."},
{"id": "indulgence", "name": "Indulgence", "score": 22, "low": "Restrained", "high": "Enjoys life freely", "example": "Duty often comes before leisure."},
{"id": "trust", "name": "Trust in strangers", "score": 23, "low": "Careful with strangers", "high": "Most people can be trusted", "year": "2022", "note": "Share saying \"most people can be trusted\" (Integrated Values Surveys).", "example": "About one in four say most people can be trusted.", "source": {"name": "Our World in Data: self-reported trust attitudes", "url": "https://ourworldindata.org/grapher/self-reported-trust-attitudes"}},
],
traits: [
{"title": "Hospitality", "text": "A guest is fed well before anyone asks why they came."},
{"title": "Respect for elders", "text": "The oldest are served first and give the blessing."},
{"title": "Kin and ancestors", "text": "Many can name seven generations of forefathers."},
{"title": "Horses", "text": "Riding, racing and horseback games remain a source of pride."},
{"title": "Nauryz", "text": "The March new year brings shared food, games and yurts in the streets."},
{"title": "Two tongues", "text": "Many switch between Kazakh and Russian in one conversation."},
],
},
};
