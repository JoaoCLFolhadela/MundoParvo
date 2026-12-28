import type { Culture } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import jireesh from './dishes/jireesh.jpg';
import mutabbaq from './dishes/mutabbaq.jpg';
import gersogaili from './dishes/gersogaili.jpg';
import gahwa from './drinks/gahwa.jpg';
import loomi from './drinks/loomi.jpg';
import laban from './drinks/laban.jpg';

export const culture: Culture = {
customs: { title: 'Customs', stats: [
{"label": "Languages", "value": "Arabic", "note": "The official language. English is widely used, and many South Asian languages are heard.", "confidence": "official", "source": {"name": "CIA World Factbook: Kuwait", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/ku.json"}},{"label": "National day", "value": "25 February", "note": "Followed by Liberation Day on 26 February, marking the end of the Iraqi occupation.", "confidence": "official", "source": {"name": "Wikipedia: National Day (Kuwait)", "url": "https://en.wikipedia.org/wiki/National_Day_(Kuwait)"}},{"label": "UNESCO World Heritage sites", "value": "0", "year": "2026", "note": "Five places are on the waiting list.", "confidence": "official", "source": {"name": "Wikipedia: List of World Heritage Sites in Kuwait", "url": "https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Kuwait"}},
] },
heritage,
dress,
gastronomy: {
about: 'Gulf cooking built on rice, fish, meat and dates, with spices brought by sea trade with India and Persia.',
ranking: { rank: 50, of: 100, score: 4.0, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ course: 'starter', name: "Jireesh", detail: "Crushed wheat cooked soft with chicken or lamb and topped with fried onions.", image: jireesh, imageCredit: 'CREDIT_jireesh' },
{ course: 'main', name: "Mutabbaq samak", detail: "Fried fish served on spiced rice with onions and raisins.", image: mutabbaq, imageCredit: 'CREDIT_mutabbaq' },
{ course: 'dessert', name: "Gers ogaili", detail: "A light cake scented with saffron and cardamom, topped with sesame.", image: gersogaili, imageCredit: 'CREDIT_gersogaili' },
],
drinks: [
{ name: "Gahwa", kind: 'Hot drink', detail: "Light coffee with cardamom and saffron, poured for guests.", image: gahwa, imageCredit: 'CREDIT_gahwa' },
{ name: "Dried lime tea", kind: 'Hot drink', detail: "A sharp, fragrant tea brewed from dried black limes.", image: loomi, imageCredit: 'CREDIT_loomi' },
{ name: "Laban", kind: 'Soft drink', detail: "A cool, tangy buttermilk, welcome in the heat.", image: laban, imageCredit: 'CREDIT_laban' },
],
},
music: [{"name": "Sawt", "detail": "City songs with oud and small drums, the classic Kuwaiti style."}, {"name": "Fijiri", "detail": "Deep-voiced songs of the pearl divers."}, {"name": "Nahma", "detail": "The lead singing that set the pace of work at sea."}, {"name": "Ardah", "detail": "A sword dance with drums and chanted verse, for national occasions."}, {"name": "Samri", "detail": "Seated singing with clapping and hand drums."}, {"name": "Khaleeji pop", "detail": "Gulf dance songs, with Kuwaiti singers such as Nawal."}],
history: [{"year": "1752", "event": "About this time the Al-Sabah family takes the lead of a young port."}, {"year": "1899", "event": "An agreement puts Kuwait under British protection."}, {"year": "1938", "event": "Oil is struck at Burgan."}, {"year": "1961", "event": "Kuwait becomes independent of British protection."}, {"year": "1990", "event": "Iraq invades; a US-led coalition frees the country in 1991."}, {"year": "2005", "event": "Women win the right to vote and stand for office."}, {"year": "2024", "event": "The Emir dissolves the National Assembly and suspends parts of the constitution."}, {"year": "2026", "event": "War with Iran brings strikes on Kuwait and halts shipping through Hormuz."}],
behaviour: {
source: { name: 'Hofstede dimension scores', url: 'https://geerthofstede.com/research-and-vsm/dimension-data-matrix/' },
// Estimates: no published page could be read. The first four are the scores widely cited for Kuwait,
// from memory; long-term orientation and indulgence are Hofstede's Arab countries group.
dimensions: [{"id": "powerDistance", "name": "Power distance", "score": 90, "low": "Flat, equal", "high": "Hierarchical", "example": "Rank, age and family standing carry great weight."}, {"id": "individualism", "name": "Individualism", "score": 25, "low": "Group & family first", "high": "Self first", "example": "Family and tribal ties shape marriage, business and favours."}, {"id": "achievement", "name": "Achievement drive", "score": 40, "low": "Consensus, quality of life", "high": "Competition, success", "example": "Good relations often matter as much as winning."}, {"id": "uncertainty", "name": "Uncertainty avoidance", "score": 80, "low": "Relaxed with risk", "high": "Needs rules & security", "example": "Clear rules and custom are relied on."}, {"id": "longTerm", "name": "Long-term orientation", "score": 23, "low": "Tradition, quick results", "high": "Pragmatic, saves", "example": "Tradition and religion are strong guides."}, {"id": "indulgence", "name": "Indulgence", "score": 34, "low": "Restrained", "high": "Enjoys life freely", "example": "Public manners are restrained, though private hospitality is generous."}, {"id": "trust", "name": "Trust in strangers", "score": 29, "low": "Careful with strangers", "high": "Most people can be trusted", "year": "2014", "note": "Share who say most people can be trusted (28.5%, Integrated Values Surveys).", "example": "Trust rests first on family and circle.", "source": {"name": "Our World in Data: self-reported trust attitudes", "url": "https://ourworldindata.org/grapher/self-reported-trust-attitudes"}}],
traits: [{"title": "Diwaniya", "text": "A sitting room where people gather in the evening to talk, argue and settle matters."}, {"title": "Hospitality", "text": "Guests are welcomed with coffee, dates and food."}, {"title": "Family", "text": "Large families stay close and often meet every week."}, {"title": "Sea heritage", "text": "Dhows, pearling and trade shape songs and festivals."}, {"title": "Theatre and television", "text": "Kuwaiti plays and drama series are popular across the Gulf."}, {"title": "Modesty", "text": "Modest dress and behaviour are expected, above all in Ramadan."}],
},
};
