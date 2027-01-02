import type { Culture } from '../../types';
import photo0 from './heritage/morne-trois-pitons-national-park.jpg';
import photo1 from './heritage/boiling-lake.jpg';
import photo2 from './heritage/trafalgar-falls.jpg';
import photo3 from './heritage/emerald-pool.jpg';
import photo4 from './heritage/cabrits-national-park.jpg';
import photo5 from './heritage/middleham-falls.jpg';

export const heritage: NonNullable<Culture['heritage']> = {
  total: 1,
  source: {
    name: 'UNESCO · Dominica',
    url: 'https://whc.unesco.org/en/statesparties/dm',
  },
  sites: [
    {
      name: 'Morne Trois Pitons National Park',
      place: 'Saint George and Saint Patrick',
      inscribed: '1997',
      detail: 'The park protects rainforest and volcanic peaks.',
      image: photo0,
      imageCredit: 'Aneil Lutchman, CC BY-SA 2.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Dominica_Hiking_Path.JPG',
    },
    {
      name: 'Boiling Lake',
      place: 'Morne Trois Pitons National Park',
      inscribed: '1997',
      detail: 'Steam rises from a flooded volcanic vent high in the forest.',
      image: photo1,
      imageCredit: 'Bayukjdr, CC BY-SA 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Dominica_Boiling_Lake.jpg',
    },
    {
      name: 'Trafalgar Falls',
      place: 'Roseau Valley',
      inscribed: 'Not inscribed',
      detail: 'Two waterfalls descend a steep forested cliff.',
      image: photo2,
      imageCredit: 'Nelro ( talk ), Public domain',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Trafalgar_Falls_at_Morne_Trois_Pitons_National_Park.jpg',
    },
    {
      name: 'Emerald Pool',
      place: 'Morne Trois Pitons National Park',
      inscribed: '1997',
      detail: 'A waterfall feeds a deep green pool surrounded by rainforest.',
      image: photo3,
      imageCredit: 'Cheguemanu, CC BY-SA 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Emerald_Pool,_Dominica.jpg',
    },
    {
      name: 'Cabrits National Park',
      place: 'Portsmouth',
      inscribed: 'Not inscribed',
      detail: 'The park combines forested headlands and the historic Fort Shirley.',
      image: photo4,
      imageCredit: 'Dillngerforce, Public domain',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Tanetane-Dominica.jpg',
    },
    {
      name: 'Middleham Falls',
      place: 'Morne Trois Pitons',
      inscribed: 'Part of the 1997 listing',
      detail: 'A rainforest trail leads to a waterfall that drops into a rocky pool.',
      image: photo5,
      imageCredit: 'Nelro ( talk ), Public domain',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Middleham_Falls_at_Morne_Trois_Pitons_National_Park.jpg',
    },
  ],
};
