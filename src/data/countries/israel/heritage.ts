import type { Culture } from '../../types';
import photo0 from './heritage/masada.jpg';
import photo1 from './heritage/old-city-of-acre.jpg';
import photo2 from './heritage/bahai-world-centre.jpg';
import photo3 from './heritage/tel-megiddo.jpg';
import photo4 from './heritage/white-city-tel-aviv.jpg';
import photo5 from './heritage/makhtesh-ramon.jpg';

export const heritage: NonNullable<Culture['heritage']> = {
  total: 9,
  source: {
    name: 'UNESCO · Israel',
    url: 'https://whc.unesco.org/en/statesparties/il',
  },
  sites: [
    {
      name: 'Masada',
      place: 'Southern District',
      inscribed: '2001',
      detail: "The isolated plateau preserves the remains of Herod's fortress.",
      image: photo0,
      imageCredit: 'Godot13, CC BY-SA 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Israel-2013-Aerial_21-Masada.jpg',
    },
    {
      name: 'Old City of Acre',
      place: 'Northern District',
      inscribed: '2001',
      detail: 'Crusader halls and Ottoman buildings overlook the Mediterranean harbour.',
      image: photo1,
      imageCredit: 'israeltourism from Israel, CC BY-SA 2.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Aerial_view_of_Acre_1.jpg',
    },
    {
      name: 'Baháʼi World Centre',
      place: 'Haifa and Western Galilee',
      inscribed: '2008',
      detail: 'Terraced gardens and shrines form part of the Baháʼí holy places.',
      image: photo2,
      imageCredit: 'Dani Lavi 0007, CC BY-SA 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:The_Bahai_Temple_in_Haifa_Israel.jpg',
    },
    {
      name: 'Tel Megiddo',
      place: 'Northern District',
      inscribed: '2005',
      detail: 'The archaeological mound preserves successive ancient settlements.',
      image: photo3,
      imageCredit: 'AVRAMGR, CC BY-SA 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:TEL_MEGIDO_AERIAL_C.JPG',
    },
    {
      name: 'White City (Tel Aviv)',
      place: 'Tel Aviv',
      inscribed: '2003',
      detail: "International Style buildings line the city's historic centre.",
      image: photo4,
      imageCredit: 'Unknown author, Public domain',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Zina_Dizengoff_Circle_in_the_1940s.jpg',
    },
    {
      name: 'Makhtesh Ramon',
      place: 'Negev',
      inscribed: 'Not inscribed',
      detail: 'Erosion has exposed a vast crater-like landform in the desert.',
      image: photo5,
      imageCredit: 'Hagai Agmon-Snir حچاي اچمون-سنير חגי אגמון-שניר, CC BY-SA 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:MakhteshRamonMar262022_01.jpg',
    },
  ],
};
