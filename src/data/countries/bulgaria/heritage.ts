import type { Culture } from '../../types';
import rila from './heritage/rila.jpg';
import boyana from './heritage/boyana.jpg';
import madara from './heritage/madara.jpg';
import ivanovo from './heritage/ivanovo.jpg';
import kazanlak from './heritage/kazanlak.jpg';
import pirin from './heritage/pirin.jpg';
import srebarna from './heritage/srebarna.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const heritage: NonNullable<Culture['heritage']> = {
  total: 10,
  note: 'Sites are listed by inscription year. Ancient City of Nessebar, the Thracian Tomb of Sveshtari and the Ancient and Primeval Beech Forests are also listed but have no photo here.',
  source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/bg' },
  sites: [
    { name: 'Boyana Church', place: 'Sofia', inscribed: '1979', image: boyana, imageCredit: 'Todor Bozhinov, CC BY-SA 3.0', imagePage: commons('Boyana_Church_2_TB.JPG'), detail: 'A small medieval church on Sofia’s edge whose 1259 frescoes, with lifelike portraits, are among the finest of the Eastern European Middle Ages and predate the Italian Renaissance.', wiki: 'https://en.wikipedia.org/wiki/Boyana_Church' },
    { name: 'Madara Rider', place: 'Madara, Shumen', inscribed: '1979', image: madara, imageCredit: 'Dom2002 (assumed), public domain', imagePage: commons('JEŹDZIEC_Z_MADARY.JPG'), detail: 'A rock relief, carved about 100 m up a cliff in the 8th century, of a horseman spearing a lion. It is the one great monument of the early Bulgar state, with inscriptions from three khans.', wiki: 'https://en.wikipedia.org/wiki/Madara_Rider', visitors: { count: 59204, year: '2024', confidence: 'official', source: { name: 'Shumen Regional Museum of History, via BNR', url: 'https://bnrnews.bg/shumen/post/81145/madara-otnovo-nai-poseshtavana' } } },
    { name: 'Rock-hewn Churches of Ivanovo', place: 'Ivanovo, Ruse', inscribed: '1979', image: ivanovo, imageCredit: 'Hans A. Rosbach, CC BY-SA 3.0', imagePage: commons('Ivanovski_skalni_tsarkvi_20110714-61.JPG'), detail: 'Churches, chapels and monastic cells cut into the limestone cliffs above the Rusenski Lom river in the 13th–14th centuries, with Tarnovo-school frescoes that rank among Bulgaria’s best.', wiki: 'https://en.wikipedia.org/wiki/Rock-hewn_Churches_of_Ivanovo', visitors: { count: 27402, year: '2025', confidence: 'official', source: { name: 'Ruse Regional Museum of History, via Rousse.info', url: 'https://rousse.info/nad-90-hil-sa-posetitelite-na-obektite-na-regionalen-istoricheski-muzej-ruse-prez-2025-godina/' } } },
    { name: 'Thracian Tomb of Kazanlak', place: 'Kazanlak', inscribed: '1979', image: kazanlak, imageCredit: 'Kmrakmra, CC BY-SA 3.0', imagePage: commons('Kazanluk_1.jpg'), detail: 'A 4th–3rd century BC beehive tomb in the Valley of the Thracian Kings, whose painted dome shows the dead man and his wife at a funeral feast. The original is closed and a replica stands next to it.', wiki: 'https://en.wikipedia.org/wiki/Thracian_Tomb_of_Kazanlak' },
    { name: 'Pirin National Park', place: 'Pirin Mountains', inscribed: '1983', image: pirin, imageCredit: 'Dido3, CC BY-SA 4.0', imagePage: commons('Pirin_-_Gergiyski_ezera_-_IMG_4439.jpg'), detail: 'A high Balkan range of glacial lakes, limestone peaks and relict forests, with Bulgaria’s second-highest summit, Vihren (2,914 m), and the endemic Bosnian pine.', wiki: 'https://en.wikipedia.org/wiki/Pirin_National_Park' },
    { name: 'Rila Monastery', place: 'Rila Mountains', inscribed: '1983', image: rila, imageCredit: 'Raggatt2000, CC BY-SA 3.0', imagePage: commons('Rila_Monastery,_August_2013.jpg'), detail: 'Bulgaria’s largest and best-known Orthodox monastery, founded in the 10th century by the hermit Ivan of Rila and rebuilt after a fire in the 19th century with striped arcades and richly painted church walls.', wiki: 'https://en.wikipedia.org/wiki/Rila_Monastery' },
    { name: 'Srebarna Nature Reserve', place: 'Danube, near Silistra', inscribed: '1983', image: srebarna, imageCredit: 'Cody escadron delta, CC BY-SA 3.0', imagePage: commons('Dalmatian_Pelican_and_Great_Cormorant_in_danube_delta.jpg'), detail: 'A freshwater lake by the Danube and a reed-bed refuge for more than 180 bird species, including the Dalmatian pelican, which breeds here. Photo shows pelicans on the Danube delta.', wiki: 'https://en.wikipedia.org/wiki/Srebarna_Lake' },
  ],
};
