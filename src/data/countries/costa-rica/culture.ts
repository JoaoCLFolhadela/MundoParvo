import type { Culture, Source } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import patacones from './dishes/patacones.jpg';
import casado from './dishes/casado.jpg';
import tresleches from './dishes/tresleches.jpg';
import cafe from './drinks/cafe.jpg';
import aguadulce from './drinks/aguadulce.jpg';
import guaro from './drinks/guaro.jpg';

const FB: Source = { name: 'CIA World Factbook: Costa Rica', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/cs.json' };
const HOF: Source = { name: 'Geert Hofstede scores, via Cyborlink', url: 'https://cyborlink.com/besite/costa_rica.htm' };

export const culture: Culture = {
customs: { title: 'Customs', stats: [
{ label: 'Languages', value: 'Spanish', note: 'The official language. An English-based Creole is spoken around Limón, and several Indigenous languages survive.', confidence: 'official', source: FB },
{ label: 'National day', value: '15 September', note: 'Independence Day, marking the break with Spain in 1821.', confidence: 'official', source: FB },
{ label: 'UNESCO World Heritage sites', value: '4', year: '2026', note: 'Three natural and one cultural.', confidence: 'official', source: { name: 'Wikipedia: List of World Heritage Sites in Costa Rica', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Costa_Rica' } },
] },
heritage,
dress,
gastronomy: {
about: 'Home cooking built on rice, beans, plantain, maize and fresh fruit, mild rather than spicy.',
ranking: { rank: 90, of: 100, score: 3.5, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ course: 'starter', name: 'Patacones', detail: 'Green plantain rounds, fried, flattened and fried again, often with bean dip.', image: patacones, imageCredit: 'Taken by the uploader, w:es:Usuario:Barcex, CC BY-SA 3.0' },
{ course: 'main', name: 'Casado', detail: 'A full plate of rice, beans, plantain, salad and meat or fish.', image: casado, imageCredit: 'Richie Diesterheft from Chicago, IL, USA, CC BY 2.0' },
{ course: 'dessert', name: 'Tres leches', detail: 'Sponge cake soaked in three kinds of milk.', image: tresleches, imageCredit: '@joefoodie, CC BY 2.0' },
],
drinks: [
{ name: 'Coffee', kind: 'Hot drink', detail: 'Often brewed through a cloth filter on a wooden stand.', image: cafe, imageCredit: 'Dirk van der Made, CC BY-SA 3.0' },
{ name: 'Agua dulce', kind: 'Hot drink', detail: 'Unrefined cane sugar melted in hot water or milk.', image: aguadulce, imageCredit: 'Mappa Stellae, CC BY-SA 4.0' },
{ name: 'Guaro', kind: 'Spirit', detail: 'A clear sugarcane spirit, the national liquor.', image: guaro, imageCredit: '' },
],
},
music: [
{ name: 'Punto guanacasteco', detail: 'The national dance, from the cattle country.' },
{ name: 'Marimba', detail: 'The wooden keyboard at the heart of folk music.' },
{ name: 'Calypso limonense', detail: 'Caribbean songs of Limón, with Walter Ferguson as their great voice.' },
{ name: 'Swing criollo', detail: 'A bouncy local partner dance.' },
{ name: 'Cumbia and salsa', detail: 'Staples of dance halls.' },
{ name: 'Rock and pop', detail: 'Bands such as Malpaís and Gandhi.' },
],
history: [
{ year: '1502', event: 'Columbus reaches the Caribbean coast.' },
{ year: '1821', event: 'Independence from Spain.' },
{ year: '1856', event: 'Costa Ricans help defeat the adventurer William Walker.' },
{ year: '1869', event: 'Primary schooling is made free and compulsory.' },
{ year: '1948', event: 'A brief civil war follows a disputed election; the army is abolished.' },
{ year: '1949', event: 'A new constitution is adopted, still in force.' },
{ year: '1987', event: 'President Óscar Arias wins the Nobel Peace Prize for his Central American peace plan.' },
{ year: '2026', event: 'Laura Fernández takes office with a majority in the Assembly.' },
],
// Cyborlink publishes no long-term orientation or indulgence score for Costa Rica: both are
// estimated from neighbouring Latin American countries. Trust has no Integrated Values Surveys
// figure for Costa Rica either and is also estimated.
behaviour: {
source: HOF,
dimensions: [
{ id: 'powerDistance', name: 'Power distance', score: 35, low: 'Flat, equal', high: 'Hierarchical', example: 'People expect to be heard, and officials are not treated as untouchable.' },
{ id: 'individualism', name: 'Individualism', score: 15, low: 'Group & family first', high: 'Self first', example: 'Family ties shape daily life, work and where people live.' },
{ id: 'achievement', name: 'Achievement drive', score: 21, low: 'Consensus, quality of life', high: 'Competition, success', example: 'A calm, pleasant life is often valued above getting ahead.' },
{ id: 'uncertainty', name: 'Uncertainty avoidance', score: 86, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'Paperwork and procedures are many, and sudden change is met warily.' },
{ id: 'longTerm', name: 'Long-term orientation', score: 25, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Custom and the present tend to count for more than distant plans.' },
{ id: 'indulgence', name: 'Indulgence', score: 75, low: 'Restrained', high: 'Enjoys life freely', example: 'Fiestas, football and time off are openly enjoyed.' },
{ id: 'trust', name: 'Trust in strangers', score: 14, low: 'Careful with strangers', high: 'Most people can be trusted', note: 'A rough figure for the share saying most people can be trusted.', example: 'Friendly manners go with caution towards people one does not know.', source: { name: 'Based on regional values surveys', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' } },
],
traits: [
{ title: 'Pura vida', text: 'An easy, upbeat outlook summed up in two words.' },
{ title: 'Peacefulness', text: 'Pride in having no army and in settling things by vote.' },
{ title: 'Politeness', text: 'Gentle speech, with the formal "usted" common even among friends.' },
{ title: 'Nature', text: 'Parks and wildlife are a shared source of pride.' },
{ title: 'Football', text: 'The national team’s run to the 2014 World Cup quarter-finals is still cherished.' },
{ title: 'Family', text: 'Sunday gatherings and close relatives matter greatly.' },
],
},
};
