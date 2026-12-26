import type { Culture } from '../../types';
import oldOrhei from './heritage/old-orhei.jpg';
import soroca from './heritage/soroca.jpg';
import cricova from './heritage/cricova.jpg';
import milestii from './heritage/milestii-mici.jpg';
import saharna from './heritage/saharna.jpg';
import arch from './heritage/triumphal-arch.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const heritage: NonNullable<Culture['heritage']> = {
  total: 1,
  note: 'Moldova has one World Heritage site, the Struve Geodetic Arc (2005), a chain of survey points shared with nine other countries, of which Moldova holds a single marker near Rudi. The cards below are the country’s best-known landmarks: Old Orhei is on its tentative list.',
  source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/md' },
  sites: [
    {
      name: 'Old Orhei (Orheiul Vechi)',
      place: 'Butuceni, Orhei district',
      inscribed: 'Tentative list',
      image: oldOrhei,
      imageCredit: 'Alex Prodan md, CC BY-SA 4.0, via Wikimedia Commons',
      imagePage: commons('Stanca_deasupra_Rautului_Butuceni.jpg'),
      detail: 'A bend of the Răut river under limestone cliffs, with a cave monastery dug into the rock in the 13th century, the remains of a Golden Horde town and a village museum. It is the country’s main tourist draw.',
      wiki: 'https://en.wikipedia.org/wiki/Old_Orhei',
      visitors: { count: 100000, qualifier: 'over', year: '2025', confidence: 'official', source: { name: 'Orheiul Vechi reserve, via ziar.md', url: 'https://ziar.md/rezervatia-orheiul-vechi-vizitata-de-peste-100-000-de-turisti-in-primele-noua-luni-ale-anului-2025/' } },
    },
    {
      name: 'Soroca Fortress',
      place: 'Soroca, on the Dniester',
      inscribed: 'Not listed',
      image: soroca,
      imageCredit: 'Photobank MD from Chisinau, Moldova, CC0, via Wikimedia Commons',
      imagePage: commons('Сорокская_крепость_Cetatea_Soroca_Soroca_Fortress_(42928890910).jpg'),
      detail: 'A circular stone fortress with five round bastions built by Moldavia’s prince Petru Rareș in 1543-1546 on the Dniester to guard a crossing, later used by Poland, the Ottomans and Russia.',
      wiki: 'https://en.wikipedia.org/wiki/Soroca_Fortress',
    },
    {
      name: 'Cricova wine cellars',
      place: 'Cricova, near Chișinău',
      inscribed: 'Not listed',
      image: cricova,
      imageCredit: 'Visem, CC BY 4.0, via Wikimedia Commons',
      imagePage: commons('Cricova_winery_(Oct_2025)_1.jpg'),
      detail: 'A city of tunnels in former limestone mines under the village, with more than 100 km of galleries for storing wine and making sparkling wine by the traditional method. Visitors tour it by electric car.',
      wiki: 'https://en.wikipedia.org/wiki/Cricova',
    },
    {
      name: 'Mileștii Mici',
      place: 'Mileștii Mici, near Chișinău',
      inscribed: 'Not listed',
      image: milestii,
      imageCredit: 'Diego Delso, CC BY-SA 4.0, via Wikimedia Commons',
      imagePage: commons('Bodegas_de_Mileștii_Mici,_Moldavia,_2023-11-02,_DD_75-77_HDR.jpg'),
      detail: 'An underground wine store in a former gypsum and limestone mine whose galleries run more than 200 km, recorded by Guinness World Records as the world’s largest wine collection, with about two million bottles.',
      wiki: 'https://en.wikipedia.org/wiki/Mile%C8%99tii_Mici',
    },
    {
      name: 'Saharna Monastery',
      place: 'Saharna, Rezina district',
      inscribed: 'Not listed',
      image: saharna,
      imageCredit: 'Diego Delso, CC BY-SA 4.0, via Wikimedia Commons',
      imagePage: commons('Monasterio_de_Saharna,_Saharna,_Moldavia,_2023-11-01,_DD_62.jpg'),
      detail: 'An Orthodox monastery in a wooded valley above the Dniester, founded in the 18th century, with a cave chapel, waterfalls and a spring; a major pilgrimage site, especially in summer.',
      wiki: 'https://en.wikipedia.org/wiki/Saharna_Monastery',
    },
    {
      name: 'Triumphal Arch',
      place: 'Chișinău',
      inscribed: 'Not listed',
      image: arch,
      imageCredit: 'Pelin Oleg, CC BY-SA 4.0, via Wikimedia Commons',
      imagePage: commons('Arcul_de_Triumf_din_Chișinău_04_-_February_-_2020_16.23.29_43.jpg'),
      detail: 'A 13-metre red-brick gateway built in 1841 to mark Russia’s victory over the Ottomans, standing at the entrance to the Great National Assembly Square, opposite the Nativity Cathedral and the government buildings.',
      wiki: 'https://en.wikipedia.org/wiki/Triumphal_Arch,_Chi%C8%99in%C4%83u',
    },
  ],
};
