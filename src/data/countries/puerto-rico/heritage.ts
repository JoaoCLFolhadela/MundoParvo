import type { Culture } from '../../types';
import photo0 from './heritage/san-juan-national-historic-site.jpg';
import photo1 from './heritage/castillo-san-felipe-del-morro.jpg';
import photo2 from './heritage/old-san-juan.jpg';
import photo3 from './heritage/el-yunque-national-forest.jpg';
import photo4 from './heritage/camuy-river-cave-park.jpg';
import photo5 from './heritage/mosquito-bay.jpg';

export const heritage: NonNullable<Culture['heritage']> = {
  total: 1,
  source: {
    name: 'UNESCO · Puerto Rico',
    url: 'https://whc.unesco.org/en/list/266',
  },
  sites: [
    {
      name: 'San Juan National Historic Site',
      place: 'San Juan',
      inscribed: '1983',
      detail: 'Fortifications protect the historic harbour entrance.',
      image: photo0,
      imageCredit: 'http://en.wikipedia.org/wiki/User:Jmoliver, CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:San_Felipe_del_Morro_view_across_bay.jpg',
    },
    {
      name: 'Castillo San Felipe del Morro',
      place: 'San Juan',
      inscribed: '1983',
      detail: 'The massive coastal fortress overlooks the Atlantic.',
      image: photo1,
      imageCredit: 'Chad Sparkes from Kissimmee,Florida, United States, CC BY 2.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Castillo_San_Felipe_Del_Morro_(16869927311).jpg',
    },
    {
      name: 'Old San Juan',
      place: 'San Juan',
      inscribed: '1983',
      detail: 'Colourful colonial buildings line narrow cobbled streets.',
      image: photo2,
      imageCredit: 'Nils Huenerfuerst, CC BY 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Castillo_San_Felipe_del_Morro_aerial,_May_2024_-_01.jpg',
    },
    {
      name: 'El Yunque National Forest',
      place: 'Luquillo Mountains',
      inscribed: 'Not inscribed',
      detail: 'Rainforest trails pass waterfalls and mountain streams.',
      image: photo3,
      imageCredit: 'Harvey Barrison, CC BY-SA 2.0',
      imagePage:
        'https://commons.wikimedia.org/wiki/File:Top_of_El_Yunque,_from_the_Yokah%C3%BA_Tower,_an_observation_tower_built_in_1963_(cropped).jpg',
    },
    {
      name: 'Camuy River Cave Park',
      place: 'Camuy',
      inscribed: 'Not inscribed',
      detail: 'A network of limestone caves opens into deep sinkholes.',
      image: photo4,
      imageCredit: 'Per Aspera, CC0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Cueva_Clara,_Puerto_Rico,_Entrance.jpg',
    },
    {
      name: 'Mosquito Bay',
      place: 'Vieques',
      inscribed: 'Not inscribed',
      detail: 'Microscopic organisms make the sheltered bay glow when disturbed.',
      image: photo5,
      imageCredit: 'Edgar Torres, CC BY 3.0',
      imagePage:
        'https://commons.wikimedia.org/wiki/File:Mosquito_bay,_Bioluminescent_bay,_Vieques_-_panoramio_(1).jpg',
    },
  ],
};
