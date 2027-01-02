import type { Geography, Source } from '../../types';
import { shared } from './shared';
import { longestRiver } from '../../rivers';
import { highestPoint } from '../../peaks';

const FB: Source = { name: 'CIA World Factbook: Algeria', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ag.json' };

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'The largest country in Africa, most of it Sahara.', stats: [
{ ...shared['Area'], note: 'World Bank figure. The tenth largest country in the world.' },
{ label: 'Neighbours', value: '6 borders', note: 'Morocco, Tunisia, Libya, Niger, Mali and Mauritania. This source counts the short border with Western Sahara under Morocco.', confidence: 'official', source: FB },
{ label: 'Land border', value: '6,734 km', note: 'The longest stretch, 1,941 km, is the western one.', confidence: 'official', source: FB },
{ label: 'Coastline', value: '998 km', note: 'All on the Mediterranean.', confidence: 'official', source: FB },
{ label: 'Sea zone', value: '131,200 km²', note: 'Exclusive economic zone in the Mediterranean.', confidence: 'computed', source: { name: 'Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)', url: 'https://www.marineregions.org/' } },
highestPoint('DZA', 'In the Hoggar mountains of the far south.'),
{ label: 'Lowest point', value: '−40 m', note: 'Chott Melrhir, a salt lake in the northeast.', confidence: 'official', source: FB },
longestRiver('DZA', 'It reaches the Mediterranean east of Oran.'),
] },
{ title: 'Climate', intro: 'Mild and rainy in winter on the coast, dry and fierce in the Sahara.', stats: [
{ label: 'Type', value: 'Desert, Semi-arid, Mediterranean', note: 'Desert (BWh) over most of the land, steppe (BS) on the high plateaus, Mediterranean (Csa) along the coast.', confidence: 'estimate', source: FB },
{ ...shared['Mean temperature'], note: 'Average over the whole territory.' },
{ ...shared['Rainfall'], note: 'Average over the whole country; the coast gets far more.' },
{ label: 'Record high', value: '51.3 °C', year: '2018', note: 'Ouargla, 5 July 2018, among the highest reliable readings in Africa.', confidence: 'official', source: { name: 'Wikipedia: Ouargla', url: 'https://en.wikipedia.org/wiki/Ouargla' } },
{ label: 'Record low', value: 'No comparable figure', note: 'No reliable national record was found.', confidence: 'unavailable' },
{ label: 'Main hazard', value: 'Earthquakes', note: 'The mountainous north is at risk, as at Boumerdès in 2003. Floods and droughts also strike.', confidence: 'estimate', source: FB },
] },
{ title: 'Terrain', intro: 'A narrow coast, mountain chains, high plateaus and then the desert.', stats: [
{ label: 'Mean elevation', value: '800 m', confidence: 'estimate', source: FB },
], items: [
{ name: 'Coastal plain', detail: 'Narrow, broken lowlands where most people live.' },
{ name: 'Tell Atlas', detail: 'Green mountains behind the coast.' },
{ name: 'High Plateaus', detail: 'Dry steppe with salt lakes.' },
{ name: 'Saharan Atlas', detail: 'The range that marks the edge of the desert.' },
{ name: 'Sahara', detail: 'Dune seas and stony plains over most of the country.' },
{ name: 'Hoggar', detail: 'Volcanic mountains in the deep south.' },
] },
{ title: 'Land & resources', stats: [
{ ...shared['Forest cover'], note: 'Almost all in the north.' },
{ label: 'Commonest tree', value: 'Aleppo pine', note: 'The main tree of the northern forests.', confidence: 'estimate', source: { name: 'Wikipedia: Pinus halepensis', url: 'https://en.wikipedia.org/wiki/Pinus_halepensis' } },
{ ...shared['Agricultural land'], note: 'Share of land area, mostly dry pasture.' },
{ ...shared['Protected land'], note: 'Share of land under protection, as reported to international databases.' },
], items: [
{ name: 'Natural gas', detail: 'Piped to Europe and shipped as liquid gas.' },
{ name: 'Oil', detail: 'Fields in the Sahara, around Hassi Messaoud.' },
{ name: 'Iron ore', detail: 'A very large deposit at Gara Djebilet, near Tindouf.' },
{ name: 'Phosphates', detail: 'Mined near the Tunisian border.' },
{ name: 'Zinc and lead', detail: 'Deposits in the northern mountains.' },
{ name: 'Sunshine', detail: 'A huge, barely used source of solar power.' },
] },
], landscapes: [
{ name: 'Tassili n’Ajjer', detail: 'Sandstone pillars and ancient rock art.' },
{ name: 'Hoggar', detail: 'Black volcanic peaks around Tamanrasset.' },
{ name: 'Grand Erg Occidental', detail: 'A sea of high sand dunes.' },
{ name: 'Kabylia', detail: 'Steep hills with villages on the ridges.' },
{ name: 'M’Zab Valley', detail: 'A rocky valley with walled towns and palm groves.' },
{ name: 'Chott Melrhir', detail: 'A salt flat below sea level.' },
{ name: 'Gouraya', detail: 'Cliffs above the sea at Béjaïa.' },
{ name: 'Ghoufi Canyon', detail: 'Palm-filled gorge in the Aurès.' },
], climateNormals: { city: 'Algiers', period: '1991–2020', source: { name: 'Wikipedia: Algiers', url: 'https://en.wikipedia.org/wiki/Algiers' },
highC: [17.1, 17.5, 19.7, 21.8, 25.0, 29.0, 32.1, 32.9, 29.8, 26.5, 21.2, 18.2],
lowC: [5.5, 5.6, 7.5, 9.4, 12.6, 16.2, 19.4, 20.4, 17.9, 14.3, 10.1, 7.0],
rainMm: [84, 72, 59, 58, 39, 9, 2, 11, 28, 52, 103, 86] } };
