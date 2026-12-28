import type { Geography } from '../../types';
import { shared } from './shared';
import { longestRiver } from '../../rivers';
import { highestPoint } from '../../peaks';

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'The northern half of the Korean Peninsula, mostly mountains.', stats: [
{ ...shared["Area"], note: "Slightly larger than the southern half of the peninsula." },
{ label: "Neighbours", value: "3 borders", note: "China, Russia and South Korea.", confidence: "official", source: { name: "CIA World Factbook: North Korea", url: "https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/kn.json" } },
{ label: "Land border", value: "1,607 km", note: "Most of it, 1,352 km, is with China.", confidence: "official", source: { name: "CIA World Factbook: North Korea", url: "https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/kn.json" } },
{ label: "Coastline", value: "2,495 km", note: "On the Yellow Sea in the west and the Sea of Japan in the east.", confidence: "official", source: { name: "CIA World Factbook: North Korea", url: "https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/kn.json" } },
{ label: "Sea zone", value: "114,300 km²", note: "Exclusive economic zone. Some limits with South Korea are disputed.", confidence: "computed", source: { name: "Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)", url: "https://www.marineregions.org/" } },
highestPoint('PRK', 'On the Chinese border, with a crater lake at the top.'),
{ label: "Lowest point", value: "0 m", note: "Sea level on the coast.", confidence: "official", source: { name: "CIA World Factbook: North Korea", url: "https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/kn.json" } },
longestRiver('PRK', 'Forms the western part of the border with China.'),
] },
{ title: 'Climate', intro: 'Long, bitterly cold winters and short, warm, wet summers.', stats: [
{ label: "Type", value: "Continental", note: "Cold, dry winters and monsoon summers (Köppen Dwa and Dwb); harsher still in the northern highlands.", confidence: "estimate", source: { name: "Wikipedia: Geography of North Korea", url: "https://en.wikipedia.org/wiki/Geography_of_North_Korea" } },
{ ...shared["Mean temperature"], note: "Average over the whole territory." },
{ ...shared["Rainfall"], note: "Long-term average; most of it falls in summer." },
{ label: "Record high", value: "40.2 °C", note: "Chunggang, on the Chinese border, in July.", confidence: "estimate", source: { name: "Wikipedia: Chunggang County", url: "https://en.wikipedia.org/wiki/Chunggang_County" } },
{ label: "Record low", value: "−43.6 °C", year: "1933", note: "Chunggang, January 1933, among the coldest readings in Korea.", confidence: "estimate", source: { name: "Wikipedia: Chunggang County", url: "https://en.wikipedia.org/wiki/Chunggang_County" } },
{ label: "Main hazard", value: "Floods", note: "Spring droughts are often followed by summer floods; typhoons strike in early autumn.", confidence: "official", source: { name: "CIA World Factbook: North Korea", url: "https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/kn.json" } },
] },
{ title: 'Terrain', intro: 'Steep ranges and narrow valleys, with wider plains in the west.', stats: [
{ label: "Mean elevation", value: "600 m", confidence: "estimate", source: { name: "CIA World Factbook: North Korea", url: "https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/kn.json" } },
], items: [
{ name: "Northern highlands", detail: "High, cold plateau and mountains along the Chinese border." },
{ name: "Rangnim Mountains", detail: "The north–south spine that divides east from west." },
{ name: "Western plains", detail: "The main farmland, around Pyongyang and Hwanghae." },
{ name: "Eastern coast", detail: "Narrow plains below steep mountains." },
{ name: "Kaema Plateau", detail: "The high tableland often called the roof of Korea." },
{ name: "River valleys", detail: "Deep valleys of the Yalu, Tumen and Taedong." },
] },
{ title: 'Land & resources', stats: [
{ ...shared["Forest cover"], note: "Much hillside forest was cleared in the 1990s for fuel and fields; replanting is a state campaign." },
{ label: "Commonest tree", value: "Pine", note: "Pines and oaks dominate the hills. No national tree count is published.", confidence: "estimate", source: { name: "Wikipedia: Geography of North Korea", url: "https://en.wikipedia.org/wiki/Geography_of_North_Korea" } },
{ ...shared["Agricultural land"], note: "Share of land area; flat farmland is scarce." },
{ ...shared["Protected land"], note: "Share of land under protection, as reported to international databases." },
], items: [
{ name: "Coal", detail: "The main fuel and long an important export." },
{ name: "Iron ore", detail: "Large deposits, including the Musan mine." },
{ name: "Magnesite", detail: "Among the largest reserves in the world." },
{ name: "Graphite", detail: "Mined for industry and batteries." },
{ name: "Non-ferrous metals", detail: "Zinc, lead, copper and tungsten." },
{ name: "Hydropower", detail: "Mountain rivers drive many dams." },
] },
], landscapes: [
{ name: "Mount Paektu", detail: "A volcano with a deep crater lake, sacred in Korean tradition." },
{ name: "Mount Kumgang", detail: "Granite peaks, waterfalls and temples near the east coast." },
{ name: "Mount Myohyang", detail: "Wooded mountain with old Buddhist temples." },
{ name: "Mount Chilbo", detail: "Strange rock formations above the Sea of Japan." },
{ name: "Mount Kuwol", detail: "A wooded massif in the southwest." },
{ name: "Taedong River", detail: "The river that runs through Pyongyang." },
{ name: "Ryongmun Cavern", detail: "A long limestone cave with dripstone halls." },
{ name: "Tumen River", detail: "The northeastern border with China and Russia." },
], climateNormals: { city: 'Pyongyang', period: '1991–2020', source: { name: "KMA normals, via Wikipedia: Pyongyang", url: "https://en.wikipedia.org/wiki/Pyongyang" },
highC: [-0.4, 3.1, 9.7, 17.6, 23.5, 27.5, 29.1, 29.6, 25.7, 18.8, 9.7, 1.4],
lowC: [-9.8, -6.6, -0.9, 5.9, 12.0, 17.4, 21.4, 21.5, 15.6, 7.8, 0.5, -6.8],
rainMm: [9.6, 14.5, 23.9, 44.8, 74.7, 90.2, 274.7, 209.6, 90.8, 47.2, 38.4, 18.0] } };
