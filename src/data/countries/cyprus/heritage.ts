import type { Culture } from '../../types';
import paphos from './heritage/paphos.jpg';
import tombs from './heritage/tombs.jpg';
import asinou from './heritage/asinou.jpg';
import choirokoitia from './heritage/choirokoitia.jpg';
import kourion from './heritage/kourion.jpg';
import halaSultan from './heritage/hala-sultan.jpg';
import kykkos from './heritage/kykkos.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const heritage: NonNullable<Culture['heritage']> = {
  total: 3,
  note: 'Only three Cypriot sites are inscribed; the others shown are landmarks not on the list (marked “Not inscribed”) so the page has six pictured places. No yearly visitor counts were checked. The north holds sites such as Salamis and Kyrenia castle, which are not on the list.',
  source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/cy' },
  sites: [
    { name: 'Paphos', place: 'Paphos', inscribed: '1980', image: paphos, imageCredit: 'Sergey Galyonkin, CC BY-SA 2.0', imagePage: commons('Paphos_panorama_-_Cyprus_-_3_May_2015.jpg'), detail: 'The harbour and ruins of Nea Paphos, a Roman provincial capital with fine floor mosaics in the House of Dionysos, plus the nearby Tombs of the Kings; the legendary birthplace of Aphrodite.', wiki: 'https://en.wikipedia.org/wiki/Paphos' },
    { name: 'Tombs of the Kings', place: 'Paphos', inscribed: '1980', image: tombs, imageCredit: 'Mgiganteus1, CC BY-SA 3.0', imagePage: commons('Tombs_of_the_Kings_(Paphos).jpg'), detail: 'Underground rock-cut tombs from the 4th century BC with Doric columns, for Ptolemaic officials and aristocrats, not kings. Part of the Paphos listing.', wiki: 'https://en.wikipedia.org/wiki/Tombs_of_the_Kings_(Paphos)' },
    { name: 'Painted Churches in the Troodos Region', place: 'Troodos mountains', inscribed: '1985', image: asinou, imageCredit: 'Xenophon, CC BY-SA 3.0', imagePage: commons('Asinou_-_Kirche_Narthex_4_Kuppel.jpg'), detail: 'Ten small timber-roofed churches and monasteries with Byzantine and post-Byzantine frescoes of the 11th to 16th centuries, among them Panagia tou Araka and Panagia Asinou, shown here.', wiki: 'https://en.wikipedia.org/wiki/Painted_Churches_in_the_Troodos_Region' },
    { name: 'Choirokoitia', place: 'Larnaca district', inscribed: '1998', image: choirokoitia, imageCredit: 'A.Savin, Free Art License', imagePage: commons('Khirokitia_near_Larnaca_01-2017_img7.jpg'), detail: 'A Neolithic village on a hill from around 7000 BC, with reconstructed round stone houses, among the best-preserved prehistoric settlements in the Mediterranean.', wiki: 'https://en.wikipedia.org/wiki/Khirokitia' },
    { name: 'Kourion', place: 'Episkopi, Limassol district', inscribed: 'Not inscribed', image: kourion, imageCredit: 'A.Savin, Free Art License', imagePage: commons('Episkopi_01-2017_img06_Kourion.jpg'), detail: 'An ancient city-kingdom on a cliff over the sea, with a Greco-Roman theatre, mosaics and a temple of Apollo. It stands in the island’s south-west, close to the British Akrotiri base.', wiki: 'https://en.wikipedia.org/wiki/Kourion' },
    { name: 'Hala Sultan Tekke', place: 'Larnaca Salt Lake', inscribed: 'Not inscribed', image: halaSultan, imageCredit: 'Dickelbers, CC BY-SA 3.0', imagePage: commons('Hala_Sultan_Tekke_Larnaca_1.JPG'), detail: 'An Ottoman mosque and tomb complex among palm trees on the Larnaca Salt Lake, holy to Muslims as the burial place of Umm Haram, a companion of the Prophet.', wiki: 'https://en.wikipedia.org/wiki/Hala_Sultan_Tekke' },
    { name: 'Kykkos Monastery', place: 'Troodos mountains', inscribed: 'Not inscribed', image: kykkos, imageCredit: 'Dickelbers, CC BY-SA 3.0', imagePage: commons('Kykkos_monastery_from_the_air.jpg'), detail: 'The richest monastery on the island, founded around 1100, with a famous icon of the Virgin said to be painted by St Luke. Archbishop Makarios III, first President, began as a novice here and is buried nearby.', wiki: 'https://en.wikipedia.org/wiki/Kykkos_Monastery' },
  ],
};
