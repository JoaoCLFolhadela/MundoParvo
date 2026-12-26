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
  note: 'Ordered by yearly visitors, from the latest published counts.',
  source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/pt' },
  sites: [
    {
      name: 'Cultural Landscape of Sintra',
      place: 'Sintra',
      inscribed: '1995',
      image: sintra,
      imageCredit: 'Singa Hitam, CC BY 2.0',
      imagePage: commons('Sintra_-_Palacio_da_Pena_(20332995770).jpg'),
      detail: 'Romantic palaces, the Moorish Castle and lush gardens scattered over forested hills, with the colourful Pena Palace at the top.',
      wiki: 'https://en.wikipedia.org/wiki/Pena_Palace',
      visitors: { count: 3399869, year: '2024', confidence: 'official', source: { name: 'Parques de Sintra, annual report 2024', url: 'https://www.parquesdesintra.pt/media/gx3jup2o/rc24_merged_signed_signed_signed.pdf' }, note: 'All Parques de Sintra palaces and parks combined.' },
    },
    {
      name: 'Jerónimos & Belém Tower',
      place: 'Lisbon',
      inscribed: '1983',
      image: jeronimos,
      imageCredit: 'Holger Uwe Schmitt, CC BY-SA 4.0',
      imagePage: commons('1502_legte_König_Manuel_I._den_Grundstein_für_das_Hieronymus_Kloster_in_Lissabon._06.jpg'),
      detail: 'Manueline masterpieces begun in 1501 and paid for by the spice trade. The monastery holds the tomb of Vasco da Gama; the tower guarded the mouth of the Tagus.',
      wiki: 'https://en.wikipedia.org/wiki/Jer%C3%B3nimos_Monastery',
      visitors: { count: 1333393, year: '2024', confidence: 'computed', source: { name: 'Museus e Monumentos de Portugal, via RTP', url: 'https://www.rtp.pt/noticias/cultura/visitantes-de-museus-e-monumentos-nacionais-mantiveram-se-acima-dos-cinco-milhoes-em-2024_n1681374' }, note: 'Jerónimos 946,014 + Belém Tower 387,379. 2024 is the last full year: the tower closed for works from April 2025 to May 2026.' },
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
      visitors: { count: 1200000, year: '2022', confidence: 'official', covers: 'Clérigos Tower', source: { name: 'Porto City Council', url: 'https://porto.pt/en/news/clerigos-tower-received-12-million-visitors-in-2022' }, note: 'The historic centre is open streets with no count. The Clérigos Tower, its busiest paid sight, is the best measure published.' },
    },
    {
      name: 'University of Coimbra',
      place: 'Coimbra',
      inscribed: '2013',
      image: coimbra,
      imageCredit: 'Kent Wang, CC BY 4.0',
      imagePage: commons('Courtyard_of_Paços_da_Universidade_89.jpg'),
      detail: 'Founded in 1290 and settled on the hilltop palace in 1537. Its baroque Joanina Library is among the finest in Europe.',
      wiki: 'https://en.wikipedia.org/wiki/University_of_Coimbra',
      visitors: { count: 379578, year: '2025', confidence: 'official', source: { name: 'University of Coimbra, via As Beiras', url: 'https://www.asbeiras.pt/uc-bate-recorde-de-visitantes-dos-ultimos-quatro-anos/' } },
    },
    {
      name: 'Monastery of Batalha',
      place: 'Batalha',
      inscribed: '1983',
      image: batalha,
      imageCredit: 'Joaquim Alves Gaspar, CC BY-SA 4.0',
      imagePage: commons('Batalha_September_2021-53.jpg'),
      detail: 'Built to give thanks for the victory at Aljubarrota in 1385. Gothic with Manueline additions, and the famous roofless Unfinished Chapels.',
      wiki: 'https://en.wikipedia.org/wiki/Batalha_Monastery',
      visitors: { count: 357116, year: '2025', confidence: 'official', source: { name: 'Museus e Monumentos de Portugal, via Renascença', url: 'https://rr.pt/noticia/vida/2026/04/30/visitantes-de-museus-e-monumentos-nacionais-com-quebra-de-438-em-2025/468975/' } },
    },
    {
      name: 'Monastery of Alcobaça',
      place: 'Alcobaça',
      inscribed: '1989',
      image: alcobaca,
      imageCredit: 'Joaquim Alves Gaspar, CC BY-SA 4.0',
      imagePage: commons('Alcobaça_October_2021-1.jpg'),
      detail: 'A 12th-century Cistercian abbey, one of the first Gothic buildings in Portugal. It holds the tombs of King Pedro I and Inês de Castro.',
      wiki: 'https://en.wikipedia.org/wiki/Alcoba%C3%A7a_Monastery',
      visitors: { count: 195611, year: '2025', confidence: 'official', source: { name: 'Museus e Monumentos de Portugal, via Renascença', url: 'https://rr.pt/noticia/vida/2026/04/30/visitantes-de-museus-e-monumentos-nacionais-com-quebra-de-438-em-2025/468975/' } },
    },
  ],
};
