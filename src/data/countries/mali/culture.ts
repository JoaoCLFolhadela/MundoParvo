import type { Culture } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import alloco from './dishes/alloco.jpg';
import tigadegena from './dishes/tigadegena.jpg';
import degue from './dishes/degue.jpg';
import bissap from './drinks/bissap.jpg';
import gingerJuice from './drinks/ginger-juice.jpg';
import attaya from './drinks/attaya.jpg';

export const culture: Culture = {
customs: { title: 'Customs', stats: [
{"label": "Languages", "value": "13 Malian languages", "year": "2023", "note": "The 2023 constitution makes the national languages official, with French as the working language. Bambara is the most widely spoken.", "confidence": "official", "source": {"name": "Constitution of Mali (2023), article 31, via Wikipedia", "url": "https://en.wikipedia.org/wiki/Languages_of_Mali"}},
{"label": "National day", "value": "22 September", "note": "Independence Day, marking 1960.", "confidence": "official", "source": {"name": "CIA World Factbook: Mali", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ml.json"}},
{"label": "UNESCO World Heritage sites", "value": "4", "year": "2026", "confidence": "official", "source": {"name": "Wikipedia: List of World Heritage Sites in Mali", "url": "https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Mali"}},
] },
heritage,
dress,
gastronomy: {
about: 'Built on millet, rice, sorghum and maize, eaten with sauces of peanut or leaves, with river fish along the Niger.',
ranking: { rank: 50, of: 100, score: 4.0, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ course: 'starter', name: "Alloco", detail: "Ripe plantain fried golden, often with chilli sauce and onion.", image: alloco, imageCredit: '' },
{ course: 'main', name: "Tigadèguèna", detail: "Meat and vegetables simmered in a thick peanut sauce, served over rice.", image: tigadegena, imageCredit: 'Marshiayers, CC0' },
{ course: 'dessert', name: "Dèguè", detail: "Grains of millet in sweetened sour milk or yoghurt.", image: degue, imageCredit: '' },
],
drinks: [
{ name: "Dabileni", kind: "Soft drink", detail: "A cold red drink of hibiscus flowers, sweetened and often minted.", image: bissap, imageCredit: 'Emna Mizouni, CC BY-SA 4.0' },
{ name: "Ginger juice", kind: "Soft drink", image: gingerJuice, frame: 'drawn', imageCredit: '', detail: "Fresh ginger with sugar and lemon, sharp and fiery." },
{ name: "Attaya", kind: "Hot drink", image: attaya, frame: 'drawn', imageCredit: '', detail: "Strong sweet green tea, brewed in three slow rounds among friends." },
],
},
music: [{"name": "Griot song", "detail": "Hereditary singers and praise-keepers who carry history in music."}, {"name": "Kora", "detail": "A 21-string harp-lute; Toumani Diabaté made it widely known."}, {"name": "Desert blues", "detail": "Guitar music of the north, linked to Ali Farka Touré and to Tinariwen."}, {"name": "Wassoulou", "detail": "Women-led songs of the south, with Oumou Sangaré as its star."}, {"name": "Ngoni", "detail": "A small plucked lute, an ancestor of the banjo."}, {"name": "Balafon", "detail": "A wooden xylophone with gourd resonators."}, {"name": "Afro-pop", "detail": "Salif Keita took Mandé singing to world stages."}],
history: [{"year": "1235", "event": "Sundiata Keita wins at Kirina and founds the Mali Empire."}, {"year": "1324", "event": "Mansa Musa makes his famous pilgrimage to Mecca, spending much gold."}, {"year": "1591", "event": "A Moroccan army defeats the Songhai Empire at Tondibi."}, {"year": "1890s", "event": "France completes its conquest; the land becomes French Sudan."}, {"year": "1960", "event": "Independence, with Modibo Keïta as first president."}, {"year": "1991", "event": "Moussa Traoré is overthrown and multiparty democracy follows."}, {"year": "2012", "event": "A rebellion in the north and a coup open a long war."}, {"year": "2020", "event": "Soldiers take power; a second coup in 2021 puts Assimi Goïta at the head."}],
// Power distance, individualism, achievement and uncertainty: no published score for Mali; estimated from Hofstede's West Africa regional figures.
// Long-term orientation and indulgence: Hofstede matrix values for Mali.
behaviour: {
source: { name: 'Geert Hofstede, dimension data matrix (6 dimensions)', url: 'https://geerthofstede.com/research-and-vsm/dimension-data-matrix/' },
dimensions: [{"id": "powerDistance", "name": "Power distance", "score": 77, "low": "Flat, equal", "high": "Hierarchical", "example": "Age and rank are shown real respect."}, {"id": "individualism", "name": "Individualism", "score": 20, "low": "Group & family first", "high": "Self first", "example": "The extended family shares homes, costs and duties."}, {"id": "achievement", "name": "Achievement drive", "score": 46, "low": "Consensus, quality of life", "high": "Competition, success", "example": "Harmony often counts as much as winning."}, {"id": "uncertainty", "name": "Uncertainty avoidance", "score": 54, "low": "Relaxed with risk", "high": "Needs rules & security", "example": "Custom guides life, with room to improvise."}, {"id": "longTerm", "name": "Long-term orientation", "score": 20, "low": "Tradition, quick results", "high": "Pragmatic, saves", "example": "Ancestry and tradition carry great weight."}, {"id": "indulgence", "name": "Indulgence", "score": 43, "low": "Restrained", "high": "Enjoys life freely", "example": "Joyful feasts and music sit beside strong social duties."}, {"id": "trust", "name": "Trust in strangers", "score": 15, "low": "Careful with strangers", "high": "Most people can be trusted", "year": "2010", "note": "Share saying \"most people can be trusted\" (Integrated Values Surveys).", "example": "Guests are welcomed warmly, but few say most people can be trusted.", "source": {"name": "Our World in Data: self-reported trust attitudes", "url": "https://ourworldindata.org/grapher/self-reported-trust-attitudes"}}],
traits: [{"title": "Greetings", "text": "Long exchanges of greetings, asking after family, come before business."}, {"title": "Joking cousins", "text": "Certain families and peoples tease each other freely, which eases tension."}, {"title": "Hospitality", "text": "Visitors are offered water, food and tea."}, {"title": "Griots", "text": "Speakers of family history still play a part at weddings and naming days."}, {"title": "Faith", "text": "Islam shapes the week and the year, alongside older customs."}, {"title": "Tea rounds", "text": "Friends linger over three glasses of green tea."}],
},
};
