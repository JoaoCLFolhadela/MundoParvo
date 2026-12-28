import type { Culture, Source } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
import usipa from './dishes/usipa.jpg';
import chambo from './dishes/chambo.jpg';
import mbatata from './dishes/mbatata.jpg';
import thobwa from './drinks/thobwa.jpg';
import gin from './drinks/gin.jpg';
import malawiTea from './drinks/malawi-tea.jpg';

const FB: Source = { name: 'CIA World Factbook: Malawi', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/mi.json' };
const AFRICA_EAST: Source = { name: 'Geert Hofstede: regional scores for East Africa', url: 'https://geerthofstede.com/research-and-vsm/dimension-data-matrix/' };
const regional = 'Regional score for East Africa, not measured in Malawi alone.';

export const culture: Culture = {
customs: { title: 'Customs', stats: [
{ label: 'Languages', value: 'English', note: 'The official language. Chichewa is the most widely spoken, with Tumbuka, Yao and others.', confidence: 'official', source: FB },
{ label: 'National day', value: '6 July', note: 'Independence from Britain in 1964.', confidence: 'official', source: FB },
{ label: 'UNESCO World Heritage sites', value: '3', year: '2026', note: 'The newest, Mount Mulanje, was listed in 2025.', confidence: 'official', source: { name: 'Wikipedia: List of World Heritage Sites in Malawi', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Malawi' } },
] },
heritage,
dress,
gastronomy: {
about: 'Built on nsima, a stiff maize porridge, eaten with greens, beans and fish from the lake.',
ranking: { rank: 90, of: 100, score: 3.5, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ course: 'starter', name: 'Usipa', detail: 'Tiny lake fish, dried or fried crisp.', image: usipa, imageCredit: 'Gigi sorrentino, CC BY-SA 4.0' },
{ course: 'main', name: 'Nsima with chambo', detail: 'Maize porridge with the prized tilapia of Lake Malawi and greens.', image: chambo, imageCredit: '' },
{ course: 'dessert', name: 'Mbatata biscuits', detail: 'Soft, spiced biscuits made with sweet potato.', image: mbatata, imageCredit: '' },
],
drinks: [
{ name: 'Malawi gin and tonic', kind: 'Spirit', detail: 'Locally made gin with tonic, a bar favourite.', image: gin, imageCredit: 'NotFromUtrecht, CC BY-SA 3.0' },
{ name: 'Thobwa', kind: 'Soft drink', detail: 'A thick, lightly fermented drink of white maize and millet or sorghum.', image: thobwa, imageCredit: 'David Atherton, CC BY-SA 4.0' },
{ name: 'Malawi tea', kind: 'Hot drink', image: malawiTea, frame: 'drawn', imageCredit: '', detail: 'Black tea from the estates of Thyolo and Mulanje.' },
],
},
music: [
{ name: 'Gule Wamkulu drumming', detail: 'Drums and song that drive the masked Great Dance of the Chewa.' },
{ name: 'Kwela', detail: 'Pennywhistle street jive, played by Daniel Kachamba and his band.' },
{ name: 'Malawian jazz', detail: 'Homemade guitars and banjos in village bands, later electric.' },
{ name: 'Kwasa kwasa', detail: 'A local take on Congolese dance music.' },
{ name: 'Gospel', detail: 'Choirs and recorded gospel are hugely popular.' },
{ name: 'Prison songs', detail: 'The Zomba Prison Project earned a Grammy nomination.' },
],
history: [
{ year: '1500s', event: 'The Maravi kingdoms hold sway around the lake and give the country its name.' },
{ year: '1859', event: 'David Livingstone reaches Lake Malawi, and missions follow.' },
{ year: '1891', event: 'Britain declares a protectorate, later called Nyasaland.' },
{ year: '1915', event: 'John Chilembwe leads a rising against colonial rule.' },
{ year: '1964', event: 'Malawi becomes independent under Hastings Banda.' },
{ year: '1994', event: 'Multiparty elections end Banda’s one-party rule.' },
{ year: '2020', event: 'Courts annul an election, and the opposition wins the rerun.' },
{ year: '2025', event: 'Peter Mutharika returns to the presidency.' },
],
behaviour: {
// Hofstede has no Malawi scores: the six dimensions are the East Africa regional ones, and trust is an estimate from low sub-Saharan survey results.
source: AFRICA_EAST,
dimensions: [
{ id: 'powerDistance', name: 'Power distance', score: 64, low: 'Flat, equal', high: 'Hierarchical', note: regional, example: 'Chiefs and elders are greeted with marked respect.' },
{ id: 'individualism', name: 'Individualism', score: 27, low: 'Group & family first', high: 'Self first', note: regional, example: 'Funerals and weddings draw whole villages, and help is shared.' },
{ id: 'achievement', name: 'Achievement drive', score: 41, low: 'Consensus, quality of life', high: 'Competition, success', note: regional, example: 'Getting along often counts for more than standing out.' },
{ id: 'uncertainty', name: 'Uncertainty avoidance', score: 52, low: 'Relaxed with risk', high: 'Needs rules & security', note: regional, example: 'Custom guides daily life, with room to improvise.' },
{ id: 'longTerm', name: 'Long-term orientation', score: 32, low: 'Tradition, quick results', high: 'Pragmatic, saves', note: regional, example: 'Old rites and present needs weigh heavily.' },
{ id: 'indulgence', name: 'Indulgence', score: 40, low: 'Restrained', high: 'Enjoys life freely', note: regional, example: 'Modest conduct is valued, though dance and music are everywhere.' },
{ id: 'trust', name: 'Trust in strangers', score: 10, low: 'Careful with strangers', high: 'Most people can be trusted', note: 'No survey figure for Malawi was found.', example: 'Visitors get a warm welcome, but trust rests on kin and neighbours.' },
],
traits: [
{ title: 'Warm welcome', text: 'The country is often called the Warm Heart of Africa.' },
{ title: 'Greetings', text: 'People take time to ask after each other before business.' },
{ title: 'Faith', text: 'Churches and mosques shape the week.' },
{ title: 'Lake life', text: 'Fishing from dugout canoes is part of life along the shore.' },
{ title: 'Football', text: 'The national team, the Flames, is followed with passion.' },
{ title: 'Elders', text: 'Age brings authority, and politeness to elders is expected.' },
],
},
};
