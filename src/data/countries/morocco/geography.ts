import type { Geography, Source } from '../../types';
import { shared } from './shared';
import { longestRiver } from '../../rivers';
import { highestPoint } from '../../peaks';

const FB: Source = { name: 'CIA World Factbook: Morocco', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/mo.json' };

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'The north-west corner of Africa, between the Atlantic, the Mediterranean and the Sahara.', stats: [
{ ...shared['Area'], note: 'Without Western Sahara, whose status is disputed.' },
{ label: 'Neighbours', value: '3 borders', note: 'Algeria; Spain, at Ceuta and Melilla; and Mauritania, reached through Western Sahara.', confidence: 'official', source: FB },
{ label: 'Land border', value: '3,524 km', note: 'This count includes Western Sahara. The longest stretch, 1,941 km, is with Algeria, closed since 1994.', confidence: 'official', source: FB },
{ label: 'Coastline', value: '2,945 km', note: 'Atlantic and Mediterranean, as counted by the CIA with Western Sahara.', confidence: 'official', source: FB },
{ label: 'Sea zone', value: '280,600 km²', note: 'Waters off Morocco itself, not those off Western Sahara.', confidence: 'computed', source: { name: 'Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)', url: 'https://www.marineregions.org/' } },
highestPoint('MAR', 'In the High Atlas, south of Marrakesh.'),
{ label: 'Lowest point', value: '−59 m', note: 'Sebkha Tah, a salt flat near the southern coast.', confidence: 'official', source: FB },
longestRiver('MAR', 'From the Middle Atlas to the Atlantic. The Draa is longer but often runs dry.'),
] },
{ title: 'Climate', intro: 'Wetter in the north and the mountains, drier towards the south and east.', stats: [
{ label: 'Type', value: 'Mediterranean, Semi-arid, Desert', note: 'Mediterranean on the northern coasts, semi-arid on the inner plains, desert south and east of the Atlas.', confidence: 'estimate', source: { name: 'Wikipedia: Climate of Morocco', url: 'https://en.wikipedia.org/wiki/Climate_of_Morocco' } },
{ ...shared['Mean temperature'], note: 'Average over the territory.' },
{ ...shared['Rainfall'], note: 'Average annual rainfall over the whole country.' },
{ label: 'Record high', value: '50.4 °C', year: '2023', note: 'Agadir, 11 August 2023.', confidence: 'official', source: { name: 'Le360: first reading above 50 °C', url: 'https://fr.le360.ma/societe/nouveau-record-de-chaleur-au-maroc-la-temperature-depasse-pour-la-premiere-fois-les-50-c_DQJCONJNTFHK3IXMV3F2YSENKQ/' } },
{ label: 'Record low', value: '−23.9 °C', year: '1935', note: 'Ifrane, in the Middle Atlas, February 1935.', confidence: 'estimate', source: { name: 'Futura: the day Morocco froze', url: 'https://www.futura-sciences.com/en/23-9-c-in-africa-the-day-morocco-froze-in-extreme-cold_25669/' } },
{ label: 'Main hazard', value: 'Drought', note: 'Earthquakes and flash floods also strike.', confidence: 'estimate', source: FB },
] },
{ title: 'Terrain', intro: 'Mountain chains cross the middle of the country, with plains towards the Atlantic and desert beyond.', stats: [
{ label: 'Mean elevation', value: '909 m', confidence: 'estimate', source: FB },
], items: [
{ name: 'High Atlas', detail: 'The great range, with peaks above 4,000 m.' },
{ name: 'Middle Atlas', detail: 'Cedar forests, lakes and springs.' },
{ name: 'Anti-Atlas', detail: 'Dry, rocky mountains in the south-west.' },
{ name: 'Rif', detail: 'Steep green mountains along the Mediterranean.' },
{ name: 'Atlantic plains', detail: 'The main farmland and the biggest cities.' },
{ name: 'Pre-Saharan south', detail: 'Stony plateaus, oases and sand beyond the Atlas.' },
] },
{ title: 'Land & resources', stats: [
{ ...shared['Forest cover'], note: 'Oak, argan, thuya and cedar, mostly in the mountains.' },
{ label: 'Commonest tree', value: 'Holm oak', note: 'An evergreen oak that covers more forest land than any other species, about 1.4 million hectares.', confidence: 'estimate', source: { name: 'FAO: forest sector statistics', url: 'https://www.fao.org/4/X6822E/X6822E12.htm' } },
{ ...shared['Agricultural land'], note: 'Share of land area, much of it rough pasture.' },
{ ...shared['Protected land'], note: 'Share of land under protection, as reported to international databases.' },
], items: [
{ name: 'Phosphates', detail: 'Most of the world’s known reserves.' },
{ name: 'Fish', detail: 'Rich Atlantic fishing grounds, especially for sardines.' },
{ name: 'Sun and wind', detail: 'Used by large solar and wind farms.' },
{ name: 'Metals', detail: 'Cobalt, silver, lead, zinc and manganese mines.' },
{ name: 'Argan', detail: 'A native tree giving oil for food and cosmetics.' },
{ name: 'Salt', detail: 'Mined inland and gathered on the coast.' },
] },
], landscapes: [
{ name: 'Toubkal', detail: 'Snowy summit above Berber villages and walnut groves.' },
{ name: 'Todgha Gorges', detail: 'Tall rock walls cut by a river east of the High Atlas.' },
{ name: 'Erg Chebbi', detail: 'High orange dunes near Merzouga.' },
{ name: 'Draa Valley', detail: 'A long ribbon of palm groves and earthen kasbahs.' },
{ name: 'Ouzoud Falls', detail: 'Waterfalls among olive trees in the Middle Atlas.' },
{ name: 'Cedar forests of Azrou', detail: 'Old cedars where macaques live.' },
{ name: 'Argan country', detail: 'Open woodland between Essaouira and Agadir.' },
{ name: 'Rif coast', detail: 'Cliffs and coves on the Mediterranean.' },
], climateNormals: { city: 'Rabat', period: '1991–2020', source: { name: 'Normals for Rabat–Salé, via Wikipedia', url: 'https://en.wikipedia.org/wiki/Rabat' },
highC: [17.4, 18.2, 20.2, 21.2, 23.6, 25.6, 27.2, 27.8, 26.6, 24.8, 21.1, 18.6],
lowC: [7.2, 7.8, 9.5, 10.9, 13.3, 15.9, 17.9, 18.3, 16.8, 14.4, 10.8, 8.8],
rainMm: [81, 61, 63, 42, 18, 4, 0, 1, 14, 55, 94, 90] } };
