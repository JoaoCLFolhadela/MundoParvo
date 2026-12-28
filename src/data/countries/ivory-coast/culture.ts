import type { Culture } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import aloco from './dishes/aloco.jpg';
import attieke from './dishes/attieke.jpg';
import degue from './dishes/degue.jpg';
import bandji from './drinks/bandji.jpg';
import bissap from './drinks/bissap.jpg';
import gnamakoudji from './drinks/gnamakoudji.jpg';

export const culture: Culture = { customs: { title: 'Customs', stats: [
{ label: 'Languages', value: 'French', note: 'The official language. Some sixty other languages are spoken, and Dioula is widely used for trade.', confidence: 'official', source: { name: 'CIA World Factbook: Côte d’Ivoire', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/iv.json' } },
{ label: 'National day', value: '7 August', note: 'Independence from France in 1960.', confidence: 'official', source: { name: 'CIA World Factbook: Côte d’Ivoire', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/iv.json' } },
{ label: 'UNESCO World Heritage sites', value: '5', year: '2026', confidence: 'official', source: { name: 'Wikipedia: List of World Heritage Sites in Côte d’Ivoire', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_C%C3%B4te_d%27Ivoire' } },
] }, heritage, dress, gastronomy: { about: 'Built on cassava, plantain, yam and rice, with rich sauces, grilled fish and chicken, and lively open-air eateries called maquis.', ranking: { rank: 50, of: 100, score: 4.0, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } }, dishes: [
{ course: 'starter', name: 'Alloco', detail: 'Ripe plantain fried until golden, often with chilli sauce and onion.', image: aloco, imageCredit: 'Krista, CC BY 2.0' },
{ course: 'main', name: 'Attiéké with fish', detail: 'Fluffy steamed grains of fermented cassava with grilled fish, tomato and onion.', image: attieke, imageCredit: 'Serein, CC BY-SA 3.0' },
{ course: 'dessert', name: 'Dèguè', detail: 'Millet grains in sweetened yoghurt, eaten cold.', image: degue, imageCredit: 'Atamari, CC BY-SA 3.0' },
], drinks: [
{ name: 'Bandji', kind: 'Palm wine', detail: 'Sweet sap tapped from palm trees that ferments within hours.', image: bandji, imageCredit: 'Dhruvarahjs at ml.wikipedia, CC BY 3.0' },
{ name: 'Bissap', kind: 'Cold drink', detail: 'A deep red infusion of hibiscus flowers, sweetened and chilled.', image: bissap, imageCredit: 'Ghay O, CC BY-SA 4.0' },
{ name: 'Gnamakoudji', kind: 'Ginger juice', detail: 'Fiery ginger pressed with water, sugar and often pineapple or lemon.', image: gnamakoudji, imageCredit: 'Cheikh cherif, CC BY-SA 4.0' },
] }, music: [
{ name: 'Coupé-décalé', detail: 'Fast, showy dance music born among Ivorians in Paris and Abidjan in the early 2000s.' },
{ name: 'Zouglou', detail: 'Witty songs about daily life that began among Abidjan students.' },
{ name: 'Reggae', detail: 'Alpha Blondy and Tiken Jah Fakoly made it a voice of African politics.' },
{ name: 'Afro-pop', detail: 'Magic System carried the sound abroad with Premier Gaou.' },
{ name: 'Ziglibithy', detail: 'Ernesto Djédjé’s dance rhythm of the 1970s, drawn from Bété music.' },
{ name: 'Balafon', detail: 'Wooden xylophone orchestras of the Senufo north.' },
], history: [
{ year: '1893', event: 'France makes Côte d’Ivoire a colony, with Grand-Bassam as its capital.' },
{ year: '1960', event: 'Independence, under President Félix Houphouët-Boigny.' },
{ year: '1983', event: 'Yamoussoukro, his home town, is named the capital.' },
{ year: '1993', event: 'Houphouët-Boigny dies after 33 years in power.' },
{ year: '1999', event: 'The first military coup overthrows President Bédié.' },
{ year: '2002', event: 'A rebellion splits the country between north and south.' },
{ year: '2011', event: 'A deadly crisis after a disputed election ends with Alassane Ouattara in office.' },
{ year: '2024', event: 'The national team wins the Africa Cup of Nations at home.' },
], 
// Temperament scores, set 28 Dec 2026. Estimates: Hofstede publishes none for Côte d’Ivoire and the trust
// survey series has no figure either. Judged from the West African regional pattern.
behaviour: { source: { name: 'Geert Hofstede, dimension data matrix (6 dimensions)', url: 'https://geerthofstede.com/research-and-vsm/dimension-data-matrix/' }, dimensions: [
{ id: 'powerDistance', name: 'Power distance', score: 75, low: 'Flat, equal', high: 'Hierarchical', example: 'Elders and chiefs are given marked respect.' },
{ id: 'individualism', name: 'Individualism', score: 20, low: 'Group & family first', high: 'Self first', example: 'Earnings are often shared across a wide family.' },
{ id: 'achievement', name: 'Achievement drive', score: 45, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Success matters, and so does getting along.' },
{ id: 'uncertainty', name: 'Uncertainty avoidance', score: 55, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'Custom guides much, with room to improvise.' },
{ id: 'longTerm', name: 'Long-term orientation', score: 15, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Funerals and family duties follow long tradition.' },
{ id: 'indulgence', name: 'Indulgence', score: 75, low: 'Restrained', high: 'Enjoys life freely', example: 'Music, dancing and open-air eateries fill the evenings.' },
{ id: 'trust', name: 'Trust in strangers', score: 8, low: 'Careful with strangers', high: 'Most people can be trusted', example: 'People rely first on family and people they know.' },
], traits: [
{ title: 'Greetings', text: 'Asking after health and family comes before any business.' },
{ title: 'Joking kinship', text: 'Some peoples are bound to tease each other, which cools quarrels.' },
{ title: 'Maquis', text: 'Open-air eateries are where friends meet, eat and talk.' },
{ title: 'Nouchi', text: 'Abidjan street slang mixes French with local languages and keeps changing.' },
{ title: 'Respect for elders', text: 'Age brings authority in family and village.' },
{ title: 'Football', text: 'The Elephants unite the country like little else.' },
] } };
