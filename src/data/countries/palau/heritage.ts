import type { Culture } from '../../types';
import photo0 from './heritage/rock-islands-southern-lagoon.jpg';
import photo1 from './heritage/jellyfish-lake-palau.jpg';
import photo2 from './heritage/ngardmau-falls.jpg';
import photo3 from './heritage/airai-village.jpg';
import photo4 from './heritage/peleliu.jpg';
import photo5 from './heritage/kayangel-atoll.jpg';

export const heritage: NonNullable<Culture['heritage']> = {
  total: 1,
  source: {
    name: 'UNESCO · Palau',
    url: 'https://whc.unesco.org/en/statesparties/pw',
  },
  sites: [
    {
      name: 'Rock Islands Southern Lagoon',
      place: 'Koror',
      inscribed: '2012',
      detail: 'Limestone islands rise from turquoise lagoons and coral reefs.',
      image: photo0,
      imageCredit: 'Luka Peternel, CC BY-SA 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Rock-Islands-Palau-1-2016-aerial-view-Luka-Peternel.jpg',
    },
    {
      name: 'Jellyfish Lake (Palau)',
      place: 'Koror',
      inscribed: '2012',
      detail: 'A marine lake shelters a distinctive population of golden jellyfish.',
      image: photo1,
      imageCredit: 'Lukas from Munich, Germany, CC BY 2.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Jellyfish_Lake_aerial_(March_2008).jpg',
    },
    {
      name: 'Ngardmau Falls',
      place: 'Babeldaob',
      inscribed: 'Not inscribed',
      detail: 'A broad waterfall tumbles through forest in northern Palau.',
      image: photo2,
      imageCredit: 'Mandrusian, CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Ngardmau_Waterfall.jpg',
    },
    {
      name: 'Airai village',
      place: 'Babeldaob',
      inscribed: 'Not inscribed',
      detail: 'Stone pathways connect meeting places in the historic village.',
      image: photo3,
      imageCredit: 'Isamu lowai, Public domain',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Airai_Village_Stone_Pathways_Intersection.jpg',
    },
    {
      name: 'Peleliu',
      place: 'Peleliu',
      inscribed: 'Not inscribed',
      detail: 'The island preserves wartime sites amid tropical forest.',
      image: photo4,
      imageCredit: 'Babiesan, CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Orange_beach_-_panoramio.jpg',
    },
    {
      name: 'Kayangel Atoll',
      place: 'Kayangel',
      inscribed: 'Not inscribed',
      detail: 'Low coral islands enclose a lagoon north of Babeldaob.',
      image: photo5,
      imageCredit: 'SrA Marianique Santos, Public domain',
      imagePage:
        'https://commons.wikimedia.org/wiki/File:Cargo_drops_from_a_U.S._Air_Force_C-130_Hercules_aircraft_over_the_Pacific_Ocean_toward_a_landing_zone_on_the_shore_of_Kayangel_Island_during_the_62nd_annual_Operation_Christmas_Drop_Dec._11,_2013_131211-F-NA975-171.jpg',
    },
  ],
};
