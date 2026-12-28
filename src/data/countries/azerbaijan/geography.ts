import type { Geography } from '../../types';
import { shared } from './shared';
import { longestRiver } from '../../rivers';
import { highestPoint } from '../../peaks';

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'A Caspian country between the Caucasus and Iran, with the Nakhchivan exclave to the southwest.', stats: [
{ ...shared["Area"], note: "World Bank figure, including Nakhchivan." },
{"label": "Neighbours", "value": "5 borders", "note": "Russia, Georgia, Armenia, Iran and Turkey.", "confidence": "official", "source": {"name": "CIA World Factbook: Azerbaijan", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/aj.json"}},
{"label": "Land border", "value": "2,468 km", "note": "The longest stretch, 996 km, is with Armenia.", "confidence": "official", "source": {"name": "CIA World Factbook: Azerbaijan", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/aj.json"}},
{"label": "Coastline", "value": "0 km", "note": "No ocean coast. It has 713 km of shore on the Caspian Sea.", "confidence": "official", "source": {"name": "CIA World Factbook: Azerbaijan", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/aj.json"}},
{"label": "Sea zone", "value": "None", "note": "Landlocked. It does have waters in the Caspian, a closed sea.", "confidence": "computed", "source": {"name": "Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)", "url": "https://www.marineregions.org/"}},
highestPoint('AZE', 'On the Russian border.'),
{"label": "Lowest point", "value": "−28 m", "note": "The Caspian shore.", "confidence": "official", "source": {"name": "CIA World Factbook: Azerbaijan", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/aj.json"}},
longestRiver('AZE', 'Full length, from Turkey to the Caspian; it does not all lie in Azerbaijan.'),
] },
{ title: 'Climate', intro: 'Dry plains in the centre and east, a humid southeast and cold mountains.', stats: [
{"label": "Type", "value": "Semi-arid, Subtropical, Continental", "note": "Dry steppe (BS) covers much of the lowland; Lankaran is humid subtropical; uplands have cold winters.", "confidence": "estimate", "source": {"name": "Wikipedia: Climate of Azerbaijan", "url": "https://en.wikipedia.org/wiki/Climate_of_Azerbaijan"}},
{ ...shared["Mean temperature"], note: "Average over the whole territory." },
{ ...shared["Rainfall"], note: "Average over the country. The Lankaran area is far wetter than Baku." },
{"label": "Record high", "value": "46.0 °C", "note": "Recorded in the Julfa and Ordubad area of Nakhchivan.", "confidence": "estimate", "source": {"name": "Wikipedia: Climate of Azerbaijan", "url": "https://en.wikipedia.org/wiki/Climate_of_Azerbaijan"}},
{"label": "Record low", "value": "−33.0 °C", "note": "Recorded in the Julfa and Ordubad area of Nakhchivan.", "confidence": "estimate", "source": {"name": "Wikipedia: Climate of Azerbaijan", "url": "https://en.wikipedia.org/wiki/Climate_of_Azerbaijan"}},
{"label": "Main hazard", "value": "Droughts", "note": "Floods, mudflows and earthquakes also strike.", "confidence": "official", "source": {"name": "CIA World Factbook: Azerbaijan", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/aj.json"}},
] },
{ title: 'Terrain', intro: 'Mountains on three sides around a wide lowland that opens to the Caspian.', stats: [
{"label": "Mean elevation", "value": "384 m", "confidence": "estimate", "source": {"name": "CIA World Factbook: Azerbaijan", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/aj.json"}},
], items: [
{"name": "Greater Caucasus", "detail": "High mountains along the north."},
{"name": "Lesser Caucasus", "detail": "Ranges and uplands in the west, including Karabakh."},
{"name": "Kura-Aras lowland", "detail": "A broad flat plain, partly below sea level."},
{"name": "Talysh Mountains", "detail": "Wooded hills in the far south."},
{"name": "Absheron Peninsula", "detail": "Dry headland reaching into the Caspian, where Baku stands."},
{"name": "Nakhchivan", "detail": "A mountainous exclave cut off by Armenia."},
] },
{ title: 'Land & resources', stats: [
{ ...shared["Forest cover"], note: "Mostly on mountain slopes." },
{"label": "Commonest tree", "value": "Oriental beech", "note": "The leading tree of the mountain forests, with hornbeam and oak.", "confidence": "estimate", "source": {"name": "Wikipedia: Geography of Azerbaijan", "url": "https://en.wikipedia.org/wiki/Geography_of_Azerbaijan"}},
{ ...shared["Agricultural land"], note: "Much of it pasture; crops often need irrigation." },
{ ...shared["Protected land"], note: "Share of land under protection, as reported to international databases." },
], items: [
{"name": "Oil", "detail": "Fields on land and under the Caspian, worked since the 1800s."},
{"name": "Natural gas", "detail": "The offshore Shah Deniz field supplies Turkey and Europe."},
{"name": "Gold and copper", "detail": "Mined in the western mountains."},
{"name": "Iron ore", "detail": "Deposits at Dashkasan."},
{"name": "Alunite", "detail": "An aluminium ore found near Dashkasan."},
{"name": "Medicinal oil and water", "detail": "Naftalan oil and many mineral springs."},
] },
], landscapes: [
{"name": "Mud volcanoes", "detail": "Bubbling cones near Baku and Gobustan."},
{"name": "Gobustan", "detail": "Bare rocks covered in ancient carvings."},
{"name": "Hyrcanian forests", "detail": "Ancient wet woodland in the south."},
{"name": "Candy Cane Mountains", "detail": "Red and white striped hills near Khizi."},
{"name": "Lake Goygol", "detail": "A clear mountain lake formed by an earthquake in 1139."},
{"name": "Shahdag", "detail": "Snowy peaks of the Greater Caucasus."},
{"name": "Caspian shore", "detail": "Long beaches and oil rigs on a closed sea."},
{"name": "Shirvan steppe", "detail": "Dry plains where gazelles roam."},
], climateNormals: { city: 'Baku', period: '1991–2020', source: { name: 'Wikipedia: Baku climate table', url: 'https://en.wikipedia.org/wiki/Baku' },
highC: [7.3, 7.6, 10.9, 16.8, 23.4, 28.0, 30.5, 30.6, 25.8, 19.5, 13.4, 9.4],
lowC: [2.9, 2.7, 4.6, 8.9, 14.6, 19.7, 22.9, 22.5, 18.7, 13.2, 8.4, 4.7],
rainMm: [32, 30, 18, 17, 15, 9, 4, 8, 29, 33, 44, 35] } };
