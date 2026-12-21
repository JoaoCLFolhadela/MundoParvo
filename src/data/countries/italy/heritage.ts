import type { Culture } from '../../types';
import colosseum from './heritage/colosseum.jpg';
import florence from './heritage/florence.jpg';
import venice from './heritage/venice.jpg';
import pisa from './heritage/pisa.jpg';
import pompeii from './heritage/pompeii.jpg';
import matera from './heritage/matera.jpg';
import cinqueTerre from './heritage/cinque-terre.jpg';
import dolomites from './heritage/dolomites.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const heritage: NonNullable<Culture['heritage']> = {
  total: 62,
  note: 'No yearly visitor counts were checked; sites are shown by a mix of fame and variety. Italy has the most World Heritage sites of any country.',
  source: { name: 'Italian Ministry of Foreign Affairs: 62 UNESCO sites (Jul 2026)', url: 'https://www.esteri.it/en/sala_stampa/archivionotizie/comunicati/2026/07/patrimonio-mondiale-unesco-con-liscrizione-dei-teatri-condominiali-litalia-consolida-il-primato-mondiale-con-62-siti-iscritti-tajani-italia-super-potenza-culturale/' },
  sites: [
    { name: 'Historic Centre of Rome', place: 'Rome', inscribed: '1980', image: colosseum, imageCredit: 'Diliff, CC BY-SA 2.5', imagePage: commons('Colosseum_in_Rome,_Italy_-_April_2007.jpg'), detail: 'The Colosseum, opened in AD 80, is the largest Roman amphitheatre, with seating for around 50,000. The listed centre also takes in the Forum, the Pantheon and the Vatican City walls.', wiki: 'https://en.wikipedia.org/wiki/Colosseum' },
    { name: 'Historic Centre of Florence', place: 'Florence', inscribed: '1982', image: florence, imageCredit: 'Petar Milo\u0161evi\u0107, CC BY-SA 4.0', imagePage: commons('Florence_Duomo_from_Michelangelo_hill.jpg'), detail: 'The cradle of the Renaissance, dominated by Brunelleschi\u2019s red-tiled dome on the cathedral of Santa Maria del Fiore (finished 1436) and home to the Uffizi, the Medici palaces and Michelangelo\u2019s David.', wiki: 'https://en.wikipedia.org/wiki/Florence_Cathedral' },
    { name: 'Venice and its Lagoon', place: 'Venice', inscribed: '1987', image: venice, imageCredit: 'Tiia Monto, CC BY-SA 3.0', imagePage: commons('Piazza_San_Marco,_Venice.jpg'), detail: 'A city of canals on over a hundred islands, a maritime republic for a thousand years. Piazza San Marco has the Byzantine basilica, the Doge\u2019s Palace and the campanile. Rising seas and mass tourism threaten it, and flood barriers (MOSE) now close the lagoon in high tides.', wiki: 'https://en.wikipedia.org/wiki/Venice' },
    { name: 'Piazza del Duomo', place: 'Pisa', inscribed: '1987', image: pisa, imageCredit: 'PROPOLI87, CC BY-SA 4.0', imagePage: commons('Pisa_Piazza_dei_Miracoli.jpg'), detail: 'The Square of Miracles holds the cathedral, the baptistery and the Leaning Tower, begun in 1173 and tilted by about four degrees because of soft ground. It was straightened slightly in 1990\u20132001.', wiki: 'https://en.wikipedia.org/wiki/Piazza_dei_Miracoli' },
    { name: 'Pompeii, Herculaneum and Torre Annunziata', place: 'Campania', inscribed: '1997', image: pompeii, imageCredit: 'Carsten Steger, CC BY-SA 4.0', imagePage: commons('Aerial_image_of_Pompeii_and_Mount_Vesuvius_(view_from_the_southeast).jpg'), detail: 'Roman towns buried by the eruption of Vesuvius in AD 79 and preserved under ash. Pompeii\u2019s streets, houses, shops and frescoes give a picture of everyday life, and excavations continue to turn up new finds.', wiki: 'https://en.wikipedia.org/wiki/Pompeii' },
    { name: 'The Sassi and Park of the Rupestrian Churches', place: 'Matera', inscribed: '1993', image: matera, imageCredit: 'Airin, CC BY-SA 1.0', imagePage: commons('Sassi_di_Matera.jpg'), detail: 'Cave dwellings and rock churches carved into a limestone ravine, inhabited for about 9,000 years. Once a national shame for poverty and malaria, the Sassi are now a showcase, and Matera was European Capital of Culture in 2019.', wiki: 'https://en.wikipedia.org/wiki/Sassi_di_Matera' },
    { name: 'Portovenere, Cinque Terre and the Islands', place: 'Liguria', inscribed: '1997', image: cinqueTerre, imageCredit: 'Aconcagua, CC BY-SA 3.0', imagePage: commons('Vernazza.jpg'), detail: 'Five fishing villages and their vertiginous terraced vineyards on the Ligurian cliffs, linked by footpaths and a railway, with Vernazza among the best known. Floods in 2011 wrecked Vernazza and Monterosso, and visitor numbers are now capped on the trails.', wiki: 'https://en.wikipedia.org/wiki/Cinque_Terre' },
    { name: 'The Dolomites', place: 'Veneto, Trentino and South Tyrol', inscribed: '2009', image: dolomites, imageCredit: 'Andremere, CC BY-SA 4.0', imagePage: commons('Tre_Cime_di_Lavaredo.jpg'), detail: 'Nine mountain groups of pale dolomite rock in the eastern Alps, including the Tre Cime di Lavaredo shown here. Their sheer walls and glowing sunset colours (enrosadira) make them one of the world\u2019s most striking mountain landscapes.', wiki: 'https://en.wikipedia.org/wiki/Dolomites' },
  ],
};
