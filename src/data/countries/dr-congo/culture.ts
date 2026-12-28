import type { Culture } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
import liboke from './dishes/liboke.jpg';
import moambe from './dishes/moambe.jpg';
import mikate from './dishes/mikate.jpg';
import primus from './drinks/primus.jpg';
import palmwine from './drinks/palmwine.jpg';
import tangawisi from './drinks/tangawisi.jpg';

export const culture: Culture = {
customs: { title: 'Customs', stats: [
{"label": "Languages", "value": "French", "note": "The official language. Lingala, Swahili, Kikongo and Tshiluba are the four national languages.", "confidence": "official", "source": {"name": "CIA World Factbook: Congo, Democratic Republic of the", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/africa/cg.json"}},
{"label": "National day", "value": "30 June", "note": "Independence from Belgium in 1960.", "confidence": "official", "source": {"name": "CIA World Factbook: Congo, Democratic Republic of the", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/africa/cg.json"}},
{"label": "UNESCO World Heritage sites", "value": "5", "year": "2026", "note": "Five natural sites, all in the forest or the eastern mountains.", "confidence": "official", "source": {"name": "Wikipedia: List of World Heritage Sites in the Democratic Republic of the Congo", "url": "https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_the_Democratic_Republic_of_the_Congo"}},
] },
heritage,
dress,
gastronomy: {
about: 'Built on cassava, plantain, maize and river fish, with greens and palm oil.',
ranking: { rank: 90, of: 100, score: 3.5, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ "course": "starter", "name": "Liboké", "detail": "Fish seasoned and steamed in a parcel of leaves over embers.", "imageCredit": 'Serein, CC BY-SA 3.0', "image": liboke },
{ "course": "main", "name": "Poulet à la moambe", "detail": "Chicken stewed in a rich palm nut sauce, served with rice, fufu or cassava bread.", "imageCredit": 'Brigade Piron, CC BY-SA 4.0', "image": moambe },
{ "course": "dessert", "name": "Mikate", "detail": "Small fried dough balls, sweet and soft, sold on street corners.", "imageCredit": 'Afrolems ; cropped by Off-shell, CC BY-SA 4.0', "image": mikate },
],
drinks: [
{ "name": "Primus", "kind": "Beer", "detail": "A lager brewed in the country for about a century, often sold in big bottles.", "imageCredit": 'Rahul Tilak, CC BY-SA 4.0', "image": primus },
{ "name": "Palm wine", "kind": "Wine", "detail": "Sweet sap tapped from palm trees that ferments within hours.", "imageCredit": 'Dhruvarahjs at ml.wikipedia, CC BY 3.0', "image": palmwine },
{ "name": "Tangawisi", "kind": "Soft drink", "detail": "A fiery cold drink of pounded ginger, lemon and sugar.", "imageCredit": 'congerdesign, CC0', "image": tangawisi },
],
},
music: [{"name": "Congolese rumba", "detail": "Guitar-driven dance music, on the UNESCO heritage list since 2021."}, {"name": "Soukous", "detail": "A faster offshoot with bright, looping guitar lines."}, {"name": "Ndombolo", "detail": "Hip-swinging dance style popular since the 1990s."}, {"name": "Gospel", "detail": "A huge church music scene."}, {"name": "Congotronics", "detail": "Amplified thumb pianos played by Kinshasa groups such as Konono Nº1."}, {"name": "Franco and OK Jazz", "detail": "The guitarist and band that shaped the sound for three decades."}],
history: [{"year": "c. 1390", "event": "The Kingdom of Kongo takes shape around the lower Congo River."}, {"year": "1885", "event": "King Leopold II of Belgium takes the Congo Free State as his personal domain, run with brutal forced labour."}, {"year": "1908", "event": "After an international outcry, Belgium takes over as colonial ruler."}, {"year": "1960", "event": "Independence; crisis follows and Prime Minister Patrice Lumumba is killed in 1961."}, {"year": "1965", "event": "Mobutu takes power and later renames the country Zaire."}, {"year": "1997", "event": "Laurent-Désiré Kabila overthrows Mobutu; wars drawing in several states follow."}, {"year": "2019", "event": "Félix Tshisekedi takes office in the first peaceful handover of power."}, {"year": "2025", "event": "The M23 armed group takes Goma and Bukavu; peace accords are signed but fighting goes on."}],
// Estimated: no published Hofstede scores or recent trust survey for DR Congo; values judged from regional comparisons.
behaviour: {
source: { name: 'Hofstede dimension framework; no published country scores', url: 'https://geerthofstede.com/research-and-vsm/dimension-data-matrix/' },
dimensions: [
{"id": "powerDistance", "name": "Power distance", "score": 80, "low": "Flat, equal", "high": "Hierarchical", "example": "Elders, chiefs and bosses are shown marked respect."},
{"id": "individualism", "name": "Individualism", "score": 20, "low": "Group & family first", "high": "Self first", "example": "Those who earn are expected to help a wide circle of relatives."},
{"id": "achievement", "name": "Achievement drive", "score": 45, "low": "Consensus, quality of life", "high": "Competition, success", "example": "Standing matters, and so does being generous."},
{"id": "uncertainty", "name": "Uncertainty avoidance", "score": 60, "low": "Relaxed with risk", "high": "Needs rules & security", "example": "Improvising is a daily skill, while faith offers certainty."},
{"id": "longTerm", "name": "Long-term orientation", "score": 20, "low": "Tradition, quick results", "high": "Pragmatic, saves", "example": "Custom is honoured and present needs come first."},
{"id": "indulgence", "name": "Indulgence", "score": 50, "low": "Restrained", "high": "Enjoys life freely", "example": "Music, dress and celebration bring joy despite hardship."},
{"id": "trust", "name": "Trust in strangers", "score": 10, "low": "Careful with strangers", "high": "Most people can be trusted", "example": "People rely first on family, church and neighbours."},
],
traits: [{"title": "Greetings", "text": "Asking after health and family comes before any business."}, {"title": "Style", "text": "Sharp dressing is an art, above all among the sapeurs of Kinshasa."}, {"title": "Débrouillardise", "text": "Article 15, a joke about an imaginary law, means fend for yourself."}, {"title": "Music", "text": "Rumba is played in bars, churches take up its rhythms and bands set fashions."}, {"title": "Faith", "text": "Churches fill much of social life."}, {"title": "Football", "text": "The Leopards, the national team, draw passionate crowds."}],
},
};
