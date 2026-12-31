import type { Culture } from '../../types';
import photo0 from './heritage/sangha-trinational.jpg';
import photo1 from './heritage/forest-massif-of-odzala-kokoua.jpg';
import photo2 from './heritage/basilique-sainte-anne-du-congo.jpg';
import photo3 from './heritage/lefini-reserve.jpg';
import photo4 from './heritage/pointe-noire.jpg';
import photo5 from './heritage/brazzaville.jpg';

export const heritage: NonNullable<Culture['heritage']> = {
  total: 2,
  source: {
    name: 'UNESCO · Republic of the Congo',
    url: 'https://whc.unesco.org/en/statesparties/cg',
  },
  sites: [
    {
      name: 'Sangha Trinational',
      place: 'Northern Congo and neighbours',
      inscribed: '2012',
      detail: 'Connected forests span three countries and shelter forest elephants and gorillas.',
      image: photo0,
      imageCredit: 'Matt Muir, CC BY 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Loxodonta_cyclotis_29048923.jpg',
    },
    {
      name: 'Forest Massif of Odzala-Kokoua',
      place: 'Northwestern Congo',
      inscribed: '2023',
      detail: 'A vast forest landscape supports gorillas and forest elephants.',
      image: photo1,
      imageCredit: '(c) John P Friel, some rights reserved (CC BY), CC BY 4.0',
      imagePage:
        'https://commons.wikimedia.org/wiki/File:Loxodonta_cyclotis,_Odzala-Kokoua_National_Park,_Republic_of_the_Congo_53146541.jpg',
    },
    {
      name: 'Basilique Sainte-Anne-du-Congo',
      place: 'Brazzaville',
      inscribed: 'Not inscribed',
      detail: 'The church is known for its striking green roof.',
      image: photo2,
      imageCredit: 'Kani Beat, CC BY-SA 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Basilique_Sainte-anne.jpg',
    },
    {
      name: 'Lefini Reserve',
      place: 'Plateaux region',
      inscribed: 'Not inscribed',
      detail: 'The reserve protects savanna and gallery forest along the Lefini River.',
      image: photo3,
      imageCredit: 'Forest Service, USDA, Public domain',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Lefini_River_(25583791878).jpg',
    },
    {
      name: 'Pointe-Noire',
      place: 'Atlantic coast',
      inscribed: 'Not inscribed',
      detail: 'The Congo-Ocean Railway links the deepwater port to Brazzaville.',
      image: photo4,
      imageCredit: 'ArnoBOUJIKA, CC BY 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Wikim%C3%A9dia_R%C3%A9publique_du_Congo_-_Pointe_Noire._07.jpg',
    },
    {
      name: 'Brazzaville',
      place: 'Congo River',
      inscribed: 'Not inscribed',
      detail: 'The capital faces Kinshasa across the river.',
      image: photo5,
      imageCredit: 'Africany, CC0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Les_lieux_de_Brazzaville_03.jpg',
    },
  ],
};
