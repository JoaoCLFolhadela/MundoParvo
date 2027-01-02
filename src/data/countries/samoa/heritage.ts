import type { Culture } from '../../types';
import photo0 from './heritage/apia.jpg';
import photo1 from './heritage/to-sua-ocean-trench.jpg';
import photo2 from './heritage/papaseea-sliding-rocks.jpg';
import photo3 from './heritage/o-le-pupu-pue-national-park.jpg';
import photo4 from './heritage/falealupo-peninsula.jpg';
import photo5 from './heritage/afu-aau-waterfall.jpg';

export const heritage: NonNullable<Culture['heritage']> = {
  total: 0,
  source: {
    name: 'UNESCO · Samoa',
    url: 'https://whc.unesco.org/en/statesparties/ws',
  },
  sites: [
    {
      name: 'Apia',
      place: 'Upolu',
      inscribed: 'Not inscribed',
      detail: 'The harbour capital has waterfront landmarks and a historic market.',
      image: photo0,
      imageCredit: 'NASA Astronauts, Public domain',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Apia,_Samoa.JPG',
    },
    {
      name: 'To Sua Ocean Trench',
      place: 'Upolu',
      inscribed: 'Not inscribed',
      detail: 'A ladder descends into a deep blue swimming hole near the coast.',
      image: photo1,
      imageCredit: 'Neil, CC BY 2.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:To_Sua_Ocean_Trench_-_Lotofaga_village_-_Samoa.jpg',
    },
    {
      name: 'Papaseea Sliding Rocks',
      place: 'Upolu',
      inscribed: 'Not inscribed',
      detail: 'Water flows over smooth rock slides into forest pools.',
      image: photo2,
      imageCredit: 'Neil, CC BY 2.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Papase%27ea_Sliding_Rocks_-_Samoa.jpg',
    },
    {
      name: 'O Le Pupu-Pue National Park',
      place: 'Upolu',
      inscribed: 'Not inscribed',
      detail: 'Rainforest and lava fields meet the southern coast.',
      image: photo3,
      imageCredit: 'BIOPAMA, Public domain',
      imagePage:
        'https://commons.wikimedia.org/wiki/File:Aerial_view_of_the_O_Le_Pupu_Pue_National_Park,_Samoa,_IUCN_BIOPAMA_Photos.jpg',
    },
    {
      name: 'Falealupo Peninsula',
      place: 'Savaiʻi',
      inscribed: 'Not inscribed',
      detail: 'Forest and beaches cover the western end of Savaiʻi.',
      image: photo4,
      imageCredit: 'Teinesavaii, CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Falealupo_sunset,_Samoa.jpg',
    },
    {
      name: 'Afu Aau Waterfall',
      place: 'Savaiʻi',
      inscribed: 'Not inscribed',
      detail: 'A broad cascade falls into a clear pool surrounded by forest.',
      image: photo5,
      imageCredit: 'Виктор Пинчук, CC BY-SA 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Afu_Aau.jpg',
    },
  ],
};
