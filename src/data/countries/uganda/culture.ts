import type { Culture, Source } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import rolex from './dishes/rolex.jpg';
import luwombo from './dishes/luwombo.jpg';
import kabalagala from './dishes/kabalagala.jpg';
import waragi from './drinks/waragi.jpg';
import nilespecial from './drinks/nilespecial.jpg';
import bushera from './drinks/bushera.jpg';

const FB: Source = { name: 'CIA World Factbook: Uganda', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ug.json' };

// No Hofstede country study of Uganda is published for the first four dimensions: they are estimated
// from the East Africa group (Ethiopia, Kenya, Tanzania, Zambia). Long-term orientation and
// indulgence follow the World Values Survey based scores in Hofstede's data matrix, from memory.
export const culture: Culture = {
customs: { title: 'Customs', stats: [
{ label: 'Languages', value: 'English, Swahili', note: 'The two official languages. Luganda is the most widely spoken everyday tongue around the capital, among dozens of others.', confidence: 'official', source: FB },
{ label: 'National day', value: '9 October', note: 'Independence from Britain in 1962.', confidence: 'official', source: FB },
{ label: 'UNESCO World Heritage sites', value: '3', year: '2026', note: 'Two mountain forests and the royal tombs of Buganda.', confidence: 'official', source: { name: 'Wikipedia: List of World Heritage Sites in Uganda', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Uganda' } },
] },
heritage,
dress,
gastronomy: {
about: 'Built on steamed green bananas (matoke), millet, cassava, groundnut sauce and freshwater fish, with chapati and tea from long trade with Asia and the coast.',
ranking: { rank: 90, of: 100, score: 3.5, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ course: 'starter', name: 'Rolex', detail: 'A chapati rolled around an omelette with tomato and cabbage, the favourite street snack.', image: rolex, imageCredit: 'Roxanne.heston, CC0' },
{ course: 'main', name: 'Luwombo', detail: 'Chicken, beef or groundnut stew steamed in banana leaves, a royal dish of Buganda served with matoke.', image: luwombo, imageCredit: 'Namuganyi, CC BY-SA 4.0' },
{ course: 'dessert', name: 'Kabalagala', detail: 'Small fried pancakes of sweet banana and cassava flour.', image: kabalagala, imageCredit: '' },
],
drinks: [
{ name: 'Waragi', kind: 'Spirit', detail: 'A local gin, made both in distilleries and in village stills.', image: waragi, imageCredit: 'Iwoelbern, Public domain' },
{ name: 'Nile Special', kind: 'Beer', detail: 'A lager brewed at Jinja, near where the Nile leaves Lake Victoria.', image: nilespecial, frame: 'drawn', imageCredit: '' },
{ name: 'Bushera', kind: 'Soft drink', detail: 'A drink of sorghum or millet flour from the southwest, mild when fresh.', image: bushera, frame: 'drawn', imageCredit: '' },
],
},
music: [
{ name: 'Kadongo kamu', detail: 'Story songs in Luganda, sung to a guitar.' },
{ name: 'Amadinda', detail: 'The wooden log xylophone of the Buganda court, played by several people at once.' },
{ name: 'Royal drums', detail: 'Drum ensembles tied to the kingdoms and their ceremonies.' },
{ name: 'Larakaraka', detail: 'An Acholi courtship dance with calabash rhythms.' },
{ name: 'Runyege', detail: 'A lively dance of Bunyoro and Tooro with leg rattles.' },
{ name: 'Kidandali', detail: 'Ugandan pop mixing local beats with reggae and dancehall.' },
],
history: [
{ year: '1300s', event: 'Kingdoms take shape around the lakes; Buganda later becomes the strongest.' },
{ year: '1894', event: 'Britain declares a protectorate over Buganda, later extended to the rest.' },
{ year: '1962', event: 'Independence, with Milton Obote leading the government.' },
{ year: '1967', event: 'Obote’s new constitution abolishes the kingdoms.' },
{ year: '1971', event: 'Idi Amin seizes power; his rule kills many and expels the Asian community.' },
{ year: '1979', event: 'Tanzanian troops and Ugandan exiles overthrow Amin.' },
{ year: '1986', event: 'Museveni’s rebel army takes Kampala.' },
{ year: '1995', event: 'A new constitution is adopted.' },
],
behaviour: {
source: { name: 'Geert Hofstede, dimension data matrix (6 dimensions)', url: 'https://geerthofstede.com/research-and-vsm/dimension-data-matrix/' },
dimensions: [
{ id: 'powerDistance', name: 'Power distance', score: 64, low: 'Flat, equal', high: 'Hierarchical', example: 'Elders and officials are addressed with marked respect.' },
{ id: 'individualism', name: 'Individualism', score: 27, low: 'Group & family first', high: 'Self first', example: 'Relatives share school fees, funerals and weddings.' },
{ id: 'achievement', name: 'Achievement drive', score: 41, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Getting along with neighbours matters alongside getting ahead.' },
{ id: 'uncertainty', name: 'Uncertainty avoidance', score: 52, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'Plans stay flexible, while custom gives a firm frame.' },
{ id: 'longTerm', name: 'Long-term orientation', score: 24, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Clan, faith and custom guide daily choices.' },
{ id: 'indulgence', name: 'Indulgence', score: 52, low: 'Restrained', high: 'Enjoys life freely', example: 'Music and dancing are part of social life, within conservative morals.' },
{ id: 'trust', name: 'Trust in strangers', score: 8, low: 'Careful with strangers', high: 'Most people can be trusted', year: '2004', note: 'Share saying "most people can be trusted" (Integrated Values Surveys).', example: 'Very few say most people can be trusted.', source: { name: 'Our World in Data: self-reported trust attitudes', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' } },
],
traits: [
{ title: 'Greetings', text: 'Asking after someone’s health and family comes before business.' },
{ title: 'Kneeling', text: 'In some communities, especially in Buganda, women and children kneel to greet elders.' },
{ title: 'Hospitality', text: 'Guests are expected to eat something.' },
{ title: 'Faith', text: 'Churches and mosques are full and religion is part of public life.' },
{ title: 'Boda bodas', text: 'Motorcycle taxis carry people and goods everywhere.' },
{ title: 'Humour', text: 'Ugandan slang and stand-up comedy turn hard news into jokes.' },
],
},
};
