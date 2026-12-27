import type { Culture } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import harees from './dishes/harees.jpg';
import machboos from './dishes/machboos.jpg';
import luqaimat from './dishes/luqaimat.jpg';
import gahwa from './drinks/gahwa.jpg';
import karak from './drinks/karak.jpg';
import camelmilk from './drinks/camelmilk.jpg';

export const culture: Culture = {
customs: { title: 'Customs', stats: [
{"label": "Languages", "value": "Arabic", "note": "The official language. English is widely used, and Hindi, Urdu, Malayalam, Tagalog and others are heard daily.", "confidence": "official", "source": {"name": "CIA World Factbook: United Arab Emirates", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/ae.json"}},
{"label": "National day", "value": "2 December", "note": "Marks the founding of the federation in 1971.", "confidence": "official", "source": {"name": "CIA World Factbook: United Arab Emirates", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/ae.json"}},
{"label": "UNESCO World Heritage sites", "value": "3", "year": "2026", "note": "The newest, Wadi Wurayah, was listed in 2026.", "confidence": "official", "source": {"name": "Wikipedia: List of World Heritage Sites in the United Arab Emirates", "url": "https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_the_United_Arab_Emirates"}},
] },
heritage,
dress,
gastronomy: {
about: 'Built on rice, wheat, fish, meat and dates, with spices and dishes carried over by trade with Persia and India.',
ranking: { rank: 50, of: 100, score: 4.0, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ course: 'starter', name: "Harees", detail: "Wheat and meat cooked slowly into a smooth porridge, loved in Ramadan and at weddings.", image: harees, imageCredit: 'Ketone16, CC BY-SA 4.0' },
{ course: 'main', name: "Machboos", detail: "Rice cooked with meat or fish, dried lime and a warm spice mix.", image: machboos, imageCredit: 'Miansari66, CC0' },
{ course: 'dessert', name: "Luqaimat", detail: "Crisp little fried dumplings drizzled with date syrup.", image: luqaimat, imageCredit: 'elif ayse, CC BY 2.0' },
],
drinks: [
{ name: "Gahwa", kind: "Hot drink", detail: "Light coffee with cardamom, poured for guests and taken with dates.", image: gahwa, imageCredit: 'Canbel, CC BY-SA 4.0' },
{ name: "Karak tea", kind: "Hot drink", detail: "Strong spiced milk tea brought by South Asian workers and now loved by all.", image: karak, imageCredit: 'Dadhichbittu007, CC BY-SA 4.0' },
{ name: "Camel milk", kind: "Soft drink", detail: "An old desert staple, now also sold flavoured.", image: camelmilk, imageCredit: 'krebsmaus07 from Flickr, CC BY 2.0' },
],
},
music: [
{"name": "Al-Ayyala", "detail": "Two rows of men sway with canes to drums and chanted verse; listed by UNESCO."},
{"name": "Al-Razfa", "detail": "A group dance and song performed at weddings and feasts."},
{"name": "Nahma", "detail": "Songs of the pearl divers and sailors."},
{"name": "Liwa", "detail": "A dance with East African roots, led by a reed pipe."},
{"name": "Khaleeji pop", "detail": "Gulf dance songs, with stars such as Hussain Al Jassmi and Ahlam."},
{"name": "Nabati poetry", "detail": "Poetry in everyday Gulf Arabic, recited and sung."},
],
history: [
{"year": "about 2500 BC", "event": "The Umm an-Nar culture trades copper with Mesopotamia."},
{"year": "7th century", "event": "Islam spreads through the region."},
{"year": "1820", "event": "Coastal sheikhs sign the first treaty with Britain."},
{"year": "1892", "event": "Treaties put the Trucial States’ foreign affairs in British hands."},
{"year": "1962", "event": "Abu Dhabi ships its first crude oil."},
{"year": "1971", "event": "The emirates unite under Sheikh Zayed; Ras Al Khaimah joins in 1972."},
{"year": "2020", "event": "The Abraham Accords open relations with Israel."},
{"year": "2026", "event": "Iran strikes the country with missiles and drones, and the UAE leaves OPEC."},
],
behaviour: {
source: { name: 'Geert Hofstede, dimension data matrix (Arab countries)', url: 'https://geerthofstede.com/research-and-vsm/dimension-data-matrix/' },
dimensions: [
{"id": "powerDistance", "name": "Power distance", "score": 80, "low": "Flat, equal", "high": "Hierarchical", "note": "A shared figure for a group of Arab countries, not the Emirates alone.", "example": "Rank, age and family standing carry great weight."},
{"id": "individualism", "name": "Individualism", "score": 38, "low": "Group & family first", "high": "Self first", "note": "A shared figure for a group of Arab countries, not the Emirates alone.", "example": "Family and tribal ties shape marriage, business and favours."},
{"id": "achievement", "name": "Achievement drive", "score": 53, "low": "Consensus, quality of life", "high": "Competition, success", "note": "A shared figure for a group of Arab countries, not the Emirates alone.", "example": "Ambition and status sit beside care for relationships."},
{"id": "uncertainty", "name": "Uncertainty avoidance", "score": 68, "low": "Relaxed with risk", "high": "Needs rules & security", "note": "A shared figure for a group of Arab countries, not the Emirates alone.", "example": "Clear rules and custom are relied on."},
{"id": "longTerm", "name": "Long-term orientation", "score": 23, "low": "Tradition, quick results", "high": "Pragmatic, saves", "note": "A shared figure for a group of Arab countries, not the Emirates alone.", "example": "Tradition and religion are strong guides."},
{"id": "indulgence", "name": "Indulgence", "score": 34, "low": "Restrained", "high": "Enjoys life freely", "note": "A shared figure for a group of Arab countries, not the Emirates alone.", "example": "Public manners are restrained, though private hospitality is generous."},
{"id": "trust", "name": "Trust in strangers", "score": 21, "low": "Careful with strangers", "high": "Most people can be trusted", "year": "2014", "note": "No survey found covers the Emirates; this is neighbouring Qatar’s share who say most people can be trusted (21.4%, Integrated Values Surveys).", "example": "Trust rests first on family and circle.", "source": {"name": "Our World in Data: self-reported trust attitudes", "url": "https://ourworldindata.org/grapher/self-reported-trust-attitudes"}},
],
traits: [
{"title": "Hospitality", "text": "Guests are welcomed with coffee and dates."},
{"title": "The majlis", "text": "A sitting room or gathering where people meet, talk and settle matters."},
{"title": "Falconry", "text": "Hunting with falcons remains a proud pastime."},
{"title": "Camel racing", "text": "A popular sport, now ridden by small robot jockeys."},
{"title": "Modesty", "text": "Modest dress and public behaviour are expected, above all in Ramadan."},
{"title": "Many nations", "text": "Daily life mixes people from all over the world, often in separate circles."},
],
},
};
