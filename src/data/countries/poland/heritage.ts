import type { Culture } from '../../types';
import krakow from './heritage/krakow.jpg';
import wieliczka from './heritage/wieliczka.jpg';
import auschwitz from './heritage/auschwitz.jpg';
import malbork from './heritage/malbork.jpg';
import bialowieza from './heritage/bialowieza.jpg';
import centennial from './heritage/centennial-hall.jpg';
import zamosc from './heritage/zamosc.jpg';
import torun from './heritage/torun.jpg';
import swidnica from './heritage/swidnica.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const heritage: NonNullable<Culture['heritage']> = {
  total: 18,
  note: 'Sites are listed by inscription year within each theme. Six more sites are on Poland’s tentative list.',
  source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/pl' },
  sites: [
    { name: 'Historic Centre of Kraków', place: 'Kraków', inscribed: '1978', image: krakow, imageCredit: 'Monika Towiańska, CC BY-SA 4.0', imagePage: commons('Wawel_(4).jpg'), detail: 'The medieval capital, with the Wawel royal castle and cathedral on its hill, Europe’s largest medieval market square, the Cloth Hall and the Jagiellonian University founded in 1364. It was among the first twelve sites ever inscribed.', wiki: 'https://en.wikipedia.org/wiki/Wawel_Castle' },
    { name: 'Wieliczka and Bochnia Royal Salt Mines', place: 'Wieliczka, near Kraków', inscribed: '1978', image: wieliczka, imageCredit: 'C messier, CC BY-SA 4.0', imagePage: commons('Αλατωρυχεία_Βιελίτσκα_5021.jpg'), detail: 'Salt was dug here from the 13th century. The Wieliczka mine has 300 km of galleries on nine levels, underground chapels and a cathedral with chandeliers and carvings all made of salt.', wiki: 'https://en.wikipedia.org/wiki/Wieliczka_Salt_Mine', visitors: { count: 1910000, qualifier: 'about', year: '2025', confidence: 'estimate', covers: 'Wieliczka mine', source: { name: 'Notes from Poland', url: 'https://notesfrompoland.com/2026/01/17/polands-historic-wieliczka-salt-mine-received-record-1-9-million-visitors-in-2025-3/' } } },
    { name: 'Auschwitz Birkenau, German Nazi Concentration and Extermination Camp', place: 'Oświęcim', inscribed: '1979', image: auschwitz, imageCredit: 'xiquinhosilva, derivative work Geo, CC BY 2.0', imagePage: commons('Auschwitz_I_(22_May_2010)_b.jpg'), detail: 'The largest of the Nazi camps, where at least 1.1 million people, about a million of them Jews, were murdered between 1940 and 1945. It is preserved as a memorial and museum, and reminds visitors of the Holocaust.', wiki: 'https://en.wikipedia.org/wiki/Auschwitz_concentration_camp', visitors: { count: 1950000, qualifier: 'about', year: '2025', confidence: 'official', source: { name: 'Auschwitz Memorial', url: 'https://www.auschwitz.org/en/museum/news/1-95-million-visitors-to-the-auschwitz-memorial-and-museum-in-2025,1812.html' } } },
    { name: 'Białowieża Forest', place: 'Podlaskie, on the Belarus border', inscribed: '1979', image: bialowieza, imageCredit: 'Jacek Karczmarz, CC BY-SA 3.0', imagePage: commons('Bialowieza_National_Park_in_Poland0029.JPG'), detail: 'The last large remnant of the primeval forest that once covered the European plain, shared with Belarus. About 900 European bison roam here, and the strictly protected national park is home to ancient oaks and spruces.', wiki: 'https://en.wikipedia.org/wiki/Bia%C5%82owie%C5%BCa_Forest' },
    { name: 'Old City of Zamość', place: 'Zamość', inscribed: '1992', image: zamosc, imageCredit: 'Sylwpak, CC BY-SA 4.0', imagePage: commons('Zamojski_ratusz_2.jpg'), detail: 'An ideal Renaissance town planned from 1580 by the architect Bernardo Morando for the chancellor Jan Zamoyski, with an arcaded market square, a town hall and bastion fortifications.', wiki: 'https://en.wikipedia.org/wiki/Zamo%C5%9B%C4%87' },
    { name: 'Castle of the Teutonic Order in Malbork', place: 'Malbork', inscribed: '1997', image: malbork, imageCredit: 'Gregy, CC BY-SA 3.0 pl', imagePage: commons('Zespół_Zamku_Krzyżackiego_MALBORK_01.jpg'), detail: 'The largest brick castle in Europe and the largest castle in the world by land area, built from 1274 by the Teutonic Knights beside the Nogat river. It was their capital from 1309 and was rebuilt after heavy damage in 1945.', wiki: 'https://en.wikipedia.org/wiki/Malbork_Castle' },
    { name: 'Centennial Hall', place: 'Wrocław', inscribed: '2006', image: centennial, imageCredit: 'Jar.ciurus, CC BY-SA 3.0 pl', imagePage: commons('Wroclaw_-_Hala_Stulecia_03.jpg'), detail: 'A pioneering reinforced-concrete assembly hall designed by Max Berg and finished in 1913 under German rule, with a dome 65 metres across that was the largest of its kind in the world.', wiki: 'https://en.wikipedia.org/wiki/Centennial_Hall_(Wroc%C5%82aw)' },
    { name: 'Medieval Town of Toruń', place: 'Toruń', inscribed: '1997', image: torun, imageCredit: 'Domun, CC BY 3.0', imagePage: commons('Stare_Miasto,_Ratusz_Staromiejski_w_Toruniu.jpg'), detail: 'A Gothic Hanseatic trading town on the Vistula founded by the Teutonic Knights in 1231, with its red-brick Old Town Hall, merchants’ houses and the birthplace of Nicolaus Copernicus. It is also famous for gingerbread.', wiki: 'https://en.wikipedia.org/wiki/Toru%C5%84' },
    { name: 'Churches of Peace in Jawor and Świdnica', place: 'Lower Silesia', inscribed: '2001', image: swidnica, imageCredit: 'Jar.ciurus, CC BY-SA 3.0 pl', imagePage: commons('Swidnica-_Kosciol_Pokoju_01.jpg'), detail: 'Two vast timber-framed Lutheran churches built after 1648 under Habsburg Catholic rule, on condition that they were of wood, clay and straw and had no towers or bells. The Świdnica church holds about 7,500 people.', wiki: 'https://en.wikipedia.org/wiki/Churches_of_Peace' },
  ],
};
