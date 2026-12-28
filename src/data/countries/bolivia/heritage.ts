import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import potosi from './heritage/potosi.jpg';
import chiquitos from './heritage/chiquitos.jpg';
import sucre from './heritage/sucre.jpg';
import samaipata from './heritage/samaipata.jpg';
import tiwanaku from './heritage/tiwanaku.jpg';
import noelkempff from './heritage/noelkempff.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 7, source: { name: 'Wikipedia: List of World Heritage Sites in Bolivia', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Bolivia' }, sites: [
{ name: 'City of Potosí', place: 'Potosí', inscribed: '1987', image: potosi, imageCredit: 'Parallelepiped09, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Vista_de_la_Villa_Imperial_de_Potos%C3%AD.jpg', detail: 'The silver city below Cerro Rico, once one of the richest in the world.', wiki: 'https://en.wikipedia.org/wiki/Potosí' },
{ name: 'Jesuit Missions of the Chiquitos', place: 'Santa Cruz', inscribed: '1990', image: chiquitos, imageCredit: 'Bamse, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Concepcion_church.JPG', detail: 'Great wooden mission churches in the eastern forests, where baroque music lives on.', wiki: 'https://en.wikipedia.org/wiki/Jesuit_Missions_of_Chiquitos' },
{ name: 'Historic City of Sucre', place: 'Chuquisaca', inscribed: '1991', image: sucre, imageCredit: 'Parallelepiped09, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Sucre,_Capital_de_Bolivia.jpg', detail: 'White colonial streets and the hall where independence was declared.', wiki: 'https://en.wikipedia.org/wiki/Sucre' },
{ name: 'Fuerte de Samaipata', place: 'Santa Cruz', inscribed: '1998', image: samaipata, imageCredit: 'Dpasten, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:View_of_Fort_Samaipata_Rock.jpg', detail: 'A huge carved sandstone hill used before and during Inca rule.', wiki: 'https://en.wikipedia.org/wiki/El_Fuerte_de_Samaipata' },
{ name: 'Tiwanaku', place: 'La Paz', inscribed: '2000', image: tiwanaku, imageCredit: 'CLAUDIOLD, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:PUERTA_DEL_SOL_TIWANAKU.jpg', detail: 'The stone capital of an Andean power that flourished before the Incas.', wiki: 'https://en.wikipedia.org/wiki/Tiwanaku' },
{ name: 'Noel Kempff Mercado National Park', place: 'Santa Cruz', inscribed: '2000', image: noelkempff, imageCredit: 'Estefania PlazaPonte, CC0', imagePage: 'https://commons.wikimedia.org/wiki/File:Vista_a%C3%A9rea_de_la_Cascada_Arco%C3%ADris,_Parque_Nacional_Noel_Kempff_Mercado,_Bolivia.jpg', detail: 'Ancient plateau, waterfalls and forest rich in wildlife.', wiki: 'https://en.wikipedia.org/wiki/Noel_Kempff_Mercado_National_Park' },
] };
