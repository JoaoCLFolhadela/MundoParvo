import type { Culture } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
import tortillasoup from './dishes/tortillasoup.jpg';
import mole from './dishes/mole.jpg';
import capirotada from './dishes/capirotada.jpg';
import tequila from './drinks/tequila.jpg';
import mezcal from './drinks/mezcal.jpg';
import horchata from './drinks/horchata.jpg';
import champurrado from './drinks/champurrado.jpg';

export const culture: Culture = { customs: { title: 'Customs', stats: [
{ label: 'Languages', value: 'Spanish', note: 'Spanish and 68 Indigenous language groups are recognised as national languages. About 6% of people speak an Indigenous language.', confidence: 'official', source: { name: 'CIA World Factbook: Mexico', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/north-america/mx.json' } },
{ label: 'National day', value: '16 September', note: 'Independence Day, marking the 1810 call to revolt at Dolores.', confidence: 'official', source: { name: 'Wikipedia: Cry of Dolores', url: 'https://en.wikipedia.org/wiki/Cry_of_Dolores' } },
{ label: 'UNESCO World Heritage sites', value: '36', year: '2026', note: 'The most of any country in the Americas.', confidence: 'official', source: { name: 'Wikipedia: List of World Heritage Sites in Mexico', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Mexico' } }
] }, heritage, dress, gastronomy: { about: 'Built on maize, beans and chillies from before the Spanish conquest, mixed with European and other ingredients.', ranking: { rank: 10, of: 100, score: 4.4, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } }, dishes: [
{ course: 'starter', name: 'Tortilla soup', detail: 'Fried tortilla strips in a tomato and chilli broth, with avocado and cheese.', image: tortillasoup, imageCredit: 'Elizabethcasasola, CC BY-SA 4.0' },
{ course: 'main', name: 'Mole poblano', detail: 'Turkey or chicken in a dark sauce of chillies, spices and chocolate.', image: mole, imageCredit: 'AlejandroLinaresGarcia, CC BY-SA 4.0' },
{ course: 'dessert', name: 'Capirotada', detail: 'A bread pudding with cane sugar syrup, raisins and cheese, eaten in Lent.', image: capirotada, imageCredit: 'Alejandro Lugo, CC BY-SA 4.0' }
], drinks: [
{ name: 'Tequila', kind: 'Spirit', detail: 'Distilled from blue agave, mostly in Jalisco.', image: tequila, imageCredit: 'Anonymous editor2066, CC BY-SA 4.0' },
{ name: 'Mezcal', kind: 'Spirit', detail: 'An often smoky agave spirit, strongly linked to Oaxaca.', image: mezcal, imageCredit: 'ProtoplasmaKid, CC BY-SA 4.0' },
{ name: 'Horchata', kind: 'Soft drink', detail: 'A cold, sweet rice drink with cinnamon.', image: horchata, imageCredit: 'Photocapy, CC BY-SA 2.0' },
{ name: 'Champurrado', kind: 'Hot drink', detail: 'A thick chocolate drink made with maize dough.', image: champurrado, imageCredit: 'Tom White - Toboris at English Wikipedia, CC BY 2.5' }
] }, music: [
{ name: 'Mariachi', detail: 'Violins, trumpets and guitars, born in the west.' },
{ name: 'Ranchera', detail: 'Heartfelt songs of love and country life.' },
{ name: 'Norteño and banda', detail: 'Accordion groups and brass bands of the north.' },
{ name: 'Son jarocho', detail: 'Harp and small guitars from Veracruz.' },
{ name: 'Cumbia', detail: 'A Colombian rhythm made very much Mexican.' },
{ name: 'Bolero', detail: 'Slow romantic ballads.' },
{ name: 'Corridos tumbados', detail: 'A young, popular mix of corridos and urban music.' }
], history: [
{ year: 'c. 1500 BC', event: 'Olmec culture flourishes on the Gulf coast.' },
{ year: 'c. 250–900', event: 'Classic Maya cities and Teotihuacan shine.' },
{ year: '1325', event: 'The Mexica found Tenochtitlan.' },
{ year: '1521', event: 'Spaniards and Indigenous allies take Tenochtitlan.' },
{ year: '1810', event: 'Miguel Hidalgo calls for revolt.' },
{ year: '1821', event: 'Independence from Spain.' },
{ year: '1846–1848', event: 'War with the United States; Mexico loses about half its territory.' },
{ year: '1862', event: 'Victory at Puebla against French troops on 5 May.' },
{ year: '1867', event: 'The French-backed emperor Maximilian is executed.' },
{ year: '1876–1911', event: 'Porfirio Díaz dominates the country.' },
{ year: '1910', event: 'The Mexican Revolution begins.' },
{ year: '1917', event: 'A new constitution is adopted.' },
{ year: '1938', event: 'The oil industry is nationalised.' },
{ year: '1968', event: 'Soldiers kill protesting students at Tlatelolco.' },
{ year: '1994', event: 'The NAFTA trade pact starts and the Zapatistas rise in Chiapas.' },
{ year: '2000', event: 'The PRI loses the presidency after 71 years.' },
{ year: '2024', event: 'Claudia Sheinbaum becomes the first woman president.' }
], behaviour: { source: { name: 'Geert Hofstede, dimension data matrix (6 dimensions)', url: 'https://geerthofstede.com/research-and-vsm/dimension-data-matrix/' }, dimensions: [
{ id: 'powerDistance', name: 'Power distance', score: 81, low: 'Flat, equal', high: 'Hierarchical', example: 'Rank and titles such as Licenciado carry weight.' },
{ id: 'individualism', name: 'Individualism', score: 30, low: 'Group & family first', high: 'Self first', example: 'Family comes first, and relatives help one another.' },
{ id: 'achievement', name: 'Achievement drive', score: 69, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Success and status are openly valued.' },
{ id: 'uncertainty', name: 'Uncertainty avoidance', score: 82, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'Custom and personal contacts give a sense of security.' },
{ id: 'longTerm', name: 'Long-term orientation', score: 24, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Traditions are strongly kept.' },
{ id: 'indulgence', name: 'Indulgence', score: 97, low: 'Restrained', high: 'Enjoys life freely', example: 'Parties, music and time with friends are central.' },
{ id: 'trust', name: 'Trust in strangers', score: 10, low: 'Careful with strangers', high: 'Most people can be trusted', example: 'Few say most people can be trusted; trust is built through family and friends.', year: '2022', note: 'Share saying "most people can be trusted" (Integrated Values Surveys).', source: { name: 'Our World in Data: self-reported trust attitudes', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' } }
], traits: [
{ title: 'Family', text: 'Large family gatherings are a regular part of life.' },
{ title: 'Warm manners', text: 'Greetings, courtesy and gentle phrasing matter.' },
{ title: 'Day of the Dead', text: 'Families remember their dead with altars, flowers and food.' },
{ title: 'Food on the street', text: 'Taco stands are a daily meeting place.' },
{ title: 'Fiestas', text: 'Saints’ days and birthdays are celebrated with gusto.' },
{ title: 'Football and wrestling', text: 'Both draw passionate crowds.' }
] } };
