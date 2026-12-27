import type { Culture, Source } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import peppersoup from './dishes/peppersoup.jpg';
import jollof from './dishes/jollof.jpg';
import puffpuff from './dishes/puffpuff.jpg';
import palmwine from './drinks/palmwine.jpg';
import zobo from './drinks/zobo.jpg';
import kunu from './drinks/kunu.jpg';

const FB: Source = { name: 'CIA World Factbook: Nigeria', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ni.json' };

export const culture: Culture = {
customs: { title: 'Customs', stats: [
{ label: 'Languages', value: 'English', note: 'The official language. Hausa, Yoruba, Igbo, Fulani and hundreds of others are spoken, and Pidgin is a common bridge.', confidence: 'official', source: FB },
{ label: 'National day', value: '1 October', note: 'Independence from Britain in 1960.', confidence: 'official', source: FB },
{ label: 'UNESCO World Heritage sites', value: '2', year: '2026', note: 'Both are cultural sites.', confidence: 'official', source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/ng' } },
] },
heritage,
dress,
gastronomy: {
about: 'Built on yams, cassava, rice and beans, with thick soups, plenty of pepper and palm oil.',
ranking: { rank: 50, of: 100, score: 4.0, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ course: 'starter', name: 'Pepper soup', detail: 'A hot, thin, spiced broth with goat meat or fish.', image: peppersoup, imageCredit: 'CREDIT_peppersoup' },
{ course: 'main', name: 'Jollof rice', detail: 'Rice cooked in a tomato and pepper sauce, the star of every party.', image: jollof, imageCredit: 'DebbieUfedo, CC BY-SA 4.0' },
{ course: 'dessert', name: 'Puff-puff', detail: 'Soft balls of sweet fried dough sold on the street.', image: puffpuff, imageCredit: 'Afrolems ; cropped by Off-shell, CC BY-SA 4.0' },
],
drinks: [
{ name: 'Palm wine', kind: 'Wine', detail: 'Sap tapped from palm trees, which starts to ferment within hours.', image: palmwine, imageCredit: 'Nick Hobgood Peace Corps Zaire, CC BY 2.0' },
{ name: 'Zobo', kind: 'Soft drink', detail: 'A deep red drink of hibiscus, often with ginger.', image: zobo, imageCredit: 'Halima Waziri, CC BY-SA 4.0' },
{ name: 'Kunu', kind: 'Soft drink', detail: 'A milky millet or sorghum drink from the north.', image: kunu, imageCredit: 'CREDIT_kunu' },
],
},
music: [
{ name: 'Afrobeats', detail: 'Today’s pop sound, heard around the world.' },
{ name: 'Afrobeat', detail: 'Fela Kuti’s long, political grooves of horns and drums.' },
{ name: 'Highlife', detail: 'Bright guitar dance music shared with Ghana.' },
{ name: 'Juju', detail: 'Yoruba guitar and talking drum, led by King Sunny Adé.' },
{ name: 'Fuji', detail: 'Percussion-driven Yoruba song that grew out of Ramadan wake-up music.' },
{ name: 'Apala', detail: 'An older Yoruba style of voice and hand drums.' },
],
history: [
{ year: 'c. 500 BC', event: 'The Nok culture makes terracotta figures and works iron.' },
{ year: 'c. 1200', event: 'Ife flourishes, and the kingdom of Benin rises.' },
{ year: '1804', event: 'Usman dan Fodio’s jihad founds the Sokoto Caliphate.' },
{ year: '1861', event: 'Britain annexes Lagos.' },
{ year: '1914', event: 'The north and south are joined into one colony.' },
{ year: '1960', event: 'Independence from Britain.' },
{ year: '1967', event: 'Civil war begins after Biafra breaks away; it ends in 1970.' },
{ year: '1999', event: 'Elected civilian rule returns after years of military government.' },
],
behaviour: {
source: { name: 'Geert Hofstede, dimension data matrix (6 dimensions)', url: 'https://geerthofstede.com/research-and-vsm/dimension-data-matrix/' },
dimensions: [
{ id: 'powerDistance', name: 'Power distance', score: 80, low: 'Flat, equal', high: 'Hierarchical', example: 'Elders and titles receive open respect.' },
{ id: 'individualism', name: 'Individualism', score: 30, low: 'Group & family first', high: 'Self first', example: 'Relatives are expected to help one another.' },
{ id: 'achievement', name: 'Achievement drive', score: 60, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Success and status are pursued and shown.' },
{ id: 'uncertainty', name: 'Uncertainty avoidance', score: 55, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'Improvising is normal, though custom and faith give structure.' },
{ id: 'longTerm', name: 'Long-term orientation', score: 13, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Tradition is honoured and quick results are valued.' },
{ id: 'indulgence', name: 'Indulgence', score: 84, low: 'Restrained', high: 'Enjoys life freely', example: 'Big parties with music and dancing are widely loved.' },
{ id: 'trust', name: 'Trust in strangers', score: 13, low: 'Careful with strangers', high: 'Most people can be trusted', year: '2022', note: 'Share saying "most people can be trusted" (Integrated Values Surveys).', example: 'Few say most people can be trusted.', source: { name: 'Our World in Data: self-reported trust attitudes', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' } },
],
traits: [
{ title: 'Greetings', text: 'Greeting properly matters; the young may kneel or bow to elders.' },
{ title: 'Faith', text: 'Churches and mosques are full and religion runs through daily talk.' },
{ title: 'Owambe', text: 'Lavish parties where guests wear matching cloth and shower dancers with money.' },
{ title: 'Hustle', text: 'Many people run a side trade to get by.' },
{ title: 'Football', text: 'Matches unite a divided country.' },
{ title: 'Humour', text: 'Quick wit and comedy help people cope with hard times.' },
],
},
};
