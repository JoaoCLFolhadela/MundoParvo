import type { Culture } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import sambusa from './dishes/sambusa.jpg';
import qurutob from './dishes/qurutob.jpg';
import halva from './dishes/halva.jpg';
import greentea from './drinks/greentea.jpg';
import kompot from './drinks/kompot.jpg';
import shirchoy from './drinks/shirchoy.jpg';

export const culture: Culture = {
customs: { title: 'Customs', stats: [
{"label": "Languages", "value": "Tajik", "note": "The state language, a form of Persian written in Cyrillic. Russian is widely used; Uzbek, Kyrgyz and Pamir languages are spoken too.", "confidence": "official", "source": {"name": "CIA World Factbook: Tajikistan", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/central-asia/ti.json"}},
{"label": "National day", "value": "9 September", "note": "Independence Day, marking the break with the Soviet Union in 1991.", "confidence": "official", "source": {"name": "CIA World Factbook: Tajikistan", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/central-asia/ti.json"}},
{"label": "UNESCO World Heritage sites", "value": "5", "year": "2026", "note": "The newest, the sites of ancient Khuttal, was listed in 2025.", "confidence": "official", "source": {"name": "Wikipedia: List of World Heritage Sites in Tajikistan", "url": "https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Tajikistan"}},
] },
heritage,
dress,
gastronomy: {
about: 'Bread, rice, noodles and dairy, shared from one large plate, with fruit in summer and tea at every meal.',
ranking: { rank: 50, of: 100, score: 4.0, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ course: "starter", name: "Sambusa", detail: "Flaky pastries filled with meat and onion or pumpkin, baked in a clay oven.", image: sambusa, imageCredit: 'Moheen Reeyad, CC BY-SA 4.0' },
{ course: "main", name: "Qurutob", detail: "Strips of flaky flatbread soaked in a salty yoghurt sauce, topped with fried onions and fresh vegetables.", image: qurutob, imageCredit: 'Zosya95, CC0' },
{ course: "dessert", name: "Halva", detail: "A dense sweet of flour or sesame, sugar and fat, often with nuts, served with tea.", image: halva, imageCredit: 'Shuhrenataxmedov, CC BY-SA 3.0' },
],
drinks: [
{ name: "Choi kabud", kind: "Hot drink", detail: "Green tea poured into small bowls, the welcome for every guest.", image: greentea, imageCredit: 'Ibrahimjon, CC BY 2.5' },
{ name: "Shirchoy", kind: "Hot drink", image: shirchoy, frame: 'drawn', imageCredit: '', detail: "Salted milk tea with butter, a warming breakfast in the Pamirs." },
{ name: "Kompot", kind: "Soft drink", detail: "A sweet drink of stewed fruit, served cold or warm.", image: kompot, imageCredit: 'Biso, CC BY 3.0' },
],
},
music: [
{"name": "Shashmaqom", "detail": "Classical suites of sung poetry, shared with Uzbekistan."},
{"name": "Falak", "detail": "Haunting mountain songs about fate and longing, from the south and the Pamirs."},
{"name": "Pamiri music", "detail": "Devotional songs with the long-necked rubab and frame drum."},
{"name": "Rubab and tanbur", "detail": "Plucked lutes at the heart of traditional ensembles."},
{"name": "Doira", "detail": "The frame drum that drives weddings and dances."},
{"name": "Estrada", "detail": "Soviet-born pop that still fills radio and weddings."},
],
history: [
{"year": "About 500 BC", "event": "The region forms part of the Persian Achaemenid Empire."},
{"year": "8th century", "event": "Arab conquests bring Islam."},
{"year": "819–999", "event": "The Samanids rule, and Persian letters flower."},
{"year": "1860s–80s", "event": "Russia takes control of the region."},
{"year": "1924", "event": "An autonomous Tajik republic is created inside Soviet Uzbekistan."},
{"year": "1929", "event": "Tajikistan becomes a full Soviet republic."},
{"year": "1991", "event": "Independence as the Soviet Union breaks up."},
{"year": "1992–97", "event": "A civil war ends with a peace accord."},
],
// Temperament: no Hofstede scores are published for Tajikistan. The six culture scores are
// estimates, judged from other Central Asian and neighbouring Muslim societies and from
// descriptions of family and public life. Only trust comes from a survey.
behaviour: {
source: { name: 'Geert Hofstede, dimension data matrix (6 dimensions)', url: 'https://geerthofstede.com/research-and-vsm/dimension-data-matrix/' },
dimensions: [
{"id": "powerDistance", "name": "Power distance", "score": 85, "low": "Flat, equal", "high": "Hierarchical", "example": "Elders and officials are shown great respect."},
{"id": "individualism", "name": "Individualism", "score": 20, "low": "Group & family first", "high": "Self first", "example": "Large families and neighbourhoods share duties and costs."},
{"id": "achievement", "name": "Achievement drive", "score": 45, "low": "Consensus, quality of life", "high": "Competition, success", "example": "Good standing among relatives counts as much as success."},
{"id": "uncertainty", "name": "Uncertainty avoidance", "score": 75, "low": "Relaxed with risk", "high": "Needs rules & security", "example": "After a civil war, stability is prized."},
{"id": "longTerm", "name": "Long-term orientation", "score": 50, "low": "Tradition, quick results", "high": "Pragmatic, saves", "example": "Old custom guides life, while families plan around work abroad."},
{"id": "indulgence", "name": "Indulgence", "score": 30, "low": "Restrained", "high": "Enjoys life freely", "example": "Modesty is expected, though weddings and Navruz are joyful."},
{"id": "trust", "name": "Trust in strangers", "score": 21, "low": "Careful with strangers", "high": "Most people can be trusted", "year": "2022", "note": "Share saying \"most people can be trusted\" (Integrated Values Surveys).", "example": "About one in five say most people can be trusted.", "source": {"name": "Our World in Data: self-reported trust attitudes", "url": "https://ourworldindata.org/grapher/self-reported-trust-attitudes"}},
],
traits: [
{"title": "Hospitality", "text": "Guests get bread and tea first, and a full table if possible."},
{"title": "Respect for bread", "text": "Flatbread is never thrown away or laid upside down."},
{"title": "Teahouses", "text": "The choikhona is where men meet, talk and rest."},
{"title": "Navruz", "text": "The Persian new year in March brings feasts, games and a sweet wheat pudding."},
{"title": "Poetry", "text": "Rudaki and other classic poets are national heroes."},
{"title": "Colour", "text": "Bright embroidered and silk dresses are everyday wear for many women."},
],
},
};
