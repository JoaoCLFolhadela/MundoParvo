import type { Geography } from '../../types';
import { shared } from './shared';
import { longestRiver } from '../../rivers';
import { highestPoint } from '../../peaks';

const FB = { name: 'CIA World Factbook: Mozambique', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/mz.json' };

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'Ten provinces and the capital city, along a long Indian Ocean coast facing Madagascar.', stats: [
{ ...shared['Area'], note: 'World Bank figure, inland water included.' },
{ label: 'Neighbours', value: '6 borders', note: 'Tanzania, Malawi, Zambia, Zimbabwe, South Africa and Eswatini.', confidence: 'official', source: FB },
{ label: 'Land border', value: '4,783 km', note: 'The longest stretch, 1,498 km, is with Malawi.', confidence: 'official', source: FB },
{ label: 'Coastline', value: '2,470 km', note: 'On the Mozambique Channel and the Indian Ocean.', confidence: 'official', source: FB },
{ label: 'Sea zone', value: '567,800 km²', note: 'Exclusive economic zone.', confidence: 'computed', source: { name: 'Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)', url: 'https://www.marineregions.org/' } },
highestPoint('MOZ', 'In the Chimanimani mountains, by the Zimbabwe border.'),
{ label: 'Lowest point', value: '0 m', note: 'Sea level on the Indian Ocean coast.', confidence: 'official', source: FB },
longestRiver('MOZ', 'Full length; it crosses the middle of the country to the sea.'),
] },
{ title: 'Climate', intro: 'Tropical, with a hot rainy season from about November to April and a mild dry one.', stats: [
{ label: 'Type', value: 'Tropical savanna, Semi-arid', note: 'Savanna over most of the country; drier in the southwest interior.', confidence: 'estimate', source: { name: 'Wikipedia: Mozambique', url: 'https://en.wikipedia.org/wiki/Mozambique' } },
{ ...shared['Mean temperature'], note: 'Average over the whole territory.' },
{ ...shared['Rainfall'], note: 'Average annual rainfall over the whole country; the north and centre get more than the south.' },
{ label: 'Record high', value: '46.0 °C', year: '1976', note: 'At Tete in November 1976, among a limited set of weather stations.', confidence: 'estimate', source: { name: 'PlantMaps: Mozambique temperature extremes', url: 'https://www.plantmaps.com/en/mz/climate/extremes/f/mozambique-record-high-low-temperatures' } },
{ label: 'Record low', value: 'No comparable figure', note: 'No official national record was found.', confidence: 'unavailable' },
{ label: 'Main hazard', value: 'Cyclones', note: 'Idai in 2019 and Freddy in 2023 brought great destruction. Floods and droughts also strike.', confidence: 'estimate', source: { name: 'Wikipedia: Mozambique', url: 'https://en.wikipedia.org/wiki/Mozambique' } },
] },
{ title: 'Terrain', intro: 'Broad coastal lowlands in the south, rising to plateaus and mountains in the north and west.', stats: [
{ label: 'Mean elevation', value: '345 m', confidence: 'estimate', source: FB },
], items: [
{ name: 'Coastal plain', detail: 'Wide and low, broadest in the south.' },
{ name: 'Zambezi valley', detail: 'A great river valley and delta across the centre.' },
{ name: 'Northern plateaus', detail: 'Rolling woodland dotted with bare granite hills.' },
{ name: 'Niassa highlands', detail: 'High ground beside Lake Malawi.' },
{ name: 'Angonia plateau', detail: 'Cool uplands of Tete province.' },
{ name: 'Chimanimani Mountains', detail: 'Rugged peaks on the western border.' },
] },
{ title: 'Land & resources', stats: [
{ ...shared['Forest cover'], note: 'Much of it is open miombo woodland.' },
{ label: 'Commonest tree', value: 'No comparable figure', note: 'No national tree count was found; miombo and mopane woodland trees dominate.', confidence: 'unavailable' },
{ ...shared['Agricultural land'], note: 'Share of land area, mostly rough pasture.' },
{ ...shared['Protected land'], note: 'Share of land under protection, as reported to international databases.' },
], items: [
{ name: 'Natural gas', detail: 'Very large fields off the northern coast.' },
{ name: 'Coal', detail: 'Big mines in Tete province.' },
{ name: 'Hydropower', detail: 'Cahora Bassa on the Zambezi.' },
{ name: 'Titanium sands', detail: 'Mined on the coast at Moma.' },
{ name: 'Graphite', detail: 'Mined in Cabo Delgado, used in batteries.' },
{ name: 'Rubies', detail: 'Montepuez is one of the world’s main sources.' },
] },
], landscapes: [
{ name: 'Gorongosa', detail: 'Savanna, wetlands and a mountain, with wildlife returning after war.' },
{ name: 'Bazaruto Archipelago', detail: 'Sandy islands with clear water and dugongs.' },
{ name: 'Quirimbas Islands', detail: 'A chain of coral islands in the north.' },
{ name: 'Lake Malawi shore', detail: 'Quiet beaches on a vast freshwater lake, called Niassa here.' },
{ name: 'Zambezi delta', detail: 'Floodplains, mangroves and birds.' },
{ name: 'Miombo woodland', detail: 'The open forest that covers much of the north.' },
{ name: 'Mount Namuli', detail: 'A granite peak ringed by forest and tea country.' },
], climateNormals: { city: 'Maputo', period: '1991–2020 (rain 1961–1990)', source: { name: 'Deutscher Wetterdienst and others, via Wikipedia: Maputo', url: 'https://en.wikipedia.org/wiki/Maputo' }, highC: [
30.8,
31.4,
30.8,
29.7,
28.2,
26.5,
26.1,
26.7,
28.3,
27.8,
28.9,
30.7,
], lowC: [
22.3,
22.9,
21.2,
19.2,
16.8,
14.9,
14.1,
14.9,
17.3,
18.4,
19.9,
21.5,
], rainMm: [
171,
131,
126,
60,
32,
18,
20,
15,
44,
60,
82,
85,
] } };
