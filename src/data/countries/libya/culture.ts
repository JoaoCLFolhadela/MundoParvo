import type { Culture } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import sharba from './dishes/sharba.jpg';
import bazin from './dishes/bazin.jpg';
import asida from './dishes/asida.jpg';
import shahi from './drinks/shahi.jpg';
import karkadeh from './drinks/karkadeh.jpg';
import qamaraldin from './drinks/qamaraldin.jpg';

export const culture: Culture = {
customs: { title: "Customs", stats: [
{"label": "Languages", "value": "Arabic", "note": "The official language. Amazigh, Tamasheq and Tebu are spoken by minorities, and English and Italian are understood in cities.", "confidence": "official", "source": {"name": "CIA World Factbook: Libya", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ly.json"}},
{"label": "National day", "value": "23 October", "note": "Liberation Day, declared in 2011. Independence Day is 24 December.", "confidence": "official", "source": {"name": "CIA World Factbook: Libya", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ly.json"}},
{"label": "UNESCO World Heritage sites", "value": "5", "year": "2026", "note": "Listed between 1982 and 1986.", "confidence": "official", "source": {"name": "Wikipedia: List of World Heritage Sites in Libya", "url": "https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Libya"}},
] },
heritage,
dress,
gastronomy: {
about: 'North African cooking built on barley and wheat, lamb, olive oil, tomato and hot spice, with Italian pasta and Turkish touches.',
ranking: { rank: 90, of: 100, score: 3.5, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ course: "starter", name: "Sharba", detail: "A spiced lamb and tomato soup with orzo and dried mint, a fixture of Ramadan evenings.", image: sharba, imageCredit: 'Gillgaramond, CC BY-SA 4.0' },
{ course: "main", name: "Bazin", detail: "A firm dome of barley dough with lamb, potatoes, eggs and tomato sauce, eaten by hand from one bowl.", image: bazin, imageCredit: 'Libiya11, CC BY-SA 3.0' },
{ course: "dessert", name: "Asida", detail: "A smooth mound of cooked wheat dough with date syrup or honey and melted butter.", image: asida, imageCredit: '' },
],
drinks: [
{ name: "Libyan tea", kind: "Hot drink", detail: "Strong sweet tea poured from a height, often served in rounds, the last with peanuts.", image: shahi, imageCredit: 'sky#walker, CC BY-SA 2.0' },
{ name: "Karkadeh", kind: "Soft drink", detail: "A chilled red drink of hibiscus flowers, popular in summer.", image: karkadeh, imageCredit: 'Emna Mizouni, CC BY-SA 4.0' },
{ name: "Qamar al-Din", kind: "Soft drink", detail: "A thick apricot drink made from dried fruit sheets, loved in Ramadan.", image: qamaraldin, imageCredit: 'Galjundi7, CC BY-SA 4.0' },
],
},
music: [
{"name": "Malouf", "detail": "Classical song of Andalusian roots, sung by choirs at festivals."},
{"name": "Marskawi", "detail": "Popular song of the east, closely tied to Benghazi."},
{"name": "Zokra and drums", "detail": "Reed pipe and drums that lead weddings and processions."},
{"name": "Tuareg music", "detail": "Songs of the far south, with women drumming and, today, electric guitars."},
{"name": "Sufi chant", "detail": "Devotional singing and drumming, loud in the processions for the Prophet’s birthday."},
{"name": "Modern pop", "detail": "Ahmed Fakroun blended Arab song with disco and funk."},
],
history: [
{"year": "631 BCE", "event": "Greeks found Cyrene in the east; Phoenician ports grow in the west."},
{"year": "46 BCE", "event": "Rome absorbs the coast around Leptis Magna and Sabratha."},
{"year": "643", "event": "Arab armies take Cyrenaica and Tripoli, bringing Islam."},
{"year": "1551", "event": "The Ottomans capture Tripoli."},
{"year": "1911", "event": "Italy invades and rules the country, crushing long resistance."},
{"year": "1951", "event": "Libya becomes independent as a kingdom under Idris."},
{"year": "1969", "event": "Muammar Gaddafi seizes power in a coup and rules for 42 years."},
{"year": "2011", "event": "An uprising with NATO air support overthrows Gaddafi; conflict and division follow."},
],
// No Libya-only Hofstede survey: these are the published Arab-countries group scores, used as an estimate.
behaviour: {
source: {"name": "Hofstede Insights, country comparison", "url": "https://www.hofstede-insights.com/country-comparison-tool"},
dimensions: [
{"id": "powerDistance", "name": "Power distance", "score": 80, "low": "Flat, equal", "high": "Hierarchical", "example": "Age, rank and family standing carry weight."},
{"id": "individualism", "name": "Individualism", "score": 38, "low": "Group & family first", "high": "Self first", "example": "Family and tribe come before the individual."},
{"id": "achievement", "name": "Achievement drive", "score": 52, "low": "Consensus, quality of life", "high": "Competition, success", "example": "Honour and success matter, and so do ties to others."},
{"id": "uncertainty", "name": "Uncertainty avoidance", "score": 68, "low": "Relaxed with risk", "high": "Needs rules & security", "example": "Custom and religion give a firm guide to conduct."},
{"id": "longTerm", "name": "Long-term orientation", "score": 23, "low": "Tradition, quick results", "high": "Pragmatic, saves", "example": "Tradition is held in high regard."},
{"id": "indulgence", "name": "Indulgence", "score": 34, "low": "Restrained", "high": "Enjoys life freely", "example": "Public leisure is modest; pleasures centre on home."},
{"id": "trust", "name": "Trust in strangers", "score": 9, "low": "Careful with strangers", "high": "Most people can be trusted", "year": "2022", "note": "Share saying \"most people can be trusted\" (Integrated Values Surveys).", "example": "Few say most people can be trusted.", "source": {"name": "Our World in Data: self-reported trust attitudes", "url": "https://ourworldindata.org/grapher/self-reported-trust-attitudes"}},
],
traits: [
{"title": "Hospitality", "text": "Guests are offered food and tea before business."},
{"title": "Family and tribe", "text": "Kinship shapes marriage, work and politics."},
{"title": "Faith", "text": "Islam sets the rhythm of the week and the year."},
{"title": "Shared bowl", "text": "Meals are often eaten together from one dish."},
{"title": "Football", "text": "Clubs such as Ahli and Ittihad stir strong loyalties."},
{"title": "Café talk", "text": "Men gather over coffee and tea to trade news."},
],
},
};
