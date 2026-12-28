import type { Culture } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import samsa from './dishes/samsa.jpg';
import to from './dishes/to.jpg';
import degue from './dishes/degue.jpg';
import zoomKoom from './drinks/zoom-koom.jpg';
import dolo from './drinks/dolo.jpg';
import bissap from './drinks/bissap.jpg';

export const culture: Culture = {
customs: { title: 'Customs', stats: [
{"label": "Languages", "value": "National languages", "note": "Made official by a change to the constitution in 2023, with French and English as working languages. Mooré is the most widely spoken, then Fula and Dyula.", "confidence": "estimate", "source": {"name": "Wikipedia: Languages of Burkina Faso", "url": "https://en.wikipedia.org/wiki/Languages_of_Burkina_Faso"}},
{"label": "National day", "value": "11 December", "note": "Republic Day, marking self-rule within the French Community in 1958.", "confidence": "official", "source": {"name": "CIA World Factbook: Burkina Faso", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/africa/uv.json"}},
{"label": "UNESCO World Heritage sites", "value": "4", "year": "2026", "note": "The newest, the Royal Court of Tiébélé, was listed in 2024.", "confidence": "official", "source": {"name": "Wikipedia: List of World Heritage Sites in Burkina Faso", "url": "https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Burkina_Faso"}},
] },
heritage,
dress,
gastronomy: {
about: 'A cuisine of grains and sauces: millet, sorghum, maize and rice, with leaves, okra, groundnuts and beans, and grilled meat by the roadside.',
ranking: { rank: 50, of: 100, score: 4.0, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ course: 'starter', name: "Samsa", detail: "Small golden fritters of ground beans, eaten hot with chilli.", image: samsa, imageCredit: 'AkinkuotuFunmi, CC BY-SA 4.0' },
{ course: 'main', name: "Tô", detail: "A firm porridge of millet, sorghum or maize, dipped into a sauce of leaves or okra.", image: to, imageCredit: '' },
{ course: 'dessert', name: "Dèguè", detail: "Little grains of millet in sweetened soured milk, served cold.", image: degue, imageCredit: 'Atamari, CC BY-SA 3.0' },
],
drinks: [
{ name: "Dolo", kind: "Beer", image: dolo, frame: 'drawn', imageCredit: '', detail: "A cloudy sorghum beer, brewed mostly by women and drunk from calabashes." },
{ name: "Zoom-koom", kind: "Soft drink", image: zoomKoom, frame: 'drawn', imageCredit: '', detail: "Millet flour and water with ginger and tamarind, offered to guests." },
{ name: "Bissap", kind: "Soft drink", image: bissap, frame: 'drawn', imageCredit: '', detail: "A deep red drink of hibiscus flowers, served cold and sweet." },
],
},
music: [{"name": "Balafon music", "detail": "Wooden xylophones over gourds, central to the south-west."}, {"name": "Mossi court drums", "detail": "Drummers recite royal history with calabash and talking drums."}, {"name": "Warba", "detail": "A fast Mossi dance with rolling hips and sharp rhythm."}, {"name": "Djembe ensembles", "detail": "Hand drums and percussion, carried abroad by groups such as Farafina."}, {"name": "Liwaga", "detail": "A Mossi dance style taken up in modern pop."}, {"name": "Burkinabè rap", "detail": "Outspoken hip hop that has often voiced political protest."}],
history: [{"year": "1400s", "event": "Mossi kingdoms, led by Ouagadougou and Yatenga, grow strong on the central plateau."}, {"year": "1896", "event": "France takes Ouagadougou and soon brings the region under colonial rule."}, {"year": "1919", "event": "The colony of Upper Volta is created; it is split up in 1932 and restored in 1947."}, {"year": "1960", "event": "Upper Volta becomes independent on 5 August."}, {"year": "1983", "event": "Captain Thomas Sankara takes power and launches a revolution."}, {"year": "1984", "event": "The country is renamed Burkina Faso."}, {"year": "1987", "event": "Sankara is killed in a coup that brings Blaise Compaoré to power."}, {"year": "2014", "event": "A popular uprising ends Compaoré’s 27 years in office."}],
behaviour: {
source: { name: 'Geert Hofstede, dimension data matrix (6 dimensions)', url: 'https://geerthofstede.com/research-and-vsm/dimension-data-matrix/' },
dimensions: [
{"id": "powerDistance", "name": "Power distance", "score": 70, "low": "Flat, equal", "high": "Hierarchical", "example": "Elders and chiefs are addressed with marked respect."},
{"id": "individualism", "name": "Individualism", "score": 15, "low": "Group & family first", "high": "Self first", "example": "The wider family shares costs, meals and duties."},
{"id": "achievement", "name": "Achievement drive", "score": 50, "low": "Consensus, quality of life", "high": "Competition, success", "example": "Success matters, and so does keeping the peace."},
{"id": "uncertainty", "name": "Uncertainty avoidance", "score": 55, "low": "Relaxed with risk", "high": "Needs rules & security", "example": "Custom guides behaviour, with room to improvise."},
{"id": "longTerm", "name": "Long-term orientation", "score": 27, "low": "Tradition, quick results", "high": "Pragmatic, saves", "example": "Ancestral custom carries real weight."},
{"id": "indulgence", "name": "Indulgence", "score": 18, "low": "Restrained", "high": "Enjoys life freely", "example": "Modesty and restraint are valued in daily conduct."},
{"id": "trust", "name": "Trust in strangers", "score": 15, "low": "Careful with strangers", "high": "Most people can be trusted", "year": "2007", "note": "Share saying \"most people can be trusted\" (World Values Survey).", "source": {"name": "Our World in Data: self-reported trust attitudes", "url": "https://ourworldindata.org/grapher/self-reported-trust-attitudes"}, "example": "Few say that most people can be trusted."},
],
traits: [{"title": "Joking kinship", "text": "Certain peoples and families may tease one another freely, which defuses tension."}, {"title": "Long greetings", "text": "Asking after health, family and work comes before business."}, {"title": "Hospitality", "text": "A visitor is offered water first, then food."}, {"title": "Cinema", "text": "Ouagadougou hosts FESPACO, Africa’s great film festival."}, {"title": "Cycling", "text": "Bicycles and mopeds fill the streets, and the Tour du Faso draws crowds."}, {"title": "Craft", "text": "Bronze casting, weaving and leatherwork are widely admired."}],
},
};
