import type { Culture } from '../../types';
import voronet from './heritage/voronet.jpg';
import sighisoara from './heritage/sighisoara.jpg';
import delta from './heritage/danube-delta.jpg';
import surdesti from './heritage/surdesti.jpg';
import biertan from './heritage/biertan.jpg';
import horezu from './heritage/horezu.jpg';
import dacian from './heritage/dacian.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const heritage: NonNullable<Culture['heritage']> = {
  total: 11,
  note: 'Sites are listed by inscription year within each theme. Nine are cultural and two natural (the Danube Delta and a share of the Carpathian beech forests).',
  source: { name: 'Wikipedia: List of World Heritage Sites in Romania', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Romania' },
  sites: [
    { name: 'Churches of Moldavia', place: 'Voroneț and other monasteries, Suceava County', inscribed: '1993', image: voronet, imageCredit: 'Dstefanescu, public domain', imagePage: commons('Voronet_Intrare.JPG'), detail: 'Eight 15th and 16th century churches whose outer walls are covered in frescoes: the blue of Voroneț and the Last Judgement on its west wall are the best known. Painted to teach the faith to villagers who could not read.', wiki: 'https://en.wikipedia.org/wiki/Churches_of_Moldavia' },
    { name: 'Historic Centre of Sighișoara', place: 'Sighișoara, Mureș', inscribed: '1999', image: sighisoara, imageCredit: 'Deak Mihai, CC BY-SA 3.0 ro', imagePage: commons('Turnul_cu_Ceas_-_Sighisoara.jpg'), detail: 'A walled hilltop town founded by Transylvanian Saxons in the 12th century, with the 64 m Clock Tower and nine surviving guild towers. Vlad the Impaler, the model for Dracula, was probably born here.', wiki: 'https://en.wikipedia.org/wiki/Historic_Centre_of_Sighi%C8%99oara' },
    { name: 'Wooden Churches of Maramureș', place: 'Șurdești and seven other villages, Maramureș', inscribed: '1999', image: surdesti, imageCredit: 'Idobi, CC BY-SA 4.0', imagePage: commons('Surdesti-0269-a.jpg'), detail: 'Eight 17th and 18th century timber churches with shingled roofs and slender spires; the one at Șurdești has a tower 54 m tall, among the tallest wooden structures in Europe.', wiki: 'https://en.wikipedia.org/wiki/Wooden_Churches_of_Maramure%C8%99' },
    { name: 'Villages with Fortified Churches in Transylvania', place: 'Biertan and six other villages', inscribed: '1993', image: biertan, imageCredit: 'Mihai Raducanu, CC BY-SA 4.0', imagePage: commons('Biserica_fortificată_din_Biertan_in_zorii_zilei_02.jpg'), detail: 'Saxon villagers built walled churches with towers and food stores to shelter from raiders. Biertan, seat of the Lutheran bishops for 300 years, has three rings of walls and a famous door lock with 19 bolts.', wiki: 'https://en.wikipedia.org/wiki/Villages_with_fortified_churches_in_Transylvania' },
    { name: 'Monastery of Horezu', place: 'Horezu, Vâlcea', inscribed: '1993', image: horezu, imageCredit: 'Alexandru Baboș, CC BY-SA 3.0 ro', imagePage: commons('Horezu_bis_man_SV.jpg'), detail: 'Founded in 1690 by Prince Constantin Brâncoveanu, the monastery is the masterpiece of the Brâncovenesc style, which blends Byzantine, Renaissance and Ottoman touches with carved stone and painted porches.', wiki: 'https://en.wikipedia.org/wiki/Horezu_Monastery' },
    { name: 'Dacian Fortresses of the Orăștie Mountains', place: 'Sarmizegetusa Regia and five other forts, Hunedoara', inscribed: '1999', image: dacian, imageCredit: 'Oroles, public domain', imagePage: commons('Sanctuarele_de_andezit.JPG'), detail: 'Hill forts and sanctuaries of the Dacian kingdom of the 1st centuries BC and AD, built with limestone blocks. The Romans stormed them in the Dacian wars of 101–106 AD; the circular andesite sanctuary at Sarmizegetusa Regia is the best known.', wiki: 'https://en.wikipedia.org/wiki/Dacian_Fortresses_of_the_Or%C4%83%C8%99tie_Mountains', visitors: { count: 52000, qualifier: 'about', year: '2024', confidence: 'official', covers: 'Sarmizegetusa Regia', source: { name: 'Hunedoara County, via Accentmedia', url: 'https://accentmedia.ro/aproape-doua-milioane-de-vizitatori-in-2024-la-obiectivele-turistice-din-judetul-hunedoara/' } } },
    { name: 'Danube Delta', place: 'Tulcea County', inscribed: '1991', image: delta, imageCredit: 'European Space Agency (ESA), free reuse with attribution', imagePage: commons('Danube_Delta_ESA23450088.jpeg'), detail: 'Europe’s best-preserved delta, the second-largest in Europe after the Volga’s, about 3,500 km² of reed beds, channels and sand bars. It is a refuge for pelicans, sturgeon and more than 300 bird species.', wiki: 'https://en.wikipedia.org/wiki/Danube_Delta' },
  ],
};
