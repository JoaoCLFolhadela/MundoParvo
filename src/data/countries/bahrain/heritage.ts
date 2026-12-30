import type { Culture } from '../../types';
import photo0 from './heritage/qalat-al-bahrain.jpg';
import photo1 from './heritage/pearling-path.jpg';
import photo2 from './heritage/dilmun-burial-mounds.jpg';
import photo3 from './heritage/al-fateh-grand-mosque.jpg';
import photo4 from './heritage/tree-of-life.jpg';
import photo5 from './heritage/arad-fort.jpg';

export const heritage: NonNullable<Culture['heritage']> = {
  total: 3,
  source: {
    name: 'UNESCO · Bahrain',
    url: 'https://whc.unesco.org/en/statesparties/bh',
  },
  sites: [
    {
      name: 'Qal’at al-Bahrain',
      place: 'Northern coast',
      inscribed: '2005',
      detail: 'A Portuguese fort crowns layers of settlement dating back to ancient Dilmun.',
      image: photo0,
      imageCredit: 'Martin Falbisoner, CC BY-SA 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Bahrain_Fort_March_2015.JPG',
    },
    {
      name: 'Pearling Path',
      place: 'Muharraq',
      inscribed: '2012',
      detail: 'Merchants’ houses and shore facilities trace the route from oyster beds to market.',
      image: photo1,
      imageCredit: 'Zairon, CC BY-SA 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Muharraq_Bayt_Siyadi_1.jpg',
    },
    {
      name: 'Dilmun Burial Mounds',
      place: 'Western Bahrain',
      inscribed: '2019',
      detail: 'Thousands of low mounds preserve Bronze Age burial chambers.',
      image: photo2,
      imageCredit: 'Storrs-Fox, Edwin Aubrey, Public domain',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Burial_Mounds_in_Bahrain_1918.jpg',
    },
    {
      name: 'Al Fateh Grand Mosque',
      place: 'Manama',
      inscribed: 'Not inscribed',
      detail: 'A large fibreglass dome covers the prayer hall.',
      image: photo3,
      imageCredit: 'XIDME, CC BY 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:AlFatehMosque.jpg',
    },
    {
      name: 'Tree of Life',
      place: 'Sakhir',
      inscribed: 'Not inscribed',
      detail: 'A solitary mesquite spreads its branches across dry open ground.',
      image: photo4,
      imageCredit: 'കാക്കര, CC BY-SA 3.0',
      imagePage:
        'https://commons.wikimedia.org/wiki/File:Tree_of_Life,_Bahrain_-_%E0%B4%9C%E0%B5%80%E0%B4%B5%E0%B4%A8%E0%B5%8D%E0%B4%B1%E0%B5%86_%E0%B4%AE%E0%B4%B0%E0%B4%82,_%E0%B4%AC%E0%B4%B9%E0%B5%8D%E0%B4%B1%E0%B5%88%E0%B5%BB_01.JPG',
    },
    {
      name: 'Arad Fort',
      place: 'Muharraq',
      inscribed: 'Not inscribed',
      detail: 'Round corner towers protect a square courtyard near the coast.',
      image: photo5,
      imageCredit: 'WikiLover3000, CC BY-SA 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Arad_Fort_at_Noon.jpg',
    },
  ],
};
