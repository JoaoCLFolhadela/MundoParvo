import type { Culture } from '../../types';
import photo0 from './heritage/national-museum-of-gitega.jpg';
import photo1 from './heritage/kibira-national-park.jpg';
import photo2 from './heritage/lake-tanganyika.jpg';
import photo3 from './heritage/rusizi-national-park.jpg';
import photo4 from './heritage/bujumbura.jpg';
import photo5 from './heritage/karera-waterfalls.jpg';

export const heritage: NonNullable<Culture['heritage']> = {
  total: 0,
  source: {
    name: 'UNESCO · Burundi',
    url: 'https://whc.unesco.org/en/statesparties/bi',
  },
  sites: [
    {
      name: 'National Museum of Gitega',
      place: 'Gitega',
      inscribed: 'Not inscribed',
      detail: 'Royal drums and everyday objects document court ceremonies, craft and domestic life.',
      image: photo0,
      imageCredit: 'Diego Tirira from Quito, Ecuador, CC BY-SA 2.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:BU_Gitega_(1).jpg',
    },
    {
      name: 'Kibira National Park',
      place: 'Northwestern Burundi',
      inscribed: 'Not inscribed',
      detail: 'Montane rainforest protects primates and headwaters.',
      image: photo1,
      imageCredit: 'NZISABIRA Léopold, CC BY-SA 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:L%27environnement_de_Kibira_%C3%A0_teza.jpg',
    },
    {
      name: 'Lake Tanganyika',
      place: 'Western Burundi',
      inscribed: 'Not inscribed',
      detail: 'The deep lake supports fishing and lakeside settlements.',
      image: photo2,
      imageCredit: 'FRANCESCA ANSALONI, CC BY 2.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Burundi_-_Lake_Tanganyika_fisheries.jpg',
    },
    {
      name: 'Rusizi National Park',
      place: 'Near Bujumbura',
      inscribed: 'Not inscribed',
      detail: 'Wetlands at the river mouth shelter waterbirds and hippos.',
      image: photo3,
      imageCredit: 'd_proffer, CC BY 2.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Rusizi_NP_hippopotamus.jpg',
    },
    {
      name: 'Bujumbura',
      place: 'Lake Tanganyika shore',
      inscribed: 'Not inscribed',
      detail: 'The largest city faces the lake and remains a major commercial centre.',
      image: photo4,
      imageCredit: 'SteveRwanda, CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:BujumburaFromCathedral.jpg',
    },
    {
      name: 'Karera waterfalls',
      place: 'Rutana Province',
      inscribed: 'Not inscribed',
      detail: 'Waterfalls descend over exposed rock in a protected landscape.',
      image: photo5,
      imageCredit: 'Zamennest, CC BY-SA 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:La_chute_de_karera_nyakayi_1_%C3%A0_Rutana.jpg',
    },
  ],
};
