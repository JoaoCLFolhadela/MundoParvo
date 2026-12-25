import type { Geography } from '../../types';
import { shared } from './shared';

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'Twenty-eight states and eight union territories, from the Himalayas to the Indian Ocean.', stats: [
{ ...shared["Area"], note: "World Bank figure. The seventh largest country in the world. Borders in Kashmir and the Himalayas are disputed." },
{ label: "Neighbours", value: "6 borders", note: "Pakistan, China, Nepal, Bhutan, Bangladesh and Myanmar. India also claims a border with Afghanistan in Kashmir.", confidence: "official", source: {"name": "CIA World Factbook: India", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/south-asia/in.json"} },
{ label: "Land border", value: "13,888 km", note: "The longest stretch, 4,142 km, is with Bangladesh.", confidence: "official", source: {"name": "CIA World Factbook: India", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/south-asia/in.json"} },
{ label: "Coastline", value: "7,000 km", note: "Arabian Sea, Indian Ocean and Bay of Bengal. A newer survey method gives over 11,000 km.", confidence: "official", source: {"name": "CIA World Factbook: India", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/south-asia/in.json"} },
{ label: "Sea zone", value: "2.33M km²", note: "Exclusive economic zone, including waters around the Andaman, Nicobar and Lakshadweep islands.", confidence: "computed", source: {"name": "Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)", "url": "https://www.marineregions.org/"} },
{ label: "Highest point", value: "8,586 m", note: "Kanchenjunga, on the border with Nepal, the third highest mountain on Earth.", confidence: "official", source: {"name": "CIA World Factbook: India", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/south-asia/in.json"} },
{ label: "Lowest point", value: "0 m", note: "Sea level on the Indian Ocean.", confidence: "official", source: {"name": "CIA World Factbook: India", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/south-asia/in.json"} },
{ label: "Longest river", value: "Ganges, 2,525 km", note: "Its main stem runs from the Himalayas to the Bay of Bengal through Bangladesh. The Brahmaputra and Indus are longer but lie largely abroad.", confidence: "estimate", source: {"name": "Wikipedia: Ganges", "url": "https://en.wikipedia.org/wiki/Ganges"} },
] },
{ title: 'Climate', intro: 'Ruled by the monsoon: hot, dry spring months, heavy summer rains and a mild winter.', stats: [
{ label: "Type", value: "Tropical savanna, Subtropical, Semi-arid", note: "Savanna over much of the peninsula, humid subtropical with dry winters in the north, semi-arid and desert in the west; mountain climates in the Himalayas.", confidence: "estimate", source: {"name": "Wikipedia: Climate of India", "url": "https://en.wikipedia.org/wiki/Climate_of_India"} },
{ label: "Mean temperature", value: "24.94 °C", year: "1961–1990", note: "Average over the whole territory.", confidence: "estimate", source: {"name": "Wikipedia: List of countries by average yearly temperature", "url": "https://en.wikipedia.org/wiki/List_of_countries_by_average_yearly_temperature"} },
{ label: "Rainfall", indicator: "rain", value: "1,083 mm", year: "2022", note: "Average annual rainfall over the whole country.", confidence: "official", source: {"name": "World Bank / FAO AQUASTAT: average precipitation in depth", "url": "https://data.worldbank.org/indicator/AG.LND.PRCP.MM?locations=IN"} },
{ label: "Record high", value: "51.0 °C", year: "2016", note: "Phalodi, Rajasthan, May 2016.", confidence: "official", source: {"name": "Wikipedia: Climate of India", "url": "https://en.wikipedia.org/wiki/Climate_of_India"} },
{ label: "Record low", value: "−45.0 °C", note: "Dras, Ladakh. Colder readings come from the Siachen Glacier area.", confidence: "estimate", source: {"name": "Wikipedia: Climate of India", "url": "https://en.wikipedia.org/wiki/Climate_of_India"} },
{ label: "Main hazard", value: "Floods", note: "Monsoon floods strike every year. Droughts, heatwaves, cyclones and earthquakes are also serious.", confidence: "estimate", source: {"name": "CIA World Factbook: India", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/south-asia/in.json"} },
] },
{ title: 'Terrain', intro: 'The Himalayas in the north, the great river plains below them and the old Deccan plateau in the south.', stats: [
{ label: "Mean elevation", value: "160 m", confidence: "estimate", source: {"name": "CIA World Factbook: India", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/south-asia/in.json"} },
], items: [
{ name: "Himalayas", detail: "The highest mountains on Earth along the north." },
{ name: "Indo-Gangetic Plain", detail: "Vast fertile lowland, home to hundreds of millions." },
{ name: "Deccan Plateau", detail: "Old upland covering much of the south." },
{ name: "Thar Desert", detail: "Sandy desert in the northwest." },
{ name: "Western and Eastern Ghats", detail: "Hill chains along both coasts." },
{ name: "Coastal plains", detail: "Narrow in the west, wider with river deltas in the east." },
] },
{ title: 'Land & resources', stats: [
{ ...shared["Forest cover"], note: "Share of land under forest, as reported to the UN." },
{ label: "Commonest tree", value: "No comparable figure", note: "No single national count on a comparable basis was found. Sal and teak are among the main forest trees.", confidence: "official" },
{ label: "Agricultural land", value: "59.9%", year: "2024", note: "Share of land area, mostly cropland.", confidence: "official", source: {"name": "World Bank (AG.LND.AGRI.ZS)", "url": "https://data.worldbank.org/indicator/AG.LND.AGRI.ZS?locations=IN"} },
{ label: "Protected land", value: "7.7%", year: "2025", note: "Share of land under protection, as reported to international databases.", confidence: "official", source: {"name": "World Bank (ER.LND.PTLD.ZS)", "url": "https://data.worldbank.org/indicator/ER.LND.PTLD.ZS?locations=IN"} },
], items: [
{ name: "Coal", detail: "Among the largest reserves in the world, mainly in the east." },
{ name: "Iron ore", detail: "Large mines in Odisha, Chhattisgarh and Karnataka." },
{ name: "Bauxite", detail: "The ore for aluminium, mostly from Odisha." },
{ name: "Mica", detail: "Long a major source." },
{ name: "Rare earths", detail: "In beach sands, together with titanium ore." },
{ name: "Arable land", detail: "About half the country can be ploughed." },
] },
], landscapes: [
{ name: "Himalayas", detail: "Snow peaks, glaciers and high valleys." },
{ name: "Ladakh", detail: "A cold high desert." },
{ name: "Thar Desert", detail: "Dunes and camel country in Rajasthan." },
{ name: "Kerala backwaters", detail: "Lagoons and canals lined with palms." },
{ name: "Sundarbans", detail: "The great mangrove forest of the Ganges delta." },
{ name: "Western Ghats", detail: "Rainy green hills rich in wildlife." },
{ name: "Brahmaputra valley", detail: "Wet plains with tea gardens and rhinos." },
{ name: "Andaman Islands", detail: "Forested islands with coral reefs." },
], climateNormals: { city: 'New Delhi', period: '1991–2020', source: { name: 'India Meteorological Department normals, via Wikipedia: Climate of Delhi', url: 'https://en.wikipedia.org/wiki/Climate_of_Delhi' },
highC: [19.2, 24.3, 30.7, 36.8, 41.2, 40.5, 35.7, 34.3, 34.2, 33.4, 28.3, 22.2],
lowC: [7.7, 11.0, 15.4, 21.0, 25.5, 27.1, 26.5, 25.8, 24.2, 19.5, 14.2, 8.3],
rainMm: [18, 20, 22, 11, 31, 72, 182, 188, 106, 14, 2, 5] } };
