import type { Culture, Source } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import dovga from './dishes/dovga.jpg';
import plov from './dishes/plov.jpg';
import shekerbura from './dishes/shekerbura.jpg';
import tea from './drinks/tea.jpg';
import ayran from './drinks/ayran.jpg';
import sherbet from './drinks/sherbet.jpg';

const FB: Source = {"name": "CIA World Factbook: Azerbaijan", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/aj.json"};

export const culture: Culture = {
customs: { title: 'Customs', stats: [
{"label": "Languages", "value": "Azerbaijani", "note": "A Turkic language close to Turkish. Russian is widely spoken, and Lezgin, Talysh and others are used locally.", "confidence": "official", "source": FB},
{"label": "National day", "value": "28 May", "note": "Independence Day, marking the democratic republic of 1918.", "confidence": "official", "source": FB},
{"label": "UNESCO World Heritage sites", "value": "5", "year": "2026", "confidence": "official", "source": {"name": "Wikipedia: List of World Heritage Sites in Azerbaijan", "url": "https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Azerbaijan"}},
] },
heritage,
dress,
gastronomy: {
about: 'Herbs, saffron rice, lamb and fruit, with Persian and Turkish links and dishes that change from region to region.',
ranking: { rank: 50, of: 100, score: 4.0, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ course: 'starter', name: "Dovga", detail: "A warm or cold soup of yoghurt, rice and fresh herbs.", image: dovga, imageCredit: 'Moonsun1981, CC BY-SA 3.0' },
{ course: 'main', name: "Plov", detail: "Saffron rice served with meat, dried fruit and chestnuts, often under a golden crust.", image: plov, imageCredit: 'Miansari66, CC0' },
{ course: 'dessert', name: "Shekerbura", detail: "Half-moon pastries filled with nuts and sugar, patterned by hand for Novruz.", image: shekerbura, imageCredit: 'Liya Pyatakova, CC BY-SA 4.0' },
],
drinks: [
{ name: "Black tea", kind: "Hot drink", detail: "Served strong in pear-shaped glasses with jam, lemon or sugar lumps.", image: tea, imageCredit: 'azerbaijani photographer, CC BY-SA 4.0' },
{ name: "Sherbet", kind: "Soft drink", image: sherbet, frame: 'drawn', imageCredit: '', detail: "A cool sweet drink of fruit, herbs or saffron, poured at weddings and feasts." },
{ name: "Ayran", kind: "Soft drink", detail: "Yoghurt thinned with water and salted, often with herbs.", image: ayran, imageCredit: 'Mavigogun, CC BY-SA 3.0' },
],
},
music: [
{"name": "Mugham", "detail": "Improvised classical song with tar and kamancha, on the UNESCO heritage list."},
{"name": "Ashiq songs", "detail": "Wandering bards who sing epics to the saz lute."},
{"name": "Opera", "detail": "Uzeyir Hajibeyov joined mugham with European opera."},
{"name": "Jazz mugham", "detail": "Vagif Mustafazadeh blended Baku jazz with mugham."},
{"name": "Meykhana", "detail": "Quick-fire improvised rhymes, traded like a duel."},
{"name": "Pop", "detail": "Modern stars; the country won Eurovision in 2011."},
],
history: [
{"year": "4th century BC", "event": "The kingdom of Caucasian Albania takes shape in the north."},
{"year": "7th century", "event": "Arab conquest brings Islam."},
{"year": "1501", "event": "Shah Ismail I founds the Safavid state and makes Shia Islam its faith."},
{"year": "1828", "event": "After wars with Persia, the Russian Empire holds the north."},
{"year": "1918", "event": "A democratic republic is declared; the Red Army takes it in 1920."},
{"year": "1991", "event": "Independence from the Soviet Union, amid war with Armenia over Nagorno-Karabakh."},
{"year": "2023", "event": "After the 2020 war and a 2023 offensive, Azerbaijan controls Karabakh; most Armenians leave."},
{"year": "2025", "event": "Leaders of Azerbaijan and Armenia sign a joint peace declaration in Washington."},
],
behaviour: {
// Hofstede scores are not verified against a published page: cyborlink and geerthofstede were unreachable. Treat the six as estimates.
source: {"name": "Geert Hofstede, dimension data matrix (6 dimensions)", "url": "https://geerthofstede.com/research-and-vsm/dimension-data-matrix/"},
dimensions: [
{"id": "powerDistance", "name": "Power distance", "score": 85, "low": "Flat, equal", "high": "Hierarchical", "example": "Elders and bosses are rarely contradicted."},
{"id": "individualism", "name": "Individualism", "score": 28, "low": "Group & family first", "high": "Self first", "example": "Relatives are expected to help one another."},
{"id": "achievement", "name": "Achievement drive", "score": 50, "low": "Consensus, quality of life", "high": "Competition, success", "example": "Success and good relations both count."},
{"id": "uncertainty", "name": "Uncertainty avoidance", "score": 88, "low": "Relaxed with risk", "high": "Needs rules & security", "example": "Custom and clear rules give a sense of safety."},
{"id": "longTerm", "name": "Long-term orientation", "score": 61, "low": "Tradition, quick results", "high": "Pragmatic, saves", "example": "Families plan and save for weddings and children."},
{"id": "indulgence", "name": "Indulgence", "score": 22, "low": "Restrained", "high": "Enjoys life freely", "example": "Modesty and self-control are valued in public."},
{"id": "trust", "name": "Trust in strangers", "score": 26, "low": "Careful with strangers", "high": "Most people can be trusted", "year": "2022", "note": "Share saying \"most people can be trusted\" (Integrated Values Surveys).", "example": "About one in four say most people can be trusted.", "source": {"name": "Our World in Data: self-reported trust attitudes", "url": "https://ourworldindata.org/grapher/self-reported-trust-attitudes"}},
],
traits: [
{"title": "Hospitality", "text": "A guest is offered tea before any business."},
{"title": "Respect for elders", "text": "Older people are greeted first and listened to."},
{"title": "Novruz", "text": "The spring new year is marked with bonfires, sweets and visits."},
{"title": "Family", "text": "Weddings are large and family ties strong."},
{"title": "Poetry", "text": "Poets such as Nizami and Fuzuli are widely honoured."},
{"title": "Chess and wrestling", "text": "Both are sources of national pride."},
],
},
};
