import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import bern from './heritage/bern.jpg';
import stgallen from './heritage/stgallen.jpg';
import bellinzona from './heritage/bellinzona.jpg';
import jungfrau from './heritage/jungfrau.jpg';
import lavaux from './heritage/lavaux.jpg';
import rhb from './heritage/rhb.jpg';
import sardona from './heritage/sardona.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const heritage: NonNullable<Culture['heritage']> = {
  total: 13,
  note: 'In order of inscription. Nine are cultural and four natural; five are shared with other countries.',
  source: { name: 'Wikipedia: List of World Heritage Sites in Switzerland (UNESCO list, as last checked)', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Switzerland' },
  sites: [
    {
      name: 'Old City of Bern',
      place: 'Bern',
      inscribed: '1983',
      image: bern,
      imageCredit: 'Reaast, public domain',
      imagePage: commons('Bern_luftaufnahme.png'),
      detail: 'A medieval town on a loop of the Aare, rebuilt in sandstone after the fire of 1405, with six kilometres of arcades and the Zytglogge clock tower.',
      wiki: 'https://en.wikipedia.org/wiki/Old_City_(Bern)',
      visitors: { count: 623942, year: '2025', confidence: 'official', covers: 'overnight guests, whole city', source: { name: 'City of Bern, hotel statistics 2025', url: 'https://www.bern.ch/mediencenter/medienmitteilungen/aktuell_sta/stadtberner-hotellerie-2025-weiterhin-ueber-eine-million-logiernaechte' } },
    },
    {
      name: 'Convent of St Gall',
      place: 'St Gallen',
      inscribed: '1983',
      image: stgallen,
      imageCredit: 'A. Savin, Free Art Licence',
      imagePage: commons('StGallen_asv2022-10_Fürstabtei_img1.jpg'),
      detail: 'A Carolingian monastery founded in 719, with a baroque cathedral and the Abbey Library with manuscripts a thousand years old, including the 9th-century St Gall plan.',
      wiki: 'https://en.wikipedia.org/wiki/Abbey_of_Saint_Gall',
      visitors: { count: 196229, year: '2025', confidence: 'official', covers: 'the library', source: { name: 'Abbey Library of St Gall, annual report 2025', url: 'https://stiftsbezirk.ch/userdata/Stiftsbibliothek/Freundeskreis/jahresbericht-2025-.pdf' } },
    },
    {
      name: 'Three Castles of Bellinzona',
      place: 'Bellinzona',
      inscribed: '2000',
      image: bellinzona,
      imageCredit: 'Ealgiuas, CC BY-SA 4.0',
      imagePage: commons('Town_and_Castelgrande_castle_of_Bellinzona.jpg'),
      detail: 'Castelgrande, Montebello and Sasso Corbaro, joined by walls across the valley floor, which guarded the Alpine passes to the north.',
      wiki: 'https://en.wikipedia.org/wiki/Bellinzona',
      visitors: { count: 120000, qualifier: 'about', year: '2025', confidence: 'computed', source: { name: 'City of Bellinzona, via RSI', url: 'https://www.rsi.ch/info/ticino-grigioni-e-insubria/Fortezza-di-Bellinzona-richiesto-un-credito-di-circa-20-milioni--3293780.html' } },
    },
    {
      name: 'Swiss Alps Jungfrau-Aletsch',
      place: 'Bernese Oberland & Valais',
      inscribed: '2001',
      image: jungfrau,
      imageCredit: 'Carsten Steger, CC BY-SA 4.0',
      imagePage: commons('Aerial_image_of_Finsteraarhorn_(view_from_the_east).jpg'),
      detail: 'The most glaciated part of the Alps, with the Aletsch Glacier (about 23 km long) and peaks such as the Finsteraarhorn, the highest in the Bernese Alps at 4,274 m.',
      wiki: 'https://en.wikipedia.org/wiki/Swiss_Alps_Jungfrau-Aletsch',
      visitors: { count: 1058600, year: '2024', confidence: 'official', covers: 'Jungfraujoch', source: { name: 'Jungfrau Railway, annual report 2024', url: 'https://www.jungfrau.ch/business-report-2024/assets/pdfs/Jungfraubahn_GB2024_EN_WEB.pdf' } },
    },
    {
      name: 'Lavaux Vineyard Terraces',
      place: 'Lake Geneva (Vaud)',
      inscribed: '2007',
      image: lavaux,
      imageCredit: 'Lorenz Poffet, CC BY-SA 4.0',
      imagePage: commons('Lavaux_Switzerland.jpg'),
      detail: 'About 30 km of terraced vineyards between Lausanne and Montreux, first built by monks in the 11th century and still worked by hand.',
      wiki: 'https://en.wikipedia.org/wiki/Lavaux',
    },
    {
      name: 'Rhaetian Railway (Albula / Bernina)',
      place: 'Graubünden',
      inscribed: '2008',
      image: rhb,
      imageCredit: 'Kabelleger / David Gubler, CC BY-SA 3.0',
      imagePage: commons('RhB_Ge_4-4_III_UNESCO_Weltkulturerbe_auf_Landwasserviadukt.jpg'),
      detail: 'Narrow-gauge lines built 1904–1910 over 196 bridges and through 55 tunnels, here on the 65 m-high Landwasser Viaduct. The Bernina line climbs to 2,253 m without a rack.',
      wiki: 'https://en.wikipedia.org/wiki/Rhaetian_Railway',
      visitors: { count: 416000, qualifier: 'over', year: '2025', confidence: 'official', covers: 'Bernina Express', source: { name: 'Rhaetian Railway, via Nau', url: 'https://www.nau.ch/news/schweiz/passagierzunahme-auf-der-bernina-linie-fordert-die-rhatische-bahn-67067187' } },
    },
    {
      name: 'Swiss Tectonic Arena Sardona',
      place: 'Glarus, St Gallen & Graubünden',
      inscribed: '2008',
      image: sardona,
      imageCredit: 'Christian Heine, CC BY-SA 3.0',
      imagePage: commons('Glarus_Thrust_Fault_in_Switzerland_2018.jpg'),
      detail: 'A mountain area where older rock was pushed over younger rock along the Glarus Thrust, a textbook example of how mountains form.',
      wiki: 'https://en.wikipedia.org/wiki/Swiss_Tectonic_Arena_Sardona',
    },
  ],
};
