import type { Culture } from '../../types';
import photo0 from './heritage/omar-ali-saifuddien-mosque.jpg';
import photo1 from './heritage/kampong-ayer.jpg';
import photo2 from './heritage/ulu-temburong.jpg';
import photo3 from './heritage/jame-asr-hassanil-bolkiah-mosque.jpg';
import photo4 from './heritage/istana-nurul-iman.jpg';
import photo5 from './heritage/royal-regalia-museum.jpg';

export const heritage: NonNullable<Culture['heritage']> = {
  total: 0,
  source: {
    name: 'UNESCO · Brunei',
    url: 'https://whc.unesco.org/en/statesparties/bn',
  },
  sites: [
    {
      name: 'Omar Ali Saifuddien Mosque',
      place: 'Bandar Seri Begawan',
      inscribed: 'Not inscribed',
      detail: 'A ceremonial barge sits in a lagoon beside the golden dome.',
      image: photo0,
      imageCredit: 'Abdullah Geelah, CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Sultan_Omar_Ali_Saifuddin_Mosque_with_the_ceremonial_ship.jpg',
    },
    {
      name: 'Kampong Ayer',
      place: 'Brunei River',
      inscribed: 'Not inscribed',
      detail: 'Walkways and water taxis connect neighbourhoods built on stilts.',
      image: photo1,
      imageCredit: 'the Tourism Development Department of Brunei, CC BY 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Kampong_Ayer_Brunei_Darussalam.jpg',
    },
    {
      name: 'Ulu Temburong',
      place: 'Temburong',
      inscribed: 'Not inscribed',
      detail: 'Longboats carry visitors upriver towards the rainforest canopy walk.',
      image: photo2,
      imageCredit: 'SomeBaL_, CC BY-SA 2.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Long_way_to_go....jpg',
    },
    {
      name: 'Jame’ Asr Hassanil Bolkiah Mosque',
      place: 'Kiarong',
      inscribed: 'Not inscribed',
      detail: 'Four minarets frame a complex built to commemorate the sultan’s reign.',
      image: photo3,
      imageCredit: 'Jorge Láscar from Melbourne, Australia, CC BY 2.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Jame%27Asr_Hassanil_Bolkiah_Mosque_(18404307540).jpg',
    },
    {
      name: 'Istana Nurul Iman',
      place: 'Bandar Seri Begawan',
      inscribed: 'Not inscribed',
      detail: 'The royal palace overlooks a bend in the Brunei River.',
      image: photo4,
      imageCredit: 'Pangalau, CC BY-SA 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Aerial_view_of_Brunei_23_September_2024_11.jpg',
    },
    {
      name: 'Royal Regalia Museum',
      place: 'Bandar Seri Begawan',
      inscribed: 'Not inscribed',
      detail: 'Ceremonial objects include a chariot used in royal processions.',
      image: photo5,
      imageCredit: 'Hajotthu, CC BY 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Royal_Regalie_(1).JPG',
    },
  ],
};
