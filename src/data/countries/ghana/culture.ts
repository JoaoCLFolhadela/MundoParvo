import type { Culture, Source } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import kelewele from './dishes/kelewele.jpg';
import jollof from './dishes/jollof.jpg';
import bofrot from './dishes/bofrot.jpg';
import sobolo from './drinks/sobolo.jpg';
import palmwine from './drinks/palmwine.jpg';
import asaana from './drinks/asaana.jpg';

const FB: Source = { name: 'CIA World Factbook: Ghana', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/gh.json' };

export const culture: Culture = {
customs: { title: 'Customs', stats: [
{ label: 'Languages', value: 'English', note: 'The official language. Most people also speak a Ghanaian language, such as Twi, Fante, Ewe, Dagbani or Ga.', confidence: 'official', source: FB },
{ label: 'National day', value: '6 March', note: 'Independence Day, marking the end of British rule in 1957.', confidence: 'official', source: FB },
{ label: 'UNESCO World Heritage sites', value: '2', year: '2026', note: 'The coastal forts and castles and the Asante traditional buildings.', confidence: 'official', source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/gh' } },
] },
heritage,
dress,
gastronomy: {
about: 'Built on cassava, yam, plantain, maize and rice, with peppery soups and stews and fish from the coast.',
ranking: { rank: 50, of: 100, score: 4.0, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ course: 'starter', name: 'Kelewele', detail: 'Ripe plantain cubes fried with ginger and pepper, a favourite evening street snack.', image: kelewele, imageCredit: 'Waakye,_Kelewele_&_Fried_Yaw.jpg : Mac-Jordan Degadjor deriv, CC BY 2.0' },
{ course: 'main', name: 'Jollof rice', detail: 'Rice cooked in a spiced tomato sauce, the subject of a friendly rivalry with Nigeria.', image: jollof, imageCredit: 'Noahalorwu, CC BY-SA 4.0' },
{ course: 'dessert', name: 'Bofrot', detail: 'Soft balls of fried sweet dough.', image: bofrot, imageCredit: 'Afrolems ; cropped by Off-shell, CC BY-SA 4.0' },
],
drinks: [
{ name: 'Sobolo', kind: 'Soft drink', detail: 'A chilled hibiscus drink, often spiced with ginger.', image: sobolo, imageCredit: 'Noahalorwu, CC BY-SA 4.0' },
{ name: 'Palm wine', kind: 'Wine', detail: 'Sap tapped from palm trees, sweet when fresh and stronger by the hour.', image: palmwine, imageCredit: 'Dhruvarahjs at ml.wikipedia, CC BY 3.0' },
{ name: 'Asaana', kind: 'Soft drink', detail: 'A brown, lightly fermented maize drink with caramel.', image: asaana, imageCredit: 'Xibitgh, CC BY-SA 4.0' },
],
},
music: [
{ name: 'Highlife', detail: 'Guitars and brass over lilting rhythms, the classic Ghanaian sound.' },
{ name: 'Hiplife', detail: 'Highlife mixed with hip-hop, with rap in Ghanaian languages.' },
{ name: 'Palm-wine music', detail: 'Gentle acoustic guitar songs from coastal drinking spots.' },
{ name: 'Drum ensembles', detail: 'Talking drums and dance music such as adowa and agbadza.' },
{ name: 'Gospel', detail: 'Lively church music heard everywhere.' },
{ name: 'Asakaa', detail: 'A drill rap scene from Kumasi.' },
],
history: [
{ year: '1482', event: 'The Portuguese build Elmina Castle to trade for gold.' },
{ year: '1701', event: 'Under Osei Tutu the Asante break free of Denkyira and become the great inland power.' },
{ year: '1874', event: 'Britain declares the Gold Coast a colony.' },
{ year: '1900', event: 'Yaa Asantewaa leads the last Asante war against British rule.' },
{ year: '1957', event: 'Independence under Kwame Nkrumah, the first in sub-Saharan Africa from colonial rule.' },
{ year: '1966', event: 'Nkrumah is overthrown, the first of several coups.' },
{ year: '1992', event: 'A new constitution restores multiparty democracy.' },
{ year: '2007', event: 'Oil is found offshore.' },
],
// Temperament scores, checked 28 Dec 2026. Estimates: no published page with these scores could be read.
behaviour: {
source: { name: 'Geert Hofstede, dimension data matrix (6 dimensions)', url: 'https://geerthofstede.com/research-and-vsm/dimension-data-matrix/' },
dimensions: [
{ id: 'powerDistance', name: 'Power distance', score: 80, low: 'Flat, equal', high: 'Hierarchical', example: 'Elders, chiefs and bosses are addressed with marked respect.' },
{ id: 'individualism', name: 'Individualism', score: 15, low: 'Group & family first', high: 'Self first', example: 'The extended family shares costs such as school fees and funerals.' },
{ id: 'achievement', name: 'Achievement drive', score: 40, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Getting along and keeping the peace count for much.' },
{ id: 'uncertainty', name: 'Uncertainty avoidance', score: 65, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'Custom and proper form are taken seriously.' },
{ id: 'longTerm', name: 'Long-term orientation', score: 4, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Tradition and ancestors carry great weight.' },
{ id: 'indulgence', name: 'Indulgence', score: 72, low: 'Restrained', high: 'Enjoys life freely', example: 'Music and dancing fill celebrations, funerals included.' },
{ id: 'trust', name: 'Trust in strangers', score: 5, low: 'Careful with strangers', high: 'Most people can be trusted', year: '2014', note: 'Share saying "most people can be trusted" (Integrated Values Surveys).', example: 'Very few say most people can be trusted.', source: { name: 'Our World in Data: self-reported trust attitudes', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' } },
],
traits: [
{ title: 'Greetings', text: 'Greeting comes first, and in a group one starts from the right.' },
{ title: 'Right hand', text: 'Giving, taking and eating are done with the right hand.' },
{ title: 'Funerals', text: 'Large, long and colourful gatherings that honour the dead.' },
{ title: 'Day names', text: 'Many people carry a name for the weekday of their birth.' },
{ title: 'Faith', text: 'Churches, mosques and older beliefs are part of daily life.' },
{ title: 'Football', text: 'The Black Stars can stop the whole country.' },
],
},
};
