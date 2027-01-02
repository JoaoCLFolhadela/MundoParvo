import type { Geography } from '../../types';
import { shared } from './shared';
import { longestRiver } from '../../rivers';
import { highestPoint } from '../../peaks';

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'A landlocked country of 34 provinces where Central and South Asia meet.', stats: [
{ ...shared["Area"], note: "World Bank figure." },
{ label: "Neighbours", value: "6 borders", note: "Pakistan, Tajikistan, Iran, Turkmenistan, Uzbekistan and China.", confidence: 'official', source: { name: "CIA World Factbook: Afghanistan", url: "https://raw.githubusercontent.com/factbook/factbook.json/master/south-asia/af.json" } },
{ label: "Land border", value: "5,987 km", note: "The longest stretch, 2,670 km, is with Pakistan.", confidence: 'official', source: { name: "CIA World Factbook: Afghanistan", url: "https://raw.githubusercontent.com/factbook/factbook.json/master/south-asia/af.json" } },
{ label: "Coastline", value: "0 km", note: "Landlocked.", confidence: 'official', source: { name: "CIA World Factbook: Afghanistan", url: "https://raw.githubusercontent.com/factbook/factbook.json/master/south-asia/af.json" } },
{ label: "Sea zone", value: "None", note: "No sea, so no exclusive economic zone.", confidence: 'official', source: { name: "CIA World Factbook: Afghanistan", url: "https://raw.githubusercontent.com/factbook/factbook.json/master/south-asia/af.json" } },
highestPoint('AFG', 'In the Hindu Kush, on the border with Pakistan.'),
{ label: "Lowest point", value: "258 m", note: "On the Amu Darya river in the north.", confidence: 'official', source: { name: "CIA World Factbook: Afghanistan", url: "https://raw.githubusercontent.com/factbook/factbook.json/master/south-asia/af.json" } },
longestRiver('AFG', 'Full length. It forms much of the northern border.'),
] },
{ title: 'Climate', intro: 'Dry, with hot summers and cold winters that are hardest in the mountains.', stats: [
{ label: "Type", value: "Semi-arid, Desert, Mountain", note: "Semi-arid (BSk) over much of the country, desert (BWh, BWk) in the southwest, and cold high ground in the centre and northeast.", confidence: 'estimate', source: { name: "Wikipedia: Climate of Afghanistan", url: "https://en.wikipedia.org/wiki/Climate_of_Afghanistan" } },
{ ...shared["Mean temperature"], note: "Average over the whole territory." },
{ ...shared["Rainfall"], note: "Average annual rain and snow over the whole country." },
{ label: "Record high", value: "No comparable figure", note: "No reliable national record is published.", confidence: 'unavailable' },
{ label: "Record low", value: "No comparable figure", note: "No reliable national record is published.", confidence: 'unavailable' },
{ label: "Main hazard", value: "Earthquakes", note: "The Hindu Kush shakes often; a quake in the eastern province of Kunar killed about 2,000 people in 2025. Drought and floods also strike.", confidence: 'estimate', source: { name: "Wikipedia: 2025 Afghanistan earthquake", url: "https://en.wikipedia.org/wiki/2025_Afghanistan_earthquake" } },
] },
{ title: 'Terrain', intro: 'Mostly rugged mountains, with plains in the north and southwest.', stats: [
{ label: "Mean elevation", value: "1,884 m", confidence: 'estimate', source: { name: "CIA World Factbook: Afghanistan", url: "https://raw.githubusercontent.com/factbook/factbook.json/master/south-asia/af.json" } },
], items: [
{ name: 'Hindu Kush', detail: 'The great range running from the northeast across the centre.' },
{ name: 'Pamir and Wakhan', detail: 'A narrow high corridor reaching to China.' },
{ name: 'Central highlands', detail: 'Cold, high valleys of the Hazarajat.' },
{ name: 'Northern plains', detail: 'Steppe and farmland sloping to the Amu Darya.' },
{ name: 'Southwestern deserts', detail: 'Sand and gravel such as the Registan.' },
{ name: 'Eastern valleys', detail: 'Warmer, greener river valleys around Jalalabad.' },
] },
{ title: 'Land & resources', stats: [
{ ...shared["Forest cover"], note: "Mainly in the eastern mountains." },
{ label: "Commonest tree", value: "No comparable figure", note: "No national tree count. Pistachio, juniper, oak and cedar woods are all found.", confidence: 'unavailable' },
{ ...shared["Agricultural land"], note: "Share of land area, mostly pasture." },
{ ...shared["Protected land"], note: "Share of land under protection, as reported to international databases." },
], items: [
{ name: 'Copper', detail: 'A very large deposit at Mes Aynak, south of Kabul.' },
{ name: 'Iron ore', detail: 'Big reserves at Hajigak in Bamyan.' },
{ name: 'Lithium', detail: 'Reported large deposits, still hardly mined.' },
{ name: 'Gemstones', detail: 'Lapis lazuli, emeralds and rubies.' },
{ name: 'Coal', detail: 'Mined in the north and exported to Pakistan.' },
{ name: 'Gas and oil', detail: 'Fields in the north, including the Amu Darya basin.' },
] },
], landscapes: [
{ name: 'Band-e Amir', detail: 'Deep blue lakes held back by natural travertine dams.' },
{ name: 'Wakhan Corridor', detail: 'A remote valley between the Pamir and Hindu Kush.' },
{ name: 'Panjshir Valley', detail: 'A narrow river valley walled by high mountains.' },
{ name: 'Bamyan Valley', detail: 'Green fields below sandstone cliffs.' },
{ name: 'Nuristan', detail: 'Steep forested valleys in the east.' },
{ name: 'Salang Pass', detail: 'A snowy crossing of the Hindu Kush, with a long road tunnel.' },
{ name: 'Registan Desert', detail: 'Red sand ridges in the far south.' },
], climateNormals: { city: 'Kabul', period: '1956–1983', source: { name: 'Climate normals, via Wikipedia: Kabul', url: 'https://en.wikipedia.org/wiki/Kabul' },
highC: [4.5, 5.5, 12.5, 19.2, 24.4, 30.2, 32.1, 32.0, 28.5, 22.4, 15.0, 8.3],
lowC: [-7.1, -5.7, 0.7, 6.0, 8.8, 12.4, 15.3, 14.3, 9.4, 3.9, -1.2, -4.7],
rainMm: [34, 60, 68, 72, 23, 1, 6, 2, 2, 4, 19, 22] } };
