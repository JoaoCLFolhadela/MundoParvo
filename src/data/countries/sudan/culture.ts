import type { Culture } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import salata from './dishes/salataaswad.jpg';
import kisra from './dishes/kisra.jpg';
import basbousa from './dishes/basbousa.jpg';
import karkade from './drinks/karkade.jpg';
import jabana from './drinks/jabana.jpg';
import hilumur from './drinks/hilumur.jpg';

export const culture: Culture = {
customs: { title: 'Customs', stats: [
{"label": "Languages", "value": "Arabic, English", "note": "The two official languages. Arabic is the common tongue; Beja, Fur, Nubian and many other languages are also spoken.", "confidence": "official", "source": {"name": "CIA World Factbook: Sudan", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/africa/su.json"}},
{"label": "National day", "value": "1 January", "note": "Independence Day, marking the end of British and Egyptian rule in 1956.", "confidence": "official", "source": {"name": "CIA World Factbook: Sudan", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/africa/su.json"}},
{"label": "UNESCO World Heritage sites", "value": "3", "year": "2026", "note": "Two ancient sites and one in the Red Sea.", "confidence": "official", "source": {"name": "Wikipedia: List of World Heritage Sites in Sudan", "url": "https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Sudan"}}
] },
heritage,
dress,
gastronomy: {
about: 'Built on sorghum and millet flatbreads and porridges eaten with stews, with peanuts, okra and dried meat, and Nile and Arab influences.',
ranking: { rank: 80, of: 100, score: 3.5, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ course: 'starter', name: 'Salata aswad', detail: 'Mashed aubergine with peanut butter, garlic and chilli.', image: salata, imageCredit: 'Dominik HES, CC BY-SA 3.0 cz' },
{ course: 'main', name: 'Kisra with mullah', detail: 'Thin fermented sorghum bread with a stew of meat or dried okra.', image: kisra, imageCredit: 'Mohamed Elfatih Hamadien, CC BY-SA 4.0' },
{ course: 'dessert', name: 'Basbousa', detail: 'Semolina cake soaked in syrup.', image: basbousa, imageCredit: 'stu_spivack, CC BY-SA 2.0' },
],
drinks: [
{ name: 'Karkade', kind: 'Soft drink', detail: 'Deep red hibiscus tea, often served cold.', image: karkade, imageCredit: 'Nsfcom, CC BY-SA 4.0' },
{ name: 'Jabana coffee', kind: 'Hot drink', detail: 'Strong spiced coffee poured from a small clay pot.', image: jabana, imageCredit: 'Alzain Mohammed, CC BY-SA 4.0' },
{ name: 'Hilu-mur', kind: 'Soft drink', detail: 'A sweet-sour Ramadan drink made from sprouted, spiced sorghum.', image: hilumur, imageCredit: 'Dominik HES, CC BY-SA 3.0 cz' },
],
},
music: [
{"name": "Haqiba", "detail": "Early twentieth-century urban songs from Omdurman."},
{"name": "Modern Sudanese song", "detail": "Oud, violins and the five-note scale, with singers such as Mohammed Wardi."},
{"name": "Aghani al-banat", "detail": "Lively girls’ songs sung to hand drums at weddings."},
{"name": "Madih", "detail": "Sufi praise songs with drums."},
{"name": "Nubian music", "detail": "Songs of the north in Nubian languages."},
{"name": "Sudanese jazz", "detail": "Dance bands that mixed brass and electric guitar, led by Sharhabil Ahmed."},
],
history: [
{"year": "About 2500 BCE", "event": "The Kingdom of Kerma rises on the Nile."},
{"year": "8th century BCE", "event": "Kings of Kush conquer Egypt and rule as its 25th dynasty."},
{"year": "6th century CE", "event": "The Nubian kingdoms become Christian."},
{"year": "1821", "event": "Forces of Muhammad Ali of Egypt invade."},
{"year": "1885", "event": "The Mahdi’s followers take Khartoum."},
{"year": "1956", "event": "Independence from Britain and Egypt."},
{"year": "2011", "event": "South Sudan becomes independent."},
{"year": "2023", "event": "War breaks out between the army and the Rapid Support Forces."},
],
behaviour: {
source: { name: 'Geert Hofstede: scores for the Arab country group', url: 'https://geerthofstede.com/research-and-vsm/dimension-data-matrix/' },
// Estimates: Hofstede publishes no score for Sudan. The six dimensions borrow the Arab country group
// (long term and indulgence are placed by analogy); trust in strangers is a judgement, with no survey found.
dimensions: [
{"id": "powerDistance", "name": "Power distance", "score": 80, "low": "Flat, equal", "high": "Hierarchical", "note": "Sudan has no score of its own; this follows the wider Arab region.", "example": "Elders and people of rank are shown marked respect."},
{"id": "individualism", "name": "Individualism", "score": 38, "low": "Group & family first", "high": "Self first", "note": "Sudan has no score of its own; this follows the wider Arab region.", "example": "The extended family and community share burdens, as war has shown."},
{"id": "achievement", "name": "Achievement drive", "score": 53, "low": "Consensus, quality of life", "high": "Competition, success", "note": "Sudan has no score of its own; this follows the wider Arab region.", "example": "Personal success matters, alongside generosity and good standing."},
{"id": "uncertainty", "name": "Uncertainty avoidance", "score": 68, "low": "Relaxed with risk", "high": "Needs rules & security", "note": "Sudan has no score of its own; this follows the wider Arab region.", "example": "Custom and faith give a steady frame to daily life."},
{"id": "longTerm", "name": "Long-term orientation", "score": 23, "low": "Tradition, quick results", "high": "Pragmatic, saves", "note": "Sudan has no score of its own; this follows the wider Arab region.", "example": "Tradition and religious custom carry great weight."},
{"id": "indulgence", "name": "Indulgence", "score": 34, "low": "Restrained", "high": "Enjoys life freely", "note": "Sudan has no score of its own; this follows the wider Arab region.", "example": "Modest conduct is valued, while weddings are long and joyful."},
{"id": "trust", "name": "Trust in strangers", "score": 20, "low": "Careful with strangers", "high": "Most people can be trusted", "note": "A rough placing: the main world surveys give no figure for Sudan.", "example": "Guests are welcomed warmly, but trust runs mainly through family and community."},
],
traits: [
{"title": "Hospitality", "text": "Guests are offered food and drink, and neighbours share meals."},
{"title": "Long greetings", "text": "Greetings take time, with questions about health and family."},
{"title": "Coffee and tea", "text": "Tea sellers, mostly women, are fixtures of street life."},
{"title": "Sufi devotion", "text": "Sufi orders gather to chant and drum, famously on Fridays in Omdurman."},
{"title": "Mutual aid", "text": "Nafeer is the custom of pooling work for a neighbour or the community."},
{"title": "Football", "text": "The clubs Al-Hilal and Al-Merrikh have a fierce rivalry."},
],
},
};
