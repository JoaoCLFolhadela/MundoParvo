import type { Geography } from '../../types';
import { shared } from './shared';

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'An archipelago across the equator, between the Indian and Pacific Oceans.', stats: [
{ ...shared["Area"], note: "World Bank figure. The largest country made up only of islands." },
{"label": "Neighbours", "value": "3 borders", "note": "Malaysia, Papua New Guinea and Timor-Leste.", "confidence": "official", "source": {"name": "CIA World Factbook: Indonesia", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/id.json"}},
{"label": "Land border", "value": "2,958 km", "note": "The longest stretch, 1,881 km, is with Malaysia on Borneo.", "confidence": "official", "source": {"name": "CIA World Factbook: Indonesia", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/id.json"}},
{"label": "Coastline", "value": "54,716 km", "note": "Around many thousands of islands.", "confidence": "official", "source": {"name": "CIA World Factbook: Indonesia", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/id.json"}},
{"label": "Sea zone", "value": "6.05M km²", "note": "Sea area from Marine Regions.", "confidence": "computed", "source": {"name": "Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)", "url": "https://www.marineregions.org/"}},
{"label": "Highest point", "value": "4,884 m", "note": "Puncak Jaya, in Papua.", "confidence": "official", "source": {"name": "CIA World Factbook: Indonesia", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/id.json"}},
{"label": "Lowest point", "value": "0 m", "note": "Sea level.", "confidence": "official", "source": {"name": "CIA World Factbook: Indonesia", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/id.json"}},
{"label": "Longest river", "value": "Kapuas, 1,143 km", "note": "In western Borneo.", "confidence": "estimate", "source": {"name": "Wikipedia: Kapuas River", "url": "https://en.wikipedia.org/wiki/Kapuas_River"}},
] },
{ title: 'Climate', intro: 'Hot and humid all year, with wet and dry seasons set by the monsoon.', stats: [
{"label": "Type", "value": "Tropical rainforest, Tropical monsoon, Tropical savanna", "note": "Rainforest (Af) over most islands, monsoon (Am) in places and savanna (Aw) in the drier southeast. Highlands are cooler.", "confidence": "estimate", "source": {"name": "Wikipedia: Climate of Indonesia", "url": "https://en.wikipedia.org/wiki/Climate_of_Indonesia"}},
{ ...shared['Mean temperature'], note: 'Average over the whole territory.' },
{ ...shared['Rainfall'], note: 'Average annual rainfall over the whole country.' },
{"label": "Record high", "value": "No comparable figure", "note": "No reliable official national record was confirmed.", "confidence": "official"},
{"label": "Record low", "value": "No comparable figure", "note": "No official national record was confirmed. The high peaks of Papua freeze.", "confidence": "official"},
{"label": "Main hazard", "value": "Earthquakes", "note": "Also tsunamis, volcanic eruptions, floods, droughts and forest fires.", "confidence": "estimate", "source": {"name": "CIA World Factbook: Indonesia", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/id.json"}},
] },
{ title: 'Terrain', intro: 'Coastal lowlands, with mountains inside the larger islands.', stats: [
{"label": "Mean elevation", "value": "367 m", "confidence": "estimate", "source": {"name": "CIA World Factbook: Indonesia", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/id.json"}},
], items: [{"name": "Volcanic arc", "detail": "A chain of volcanoes through Sumatra, Java and Bali."}, {"name": "Coastal lowlands", "detail": "Broad plains and swamps, wide on eastern Sumatra."}, {"name": "Borneo interior", "detail": "Forested hills and ranges of Kalimantan."}, {"name": "New Guinea highlands", "detail": "The highest mountains, in Papua."}, {"name": "Sulawesi mountains", "detail": "Rugged ranges on a many-armed island."}, {"name": "Island seas", "detail": "Thousands of islands split by deep straits."}] },
{ title: 'Land & resources', stats: [
{ ...shared["Forest cover"], note: "Rainforest on Borneo, Sumatra and New Guinea, under pressure from clearing." },
{"label": "Commonest tree", "value": "No comparable figure", "note": "Tropical forests here hold thousands of tree species and no national count names one.", "confidence": "official"},
{ ...shared['Agricultural land'], note: 'Share of land area.' },
{ ...shared['Protected land'], note: 'Share of land under protection.' },
], items: [{"name": "Nickel", "detail": "The world’s largest producer."}, {"name": "Coal", "detail": "One of the largest exporters."}, {"name": "Palm oil", "detail": "The largest producer."}, {"name": "Tin", "detail": "Mined on Bangka and Belitung."}, {"name": "Gas and oil", "detail": "Long-worked fields on land and at sea."}, {"name": "Copper and gold", "detail": "The huge Grasberg mine in Papua."}] },
], landscapes: [{"name": "Mount Bromo", "detail": "A smoking cone in a sea of sand on Java."}, {"name": "Lake Toba", "detail": "A vast lake in the crater of an ancient supervolcano."}, {"name": "Komodo Islands", "detail": "Dry hills and pink beaches, home of the Komodo dragon."}, {"name": "Raja Ampat", "detail": "Limestone islets and very rich coral reefs."}, {"name": "Borneo rainforest", "detail": "Home of orangutans."}, {"name": "Bali rice terraces", "detail": "Stepped fields fed by shared water channels."}, {"name": "Kelimutu", "detail": "Three crater lakes of changing colours on Flores."}, {"name": "Lorentz", "detail": "From glaciers to mangroves in Papua."}], climateNormals: {"city": "Jakarta", "period": "1924–1994 (rain 1931–1994)", "source": {"name": "Wikipedia: Climate of Indonesia", "url": "https://en.wikipedia.org/wiki/Climate_of_Indonesia"}, "highC": [28.9, 28.9, 29.4, 30.0, 30.6, 30.0, 30.0, 30.6, 31.1, 31.1, 30.6, 29.4], "lowC": [23.3, 23.3, 23.3, 23.9, 23.9, 23.3, 22.8, 22.8, 22.8, 23.3, 23.3, 23.3], "rainMm": [301, 295, 211, 147, 132, 97, 64, 43, 66, 111, 142, 208]} };
