import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import madriu from './heritage/madriu.jpg';
import casaDeLaVall from './heritage/casa-de-la-vall.jpg';
import caselles from './heritage/caselles.jpg';
import santEsteve from './heritage/sant-esteve.jpg';
import engolasters from './heritage/engolasters.jpg';
import margineda from './heritage/margineda.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const heritage: NonNullable<Culture['heritage']> = {
  total: 1,
  note: 'Andorra has one World Heritage site, the Madriu-Perafita-Claror Valley. The other cards are well-known landmarks that are not inscribed.',
  source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/ad' },
  sites: [
    {
      name: 'Madriu-Perafita-Claror Valley',
      place: 'South-east Andorra',
      inscribed: '2004',
      image: madriu,
      imageCredit: 'Aliento Más Allá, CC BY 2.0, via Wikimedia Commons',
      imagePage: commons('Refuge_perafita_andorra.jpg'),
      detail: 'A glacial valley with no road, where pastures, stone huts, terraces and old iron forges show centuries of mountain life. It covers about a tenth of the country. The photo shows the Perafita refuge.',
      wiki: 'https://en.wikipedia.org/wiki/Madriu-Perafita-Claror_Valley',
    },
    {
      name: 'Casa de la Vall',
      place: 'Andorra la Vella',
      inscribed: 'Not inscribed',
      image: casaDeLaVall,
      imageCredit: 'Jaume Meneses, CC BY-SA 2.0, via Wikimedia Commons',
      imagePage: commons('Casa_de_la_Vall_-_1.jpg'),
      detail: 'A fortified stone manor built in 1580, bought by the General Council in the early 1700s and for centuries the home of parliament.',
      wiki: 'https://en.wikipedia.org/wiki/Casa_de_la_Vall',
      visitors: { count: 23000, qualifier: 'about', year: '2024', confidence: 'official', source: { name: 'Government of Andorra, via Altaveu', url: 'https://www.altaveu.com/actualitat/cultura/museus-monuments-tanquen-2025-xifra-record-visitants-freguen-215000_73175_102.html' } },
    },
    {
      name: 'Sant Joan de Caselles',
      place: 'Canillo',
      inscribed: 'Not inscribed',
      image: caselles,
      imageCredit: 'MARIA ROSA FERRE, CC BY-SA 2.0, via Wikimedia Commons',
      imagePage: commons('Església_de_Sant_Joan_de_Caselles_-_7.jpg'),
      detail: 'A Romanesque church of the 11th and 12th centuries with a tall bell tower in the Lombard style.',
    },
    {
      name: 'Church of Sant Esteve',
      place: 'Andorra la Vella',
      inscribed: 'Not inscribed',
      image: santEsteve,
      imageCredit: 'MARIA ROSA FERRE, CC BY-SA 2.0, via Wikimedia Commons',
      imagePage: commons('Església_de_Sant_Esteve_(Andorra_la_Vella)_-_2.jpg'),
      detail: 'The capital’s parish church, dedicated to Saint Stephen, its patron. It keeps a Romanesque apse beside later rebuilding.',
    },
    {
      name: 'Sant Miquel d’Engolasters',
      place: 'Escaldes-Engordany',
      inscribed: 'Not inscribed',
      image: engolasters,
      imageCredit: 'Enfo, CC BY-SA 3.0, via Wikimedia Commons',
      imagePage: commons('065_Absis_de_Sant_Miquel_d%27Engolasters.jpg'),
      detail: 'A small Romanesque church above the capital. Its painted apse, Christ in majesty, is now in the national art museum in Barcelona and is shown here.',
    },
    {
      name: 'Margineda Bridge',
      place: 'Santa Coloma',
      inscribed: 'Not inscribed',
      image: margineda,
      imageCredit: 'Jaume Meneses, CC BY-SA 2.0, via Wikimedia Commons',
      imagePage: commons('Pont_de_la_Margineda_(Santa_Coloma)_-_1.jpg'),
      detail: 'A single high stone arch over the Gran Valira, medieval and the best known of the old bridges on the route to Spain.',
    },
  ],
};
