import type { Geography } from '../../types';
import { shared } from './shared';
import { longestRiver } from '../../rivers';
import { highestPoint } from '../../peaks';

export const geography: Geography = { sections: [
{ title: "Territory", intro: "Seven emirates on the southern shore of the Persian Gulf, with a short coast on the Gulf of Oman. Abu Dhabi holds most of the land.", stats: [
{ ...shared['Area'], note: "World Bank figure. Some other sources give about 83,600 km²." },
{"label": "Neighbours", "value": "2 borders", "note": "Saudi Arabia and Oman. Iran lies across the Gulf.", "confidence": "official", "source": {"name": "CIA World Factbook: United Arab Emirates", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/ae.json"}},
{"label": "Land border", "value": "1,066 km", "note": "609 km with Oman and 457 km with Saudi Arabia.", "confidence": "official", "source": {"name": "CIA World Factbook: United Arab Emirates", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/ae.json"}},
{"label": "Coastline", "value": "1,318 km", "note": "On the Persian Gulf and the Gulf of Oman.", "confidence": "official", "source": {"name": "CIA World Factbook: United Arab Emirates", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/ae.json"}},
{"label": "Sea zone", "value": "51,800 km²", "note": "Exclusive economic zone, shared waters not counted twice.", "confidence": "computed", "source": {"name": "Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)", "url": "https://www.marineregions.org/"}},
highestPoint('ARE', 'In the Hajar Mountains of Ras Al Khaimah, on the border with Oman. The summit itself lies higher, across the line.'),
{"label": "Lowest point", "value": "0 m", "note": "Sea level on the Persian Gulf.", "confidence": "official", "source": {"name": "CIA World Factbook: United Arab Emirates", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/ae.json"}},
longestRiver('ARE', 'Only dry valleys that fill after rain.'),
] },
{ title: "Climate", intro: "Very hot desert, with humid summers on the coast and mild winters.", stats: [
{"label": "Type", "value": "Desert", "note": "Hot desert (BWh). The eastern mountains are somewhat cooler and wetter.", "confidence": "official", "source": {"name": "Wikipedia: Geography of the United Arab Emirates", "url": "https://en.wikipedia.org/wiki/Geography_of_the_United_Arab_Emirates"}},
{ ...shared['Mean temperature'], note: "Average over the whole territory." },
{ ...shared['Rainfall'], note: "Very little, mostly in winter." },
{"label": "Record high", "value": "52.1 °C", "year": "2002", "note": "Recorded in July 2002.", "confidence": "estimate", "source": {"name": "What’s On: hottest temperature ever in the UAE", "url": "https://whatson.ae/2023/07/hottest-temperature-ever-uae/"}},
{"label": "Record low", "value": "−5.7 °C", "note": "On Jebel Jais, in February.", "confidence": "estimate", "source": {"name": "Wikipedia: Jebel Jais", "url": "https://en.wikipedia.org/wiki/Jebel_Jais"}},
{"label": "Main hazard", "value": "Extreme heat", "note": "Sand and dust storms are frequent, and rare downpours can flood cities, as in April 2024.", "confidence": "estimate", "source": {"name": "CIA World Factbook: United Arab Emirates", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/ae.json"}},
] },
{ title: "Terrain", intro: "A flat coast and wide sand deserts, rising to bare mountains in the east.", items: [{"name": "Gulf coast", "detail": "Low shore with lagoons, salt flats and many islands."}, {"name": "Salt flats", "detail": "Crusted sabkha plains along the western coast."}, {"name": "Sand desert", "detail": "Dunes covering much of Abu Dhabi emirate."}, {"name": "Gravel plains", "detail": "Stony ground at the foot of the mountains."}, {"name": "Hajar Mountains", "detail": "Bare rocky ranges in the north-east."}, {"name": "East coast", "detail": "A narrow strip between the mountains and the Gulf of Oman."}], stats: [
{"label": "Mean elevation", "value": "149 m", "confidence": "estimate", "source": {"name": "CIA World Factbook: United Arab Emirates", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/ae.json"}},
] },
{ title: "Land & resources", items: [{"name": "Oil", "detail": "Large reserves, mostly in Abu Dhabi."}, {"name": "Natural gas", "detail": "Big reserves, used heavily at home and exported."}, {"name": "Sunshine", "detail": "Powers some of the largest solar parks in the world."}, {"name": "Stone", "detail": "Quarried in the northern mountains for cement and building."}, {"name": "Groundwater", "detail": "Scarce and overused; much tap water is desalted seawater."}, {"name": "Fisheries", "detail": "Gulf waters that once also supported pearling."}], stats: [
{ ...shared['Forest cover'], note: "Largely planted trees, and mangroves on the coast." },
{"label": "Commonest tree", "value": "Date palm", "note": "Grown in oases and farms. The wild ghaf is the national tree.", "confidence": "estimate", "source": {"name": "Wikipedia: Date palm", "url": "https://en.wikipedia.org/wiki/Date_palm"}},
{ ...shared['Agricultural land'], note: "Mostly rough grazing; farms rely on irrigation." },
{ ...shared['Protected land'], note: "Share of land under protection, as reported to international databases." },
] },
], landscapes: [
{"name": "Empty Quarter edge", "detail": "Towering red dunes around the Liwa oases."},
{"name": "Jebel Hafeet", "detail": "A lone limestone ridge above Al Ain."},
{"name": "Jebel Jais", "detail": "Steep bare mountains in Ras Al Khaimah."},
{"name": "Hatta", "detail": "Rocky valleys and a turquoise reservoir in the hills."},
{"name": "Wadi Wurayah", "detail": "Mountain stream pools and a waterfall in Fujairah."},
{"name": "Mangroves of Abu Dhabi", "detail": "Green channels beside the capital, full of birds."},
{"name": "Khor Dubai", "detail": "The saltwater creek where Dubai grew up."},
{"name": "Sir Bani Yas", "detail": "A desert island reserve with oryx and gazelles."},
], climateNormals: { city: 'Abu Dhabi', period: '1991–2020', source: { name: 'NOAA normals, via Wikipedia: Abu Dhabi', url: 'https://en.wikipedia.org/wiki/Abu_Dhabi' },
highC: [24.5, 26.5, 29.7, 35.0, 39.6, 41.4, 42.5, 43.4, 40.9, 36.6, 31.0, 26.5],
lowC: [13.8, 15.9, 17.5, 21.1, 24.6, 26.9, 29.7, 30.2, 27.4, 23.7, 19.6, 15.7],
rainMm: [12.5, 8.1, 12.9, 5.2, 0.3, 0, 0.7, 0.1, 0, 0.2, 2.4, 7.8] } };
