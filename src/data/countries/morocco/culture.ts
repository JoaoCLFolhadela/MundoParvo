import type { Culture, Source } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import harira from './dishes/harira.jpg';
import couscous from './dishes/couscous.jpg';
import chebakia from './dishes/chebakia.jpg';
import minttea from './drinks/minttea.jpg';
import nousnous from './drinks/nousnous.jpg';
import orangejuice from './drinks/orangejuice.jpg';

const FB: Source = { name: 'CIA World Factbook: Morocco', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/mo.json' };

export const culture: Culture = {
customs: { title: 'Customs', stats: [
{ label: 'Languages', value: 'Arabic, Amazigh', note: 'Both official. Moroccan Arabic is spoken daily by about nine in ten and an Amazigh language by one in four (2024 census). French is widely used in business.', confidence: 'official', source: FB },
{ label: 'National day', value: '30 July', note: 'Throne Day, marking the King’s accession in 1999.', confidence: 'official', source: FB },
{ label: 'UNESCO World Heritage sites', value: '9', year: '2026', note: 'All nine are cultural.', confidence: 'official', source: { name: 'Wikipedia: List of World Heritage Sites in Morocco', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Morocco' } },
] },
heritage,
dress,
gastronomy: {
about: 'Built on wheat, olive oil, preserved lemon and spice blends, with Amazigh, Arab, Andalusian and Jewish roots and slow cooking in clay tagines.',
ranking: { rank: 20, of: 100, score: 4.3, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ course: 'starter', name: 'Harira', detail: 'A thick tomato soup with lentils and chickpeas, the classic way to break the Ramadan fast.', image: harira, imageCredit: 'Kattusa24, Public domain' },
{ course: 'main', name: 'Couscous', detail: 'Steamed semolina heaped with vegetables and meat, traditionally shared on Fridays.', image: couscous, imageCredit: 'Khonsali, CC BY-SA 3.0' },
{ course: 'dessert', name: 'Chebakia', detail: 'Flower-shaped fried pastry dipped in honey and scattered with sesame.', image: chebakia, imageCredit: 'Indif, CC BY-SA 3.0' },
],
drinks: [
{ name: 'Mint tea', kind: 'Hot drink', detail: 'Green tea with fresh mint and plenty of sugar, poured from a height.', image: minttea, imageCredit: 'Munfarid1, CC BY-SA 4.0' },
{ name: 'Nous-nous', kind: 'Coffee', detail: 'A glass of half coffee, half milk, a café staple.', image: nousnous, imageCredit: 'Verónica Ortega, CC BY-SA 2.0' },
{ name: 'Orange juice', kind: 'Soft drink', detail: 'Squeezed to order at stalls such as those on Jemaa el-Fnaa.', image: orangejuice, imageCredit: 'rawpixel.com, CC0' },
],
},
music: [
{ name: 'Andalusian music', detail: 'A classical tradition of long suites, brought from Muslim Spain.' },
{ name: 'Malhun', detail: 'Sung poetry in everyday Arabic, tied to the old craft guilds.' },
{ name: 'Gnawa', detail: 'Trance music of sub-Saharan roots, with a bass lute and iron castanets.' },
{ name: 'Chaabi', detail: 'Lively popular music for weddings and parties.' },
{ name: 'Ahwach', detail: 'Amazigh village song and dance in large circles.' },
{ name: 'Moroccan rap', detail: 'A young and very popular scene in Arabic slang.' },
],
history: [
{ year: '788', event: 'Idris I arrives and founds a dynasty, whose capital becomes Fez.' },
{ year: '1062', event: 'The Almoravids make Marrakesh the base of an empire reaching into Spain.' },
{ year: '1666', event: 'The Alawi dynasty, which still reigns, takes power.' },
{ year: '1912', event: 'France and Spain impose protectorates.' },
{ year: '1956', event: 'Morocco regains independence under Mohammed V.' },
{ year: '1975', event: 'The Green March: some 350,000 people walk into Western Sahara, whose status is still disputed.' },
{ year: '2011', event: 'After protests, a new constitution shifts some power to the elected government.' },
{ year: '2026', event: 'Fatima Ezzahra El Mansouri becomes the first woman to head the government.' },
],
behaviour: {
source: { name: 'Geert Hofstede, dimension data matrix (6 dimensions)', url: 'https://geerthofstede.com/research-and-vsm/dimension-data-matrix/' },
dimensions: [
{ id: 'powerDistance', name: 'Power distance', score: 70, low: 'Flat, equal', high: 'Hierarchical', example: 'Elders and superiors are shown marked respect.' },
{ id: 'individualism', name: 'Individualism', score: 46, low: 'Group & family first', high: 'Self first', example: 'Family ties are strong, alongside growing personal ambition.' },
{ id: 'achievement', name: 'Achievement drive', score: 53, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Success matters, but so do hospitality and good relations.' },
{ id: 'uncertainty', name: 'Uncertainty avoidance', score: 68, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'Custom and religion offer firm guideposts.' },
{ id: 'longTerm', name: 'Long-term orientation', score: 14, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Tradition carries great weight.' },
{ id: 'indulgence', name: 'Indulgence', score: 25, low: 'Restrained', high: 'Enjoys life freely', example: 'Public behaviour tends to be modest and reserved.' },
{ id: 'trust', name: 'Trust in strangers', score: 17, low: 'Careful with strangers', high: 'Most people can be trusted', year: '2022', note: 'Share saying "most people can be trusted" (Integrated Values Surveys).', example: 'Few say most people can be trusted, while family and neighbours count for much.', source: { name: 'Our World in Data: self-reported trust attitudes', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' } },
],
traits: [
{ title: 'Hospitality', text: 'Guests are offered mint tea and food as a matter of course.' },
{ title: 'Family', text: 'Several generations stay closely involved in each other’s lives.' },
{ title: 'The souk', text: 'Bargaining in markets is expected and often friendly.' },
{ title: 'Ramadan', text: 'The fasting month reshapes the day, with lively evenings after sunset.' },
{ title: 'Hammam', text: 'The public steam bath is a weekly ritual for many.' },
{ title: 'Football', text: 'The national team’s successes bring the streets to life.' },
],
},
};
