import type { Culture } from '../../types';
import samuel from './heritage/samuel-fortress.jpg';
import kaneo from './heritage/kaneo.jpg';
import sophia from './heritage/st-sophia.jpg';
import naum from './heritage/st-naum.jpg';
import stobi from './heritage/stobi.jpg';
import kokino from './heritage/kokino.jpg';
import heraclea from './heritage/heraclea.jpg';
import matka from './heritage/matka.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const heritage: NonNullable<Culture['heritage']> = {
  total: 2,
  note: 'Two UNESCO sites: the Ohrid region (mixed, 1979) and the beech forests (2021, natural). Sites listed here without an inscription year are national landmarks outside the World Heritage list. No visitor counts were found.',
  source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/mk' },
  sites: [
    { name: 'Samuel\'s Fortress', place: 'Ohrid', inscribed: '1979', image: samuel, imageCredit: 'kallerna, CC BY-SA 4.0', imagePage: commons('Samuel\'s_Fortress_Ohrid_1.jpg'), detail: 'The hilltop fortress over Lake Ohrid, whose walls date to the late 10th century under Tsar Samuel, capital of the First Bulgarian Empire in its last years. Part of the Ohrid region World Heritage site.', wiki: 'https://en.wikipedia.org/wiki/Samuel%27s_Fortress' },
    { name: 'Church of St. John at Kaneo', place: 'Ohrid', inscribed: '1979', image: kaneo, imageCredit: 'kallerna, CC BY-SA 4.0', imagePage: commons('Church_of_St._John_at_Kaneo_6.jpg'), detail: 'A 13th-century cross-in-square church on a cliff above the lake, the most photographed building in the country.', wiki: 'https://en.wikipedia.org/wiki/Church_of_St._John_at_Kaneo' },
    { name: 'Church of St. Sophia', place: 'Ohrid', inscribed: '1979', image: sophia, imageCredit: 'Petar Milošević, CC BY-SA 4.0', imagePage: commons('St_Sophia_(Ohrid).jpg'), detail: 'The 11th-century cathedral of the Archbishopric of Ohrid, turned into a mosque under the Ottomans and restored. Its frescoes are among the finest of Byzantine art in the Balkans.', wiki: 'https://en.wikipedia.org/wiki/Church_of_Saint_Sophia,_Ohrid' },
    { name: 'Monastery of Saint Naum', place: 'Lake Ohrid shore', inscribed: '1979', image: naum, imageCredit: 'Petar Milošević, CC BY-SA 4.0', imagePage: commons('Saint_Naum_Monastery_(манастир_Свети_Наум_код_Охрида,_Македонија).jpg'), detail: 'A monastery founded in 905 by Saint Naum, a disciple of Cyril and Methodius, beside the springs that feed Lake Ohrid. Part of the Ohrid region World Heritage site.', wiki: 'https://en.wikipedia.org/wiki/Monastery_of_Saint_Naum' },
    { name: 'Stobi', place: 'near Gradsko', inscribed: 'Not inscribed', image: stobi, imageCredit: 'Jmirons, CC BY-SA 4.0', imagePage: commons('Stobi_aerial.jpg'), detail: 'The best-known ancient city on Macedonian soil, a Hellenistic and Roman capital of the province of Macedonia Salutaris with a theatre, basilicas and mosaics.', wiki: 'https://en.wikipedia.org/wiki/Stobi' },
    { name: 'Kokino observatory', place: 'near Kumanovo', inscribed: 'Not inscribed', image: kokino, imageCredit: 'US Government, public domain', imagePage: commons('Megalithic_Observatory_Kokino.jpg'), detail: 'A Bronze Age megalithic site of about 1800 BC on a volcanic peak, marked with stone seats and sight lines to sunrise and the solstices. NASA listed it among the world\'s oldest observatories.', wiki: 'https://en.wikipedia.org/wiki/Kokino' },
    { name: 'Heraclea Lyncestis', place: 'Bitola', inscribed: 'Not inscribed', image: heraclea, imageCredit: 'Revizionist at Macedonian Wikipedia, CC BY-SA 3.0', imagePage: commons('Ancientbitola.jpg'), detail: 'Ancient city founded by Philip II of Macedon in the 4th century BC, with a Roman theatre and early Christian basilicas with large floor mosaics.', wiki: 'https://en.wikipedia.org/wiki/Heraclea_Lyncestis' },
    { name: 'Matka Canyon', place: 'near Skopje', inscribed: 'Not inscribed', image: matka, imageCredit: 'kallerna, CC BY-SA 4.0', imagePage: commons('Matka_Canyon_Skopje_3.jpg'), detail: 'A deep canyon of the Treska river on the edge of Skopje, with a reservoir, caves and medieval monasteries. A popular day trip.', wiki: 'https://en.wikipedia.org/wiki/Matka_Canyon' },
  ],
};
