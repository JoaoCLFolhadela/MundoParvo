import type { Geography } from '../../types';
import { shared } from './shared';
import { longestRiver } from '../../rivers';
import { highestPoint } from '../../peaks';

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'A small, low peninsula jutting north into the Persian Gulf.', stats: [
{ ...shared['Area'], note: "A peninsula reaching into the Persian Gulf." },
{"label": "Neighbours", "value": "1 border", "note": "Saudi Arabia. Bahrain and Iran lie across the water.", "confidence": "official", "source": {"name": "CIA World Factbook: Qatar", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/qa.json"}},
{"label": "Land border", "value": "87 km", "note": "With Saudi Arabia.", "confidence": "official", "source": {"name": "CIA World Factbook: Qatar", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/qa.json"}},
{"label": "Coastline", "value": "563 km", "note": "On the Persian Gulf.", "confidence": "official", "source": {"name": "CIA World Factbook: Qatar", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/qa.json"}},
{"label": "Sea zone", "value": "31,400 km²", "note": "Exclusive economic zone, shared waters not counted twice.", "confidence": "computed", "source": {"name": "Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)", "url": "https://www.marineregions.org/"}},
highestPoint('QAT', 'A low rise in the south. Qatar has no mountains.'),
{"label": "Lowest point", "value": "0 m", "note": "Sea level on the Persian Gulf.", "confidence": "official", "source": {"name": "CIA World Factbook: Qatar", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/qa.json"}},
longestRiver('QAT', 'No rivers; only shallow hollows that hold water after rain.'),
] },
{ title: 'Climate', intro: 'Very hot desert, with humid summers and mild winters.', stats: [
{"label": "Type", "value": "Desert", "note": "Hot desert (BWh), very humid on the coast in late summer.", "confidence": "official", "source": {"name": "Wikipedia: Geography of Qatar", "url": "https://en.wikipedia.org/wiki/Geography_of_Qatar"}},
{ ...shared['Mean temperature'], note: "Average over the whole territory." },
{ ...shared['Rainfall'], note: "Very little, mostly in winter." },
{"label": "Record high", "value": "50.4 °C", "year": "2010", "note": "At Doha airport in July 2010.", "confidence": "estimate", "source": {"name": "Wikipedia: Geography of Qatar", "url": "https://en.wikipedia.org/wiki/Geography_of_Qatar"}},
{"label": "Record low", "value": "1.5 °C", "year": "2017", "note": "At Abu Samra in the south-west, in February 2017.", "confidence": "estimate", "source": {"name": "ABS-CBN: Chilly Qatar records coldest ever day", "url": "https://www.abs-cbn.com/overseas/02/06/17/chilly-qatar-records-coldest-ever-day"}},
{"label": "Main hazard", "value": "Extreme heat", "note": "Haze, dust storms and sandstorms are common.", "confidence": "estimate", "source": {"name": "CIA World Factbook: Qatar", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/qa.json"}},
] },
{ title: 'Terrain', intro: 'A flat, stony desert, with dunes in the south.', items: [{"name": "Stony plains", "detail": "Flat, bare gravel and limestone over most of the land."}, {"name": "Southern dunes", "detail": "Sand hills around the inland sea in the south-east."}, {"name": "Salt flats", "detail": "Crusted sabkha ground, above all in the south-west."}, {"name": "Low hills", "detail": "Small limestone rises and mesas, mostly in the west."}, {"name": "Rain hollows", "detail": "Shallow dips where soil and shrubs gather."}, {"name": "Coast and islands", "detail": "Low shores, shoals, mangroves and coral reefs."}], stats: [
{"label": "Mean elevation", "value": "28 m", "confidence": "estimate", "source": {"name": "CIA World Factbook: Qatar", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/qa.json"}},
] },
{ title: 'Land & resources', items: [{"name": "Natural gas", "detail": "One of the largest reserves in the world, mostly offshore in the North Field."}, {"name": "Oil", "detail": "Fields on the west coast and offshore."}, {"name": "Fish", "detail": "Gulf fishing, once joined by pearl diving."}, {"name": "Limestone", "detail": "Quarried for building and cement."}, {"name": "Sunshine", "detail": "Feeds large new solar plants."}, {"name": "Seawater", "detail": "Desalted to supply most tap water."}], stats: [
{ ...shared['Forest cover'], note: "Very little: planted trees and coastal mangroves." },
{"label": "Commonest tree", "value": "Date palm", "note": "Grown on farms and along streets. The thorny samr is the hardy wild tree.", "confidence": "estimate", "source": {"name": "Wikipedia: Wildlife of Qatar", "url": "https://en.wikipedia.org/wiki/Wildlife_of_Qatar"}},
{ ...shared['Agricultural land'], note: "Mostly rough grazing; farms rely on irrigation." },
{ ...shared['Protected land'], note: "Share of land under protection, as reported to international databases." },
] },
], landscapes: [{"name": "Khor Al Adaid", "detail": "The inland sea, where tall dunes run into the water."}, {"name": "Zekreet", "detail": "Wind-carved limestone mushrooms on the west coast."}, {"name": "Al Thakira mangroves", "detail": "Green tidal channels full of birds."}, {"name": "Purple Island", "detail": "A mangrove-ringed islet near Al Khor."}, {"name": "Fuwairit", "detail": "A quiet beach where turtles nest."}, {"name": "Sealine", "detail": "Dunes by the sea south of Mesaieed."}, {"name": "Al Shahaniya", "detail": "Open desert plains known for camels and the Arabian oryx."}],
climateNormals: { city: 'Doha', period: '1991–2020', source: { name: 'Wikipedia: Doha (climate table)', url: 'https://en.wikipedia.org/wiki/Doha' },
highC: [22.0, 23.4, 27.3, 33.0, 38.8, 41.6, 41.9, 40.9, 39.0, 35.4, 29.6, 24.4],
lowC: [13.9, 15.0, 17.8, 22.3, 27.2, 29.4, 31.0, 30.9, 29.1, 26.0, 21.2, 16.2],
rainMm: [13.2, 17.1, 16.1, 8.7, 3.6, 0, 0, 0, 0, 1.1, 3.3, 12.1] } };
