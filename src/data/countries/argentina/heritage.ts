import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import glaciares from './heritage/glaciares.jpg';
import iguazu from './heritage/iguazu.jpg';
import manos from './heritage/manos.jpg';
import ischigualasto from './heritage/ischigualasto.jpg';
import cordoba from './heritage/cordoba.jpg';
import humahuaca from './heritage/humahuaca.jpg';
import sanignacio from './heritage/sanignacio.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 12, source: { name: "Wikipedia: List of World Heritage Sites in Argentina", url: "https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Argentina" }, sites: [
{ name: "Los Glaciares National Park", place: "Santa Cruz", inscribed: "1981", image: glaciares, imageCredit: 'Fernando, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Perito_Moreno_Glacier_2023.jpg', detail: "Ice fields and glaciers in southern Patagonia, including Perito Moreno.", wiki: "https://en.wikipedia.org/wiki/Perito_Moreno_Glacier" },
{ name: "Iguazú National Park", place: "Misiones", inscribed: "1984", image: iguazu, imageCredit: 'rodoluca, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Cataratas_del_Iguaz%C3%BA,_Misiones,_Argentina_-_panoramio.jpg', detail: "Rainforest around one of the widest waterfall systems in the world, shared with Brazil.", wiki: "https://en.wikipedia.org/wiki/Iguaz%C3%BA_National_Park", visitors: { count: 1500000, qualifier: 'over', year: '2025', confidence: 'official', source: { name: 'Argentine National Parks Administration', url: 'https://www.argentina.gob.ar/noticias/nuevo-record-el-parque-nacional-iguazu-alcanzo-el-millon-y-medio-de-visitantes-anuales' } } },
{ name: "Cueva de las Manos", place: "Santa Cruz", inscribed: "1999", image: manos, imageCredit: 'Mariano, Public domain', imagePage: 'https://commons.wikimedia.org/wiki/File:SantaCruz-CuevaManos-P2210651b.jpg', detail: "A rock shelter covered in stencilled hands painted thousands of years ago.", wiki: "https://en.wikipedia.org/wiki/Cueva_de_las_Manos" },
{ name: "Ischigualasto and Talampaya Natural Parks", place: "San Juan and La Rioja", inscribed: "2000", image: ischigualasto, imageCredit: 'The original uploader was As578 at English Wikipedia., CC BY-SA 2.5', imagePage: 'https://commons.wikimedia.org/wiki/File:Ischigualasto_provincial_park.jpg', detail: "Desert badlands and red cliffs holding fossils from the age of the first dinosaurs.", wiki: "https://en.wikipedia.org/wiki/Ischigualasto_Provincial_Park" },
{ name: "Jesuit Block and Estancias of Córdoba", place: "Córdoba", inscribed: "2000", image: cordoba, imageCredit: 'Wikimedia Commons, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:AltaGracia.jpg', detail: "A university, church and farm estates built by the Jesuits.", wiki: "https://en.wikipedia.org/wiki/Jesuit_Block_and_Estancias_of_C%C3%B3rdoba" },
{ name: "Quebrada de Humahuaca", place: "Jujuy", inscribed: "2003", image: humahuaca, imageCredit: 'Bernard Gagnon, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:AR378-Quebrada_de_Humahuaca.jpg', detail: "A valley of coloured mountains used as a trade route for ten thousand years.", wiki: "https://en.wikipedia.org/wiki/Quebrada_de_Humahuaca" },
{ name: "Jesuit Missions of the Guaranis", place: "Misiones", inscribed: "1984", image: sanignacio, imageCredit: 'Fernando, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Ruins_of_San_Ignacio_Min%C3%AD.jpg', detail: "Red stone ruins of mission towns such as San Ignacio Miní, shared listing with Brazil.", wiki: "https://en.wikipedia.org/wiki/San_Ignacio_Min%C3%AD" },
] };
