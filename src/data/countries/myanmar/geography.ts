import type { Geography } from '../../types';
import { shared } from './shared';
import { longestRiver } from '../../rivers';
import { highestPoint } from '../../peaks';

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'Seven regions, seven states and the capital territory, from Himalayan snows to the Andaman Sea.', stats: [
{ ...shared["Area"], note: "World Bank figure. The largest country on the mainland of Southeast Asia." },
{"label": "Neighbours", "value": "5 borders", "note": "China, Laos, Thailand, Bangladesh and India.", "confidence": "official", "source": {"name": "CIA World Factbook: Burma", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/bm.json"}},
{"label": "Land border", "value": "6,522 km", "note": "The longest stretch, 2,416 km, is with Thailand.", "confidence": "official", "source": {"name": "CIA World Factbook: Burma", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/bm.json"}},
{"label": "Coastline", "value": "1,930 km", "note": "On the Bay of Bengal and the Andaman Sea.", "confidence": "official", "source": {"name": "CIA World Factbook: Burma", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/bm.json"}},
{"label": "Sea zone", "value": "499,200 km²", "note": "Exclusive economic zone.", "confidence": "computed", "source": {"name": "Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)", "url": "https://www.marineregions.org/"}},
highestPoint('MMR', 'On the northern border. Some sources rank nearby Gamlang Razi higher.'),
{"label": "Lowest point", "value": "0 m", "note": "Sea level on the coast.", "confidence": "official", "source": {"name": "CIA World Factbook: Burma", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/bm.json"}},
longestRiver('MMR', 'Full length from the Tibetan Plateau; in Myanmar it forms part of the border with Laos. The Irrawaddy is the main river inside the country.'),
] },
{ title: 'Climate', intro: 'A monsoon climate: hot from March to May, rainy to October, then cooler and dry.', stats: [
{"label": "Type", "value": "Tropical monsoon, Tropical savanna, Subtropical", "note": "Monsoon along the coasts, savanna in the central dry zone, milder in the hills.", "confidence": "estimate", "source": {"name": "Wikipedia: Climate of Myanmar", "url": "https://en.wikipedia.org/wiki/Climate_of_Myanmar"}},
{ ...shared["Mean temperature"], note: "Average over the whole territory." },
{ ...shared["Rainfall"], note: "Far more on the coasts than in the central dry zone." },
{"label": "Record high", "value": "48.2 °C", "year": "2024", "note": "Chauk, in the central dry zone, April 2024.", "confidence": "official", "source": {"name": "The Star: hottest April on record", "url": "https://www.thestar.com.my/aseanplus/aseanplus-news/2024/04/29/myanmar-records-hottest-ever-april-in-its-history-with-a-temperature-of-482-celsius"}},
{"label": "Record low", "value": "No comparable figure", "note": "No official national record was found. The northern mountains see snow.", "confidence": "unavailable"},
{"label": "Main hazard", "value": "Cyclones", "note": "Cyclone Nargis in 2008 killed well over 100,000 people. Earthquakes and floods also strike.", "confidence": "estimate", "source": {"name": "Wikipedia: Cyclone Nargis", "url": "https://en.wikipedia.org/wiki/Cyclone_Nargis"}},
] },
{ title: 'Terrain', intro: 'A long central lowland ringed by steep highlands.', stats: [
{"label": "Mean elevation", "value": "702 m", "confidence": "estimate", "source": {"name": "CIA World Factbook: Burma", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/bm.json"}},
], items: [
{ name: 'Irrawaddy valley', detail: 'The central lowland where most people live.' },
{ name: 'Irrawaddy delta', detail: 'A great rice-growing plain cut by waterways.' },
{ name: 'Shan Plateau', detail: 'High tableland in the east.' },
{ name: 'Western ranges', detail: 'The Rakhine and Chin hills along the west.' },
{ name: 'Northern mountains', detail: 'Snowy peaks at the eastern end of the Himalayas.' },
{ name: 'Tanintharyi coast', detail: 'A narrow southern strip with many islands.' },
] },
{ title: 'Land & resources', stats: [
{ ...shared["Forest cover"], note: "Logging and farming have cut it back quickly." },
{"label": "Commonest tree", "value": "No comparable figure", "note": "No national count by tree species. Teak is the best-known.", "confidence": "unavailable"},
{ ...shared["Agricultural land"], note: "Share of land area. Rice leads." },
{ ...shared["Protected land"], note: "Share of land under protection, as reported to international databases." },
], items: [
{ name: 'Natural gas', detail: 'Offshore fields, piped to Thailand and China.' },
{ name: 'Jade', detail: 'The main world source of fine jadeite, from Hpakant.' },
{ name: 'Rubies', detail: 'Mogok has been famous for them for centuries.' },
{ name: 'Teak', detail: 'Natural teak forests.' },
{ name: 'Rare earths', detail: 'Mined in Kachin State and sent to China.' },
{ name: 'Tin and copper', detail: 'Important mines for both.' },
] },
], landscapes: [
{"name": "Bagan plain", "detail": "Thousands of brick temples beside the Irrawaddy."},
{"name": "Inle Lake", "detail": "A highland lake with floating gardens."},
{"name": "Mergui Archipelago", "detail": "Hundreds of islands in the Andaman Sea."},
{"name": "Hkakabo Razi", "detail": "Snow peaks and forest in the far north."},
{"name": "Indawgyi Lake", "detail": "One of the largest natural lakes in Southeast Asia."},
{"name": "Hukaung Valley", "detail": "Vast northern forest with a tiger reserve."},
{"name": "Mount Popa", "detail": "A volcanic hill crowned with shrines."},
{"name": "Irrawaddy delta", "detail": "Mangroves, paddies and river channels."},
], climateNormals: { city: 'Yangon', period: '1991–2020', source: { name: 'Wikipedia: Yangon climate', url: 'https://en.wikipedia.org/wiki/Yangon' },
highC: [33.1, 35.1, 36.8, 37.7, 34.5, 31.3, 30.6, 30.3, 31.3, 32.7, 33.6, 32.9],
lowC: [16.6, 18.1, 20.9, 23.5, 24.0, 23.2, 22.8, 22.8, 22.8, 22.7, 21.1, 17.9],
rainMm: [5, 3, 15, 38, 334, 554, 625, 562, 427, 217, 53, 9] } };
