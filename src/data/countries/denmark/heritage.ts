import type { Culture } from '../../types';
import jelling from './heritage/jelling.jpg';
import roskilde from './heritage/roskilde.jpg';
import kronborg from './heritage/kronborg.jpg';
import christiansfeld from './heritage/christiansfeld.jpg';
import trelleborg from './heritage/trelleborg.jpg';
import wadden from './heritage/wadden-sea.jpg';
import stevns from './heritage/stevns-klint.jpg';
import moen from './heritage/moens-klint.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const heritage: NonNullable<Culture['heritage']> = {
  total: 13,
  note: 'The Kingdom of Denmark has 13 sites: 8 cultural and 5 natural, of which 10 are in Denmark proper and 3 in Greenland (Ilulissat Icefjord, Kujataa, Aasivissuit–Nipisat). Eight of the ten Danish sites are shown (the Par force hunting landscape in North Zealand and the Limfjord fish fossils, added in 2026, are left out). No yearly visitor counts were checked.',
  source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/dk' },
  sites: [
    { name: 'Jelling Mounds, Runic Stones and Church', place: 'Jelling, Jutland', inscribed: '1994', image: jelling, imageCredit: 'Alicudi, CC BY-SA 3.0', imagePage: commons('Runesten_i_Jelling.jpg'), detail: 'Two great burial mounds, a church and two rune stones from the 10th century. The larger stone, raised by King Harald Bluetooth, is called Denmark’s birth certificate: it records that he “made the Danes Christian”.', wiki: 'https://en.wikipedia.org/wiki/Jelling_stones' },
    { name: 'Roskilde Cathedral', place: 'Roskilde, Zealand', inscribed: '1995', image: roskilde, imageCredit: 'CucombreLibre, CC BY-SA 4.0', imagePage: commons('Roskilde_Cathedral_aerial_crop.jpg'), detail: 'The first Gothic cathedral built of brick in Scandinavia, begun in the 12th century, and the burial place of Danish monarchs for over 800 years.', wiki: 'https://en.wikipedia.org/wiki/Roskilde_Cathedral' },
    { name: 'Kronborg Castle', place: 'Helsingør, Zealand', inscribed: '2000', image: kronborg, imageCredit: 'ArildV, CC BY-SA 4.0', imagePage: commons('Kronborg_April_2026_10.jpg'), detail: 'A Renaissance fortress at the narrowest point of the Øresund, where ships once paid the Sound Dues. It is the setting of Shakespeare’s Hamlet, as Elsinore.', wiki: 'https://en.wikipedia.org/wiki/Kronborg' },
    { name: 'Christiansfeld, a Moravian Church Settlement', place: 'Southern Jutland', inscribed: '2015', image: christiansfeld, imageCredit: 'Villy Fink Isaksen, CC BY-SA 4.0', imagePage: commons('Christiansfeld_brødremenighedskirken_31_maj_2015_crop.jpg'), detail: 'A planned town founded in 1773 by the Moravian Brethren, with yellow-brick houses on a strict grid around a church and a hallowed graveyard of identical flat stones.', wiki: 'https://en.wikipedia.org/wiki/Christiansfeld' },
    { name: 'Viking-Age Ring Fortresses', place: 'Trelleborg, Zealand and four others', inscribed: '2023', image: trelleborg, imageCredit: 'Thue C. Leibrandt, CC BY-SA 3.0', imagePage: commons('Trelleborg_airphoto.JPG'), detail: 'Five perfectly circular Viking fortresses built around 980 under King Harald Bluetooth: Trelleborg, Aggersborg, Fyrkat, Nonnebakken and Borgring. Their geometry has been mapped from the air.', wiki: 'https://en.wikipedia.org/wiki/Trelleborg_(Slagelse)' },
    { name: 'Wadden Sea', place: 'Southwest Jutland', inscribed: '2014', image: wadden, imageCredit: 'Ralf Roletschek, CC BY-SA 3.0', imagePage: commons('13-09-29-nordfriesisches-wattenmeer-RalfR-19.jpg'), detail: 'The Danish part of the world’s largest unbroken system of tidal flats, shared with Germany and the Netherlands. Millions of migratory birds stop here, and the autumn starling flocks are called the black sun.', wiki: 'https://en.wikipedia.org/wiki/Wadden_Sea' },
    { name: 'Stevns Klint', place: 'Stevns, Zealand', inscribed: '2014', image: stevns, imageCredit: 'kallerna, CC BY-SA 4.0', imagePage: commons('Stevns_Klint_chalk_cliffs_4.jpg'), detail: '15 km of chalk cliffs showing the thin dark Fish Clay layer that records the asteroid impact 66 million years ago that ended the dinosaurs.', wiki: 'https://en.wikipedia.org/wiki/Stevns_Klint' },
    { name: 'Møns Klint', place: 'Møn, Zealand', inscribed: '2025', image: moen, imageCredit: 'Bob Collowan, CC BY-SA 3.0', imagePage: commons('Møns_Klint_7.jpg'), detail: 'Chalk cliffs up to 128 m high, pushed up by ice-age glaciers, with beech forest on top and fossils in the scree below.', wiki: 'https://en.wikipedia.org/wiki/M%C3%B8ns_Klint' },
  ],
};
