import type { Geography, Source } from '../../types';
import { shared } from './shared';
import { longestRiver } from '../../rivers';
import { highestPoint } from '../../peaks';

const FB: Source = { name: 'CIA World Factbook: Cabo Verde', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/cv.json' };
const WIKI: Source = { name: 'Wikipedia: Cape Verde', url: 'https://en.wikipedia.org/wiki/Cape_Verde' };

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'Ten volcanic islands in the Atlantic, in a windward northern group and a leeward southern one.', stats: [
{ ...shared['Area'], note: 'Santiago is the largest island.' },
{ label: 'Neighbours', value: 'None', note: 'An island country. Senegal is the nearest mainland.', confidence: 'official', source: FB },
{ label: 'Land border', value: '0 km', confidence: 'official', source: FB },
{ label: 'Coastline', value: '965 km', confidence: 'official', source: FB },
{ label: 'Sea zone', value: '804,700 km²', note: 'Exclusive economic zone around the islands.', confidence: 'computed', source: { name: 'Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)', url: 'https://www.marineregions.org/' } },
highestPoint('CPV', 'An active volcano on the island of Fogo.'),
{ label: 'Lowest point', value: '0 m', note: 'Sea level on the Atlantic.', confidence: 'official', source: FB },
longestRiver('CPV', 'Stream beds stay dry except after heavy rain.'),
] },
{ title: 'Climate', intro: 'Warm and very dry, with trade winds and a short rainy spell from August to October.', stats: [
{ label: 'Type', value: 'Desert, Semi-arid', note: 'Hot desert (BWh) on much of the lowland, semi-arid (BSh) and milder, wetter slopes higher up.', confidence: 'estimate', source: WIKI },
{ ...shared['Mean temperature'], note: 'Average over the islands.' },
{ ...shared['Rainfall'], note: 'It varies greatly between years and between islands.' },
{ label: 'Record high', value: '38.0 °C', note: 'An August reading, from older island records.', confidence: 'estimate', source: WIKI },
{ label: 'Record low', value: '10.0 °C', note: 'A February reading, from older island records.', confidence: 'estimate', source: WIKI },
{ label: 'Main hazard', value: 'Drought', note: 'Long droughts once brought famine. Volcanic eruptions, floods and rare hurricanes also strike.', confidence: 'estimate', source: FB },
] },
{ title: 'Terrain', intro: 'Steep, rocky volcanic islands, with a few low, sandy ones in the east.', stats: [
{ label: 'Mean elevation', value: 'No comparable figure', note: 'No figure on the same basis as other countries was found.', confidence: 'unavailable' },
], items: [
{ name: 'Fogo volcano', detail: 'A cone rising from a huge old crater.' },
{ name: 'Santo Antão ravines', detail: 'Deep green valleys cut into high mountains.' },
{ name: 'Santiago highlands', detail: 'Rugged ridges and farmed valleys inland.' },
{ name: 'Eastern flats', detail: 'Low plains on Sal, Boa Vista and Maio.' },
{ name: 'Beaches and dunes', detail: 'Wide white sands, above all on Boa Vista.' },
{ name: 'Sea cliffs', detail: 'Black volcanic coasts on the mountain islands.' },
] },
{ title: 'Land & resources', stats: [
{ ...shared['Forest cover'], note: 'Much of it was planted to hold soil and water.' },
{ label: 'Commonest tree', value: 'No comparable figure', note: 'No tree count for the islands was found.', confidence: 'unavailable' },
{ ...shared['Agricultural land'], note: 'Share of land area.' },
{ ...shared['Protected land'], note: 'Share of land under protection, as reported to international databases.' },
], items: [
{ name: 'Fish', detail: 'Tuna and other fish from a wide sea zone.' },
{ name: 'Salt', detail: 'Once a major export from Sal and Maio.' },
{ name: 'Wind and sun', detail: 'Steady trade winds and bright skies.' },
{ name: 'Basalt and limestone', detail: 'Building stone from the islands.' },
{ name: 'Pozzolana', detail: 'Volcanic ash used to make cement.' },
{ name: 'Beaches', detail: 'The base of the tourist trade.' },
] },
], landscapes: [
{ name: 'Chã das Caldeiras', detail: 'Villages and vineyards on black lava inside a crater.' },
{ name: 'Paul valley', detail: 'A lush valley of sugarcane and bananas on Santo Antão.' },
{ name: 'Viana desert', detail: 'Pale dunes in the middle of Boa Vista.' },
{ name: 'Pedra de Lume', detail: 'Salt pans in an old crater on Sal.' },
{ name: 'Monte Verde', detail: 'The misty high point of São Vicente.' },
{ name: 'Serra Malagueta', detail: 'Green mountain park in the north of Santiago.' },
], climateNormals: { city: 'Praia', period: '1991–2020', source: { name: 'Wikipedia: Praia', url: 'https://en.wikipedia.org/wiki/Praia' },
highC: [26.7, 26.9, 27.8, 28.1, 28.7, 29.5, 29.7, 30.5, 30.8, 31.0, 29.8, 27.8],
lowC: [19.8, 19.5, 19.8, 20.3, 20.9, 21.9, 23.1, 24.2, 24.4, 23.9, 22.8, 21.1],
rainMm: [1, 0, 0, 0, 0, 0, 6, 55, 75, 27, 4, 8] } };
