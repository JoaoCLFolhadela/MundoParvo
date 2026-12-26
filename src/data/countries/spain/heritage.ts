import type { Culture } from '../../types';
import alhambra from './heritage/alhambra.jpg';
import sagrada from './heritage/sagrada-familia.jpg';
import mezquita from './heritage/mezquita.jpg';
import santiago from './heritage/santiago.jpg';
import segovia from './heritage/segovia-aqueduct.jpg';
import seville from './heritage/seville-cathedral.jpg';
import toledo from './heritage/toledo.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const heritage: NonNullable<Culture['heritage']> = {
  total: 50,
  note: 'Seven of Spain’s 50 sites are shown. Dates are the year each site was first inscribed on the UNESCO list.',
  source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/es' },
  sites: [
    { name: 'Alhambra, Generalife and Albayzín', place: 'Granada', inscribed: '1984', image: alhambra, imageCredit: 'Diego Delso, CC BY-SA 4.0', imagePage: commons('Granada_-_View_from_Mirador_de_San_Nicolás_-_02.jpg'), detail: 'The red palace-fortress of the Nasrid emirs, with courtyards, tilework and water gardens, the last great Muslim court in Western Europe before Granada fell in 1492.', wiki: 'https://en.wikipedia.org/wiki/Alhambra', visitors: { count: 2725378, year: '2024', confidence: 'official', source: { name: 'Junta de Andalucía', url: 'https://www.juntadeandalucia.es/sites/default/files/2025-06/EspaciosCulturales24.pdf' } } },
    { name: 'Works of Antoni Gaudí', place: 'Barcelona', inscribed: '1984', image: sagrada, imageCredit: 'ProtoplasmaKid, CC BY 4.0', imagePage: commons('Fachada_de_la_Sagrada_Familia_-_2026_-_a.jpg'), detail: 'Seven buildings by the Catalan architect, among them Park Güell, Casa Batlló and the Nativity facade of the Sagrada Família, begun in 1882 and still under construction.', wiki: 'https://en.wikipedia.org/wiki/Sagrada_Fam%C3%ADlia', visitors: { count: 4877567, year: '2025', confidence: 'official', covers: 'Sagrada Família', source: { name: 'Sagrada Família, annual report 2025', url: 'https://sagradafamilia.org/documents/20142/1693094/SF26_Memoria25_ENG_DIGITAL+%281%29.pdf/9a2fcd96-0546-d6b7-b08c-94fe570b20ae' } } },
    { name: 'Mosque-Cathedral and Historic Centre', place: 'Córdoba', inscribed: '1984', image: mezquita, imageCredit: 'Toni Castillo Quero, CC BY-SA 2.0', imagePage: commons('Mezquita_de_Córdoba_desde_el_aire_(Córdoba,_España).jpg'), detail: 'A great mosque begun in 785 with a forest of red-and-white arches, turned into a cathedral after 1236 with a Renaissance nave built inside it.', wiki: 'https://en.wikipedia.org/wiki/Mosque%E2%80%93Cathedral_of_C%C3%B3rdoba', visitors: { count: 2191731, year: '2025', confidence: 'official', covers: 'Mosque-Cathedral', source: { name: 'Mosque-Cathedral of Córdoba, annual report 2025', url: 'https://mezquita-catedraldecordoba.es/site/assets/files/63196/memoria_anual_2025.pdf' } } },
    { name: 'Santiago de Compostela (Old Town)', place: 'Galicia', inscribed: '1985', image: santiago, imageCredit: 'Fernando Pascullo, CC BY-SA 4.0', imagePage: commons('Santiago_Cathedral_2021_-_west_panorama.jpg'), detail: 'The medieval city built around the cathedral said to hold the tomb of St James, the end of the Camino de Santiago pilgrim routes, which are inscribed separately.', wiki: 'https://en.wikipedia.org/wiki/Santiago_de_Compostela_Cathedral' },
    { name: 'Old Town of Segovia and its Aqueduct', place: 'Segovia', inscribed: '1985', image: segovia, imageCredit: 'Bernard Gagnon, CC BY-SA 3.0', imagePage: commons('Aqueduct_of_Segovia_08.jpg'), detail: 'A Roman aqueduct of about 20,000 granite blocks laid without mortar, 28 m high, carrying water for some 1,900 years. Segovia’s Alcázar and cathedral stand beside it.', wiki: 'https://en.wikipedia.org/wiki/Aqueduct_of_Segovia' },
    { name: 'Cathedral, Alcázar and Archivo de Indias', place: 'Seville', inscribed: '1987', image: seville, imageCredit: 'Ingo Mehling, CC BY-SA 4.0', imagePage: commons('Sevilla_Cathedral_-_Southeast.jpg'), detail: 'The largest Gothic cathedral in the world by volume, built on a mosque site, with the Giralda, a former minaret. Beside it are the Moorish-style royal Alcázar and the archive of the Spanish Empire in the Americas.', wiki: 'https://en.wikipedia.org/wiki/Seville_Cathedral', visitors: { count: 2336111, year: '2025', confidence: 'official', covers: 'Seville Cathedral', source: { name: 'Seville Cathedral, via Sevilla Actualidad', url: 'https://www.sevillaactualidad.com/sevilla/586492-la-catedral-de-sevilla-supera-los-23-millones-de-visitas-durante-2025/' } } },
    { name: 'Historic City of Toledo', place: 'Toledo', inscribed: '1986', image: toledo, imageCredit: 'Dmitry Dzhus, CC BY 2.0', imagePage: commons('Toledo_(37737041515).jpg'), detail: 'A hilltop city above the Tagus where Christians, Jews and Muslims lived side by side, with a Gothic cathedral, synagogues and mosques, and the home of El Greco.', wiki: 'https://en.wikipedia.org/wiki/Toledo,_Spain' },
  ],
};
