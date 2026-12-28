import type { Culture, Source } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import sopa from './dishes/sopa-paraguaya.jpg';
import asado from './dishes/asado.jpg';
import mamon from './dishes/dulce-mamon.jpg';
import terere from './drinks/terere.jpg';
import mosto from './drinks/mosto.jpg';
import cana from './drinks/cana.jpg';

const FB: Source = { name: 'CIA World Factbook: Paraguay', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/south-america/pa.json' };

// Hofstede has published no scores for Paraguay: the six values are estimates from its Latin American
// neighbours. Trust in strangers is also an estimate: Paraguay is not in the Integrated Values Surveys.
export const culture: Culture = {
customs: { title: 'Customs', stats: [
{ label: 'Languages', value: 'Spanish, Guarani', note: 'Both are official, and many people mix them in daily speech. Portuguese, German and several Indigenous languages are also spoken.', confidence: 'official', source: FB },
{ label: 'National day', value: '15 May', note: 'Independence Day, marking the break with Spain in 1811. The celebrations begin on the 14th.', confidence: 'official', source: FB },
{ label: 'UNESCO World Heritage sites', value: '1', year: '2026', note: 'The Jesuit mission ruins at Trinidad and Jesús.', confidence: 'official', source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/py' } },
] },
heritage,
dress,
gastronomy: {
about: 'Guarani and Spanish roots: maize and cassava at the centre, with cheese, beef and river fish.',
ranking: { rank: 50, of: 100, score: 4.0, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ course: 'starter', name: 'Sopa paraguaya', detail: 'Despite the name, a moist cornbread with cheese and onion.', image: sopa, imageCredit: 'Aterovi, Public domain' },
{ course: 'main', name: 'Asado with mandioca', detail: 'Beef slowly grilled over embers, served with boiled cassava.', image: asado, imageCredit: '' },
{ course: 'dessert', name: 'Dulce de mamón', detail: 'Green papaya in syrup, often eaten with fresh cheese.', image: mamon, imageCredit: '' },
],
drinks: [
{ name: 'Tereré', kind: 'Cold infusion', detail: 'Yerba mate steeped in iced water with herbs, shared from one cup.', image: terere, imageCredit: 'Genialnico, CC BY-SA 4.0' },
{ name: 'Mosto', kind: 'Soft drink', detail: 'Fresh sugarcane juice, sold ice cold by the roadside.', image: mosto, imageCredit: 'Food Trails, CC BY-SA 2.0' },
{ name: 'Caña', kind: 'Spirit', image: cana, frame: 'drawn', imageCredit: '', detail: 'A sugarcane spirit aged in wooden casks.' },
],
},
music: [
{ name: 'Polca paraguaya', detail: 'Lively national dance music with a swaying rhythm of its own.' },
{ name: 'Guarania', detail: 'Slow, wistful songs created by José Asunción Flores in the 1920s.' },
{ name: 'Paraguayan harp', detail: 'A light wooden harp, the national instrument.' },
{ name: 'Guitar', detail: 'Agustín Barrios wrote guitar pieces played around the world.' },
{ name: 'Purahéi jahe’o', detail: 'Mournful ballads sung in Guarani.' },
{ name: 'Bottle dance', detail: 'Folk dancers balance stacks of bottles on their heads.' },
],
history: [
{ year: '1537', event: 'Spaniards found Asunción, a base for settling the River Plate lands.' },
{ year: '1609', event: 'Jesuits begin founding mission towns among the Guarani.' },
{ year: '1811', event: 'Paraguay breaks away from Spain without a major battle.' },
{ year: '1864', event: 'War against Brazil, Argentina and Uruguay begins; by 1870 the country is devastated.' },
{ year: '1932', event: 'The Chaco War with Bolivia begins; Paraguay keeps most of the disputed land.' },
{ year: '1954', event: 'General Alfredo Stroessner takes power and rules for 35 years.' },
{ year: '1989', event: 'A coup ends the dictatorship; a new constitution follows in 1992.' },
{ year: '2026', event: 'Congress removes President Santiago Peña after a bank collapse.' },
],
behaviour: {
source: { name: 'Geert Hofstede, dimension data matrix (6 dimensions)', url: 'https://geerthofstede.com/research-and-vsm/dimension-data-matrix/' },
dimensions: [
{ id: 'powerDistance', name: 'Power distance', score: 70, low: 'Flat, equal', high: 'Hierarchical', example: 'Rank, family name and connections carry weight.' },
{ id: 'individualism', name: 'Individualism', score: 20, low: 'Group & family first', high: 'Self first', example: 'Relatives and friends are the first to be asked for help.' },
{ id: 'achievement', name: 'Achievement drive', score: 45, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Time with others matters as much as getting ahead.' },
{ id: 'uncertainty', name: 'Uncertainty avoidance', score: 75, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'Custom and familiar people give a sense of safety.' },
{ id: 'longTerm', name: 'Long-term orientation', score: 25, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Traditions are held close.' },
{ id: 'indulgence', name: 'Indulgence', score: 70, low: 'Restrained', high: 'Enjoys life freely', example: 'Long shared breaks, music and feasts are part of life.' },
{ id: 'trust', name: 'Trust in strangers', score: 10, low: 'Careful with strangers', high: 'Most people can be trusted', note: 'Few in the region say most people can be trusted.', example: 'Trust is given first to family and friends.', source: { name: 'Latinobarómetro', url: 'https://www.latinobarometro.org/' } },
],
traits: [
{ title: 'Two languages', text: 'Guarani is the language of warmth and jokes for many, mixed freely with Spanish.' },
{ title: 'Tereré circles', text: 'A cup passed round a group is an invitation to stop and talk.' },
{ title: 'Calm', text: 'People speak of being tranquilo: unhurried and easy-going.' },
{ title: 'Hospitality', text: 'Visitors are readily offered a seat, a drink and food.' },
{ title: 'Football', text: 'A passion that fills streets when the national team plays.' },
{ title: 'Faith', text: 'Catholic feasts, above all Caacupé in December, draw great crowds.' },
],
},
};
