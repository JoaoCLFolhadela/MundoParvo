import type { Culture } from '../../types';
import photo0 from './heritage/ancient-jericho.jpg';
import photo1 from './heritage/church-of-the-nativity.jpg';
import photo2 from './heritage/old-city-of-hebron.jpg';
import photo3 from './heritage/battir.jpg';
import photo4 from './heritage/tell-umm-amer.jpg';
import photo5 from './heritage/sebastia-nablus.jpg';

export const heritage: NonNullable<Culture['heritage']> = {
  total: 6,
  source: {
    name: 'UNESCO · Palestine',
    url: 'https://whc.unesco.org/en/statesparties/ps',
  },
  sites: [
    {
      name: 'Ancient Jericho',
      place: 'Jericho',
      inscribed: '2023',
      detail: 'The mound preserves early settlement remains including a prehistoric stone tower.',
      image: photo0,
      imageCredit: 'Fullo88 at Italian Wikipedia, Public domain',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Tell_es-sultan.jpg',
    },
    {
      name: 'Church of the Nativity',
      place: 'Bethlehem',
      inscribed: '2012',
      detail: 'The basilica stands above the traditional birthplace of Jesus.',
      image: photo1,
      imageCredit: 'Neil Ward, CC BY 2.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Church_of_the_Nativity_(7703592746).jpg',
    },
    {
      name: 'Old City of Hebron',
      place: 'Hebron',
      inscribed: '2017',
      detail: 'Stone lanes lead towards the Ibrahimi Mosque and historic markets.',
      image: photo2,
      imageCredit: 'Lelyan Abu Snenah, CC BY-SA 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Old_city_of_Hebron.jpg',
    },
    {
      name: 'Battir',
      place: 'Bethlehem',
      inscribed: '2014',
      detail: 'Stone terraces and irrigation channels shape the agricultural landscape.',
      image: photo3,
      imageCredit: 'Hagai Agmon-Snir حچاي اچمون-سنير חגי אגמון-שניר, CC BY-SA 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:BattirVillageJan212023.jpg',
    },
    {
      name: 'Tell Umm Amer',
      place: 'Gaza',
      inscribed: '2024',
      detail: 'The archaeological site preserves the remains of an early Christian monastery.',
      image: photo4,
      imageCredit: 'RIZEK ABDELJAWAD, CC BY-SA 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:GAZA003.jpg',
    },
    {
      name: 'Sebastia, Nablus',
      place: 'Nablus',
      inscribed: '2026',
      detail: 'The hill town preserves Roman columns and earlier settlement remains.',
      image: photo5,
      imageCredit: 'יעקב, CC BY-SA 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Sabastia7856_d55.JPG',
    },
  ],
};
