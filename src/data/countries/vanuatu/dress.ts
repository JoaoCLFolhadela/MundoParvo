import type { Dress } from '../../types';
import photo0 from './dress/namba.jpg';
import photo1 from '../micronesia/dress/fibre-dance-skirt.jpg';
import photo2 from './dress/custom-dance-attire.jpg';

export const dress: Dress[] = [
  {
    name: 'Namba',
    region: 'Vanuatu',
    detail: 'A traditional penis sheath is made from plant materials in parts of Vanuatu.',
    image: photo0,
    imageCredit: 'Department of Foreign Affairs and Trade, CC BY 2.0',
    imagePage:
      'https://commons.wikimedia.org/wiki/File:A_small_nambas_dance_as_part_of_a_kastom_village_tour_on_Malekula_Island,_Vanuatu._(10663571513).jpg',
  },
  {
    name: 'Grass skirt',
    region: 'Vanuatu',
    detail: 'Women wear plant-fibre skirts for some ceremonial dances. The photo shows a dance in Micronesia.',
    image: photo1,
    imageCredit: 'Dana Lee Ling, CC BY 2.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Founding_day_2005_-_FSM_Grass_Skirts_Dance.jpg',
  },
  {
    name: 'Custom dance attire',
    region: 'Vanuatu',
    detail: 'Leaf and fibre decorations form part of ceremonial dress.',
    image: photo2,
    imageCredit: 'David Stanley from Nanaimo, Canada, CC BY 2.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Rom_Dance_(44011916010).jpg',
  },
];
