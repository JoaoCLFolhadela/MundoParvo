import type { Geography, Source } from '../../types';
import { shared } from './shared';
import { longestRiver } from '../../rivers';
import { highestPoint } from '../../peaks';

const FB: Source = { name: 'CIA World Factbook: Egypt', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/eg.json' };

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'A desert country split by the Nile, with the Sinai peninsula reaching into Asia.', stats: [
{ ...shared['Area'], note: 'World Bank figure. Most of it is empty desert.' },
{ label: 'Neighbours', value: '4 borders', note: 'Libya, Sudan, Israel and the Gaza Strip.', confidence: 'official', source: FB },
{ label: 'Land border', value: '2,612 km', note: 'The longest stretch, 1,276 km, is with Sudan.', confidence: 'official', source: FB },
{ label: 'Coastline', value: '2,450 km', note: 'On the Mediterranean and the Red Sea.', confidence: 'official', source: FB },
{ label: 'Sea zone', value: '243,600 km²', note: 'Exclusive economic zone in the Mediterranean and Red Sea.', confidence: 'computed', source: { name: 'Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)', url: 'https://www.marineregions.org/' } },
highestPoint('EGY', 'In the south of the Sinai.'),
{ label: 'Lowest point', value: '−133 m', note: 'Qattara Depression, in the Western Desert.', confidence: 'official', source: FB },
longestRiver('EGY', 'Full length of the river; only its lower course lies in Egypt.'),
] },
{ title: 'Climate', intro: 'Hot and dry almost everywhere, with mild winters and a little rain on the north coast.', stats: [
{ label: 'Type', value: 'Desert', note: 'Hot desert (BWh) nearly everywhere; the north coast is slightly milder and wetter.', confidence: 'estimate', source: { name: 'Wikipedia: Climate of Egypt', url: 'https://en.wikipedia.org/wiki/Climate_of_Egypt' } },
{ ...shared['Mean temperature'], note: 'Average over the whole territory.' },
{ ...shared['Rainfall'], note: 'Average annual rainfall over the whole country, among the lowest anywhere.' },
{ label: 'Record high', value: '50.9 °C', year: '2024', note: 'Aswan, June 2024, reported as the hottest June day measured there.', confidence: 'estimate', source: { name: 'ArabiaWeather: Aswan record', url: 'https://arabiaweather.com/en/content/egypt-the-city-of-aswan-recorded-an-absolute-record-and-historic-temperature-of-509-degrees-celsius-on-friday' } },
{ label: 'Record low', value: 'No comparable figure', note: 'No reliable national record was found. The Sinai mountains freeze and see snow in winter.', confidence: 'unavailable' },
{ label: 'Main hazard', value: 'Heat and dust', note: 'Heat waves, spring sandstorms, flash floods and earthquakes also strike.', confidence: 'estimate', source: FB },
] },
{ title: 'Terrain', intro: 'A desert plateau cut by the green Nile valley and delta.', stats: [
{ label: 'Mean elevation', value: '321 m', confidence: 'estimate', source: FB },
], items: [
{ name: 'Nile Valley', detail: 'A narrow green strip where the river crosses the desert.' },
{ name: 'Nile Delta', detail: 'A broad fan of farmland north of Cairo.' },
{ name: 'Western Desert', detail: 'Sand seas, plateaus and oases, about two thirds of the land.' },
{ name: 'Eastern Desert', detail: 'Rugged mountains running down to the Red Sea.' },
{ name: 'Sinai', detail: 'High granite mountains in the south, plains in the north.' },
{ name: 'Qattara Depression', detail: 'A vast salty hollow below sea level.' },
] },
{ title: 'Land & resources', stats: [
{ ...shared['Forest cover'], note: 'Almost none: just scattered groves and planted strips.' },
{ label: 'Commonest tree', value: 'Date palm', note: 'Egypt grows more dates than any other country.', confidence: 'estimate', source: { name: 'Wikipedia: Date palm', url: 'https://en.wikipedia.org/wiki/Date_palm' } },
{ ...shared['Agricultural land'], note: 'Share of land area, nearly all watered from the Nile.' },
{ ...shared['Protected land'], note: 'Share of land under protection, as reported to international databases.' },
], items: [
{ name: 'Natural gas', detail: 'Large fields off the Mediterranean coast, including Zohr.' },
{ name: 'Oil', detail: 'Pumped in the Gulf of Suez and the Western Desert.' },
{ name: 'Phosphates', detail: 'Mined in the Eastern Desert and the oases.' },
{ name: 'Iron ore', detail: 'Feeds the home steel industry.' },
{ name: 'Gold', detail: 'Mined at Sukari in the Eastern Desert.' },
{ name: 'Limestone and gypsum', detail: 'Plentiful stone for cement and building.' },
] },
], landscapes: [
{ name: 'Nile Delta', detail: 'Flat fields, canals and villages where the river splits to meet the sea.' },
{ name: 'White Desert', detail: 'Chalk towers shaped by the wind, near Farafra.' },
{ name: 'Siwa Oasis', detail: 'Palm groves and salt lakes near the Libyan border.' },
{ name: 'Great Sand Sea', detail: 'Long rows of high dunes in the west.' },
{ name: 'Sinai mountains', detail: 'Bare red peaks around Mount Sinai and Mount Catherine.' },
{ name: 'Red Sea reefs', detail: 'Clear water and coral that draw divers.' },
{ name: 'Lake Nasser', detail: 'The huge reservoir behind the Aswan High Dam.' },
{ name: 'Faiyum', detail: 'A farming basin with a large salt lake, southwest of Cairo.' },
], climateNormals: { city: 'Cairo', period: '1991–2020', source: { name: 'Cairo airport normals, via Wikipedia: Cairo', url: 'https://en.wikipedia.org/wiki/Cairo' },
highC: [18.9, 20.5, 23.8, 28.1, 32.2, 34.6, 35.0, 34.9, 33.4, 30.0, 24.9, 20.5],
lowC: [10.1, 11.0, 13.2, 15.9, 19.3, 22.2, 23.8, 24.3, 22.7, 20.0, 15.6, 11.7],
rainMm: [5, 4, 6, 1, 0, 0, 0, 0, 0, 1, 4, 3] } };
