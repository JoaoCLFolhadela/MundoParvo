import type { Culture } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import harees from './dishes/harees.jpg';
import machboos from './dishes/machboos.jpg';
import luqaimat from './dishes/luqaimat.jpg';
import gahwa from './drinks/gahwa.jpg';
import karak from './drinks/karak.jpg';
import laban from './drinks/laban.jpg';

export const culture: Culture = {
customs: { title: 'Customs', stats: [
{"label": "Languages", "value": "Arabic", "note": "The official language. English is widely used, and Hindi, Urdu, Malayalam, Nepali, Bengali and Tagalog are heard daily.", "confidence": "official", "source": {"name": "CIA World Factbook: Qatar", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/qa.json"}},
{"label": "National day", "value": "18 December", "note": "Honours Sheikh Jassim, who took the lead in 1878.", "confidence": "official", "source": {"name": "Wikipedia: National Day (Qatar)", "url": "https://en.wikipedia.org/wiki/National_Day_(Qatar)"}},
{"label": "UNESCO World Heritage sites", "value": "1", "year": "2026", "note": "Al Zubarah, listed in 2013.", "confidence": "official", "source": {"name": "Wikipedia: Al Zubarah", "url": "https://en.wikipedia.org/wiki/Al_Zubarah"}},
] },
heritage,
dress,
gastronomy: {
about: 'Gulf cooking built on rice, fish, meat, wheat and dates, with spices brought by trade with Persia and India.',
ranking: { rank: 50, of: 100, score: 4.0, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ course: 'starter', name: "Harees", detail: "Wheat and meat cooked slowly into a smooth porridge, loved in Ramadan.", image: harees, imageCredit: 'Ketone16, CC BY-SA 4.0' },
{ course: 'main', name: "Machboos", detail: "Spiced rice cooked with meat or fish and dried lime.", image: machboos, imageCredit: 'Miansari66, CC0' },
{ course: 'dessert', name: "Luqaimat", detail: "Small crisp fried dumplings in date syrup.", image: luqaimat, imageCredit: 'elif ayse, CC BY 2.0' },
],
drinks: [
{ name: "Gahwa", kind: 'Hot drink', detail: "Light coffee with cardamom, poured for guests and taken with dates.", image: gahwa, imageCredit: 'Canbel, CC BY-SA 4.0' },
{ name: "Karak tea", kind: 'Hot drink', detail: "Strong spiced milk tea brought by South Asian workers and now loved by all.", image: karak, imageCredit: 'Dadhichbittu007, CC BY-SA 4.0' },
{ name: "Laban", kind: 'Soft drink', detail: "A cool, tangy buttermilk, welcome in the heat.", image: laban, imageCredit: 'Mavigogun, CC BY-SA 3.0' },
],
},
music: [{"name": "Ardah", "detail": "A sword dance with drums and chanted verse, performed at national feasts."}, {"name": "Fijiri", "detail": "Deep-voiced songs of the pearl divers."}, {"name": "Nahma", "detail": "The lead singing that set the pace of work at sea."}, {"name": "Liwa", "detail": "A dance with East African roots, led by a reed pipe."}, {"name": "Samri", "detail": "Seated singing with clapping and hand drums."}, {"name": "Khaleeji pop", "detail": "Gulf dance songs, with Qatari singers such as Fahad Al Kubaisi."}],
history: [{"year": "1878", "event": "Sheikh Jassim bin Mohammed takes the lead; the national day honours him."}, {"year": "1916", "event": "A treaty puts Qatar under British protection."}, {"year": "1949", "event": "The first cargo of oil is shipped."}, {"year": "1971", "event": "Qatar becomes independent as Britain leaves the Gulf."}, {"year": "1995", "event": "Hamad bin Khalifa takes power and backs large gas projects."}, {"year": "2017", "event": "Saudi Arabia and allies cut ties and close borders until 2021."}, {"year": "2022", "event": "Qatar hosts the football World Cup."}, {"year": "2026", "event": "War with Iran brings strikes on the Ras Laffan gas hub and halts exports."}],
behaviour: {
source: { name: 'Hofstede scores for Qatar (Cyborlink)', url: 'https://www.cyborlink.com/besite/qatar.htm' },
// Long-term orientation and indulgence are not published for Qatar: these two are estimates,
// taken from Hofstede's figures for the Arab countries group.
dimensions: [{"id": "powerDistance", "name": "Power distance", "score": 93, "low": "Flat, equal", "high": "Hierarchical", "note": "Published Hofstede score for Qatar.", "example": "Rank, age and family standing carry great weight."}, {"id": "individualism", "name": "Individualism", "score": 25, "low": "Group & family first", "high": "Self first", "note": "Published Hofstede score for Qatar.", "example": "Family and tribal ties shape marriage, business and favours."}, {"id": "achievement", "name": "Achievement drive", "score": 55, "low": "Consensus, quality of life", "high": "Competition, success", "note": "Published Hofstede score for Qatar.", "example": "Ambition and status sit beside care for relationships."}, {"id": "uncertainty", "name": "Uncertainty avoidance", "score": 80, "low": "Relaxed with risk", "high": "Needs rules & security", "note": "Published Hofstede score for Qatar.", "example": "Clear rules and custom are relied on."}, {"id": "longTerm", "name": "Long-term orientation", "score": 23, "low": "Tradition, quick results", "high": "Pragmatic, saves", "note": "Based on the shared figure for a group of Arab countries.", "example": "Tradition and religion are strong guides."}, {"id": "indulgence", "name": "Indulgence", "score": 34, "low": "Restrained", "high": "Enjoys life freely", "note": "Based on the shared figure for a group of Arab countries.", "example": "Public manners are restrained, though private hospitality is generous."}, {"id": "trust", "name": "Trust in strangers", "score": 21, "low": "Careful with strangers", "high": "Most people can be trusted", "note": "Share who say most people can be trusted (21.4%, Integrated Values Surveys).", "example": "Trust rests first on family and circle.", "year": "2014", "source": {"name": "Our World in Data: self-reported trust attitudes", "url": "https://ourworldindata.org/grapher/self-reported-trust-attitudes"}}],
traits: [{"title": "Hospitality", "text": "Guests are welcomed with coffee and dates."}, {"title": "The majlis", "text": "A sitting room where men or women gather to talk and settle matters."}, {"title": "Falconry", "text": "Hunting with falcons remains a proud pastime."}, {"title": "Camel racing", "text": "A popular winter sport, with small robot jockeys."}, {"title": "Pearling heritage", "text": "Dhow festivals and songs recall the days of diving for pearls."}, {"title": "Modesty", "text": "Modest dress and public behaviour are expected, above all in Ramadan."}],
},
};
