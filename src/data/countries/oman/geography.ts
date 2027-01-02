import type { Geography } from '../../types';
import { shared } from './shared';
import { longestRiver } from '../../rivers';
import { highestPoint } from '../../peaks';

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'The south-eastern corner of Arabia, with an outpost at the mouth of the Persian Gulf.', stats: [
{ ...shared['Area'], note: "Mostly desert plain, with mountains in the north and south." },
{"label": "Neighbours", "value": "3 borders", "note": "Saudi Arabia, the United Arab Emirates and Yemen.", "confidence": "official", "source": {"name": "CIA World Factbook: Oman", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/mu.json"}},
{"label": "Land border", "value": "1,561 km", "note": "Longest with Saudi Arabia, 658 km.", "confidence": "official", "source": {"name": "CIA World Factbook: Oman", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/mu.json"}},
{"label": "Coastline", "value": "2,092 km", "note": "On the Arabian Sea and the Gulf of Oman.", "confidence": "official", "source": {"name": "CIA World Factbook: Oman", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/mu.json"}},
{"label": "Sea zone", "value": "558,200 km²", "note": "Exclusive economic zone, shared waters not counted twice.", "confidence": "computed", "source": {"name": "Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)", "url": "https://www.marineregions.org/"}},
highestPoint('OMN', 'In the Hajar Mountains, above a deep canyon.'),
{"label": "Lowest point", "value": "0 m", "note": "Sea level on the Arabian Sea.", "confidence": "official", "source": {"name": "CIA World Factbook: Oman", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/mu.json"}},
longestRiver('OMN', 'No permanent rivers; dry valleys called wadis flood after rain.'),
] },
{ title: 'Climate', intro: 'Hot and dry, humid on the coast, with a summer monsoon in the far south.', stats: [
{"label": "Type", "value": "Desert", "note": "Hot desert (BWh). The far south gets a misty summer monsoon.", "confidence": "official", "source": {"name": "Wikipedia: Geography of Oman", "url": "https://en.wikipedia.org/wiki/Geography_of_Oman"}},
{ ...shared['Mean temperature'], note: "Average over the whole territory." },
{ ...shared['Rainfall'], note: "Very little, though the mountains and Dhofar get more." },
{"label": "Record high", "value": "No comparable figure", "note": "No confirmed national record was found.", "confidence": "unavailable"},
{"label": "Record low", "value": "No comparable figure", "note": "No confirmed national record was found.", "confidence": "unavailable"},
{"label": "Main hazard", "value": "Cyclones", "note": "Tropical storms can bring floods; droughts and dust storms also occur.", "confidence": "estimate", "source": {"name": "CIA World Factbook: Oman", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/mu.json"}},
] },
{ title: 'Terrain', intro: 'Desert plains between two mountain regions.', items: [{"name": "Hajar Mountains", "detail": "A rocky arc behind the northern coast."}, {"name": "Batinah plain", "detail": "A narrow, well-farmed coast north-west of Muscat."}, {"name": "Central desert", "detail": "Wide, stony plains covering most of the land."}, {"name": "Sharqiya Sands", "detail": "A sea of long dunes in the east."}, {"name": "Dhofar hills", "detail": "Southern slopes that turn green in the monsoon."}, {"name": "Musandam", "detail": "A rugged peninsula with deep inlets on the Strait of Hormuz."}], stats: [
{"label": "Mean elevation", "value": "310 m", "confidence": "estimate", "source": {"name": "CIA World Factbook: Oman", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/mu.json"}},
] },
{ title: 'Land & resources', items: [{"name": "Oil", "detail": "The main source of state income."}, {"name": "Natural gas", "detail": "Used for power and shipped out as liquid gas."}, {"name": "Copper", "detail": "Mined since ancient times."}, {"name": "Gypsum", "detail": "Quarried in Dhofar and shipped abroad."}, {"name": "Fish", "detail": "A long coast supports a large catch."}, {"name": "Frankincense", "detail": "Fragrant resin tapped from trees in the south."}], stats: [
{ ...shared['Forest cover'], note: "Almost none by the international definition." },
{"label": "Commonest tree", "value": "Date palm", "note": "Grown in oases watered by old channels.", "confidence": "estimate", "source": {"name": "CIA World Factbook: Oman", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/mu.json"}},
{ ...shared['Agricultural land'], note: "Mostly rough grazing." },
{ ...shared['Protected land'], note: "Share of land under protection, as reported to international databases." },
] },
], landscapes: [{"name": "Jebel Shams", "detail": "The highest mountain, beside a huge canyon."}, {"name": "Jebel Akhdar", "detail": "Terraced villages growing roses and pomegranates."}, {"name": "Wadi Shab", "detail": "Turquoise pools in a narrow gorge."}, {"name": "Sharqiya Sands", "detail": "Orange dunes crossed by camels."}, {"name": "Musandam fjords", "detail": "Steep inlets where dolphins swim."}, {"name": "Salalah in the monsoon", "detail": "Green hills, mist and waterfalls."}, {"name": "Ras al Jinz", "detail": "Beaches where green turtles nest."}],
climateNormals: {"city": "Muscat", "period": "1991–2020", "source": {"name": "Wikipedia: Muscat (climate table)", "url": "https://en.wikipedia.org/wiki/Muscat"}, "highC": [25.1, 26.3, 29.4, 34.6, 39.5, 39.4, 37.3, 35.9, 35.5, 34.6, 29.9, 26.6], "lowC": [16.7, 17.8, 20.3, 24.7, 29.1, 30.4, 30.0, 28.4, 27.1, 24.7, 21.0, 17.9], "rainMm": [14.3, 6.5, 11.5, 11.4, 2.5, 7.0, 1.7, 0.7, 0.1, 0.9, 6.9, 9.8]} };
