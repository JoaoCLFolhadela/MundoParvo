import type { Culture } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import sambuus from './dishes/sambuus.jpg';
import bariis from './dishes/bariis.jpg';
import xalwo from './dishes/xalwo.jpg';
import qaxwo from './drinks/qaxwo.jpg';
import camelmilk from './drinks/camelmilk.jpg';
import shaah from './drinks/shaah.jpg';

export const culture: Culture = {
customs: { title: 'Customs', stats: [
{"label": "Languages", "value": "Somali, Arabic", "note": "Both official. English and Italian are also used, and Maay is widely spoken in the south.", "confidence": "official", "source": {"name": "CIA World Factbook: Somalia", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/africa/so.json"}},
{"label": "National day", "value": "1 July", "note": "The union of the former British and Italian territories in 1960. Somaliland marks 26 June.", "confidence": "official", "source": {"name": "CIA World Factbook: Somalia", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/africa/so.json"}},
{"label": "UNESCO World Heritage sites", "value": "0", "year": "2026", "confidence": "official", "source": {"name": "Wikipedia: List of World Heritage Sites in Somalia", "url": "https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Somalia"}},
] },
heritage,
dress,
gastronomy: {
about: 'Herders’ milk and meat meet the rice, spices and pasta brought by ocean trade and Italian rule.',
ranking: { rank: 50, of: 100, score: 4.0, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ course: "starter", name: "Sambuus", detail: "Crisp fried triangles filled with spiced meat or fish, much eaten in Ramadan.", image: sambuus, imageCredit: 'Moheen Reeyad, CC BY-SA 4.0' },
{ course: "main", name: "Bariis iskukaris", detail: "Fragrant rice cooked with spices, served with goat or camel meat and often a banana.", image: bariis, imageCredit: '' },
{ course: "dessert", name: "Xalwo", detail: "A dense sweet of sugar, starch, oil and cardamom, served at feasts.", image: xalwo, imageCredit: '' },
],
drinks: [
{ name: "Shaah", kind: "Hot drink", image: shaah, frame: 'drawn', imageCredit: '', detail: "Sweet tea with cardamom, cinnamon and cloves, often with milk." },
{ name: "Qaxwo", kind: "Hot drink", detail: "Spiced coffee, offered to guests.", image: qaxwo, imageCredit: 'Canbel, CC BY-SA 4.0' },
{ name: "Camel milk", kind: "Milk drink", detail: "The herder’s staple, drunk fresh or soured.", image: camelmilk, imageCredit: 'krebsmaus07 from Flickr, CC BY 2.0' },
],
},
music: [
{"name": "Qaraami", "detail": "Classic love songs to the oud."},
{"name": "Heello", "detail": "Modern sung poetry that grew up in the mid 1900s."},
{"name": "Dhaanto", "detail": "A lively dance song with a camel-like step, from the Ogaden."},
{"name": "Niiko", "detail": "A hip-swaying women’s dance to drums."},
{"name": "Funk and disco", "detail": "Mogadishu and Hargeisa bands of the 1970s and 1980s, such as Dur-Dur."},
{"name": "Gabay", "detail": "Long chanted poetry, the most honoured verse form."},
],
history: [
{"year": "About 1500 BC", "event": "Egyptians trade with the Land of Punt, which many place partly on the Somali coast."},
{"year": "1200s", "event": "Mogadishu is a rich port of the Indian Ocean trade."},
{"year": "1529", "event": "Imam Ahmad of the Adal Sultanate, centred on the Horn, invades Ethiopia."},
{"year": "1880s", "event": "Britain and Italy divide most of the coast into colonies."},
{"year": "1920", "event": "British air raids end the Dervish resistance led by Sayyid Mohammed Abdullah Hassan."},
{"year": "1960", "event": "British and Italian Somaliland unite as the independent Somali Republic."},
{"year": "1991", "event": "Siad Barre falls, civil war spreads and Somaliland declares independence."},
{"year": "2012", "event": "A new federal constitution and parliament end the transitional period."},
],
// No published Hofstede scores or trust survey for Somalia: all seven scores are estimates
behaviour: {
source: {"name": "Wikipedia: Culture of Somalia", "url": "https://en.wikipedia.org/wiki/Culture_of_Somalia"},
dimensions: [
{"id": "powerDistance", "name": "Power distance", "score": 70, "low": "Flat, equal", "high": "Hierarchical", "example": "Elders speak first and their word carries weight."},
{"id": "individualism", "name": "Individualism", "score": 20, "low": "Group & family first", "high": "Self first", "example": "Relatives and clan are expected to help in hard times."},
{"id": "achievement", "name": "Achievement drive", "score": 55, "low": "Consensus, quality of life", "high": "Competition, success", "example": "Trading skill and success bring real respect."},
{"id": "uncertainty", "name": "Uncertainty avoidance", "score": 60, "low": "Relaxed with risk", "high": "Needs rules & security", "example": "Custom and faith give firm rules in an uncertain life."},
{"id": "longTerm", "name": "Long-term orientation", "score": 20, "low": "Tradition, quick results", "high": "Pragmatic, saves", "example": "Tradition and lineage are kept with care."},
{"id": "indulgence", "name": "Indulgence", "score": 30, "low": "Restrained", "high": "Enjoys life freely", "example": "Modesty and restraint are valued in public."},
{"id": "trust", "name": "Trust in strangers", "score": 15, "low": "Careful with strangers", "high": "Most people can be trusted", "note": "No survey covers the country. Life is built around clan and kin.", "example": "Trust runs through family and clan, though guests are fed and sheltered."},
],
traits: [
{"title": "Poetry", "text": "Verse settles quarrels, praises and mocks, and is widely memorised."},
{"title": "Hospitality", "text": "Guests and travellers are given food and milk."},
{"title": "Clan and kin", "text": "Many people can recite their forefathers back many generations."},
{"title": "Herding life", "text": "Camels are wealth, pride and a favourite subject of song."},
{"title": "Faith", "text": "Islam shapes the day, the calendar and family law."},
{"title": "Trade", "text": "Somali merchants and money transfer networks reach across the world."},
],
},
};
