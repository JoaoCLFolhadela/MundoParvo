import type { Culture } from '../../types';
import photo0 from './heritage/pitons-saint-lucia.jpg';
import photo1 from './heritage/sulphur-springs-saint-lucia.jpg';
import photo2 from './heritage/diamond-falls-botanical-gardens.jpg';
import photo3 from './heritage/pigeon-island-national-park.jpg';
import photo4 from './heritage/marigot-bay.jpg';
import photo5 from './heritage/gros-piton.jpg';

export const heritage: NonNullable<Culture['heritage']> = {
  total: 1,
  source: {
    name: 'UNESCO · Saint Lucia',
    url: 'https://whc.unesco.org/en/statesparties/lc',
  },
  sites: [
    {
      name: 'Pitons (Saint Lucia)',
      place: 'Soufrière',
      inscribed: '2004',
      detail: 'The twin volcanic spires rise steeply above the Caribbean Sea.',
      image: photo0,
      imageCredit: 'Caribbeandy, CC BY-SA 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Pitons-aerial.jpg',
    },
    {
      name: 'Sulphur Springs, Saint Lucia',
      place: 'Soufrière',
      inscribed: '2004',
      detail: 'Steaming pools and mineral deposits mark an active geothermal area.',
      image: photo1,
      imageCredit: 'Mjr74, Public domain',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Sulphur_Springs_2003.jpg',
    },
    {
      name: 'Diamond Falls Botanical Gardens',
      place: 'Soufrière',
      inscribed: 'Not inscribed',
      detail: 'Mineral-rich water stains the rock at the garden waterfall.',
      image: photo2,
      imageCredit: 'XeresNelro, CC BY-SA 4.0',
      imagePage:
        'https://commons.wikimedia.org/wiki/File:Diamond_Falls,_Diamond_Botanical_Gardens,_Soufriere,_Saint_Lucia.jpg',
    },
    {
      name: 'Pigeon Island National Park',
      place: 'Gros Islet',
      inscribed: 'Not inscribed',
      detail: 'Historic fortifications overlook the northern coast from twin peaks.',
      image: photo3,
      imageCredit: 'Lii, Public domain',
      imagePage: 'https://commons.wikimedia.org/wiki/File:At_the_top_of_Pigeon_Island.jpg',
    },
    {
      name: 'Marigot Bay',
      place: 'Anse La Raye',
      inscribed: 'Not inscribed',
      detail: 'A narrow entrance opens into a sheltered palm-lined bay.',
      image: photo4,
      imageCredit: 'Charles J. Sharp, CC BY 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Marigot_Bay,_St._Lucia.jpg',
    },
    {
      name: 'Gros Piton',
      place: 'Soufrière',
      inscribed: '2004',
      detail: 'The taller of the two Pitons rises above the southwestern coast.',
      image: photo5,
      imageCredit: 'Jayen466, Public domain',
      imagePage: 'https://commons.wikimedia.org/wiki/File:GrosPiton.JPG',
    },
  ],
};
