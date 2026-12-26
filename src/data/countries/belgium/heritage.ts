import type { Culture } from '../../types';
import grandPlace from './heritage/grand-place.jpg';
import bruges from './heritage/bruges.jpg';
import tournai from './heritage/tournai.jpg';
import meninGate from './heritage/menin-gate.jpg';
import horta from './heritage/horta.jpg';
import plantin from './heritage/plantin-moretus.jpg';
import stoclet from './heritage/stoclet.jpg';
import cazier from './heritage/bois-du-cazier.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const heritage: NonNullable<Culture['heritage']> = {
  total: 16,
  note: 'Sites are listed by inscription year within each theme.',
  source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/be' },
  sites: [
    { name: 'La Grand-Place', place: 'Brussels', inscribed: '1998', image: grandPlace, imageCredit: 'Michielverbeek, CC BY-SA 4.0', imagePage: commons('Brussels,_townhall_oeg2043-00090_foto3_2015-06-07_08.38.jpg'), detail: 'The medieval market square, rebuilt after the French bombardment of 1695, with the Gothic Town Hall (its tower is 96 m) and baroque guildhouses.', wiki: 'https://en.wikipedia.org/wiki/Grand-Place' },
    { name: 'Historic Centre of Brugge', place: 'Bruges', inscribed: '2000', image: bruges, imageCredit: 'Zairon, CC BY-SA 4.0', imagePage: commons('Brügge_Blick_vom_Belfried_4.jpg'), detail: 'A medieval trading city whose canals, brick Gothic churches and market-square belfry survived almost intact. It was among Europe’s richest cities in the 14th and 15th centuries.', wiki: 'https://en.wikipedia.org/wiki/Bruges', visitors: { count: 215000, qualifier: 'about', year: '2025', confidence: 'official', covers: 'Belfry', source: { name: 'Musea Brugge', url: 'https://www.museabrugge.be/nieuws/bezoekcijfers_2025' } } },
    { name: 'Notre-Dame Cathedral', place: 'Tournai', inscribed: '2000', image: tournai, imageCredit: 'Jean-Pol Grandmont, CC BY 2.5', imagePage: commons('Tournai_pan.jpg'), detail: 'A 12th-century Romanesque nave with a Gothic choir and five towers, one of the great cathedrals of the Scheldt valley.', wiki: 'https://en.wikipedia.org/wiki/Tournai_Cathedral' },
    { name: 'Funerary and memory sites of the First World War', place: 'Ypres and the Western Front', inscribed: '2023', image: meninGate, imageCredit: 'Marc Ryckaert, CC BY-SA 4.0', imagePage: commons('Ieper_Menenpoort_R05.jpg'), detail: 'Cemeteries and memorials in Flanders and Wallonia, shared with France, among them the Menin Gate at Ypres, which bears the names of 54,000 missing Commonwealth soldiers.', wiki: 'https://en.wikipedia.org/wiki/Menin_Gate', visitors: { count: 160082, year: '2025', confidence: 'official', covers: 'In Flanders Fields Museum', source: { name: 'In Flanders Fields Museum, via WO1.be', url: 'http://www.wo1.be/nl/nieuws/65730/in-flanders-fields-museum-160082-bezoekers-in-2025' } } },
    { name: 'Major Town Houses of Victor Horta', place: 'Brussels', inscribed: '2000', image: horta, imageCredit: 'Karl Stas, CC BY-SA 3.0', imagePage: commons('Victor_Horta_Hotel_Tassel.JPG'), detail: 'Four houses, led by the Hôtel Tassel of 1893, that launched Art Nouveau with iron columns, curving stairs and whiplash ornament.', wiki: 'https://en.wikipedia.org/wiki/H%C3%B4tel_Tassel' },
    { name: 'Plantin-Moretus Museum', place: 'Antwerp', inscribed: '2005', image: plantin, imageCredit: 'Klaus Graf, CC BY 2.5', imagePage: commons('Plantin_antwerp_07.jpg'), detail: 'The home, workshop and press of the printer Christophe Plantin and his heirs, the 16th-century Renaissance printing house with the oldest surviving presses.', wiki: 'https://en.wikipedia.org/wiki/Plantin-Moretus_Museum', visitors: { count: 123000, qualifier: 'about', year: '2025', confidence: 'official', source: { name: 'City of Antwerp', url: 'https://pers.antwerpen.be/antwerpse-stedelijke-musea-rondden-de-kaap-van-2-miljoen-bezoekers-in-2025' } } },
    { name: 'Stoclet House', place: 'Brussels', inscribed: '2009', image: stoclet, imageCredit: 'PtrQs, CC BY-SA 4.0', imagePage: commons('20120923_Brussels_PalaisStoclet_Hoffmann_DSC06725_PtrQs.jpg'), detail: 'A private mansion built 1905–1911 by the Viennese architect Josef Hoffmann, a landmark of early modern architecture, decorated by Klimt and others.', wiki: 'https://en.wikipedia.org/wiki/Stoclet_Palace' },
    { name: 'Major Mining Sites of Wallonia', place: 'Bois du Cazier, Marcinelle', inscribed: '2012', image: cazier, imageCredit: 'Bourgeois.A, CC BY-SA 3.0', imagePage: commons('Charbonnage_du_Bois_du_Cazier_01.JPG'), detail: 'Four preserved coal-mining complexes (Grand-Hornu, Bois-du-Luc, Bois du Cazier, Blegny-Mine). At the Bois du Cazier, 262 miners died in 1956, many of them Italian immigrants.', wiki: 'https://en.wikipedia.org/wiki/Bois_du_Cazier' },
  ],
};
