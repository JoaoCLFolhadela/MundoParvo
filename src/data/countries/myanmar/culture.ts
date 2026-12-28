import type { Culture, Source } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import lahpetthoke from './dishes/lahpetthoke.jpg';
import mohinga from './dishes/mohinga.jpg';
import shweyinaye from './dishes/shweyinaye.jpg';
import milktea from './drinks/milktea.jpg';
import toddy from './drinks/toddy.jpg';
import beer from './drinks/beer.jpg';

const FB: Source = { name: "CIA World Factbook: Burma", url: "https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/bm.json" };

export const culture: Culture = {
customs: { title: 'Customs', stats: [
{ label: 'Languages', value: 'Burmese', note: 'The official language. Shan, Karen, Rakhine, Mon, Kachin, Chin and many other languages are spoken.', confidence: 'official', source: FB },
{ label: 'National day', value: '4 January', note: 'Independence from Britain in 1948.', confidence: 'official', source: FB },
{"label": "UNESCO World Heritage sites", "value": "2", "year": "2026", "note": "Both are cultural sites.", "confidence": "official", "source": {"name": "Wikipedia: List of World Heritage Sites in Myanmar", "url": "https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Myanmar"}},
] },
heritage,
dress,
gastronomy: {
about: 'Rice with curries, soups and salads, seasoned with fish paste and influenced by Indian, Chinese and Thai neighbours.',
ranking: { rank: 50, of: 100, score: 4.0, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ course: "starter", name: "Lahpet thoke", detail: "Pickled tea leaves tossed with crunchy beans, nuts, garlic and tomato.", image: lahpetthoke, imageCredit: 'Wagaung, CC BY-SA 3.0' },
{ course: "main", name: "Mohinga", detail: "Rice noodles in a fish broth with lemongrass, often eaten for breakfast.", image: mohinga, imageCredit: 'Foxy1219, CC BY-SA 4.0' },
{ course: "dessert", name: "Shwe yin aye", detail: "A cold bowl of coconut milk with jellies, sago, sticky rice and bread.", image: shweyinaye, imageCredit: 'Wagaung at English Wikipedia, CC BY-SA 3.0' },
],
drinks: [
{ name: "Laphet yay", kind: "Hot drink", detail: "Strong black tea with condensed milk, the heart of the teashop.", image: milktea, imageCredit: 'Mydaydream89, CC BY-SA 3.0' },
{ name: "Htan yay", kind: "Palm wine", detail: "Sweet or lightly fermented sap of the toddy palm.", image: toddy, imageCredit: 'Dhruvarahjs at ml.wikipedia, CC BY 3.0' },
{ name: "Myanmar Beer", kind: "Beer", detail: "The best-known local lager.", image: beer, imageCredit: 'Dan arndt, CC BY-SA 4.0' },
],
},
music: [
{"name": "Saing waing", "detail": "An ensemble led by a ring of tuned drums, played at festivals and shows."},
{"name": "Saung gauk", "detail": "The curved Burmese harp, a symbol of court music."},
{"name": "Mahagita", "detail": "The collection of classical songs."},
{"name": "Hne", "detail": "A loud, bright oboe that leads festival music."},
{"name": "Pattala", "detail": "A bamboo xylophone."},
{"name": "Mono", "detail": "Modern songs that set Burmese words to foreign tunes and local ones."},
{"name": "Rock and hip hop", "detail": "Popular with the young, and sometimes a voice of protest."},
],
history: [
{"year": "1044", "event": "King Anawrahta takes the throne of Bagan and builds the first great Burmese kingdom."},
{"year": "1752", "event": "Alaungpaya founds the last royal dynasty, the Konbaung."},
{"year": "1885", "event": "Britain completes its conquest and ends the monarchy."},
{"year": "1948", "event": "The Union of Burma becomes independent."},
{"year": "1962", "event": "General Ne Win seizes power, beginning decades of military rule."},
{"year": "1988", "event": "A mass uprising for democracy is crushed by the army."},
{"year": "2015", "event": "Aung San Suu Kyi’s party wins a landslide, leading to a civilian-led government."},
{"year": "2021", "event": "The army removes the elected government, and civil war spreads."},
],
// No published Hofstede scores for Myanmar: the six dimensions are estimated from regional patterns and cultural descriptions.
behaviour: {
source: { name: 'Mundo Parvo assessment, after Geert Hofstede’s six dimensions', url: 'https://geerthofstede.com/research-and-vsm/dimension-data-matrix/' },
dimensions: [
{"id": "powerDistance", "name": "Power distance", "score": 75, "low": "Flat, equal", "high": "Hierarchical", "example": "Elders, monks and officials are addressed with marked respect."},
{"id": "individualism", "name": "Individualism", "score": 25, "low": "Group & family first", "high": "Self first", "example": "Family and community ties come before personal plans."},
{"id": "achievement", "name": "Achievement drive", "score": 40, "low": "Consensus, quality of life", "high": "Competition, success", "example": "Modesty is valued more than open competition."},
{"id": "uncertainty", "name": "Uncertainty avoidance", "score": 55, "low": "Relaxed with risk", "high": "Needs rules & security", "example": "Custom and astrology help guide big decisions."},
{"id": "longTerm", "name": "Long-term orientation", "score": 45, "low": "Tradition, quick results", "high": "Pragmatic, saves", "example": "Tradition weighs heavily, alongside daily needs."},
{"id": "indulgence", "name": "Indulgence", "score": 45, "low": "Restrained", "high": "Enjoys life freely", "example": "Everyday manners are reserved, while festivals are joyful."},
{"id": "trust", "name": "Trust in strangers", "score": 15, "low": "Careful with strangers", "high": "Most people can be trusted", "year": "2022", "note": "Share saying \"most people can be trusted\" (Integrated Values Surveys).", "example": "About one person in seven says most people can be trusted.", "source": {"name": "Our World in Data: self-reported trust attitudes", "url": "https://ourworldindata.org/grapher/self-reported-trust-attitudes"}},
],
traits: [
{"title": "Teashops", "text": "Low stools and endless talk over sweet tea."},
{"title": "Merit", "text": "Giving to monks and pagodas is a central part of life."},
{"title": "Thanaka", "text": "A pale paste ground from bark, worn on the face for beauty and against the sun."},
{"title": "Politeness", "text": "Ana, a reluctance to trouble or embarrass others, shapes much behaviour."},
{"title": "Birth day of the week", "text": "The weekday of birth matters for names and shrine visits."},
{"title": "Water festival", "text": "Thingyan, the April new year, is celebrated by drenching one another."},
],
},
};
