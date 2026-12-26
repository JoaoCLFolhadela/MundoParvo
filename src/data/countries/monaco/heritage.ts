import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import palace from './heritage/palace.jpg';
import cathedral from './heritage/cathedral.jpg';
import casino from './heritage/casino.jpg';
import opera from './heritage/opera.jpg';
import museum from './heritage/museum.jpg';
import devota from './heritage/devota.jpg';
import jardin from './heritage/jardin.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replaceAll(' ', '_'))}`;

export const heritage: NonNullable<Culture['heritage']> = {
  total: 0,
  note: 'Monaco has no World Heritage site. The cards are its best-known landmarks.',
  source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/list/' },
  sites: [
    { name: 'Prince’s Palace', place: 'Monaco-Ville', inscribed: 'Not inscribed', image: palace, imageCredit: 'Santiago Puig Vilado, CC BY-SA 3.0, via Wikimedia Commons', imagePage: commons('National Day in Monaco - panoramio.jpg'), detail: 'The Grimaldi residence on the Rock, grown from a Genoese fortress begun in 1215. Shown here on National Day. State rooms open to visitors in the warmer months.', wiki: 'https://en.wikipedia.org/wiki/Prince%27s_Palace_of_Monaco' },
    { name: 'Monaco Cathedral', place: 'Monaco-Ville', inscribed: 'Not inscribed', image: cathedral, imageCredit: 'Berthold Werner, GFDL, via Wikimedia Commons', imagePage: commons('Monaco BW 2011-06-07 16-07-20.jpg'), detail: 'A Romanesque-Byzantine style church in white stone, begun in 1875. Princes are buried here, as are Rainier III and Grace.', wiki: 'https://en.wikipedia.org/wiki/Cathedral_of_Our_Lady_Immaculate' },
    { name: 'Casino de Monte-Carlo', place: 'Monte-Carlo', inscribed: 'Not inscribed', image: casino, imageCredit: 'Steve Hedin, CC BY-SA 4.0, via Wikimedia Commons', imagePage: commons('The Casino, Monte Carlo - panoramio cropped.jpg'), detail: 'The gaming house that made the principality rich, rebuilt and enlarged in Belle Époque style from the 1870s. Citizens may not play.', wiki: 'https://en.wikipedia.org/wiki/Monte_Carlo_Casino' },
    { name: 'Salle Garnier opera house', place: 'Monte-Carlo', inscribed: 'Not inscribed', image: opera, imageCredit: 'Diego Delso, CC BY-SA 4.0, via Wikimedia Commons', imagePage: commons('Casino de Montecarlo, Mónaco, 2016-06-23, DD 04.jpg'), detail: 'The sea front of the casino block holds the gilded theatre designed by Charles Garnier and opened in 1879.', wiki: 'https://en.wikipedia.org/wiki/Op%C3%A9ra_de_Monte-Carlo' },
    { name: 'Oceanographic Museum', place: 'Monaco-Ville', inscribed: 'Not inscribed', image: museum, imageCredit: 'Uhooep, CC BY-SA 4.0, via Wikimedia Commons', imagePage: commons('Musée Océanographique de Monaco cliff view.jpg'), detail: 'Opened in 1910 by Prince Albert I on a sheer sea cliff, with an aquarium and collections from his research voyages.', wiki: 'https://en.wikipedia.org/wiki/Oceanographic_Museum', visitors: { count: 650000, qualifier: 'over', year: '2025', confidence: 'estimate', source: { name: 'Monaco Tribune', url: 'https://www.monaco-tribune.com/2026/02/tout-savoir-sur-le-musee-oceanographique-de-monaco/' } } },
    { name: 'Chapel of Sainte-Dévote', place: 'La Condamine', inscribed: 'Not inscribed', image: devota, imageCredit: 'Alexander Migl, CC BY-SA 4.0, via Wikimedia Commons', imagePage: commons('Église de Saint-Dévote Monaco IMG 1202.jpg'), detail: 'The chapel of the patron saint, tucked into a ravine by the harbour. A boat is burned before it every 26 January.', wiki: 'https://en.wikipedia.org/wiki/Sainte-D%C3%A9vote_Chapel' },
    { name: 'Exotic Garden', place: 'Jardin Exotique', inscribed: 'Not inscribed', image: jardin, imageCredit: 'Tangopaso, public domain, via Wikimedia Commons', imagePage: commons('Jardin exotique de Monaco D190408 h.jpg'), detail: 'A cliff garden of cacti and succulents opened in 1933, above the Observatory Cave.', wiki: 'https://en.wikipedia.org/wiki/Jardin_Exotique_de_Monaco' },
  ],
};
