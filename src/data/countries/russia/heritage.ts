import type { Culture } from '../../types';
import stBasil from './heritage/st-basil.jpg';
import peterhof from './heritage/peterhof.jpg';
import kizhi from './heritage/kizhi.jpg';
import lavra from './heritage/lavra.jpg';
import kazan from './heritage/kazan.jpg';
import baikal from './heritage/baikal.jpg';
import kamchatka from './heritage/kamchatka.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const heritage: NonNullable<Culture['heritage']> = {
  total: 33,
  note: 'Sites are listed by inscription year. Chersonesos in Crimea is on UNESCO’s list under Ukraine and not counted here.',
  source: { name: 'UNESCO World Heritage Centre: Russian Federation', url: 'https://whc.unesco.org/en/statesparties/ru' },
  sites: [
    { name: 'Kremlin and Red Square', place: 'Moscow', inscribed: '1990', image: stBasil, imageCredit: 'Tsy1980, CC BY-SA 4.0', imagePage: commons('Saint_Basil\'s_Cathedral_in_Moscow.jpg'), detail: 'The fortified seat of power since the 15th century, with the walls, cathedrals and palaces of the Kremlin and, beside it, Red Square and St Basil’s Cathedral of 1555–61, with its multicoloured onion domes.', wiki: 'https://en.wikipedia.org/wiki/Moscow_Kremlin', visitors: { count: 1024610, year: '2023', confidence: 'official', covers: 'Kremlin museums', source: { name: 'Moscow Kremlin Museums', url: 'https://kreml.ru/en/press/releases/muzei-moskovskogo-kremlia-priniali-bolee-1-milliona' } } },
    { name: 'Historic Centre of Saint Petersburg and Related Groups', place: 'Saint Petersburg and Peterhof', inscribed: '1990', image: peterhof, imageCredit: 'Ninara, CC BY 2.0', imagePage: commons('Peterhof_Palace,_Saint_Petersburg,_Russia_(44408938295).jpg'), detail: 'Peter the Great’s imperial capital of canals and palaces, with the Winter Palace, the Hermitage and the suburban palaces such as Peterhof, whose fountains run from the Grand Palace to the Gulf of Finland.', wiki: 'https://en.wikipedia.org/wiki/Peterhof_Palace', visitors: { count: 3200000, qualifier: 'about', year: '2026', confidence: 'official', covers: 'Hermitage', source: { name: 'State Hermitage Museum, via TASS', url: 'https://tass.ru/kultura/28392467' } } },
    { name: 'Kizhi Pogost', place: 'Lake Onega, Karelia', inscribed: '1990', image: kizhi, imageCredit: 'A.Savin, Free Art License', imagePage: commons('Kizhi_06-2017_img08_Pogost_view.jpg'), detail: 'A group of wooden churches on an island, crowned by the 22-domed Transfiguration Church of 1714, built without nails, a masterpiece of Russian wooden architecture.', wiki: 'https://en.wikipedia.org/wiki/Kizhi_Pogost', visitors: { count: 446000, qualifier: 'over', year: '2025', confidence: 'official', source: { name: 'Government of Karelia, via MK Karelia', url: 'https://karel.mk.ru/social/2025/10/28/turpotok-na-ostrov-kizhi-dostig-rekordnykh-pokazateley.html' } } },
    { name: 'Trinity Sergius Lavra', place: 'Sergiev Posad', inscribed: '1993', image: lavra, imageCredit: 'Александр Гришин, CC BY-SA 3.0', imagePage: commons('Сергиев_Посад._Троице-Сергиева_лавра._1.jpg'), detail: 'The spiritual centre of the Russian Orthodox Church, founded in the 14th century by Saint Sergius of Radonezh, with fortress walls, the Dormition Cathedral and a still-active monastery.', wiki: 'https://en.wikipedia.org/wiki/Trinity_Lavra_of_St._Sergius' },
    { name: 'Lake Baikal', place: 'Eastern Siberia', inscribed: '1996', image: baikal, imageCredit: 'Sergey Pesterev, CC BY-SA 4.0', imagePage: commons('Lake_Baikal_in_winter.jpg'), detail: 'The deepest and oldest lake on Earth, with over 1,000 plants and animals found nowhere else, including the Baikal seal.', wiki: 'https://en.wikipedia.org/wiki/Lake_Baikal' },
    { name: 'Volcanoes of Kamchatka', place: 'Kamchatka Peninsula', inscribed: '1996', image: kamchatka, imageCredit: 'Vfp15, CC BY-SA 3.0', imagePage: commons('Petropavlovsk-Kamchatsky_with_Koryaksky_Volcano_in_background.jpg'), detail: 'One of the world’s densest volcano regions, with active cones, geysers and salmon rivers, home to the largest brown bear population in the country. Pictured: Koryaksky volcano above Petropavlovsk-Kamchatsky.', wiki: 'https://en.wikipedia.org/wiki/Volcanoes_of_Kamchatka' },
    { name: 'Historic and Architectural Complex of the Kazan Kremlin', place: 'Kazan, Tatarstan', inscribed: '2000', image: kazan, imageCredit: 'A.Savin, Free Art License', imagePage: commons('Kazan_Kremlin_exterior_view_08-2016_img3.jpg'), detail: 'A white-stone fortress of the Tatar khanate rebuilt after Ivan the Terrible’s conquest in 1552, with the Annunciation Cathedral and the Qol Sharif Mosque side by side.', wiki: 'https://en.wikipedia.org/wiki/Kazan_Kremlin', visitors: { count: 4400000, qualifier: 'about', year: '2025', confidence: 'official', source: { name: 'Kazan Kremlin, via TRT', url: 'https://trt-tv.ru/2026/01/04/kazanskij-kreml-v-2025-godu-posetili-okolo-44-mln-turistov/' } } },
  ],
};
