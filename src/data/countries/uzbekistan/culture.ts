import type { Culture } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import samsa from './dishes/samsa.jpg';
import plov from './dishes/plov.jpg';
import halva from './dishes/halva.jpg';
import greentea from './drinks/greentea.jpg';
import ayran from './drinks/ayran.jpg';
import kumis from './drinks/kumis.jpg';

export const culture: Culture = {
customs: { title: 'Customs', stats: [
 {"label": "Languages", "value": "Uzbek", "note": "The state language, written in Latin and often still in Cyrillic. Karakalpak is also official in Karakalpakstan; Russian and Tajik are widely spoken.", "confidence": "official", "source": {"name": "CIA World Factbook: Uzbekistan", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/central-asia/uz.json"}},
 {"label": "National day", "value": "1 September", "note": "Independence Day, marking the break with the Soviet Union in 1991.", "confidence": "official", "source": {"name": "Wikipedia: Independence Day (Uzbekistan)", "url": "https://en.wikipedia.org/wiki/Independence_Day_(Uzbekistan)"}},
 {"label": "UNESCO World Heritage sites", "value": "8", "year": "2026", "note": "The newest, Tashkent’s modernist buildings, was listed in 2026.", "confidence": "official", "source": {"name": "Wikipedia: List of World Heritage Sites in Uzbekistan", "url": "https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Uzbekistan"}},
] },
heritage,
dress,
gastronomy: {
about: 'Silk Road cooking built on wheat bread, rice and lamb, with melons and dried fruit from the oases.',
ranking: {"rank": 50, "of": 100, "score": 4.0, "edition": "2026/27", "hidden": true, "source": {"name": "TasteAtlas (rank and score not read; placeholder kept hidden)", "url": "https://www.tasteatlas.com/best/cuisines"}},
dishes: [
 { "course": "starter", "name": "Samsa", "detail": "Flaky pastries filled with meat and onion, baked against the wall of a clay oven.", "image": samsa, "imageCredit": 'Shuhrataxmedov, CC BY-SA 3.0' },
 { "course": "main", "name": "Plov", "detail": "Rice cooked with lamb, carrot and spices in a great iron cauldron.", "image": plov, "imageCredit": '赤猫法師, CC BY-SA 4.0' },
 { "course": "dessert", "name": "Holva", "detail": "Dense sweets of flour or sugar with butter and nuts, served with tea.", "image": halva, "imageCredit": 'Shuhrenataxmedov, CC BY-SA 3.0' },
],
drinks: [
 { "name": "Green tea", "kind": "Hot drink", "detail": "Poured into small bowls at every meal and for every guest.", "image": greentea, "imageCredit": 'Alessandro Martini, CC0' },
 { "name": "Ayran", "kind": "Dairy drink", "detail": "Cool salted yoghurt thinned with water.", "image": ayran, "imageCredit": 'Mavigogun, CC BY-SA 3.0' },
 { "name": "Kumis", "kind": "Fermented milk", "detail": "Sour, faintly alcoholic mare’s milk from the steppe.", "image": kumis, "imageCredit": 'A.Savin, CC BY-SA 3.0' },
],
},
music: [
 {"name": "Shashmaqom", "detail": "The classical suites of Bukhara, sung with long-necked lutes."},
 {"name": "Katta ashula", "detail": "A powerful unaccompanied song of the Fergana Valley."},
 {"name": "Lazgi", "detail": "A lively dance and tune from Khorezm."},
 {"name": "Bakhshi epics", "detail": "Bards recite long heroic tales to the dombra."},
 {"name": "Estrada", "detail": "Uzbek pop, heard at every wedding."},
 {"name": "Yalla", "detail": "A folk-rock band that won fame across the Soviet Union."},
],
history: [
 {"year": "329 BC", "event": "Alexander the Great takes Maracanda, today’s Samarkand."},
 {"year": "8th century", "event": "Arab armies bring Islam to the oasis cities."},
 {"year": "1220", "event": "Genghis Khan’s Mongols sack Bukhara and Samarkand."},
 {"year": "1370", "event": "Timur rises to power and makes Samarkand his capital."},
 {"year": "1865", "event": "Russian troops take Tashkent."},
 {"year": "1924", "event": "The Uzbek Soviet republic is created."},
 {"year": "1991", "event": "Uzbekistan declares independence under Islam Karimov."},
 {"year": "2016", "event": "Karimov dies and Shavkat Mirziyoyev begins to open the country."},
],
behaviour: {
// Hofstede publishes no scores for Uzbekistan: the six dimensions are estimates.
source: {"name": "Hofstede’s six dimensions, this atlas’s own reading for Uzbekistan", "url": "https://geerthofstede.com/research-and-vsm/dimension-data-matrix/"},
dimensions: [
 {"id": "powerDistance", "name": "Power distance", "score": 80, "low": "Flat, equal", "high": "Hierarchical", "example": "Elders and bosses are rarely contradicted openly."},
 {"id": "individualism", "name": "Individualism", "score": 20, "low": "Group & family first", "high": "Self first", "example": "Family and neighbourhood shape big choices."},
 {"id": "achievement", "name": "Achievement drive", "score": 48, "low": "Consensus, quality of life", "high": "Competition, success", "example": "Harmony with others matters alongside success."},
 {"id": "uncertainty", "name": "Uncertainty avoidance", "score": 65, "low": "Relaxed with risk", "high": "Needs rules & security", "example": "Custom and official rules guide daily life."},
 {"id": "longTerm", "name": "Long-term orientation", "score": 60, "low": "Tradition, quick results", "high": "Pragmatic, saves", "example": "Families save for years for homes and weddings."},
 {"id": "indulgence", "name": "Indulgence", "score": 40, "low": "Restrained", "high": "Enjoys life freely", "example": "Celebration is rich but follows social expectations."},
 {"id": "trust", "name": "Trust in strangers", "score": 34, "low": "Careful with strangers", "high": "Most people can be trusted", "year": "2022", "note": "Share saying \"most people can be trusted\" (Integrated Values Surveys).", "example": "About a third say most people can be trusted.", "source": {"name": "Our World in Data: self-reported trust attitudes", "url": "https://ourworldindata.org/grapher/self-reported-trust-attitudes"}},
],
traits: [
 {"title": "Hospitality", "text": "A guest is offered bread and tea before any business."},
 {"title": "Bread", "text": "Round loaves are treated with respect and never laid upside down."},
 {"title": "Mahalla", "text": "Neighbourhood communities help with weddings, funerals and daily life."},
 {"title": "Elders", "text": "Age commands deference at table and in family decisions."},
 {"title": "Great weddings", "text": "Feasts for hundreds of guests mark family standing."},
 {"title": "Navruz", "text": "The spring new year brings outdoor feasts and sumalak cooked overnight."},
],
},
};
