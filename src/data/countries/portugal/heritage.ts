import type { Culture } from '../../types';
// Photos: thumbnails of each English Wikipedia article's lead image, from Wikimedia Commons
import jeronimos from './heritage/jeronimos.jpg';
import sintra from './heritage/sintra.jpg';
import porto from './heritage/porto.jpg';
import batalha from './heritage/batalha.jpg';
import alcobaca from './heritage/alcobaca.jpg';
import coimbra from './heritage/coimbra.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const heritage: NonNullable<Culture['heritage']> = {
  total: 17,
  note: 'Order is approximate, from monument visitor counts.',
  source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/pt' },
  sites: [
    {
      name: 'Jerónimos & Belém Tower',
      place: 'Lisbon',
      inscribed: '1983',
      image: jeronimos,
      imageCredit: 'Holger Uwe Schmitt',
      imagePage: commons('1502_legte_König_Manuel_I._den_Grundstein_für_das_Hieronymus_Kloster_in_Lissabon._06.jpg'),
      detail: 'Manueline masterpieces begun in 1501 and paid for by the spice trade. The monastery holds the tomb of Vasco da Gama; the tower guarded the mouth of the Tagus.',
      wiki: 'https://en.wikipedia.org/wiki/Jer%C3%B3nimos_Monastery',
    },
    {
      name: 'Cultural Landscape of Sintra',
      place: 'Sintra',
      inscribed: '1995',
      image: sintra,
      imageCredit: 'Wikimedia Commons',
      imagePage: commons('Sintra_-_Palacio_da_Pena_(20332995770).jpg'),
      detail: 'Romantic palaces, the Moorish Castle and lush gardens scattered over forested hills, with the colourful Pena Palace at the top.',
      wiki: 'https://en.wikipedia.org/wiki/Pena_Palace',
    },
    {
      name: 'Historic Centre of Porto',
      place: 'Porto',
      inscribed: '1996',
      image: porto,
      imageCredit: 'Diego Delso, CC BY-SA 3.0',
      imagePage: commons('Puente_Don_Luis_I,_Oporto,_Portugal,_2012-05-09,_DD_13.JPG'),
      detail: 'Steep medieval streets running down to the Douro, the iron Luís I Bridge and the Serra do Pilar monastery across the river.',
      wiki: 'https://en.wikipedia.org/wiki/Porto',
    },
    {
      name: 'Monastery of Batalha',
      place: 'Batalha',
      inscribed: '1983',
      image: batalha,
      imageCredit: 'Joaquim Alves Gaspar',
      imagePage: commons('Batalha_September_2021-53.jpg'),
      detail: 'Built to give thanks for the victory at Aljubarrota in 1385. Gothic with Manueline additions, and the famous roofless Unfinished Chapels.',
      wiki: 'https://en.wikipedia.org/wiki/Batalha_Monastery',
    },
    {
      name: 'Monastery of Alcobaça',
      place: 'Alcobaça',
      inscribed: '1989',
      image: alcobaca,
      imageCredit: 'Joaquim Alves Gaspar',
      imagePage: commons('Alcobaça_October_2021-1.jpg'),
      detail: 'A 12th-century Cistercian abbey, one of the first Gothic buildings in Portugal. It holds the tombs of King Pedro I and Inês de Castro.',
      wiki: 'https://en.wikipedia.org/wiki/Alcoba%C3%A7a_Monastery',
    },
    {
      name: 'University of Coimbra',
      place: 'Coimbra',
      inscribed: '2013',
      image: coimbra,
      imageCredit: 'Wikimedia Commons',
      imagePage: commons('Courtyard_of_Paços_da_Universidade_89.jpg'),
      detail: 'Founded in 1290 and settled on the hilltop palace in 1537. Its baroque Joanina Library is among the finest in Europe.',
      wiki: 'https://en.wikipedia.org/wiki/University_of_Coimbra',
    },
  ],
};
