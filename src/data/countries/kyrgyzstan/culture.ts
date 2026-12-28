import type { Culture } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import samsa from './dishes/samsa.jpg';
import beshbarmak from './dishes/beshbarmak.jpg';
import chakchak from './dishes/chakchak.jpg';
import kymyz from './drinks/kymyz.jpg';
import bozo from './drinks/bozo.jpg';
import maksym from './drinks/maksym.jpg';

export const culture: Culture = {
customs: { title: 'Customs', stats: [
{"label": "Languages", "value": "Kyrgyz, Russian", "note": "Kyrgyz is the state language and Russian an official one. Uzbek is widely spoken in the south.", "confidence": "official", "source": {"name": "CIA World Factbook: Kyrgyzstan", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/central-asia/kg.json"}},
{"label": "National day", "value": "31 August", "note": "Independence Day, marking the break with the Soviet Union in 1991.", "confidence": "official", "source": {"name": "CIA World Factbook: Kyrgyzstan", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/central-asia/kg.json"}},
{"label": "UNESCO World Heritage sites", "value": "3", "year": "2026", "note": "Two cultural and one natural.", "confidence": "official", "source": {"name": "Wikipedia: List of World Heritage Sites in Kyrgyzstan", "url": "https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Kyrgyzstan"}},
] },
heritage,
dress,
gastronomy: {
about: 'Herders’ food of meat, milk and dough, enriched by Uzbek, Dungan, Uyghur and Russian cooking.',
ranking: { rank: 80, of: 100, score: 4.0, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ course: "starter", name: "Samsa", detail: "Flaky baked pastry filled with meat and onion, sold hot from clay ovens.", image: samsa, imageCredit: 'Ji-Elle, CC BY-SA 4.0' },
{ course: "main", name: "Beshbarmak", detail: "Boiled meat shredded over flat noodles in broth, the great feast dish.", image: beshbarmak, imageCredit: 'Arthoum, CC BY-SA 4.0' },
{ course: "dessert", name: "Chak-chak", detail: "Small pieces of fried dough bound with honey and piled high.", image: chakchak, imageCredit: 'Solijon Solayev, CC BY-SA 4.0' },
],
drinks: [
{ name: "Kymyz", kind: "Fermented milk", detail: "Slightly sour, lightly alcoholic mare’s milk, fresh in summer.", image: kymyz, imageCredit: 'A.Savin, CC BY-SA 3.0' },
{ name: "Maksym", kind: "Soft drink", image: maksym, frame: 'drawn', imageCredit: '', detail: "A cool, slightly fizzy drink of fermented grain." },
{ name: "Bozo", kind: "Grain drink", detail: "A thick, mildly alcoholic winter drink made from grain.", image: bozo, imageCredit: 'FoPen, CC BY-SA 3.0' },
],
},
music: [
{"name": "Komuz", "detail": "The three-stringed wooden lute, the national instrument."},
{"name": "Manas recitation", "detail": "Singers chant the vast epic from memory, with no instrument."},
{"name": "Akyn song", "detail": "Poet-singers improvise verses and duel in words."},
{"name": "Kyl kiyak", "detail": "A two-stringed bowed fiddle with horsehair strings."},
{"name": "Temir ooz komuz", "detail": "A small metal jaw harp."},
{"name": "Kambarkan", "detail": "A much-loved family of komuz tunes."},
],
history: [
{"year": "840", "event": "The Yenisei Kyrgyz defeat the Uyghur Khaganate and build a steppe empire."},
{"year": "1876", "event": "Russia abolishes the Khanate of Kokand and rules the Kyrgyz lands."},
{"year": "1916", "event": "A revolt against the tsar’s draft is crushed and many flee to China."},
{"year": "1936", "event": "Kirghizia becomes a full republic of the Soviet Union."},
{"year": "1991", "event": "Kyrgyzstan declares independence."},
{"year": "2005", "event": "Protests topple President Askar Akayev."},
{"year": "2010", "event": "A second uprising ousts Kurmanbek Bakiyev, followed by ethnic violence in the south."},
{"year": "2021", "event": "A new constitution restores a strong presidency."},
],
behaviour: {
// No Hofstede scores are published for Kyrgyzstan: the six scores below are our own estimates,
// judged against neighbouring countries. Only the trust figure is measured.
source: { name: 'Geert Hofstede’s six dimensions, read from nearby countries', url: 'https://geerthofstede.com/research-and-vsm/dimension-data-matrix/' },
dimensions: [
{"id": "powerDistance", "name": "Power distance", "score": 85, "low": "Flat, equal", "high": "Hierarchical", "example": "Age and office are shown open deference."},
{"id": "individualism", "name": "Individualism", "score": 25, "low": "Group & family first", "high": "Self first", "example": "Relatives pool money for weddings and funerals."},
{"id": "achievement", "name": "Achievement drive", "score": 45, "low": "Consensus, quality of life", "high": "Competition, success", "example": "Standing with kin counts alongside personal success."},
{"id": "uncertainty", "name": "Uncertainty avoidance", "score": 70, "low": "Relaxed with risk", "high": "Needs rules & security", "example": "Custom guides how big life events are done."},
{"id": "longTerm", "name": "Long-term orientation", "score": 60, "low": "Tradition, quick results", "high": "Pragmatic, saves", "example": "Old customs are kept while many go abroad to earn."},
{"id": "indulgence", "name": "Indulgence", "score": 40, "low": "Restrained", "high": "Enjoys life freely", "example": "Feasting is generous, but duty to family comes first."},
{"id": "trust", "name": "Trust in strangers", "score": 13, "low": "Careful with strangers", "high": "Most people can be trusted", "year": "2022", "note": "Share saying \"most people can be trusted\" (Integrated Values Surveys).", "example": "Few say most people can be trusted, though kin are relied on.", "source": {"name": "Our World in Data: self-reported trust attitudes", "url": "https://ourworldindata.org/grapher/self-reported-trust-attitudes"}},
],
traits: [
{"title": "Hospitality", "text": "Guests are seated in the place of honour and offered bread and tea."},
{"title": "Respect for elders", "text": "Older people are greeted first and have the last word."},
{"title": "Kinship", "text": "Knowing one’s forefathers and clan still matters."},
{"title": "Life with horses", "text": "Riding games such as kok-boru draw large crowds."},
{"title": "Yurt culture", "text": "Felt tents still go up on summer pastures and for feasts and funerals."},
{"title": "Craft", "text": "Women make bright felt carpets called shyrdak."},
],
},
};
