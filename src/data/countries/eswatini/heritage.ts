import type { Culture } from '../../types';
import photo0 from './heritage/mlilwane-wildlife-sanctuary.jpg';
import photo1 from './heritage/hlane-royal-national-park.jpg';
import photo2 from './heritage/sibebe-rock.jpg';
import photo3 from './heritage/lobamba.jpg';
import photo4 from './heritage/ngwenya-mine.jpg';
import photo5 from './heritage/malolotja-nature-reserve.jpg';

export const heritage: NonNullable<Culture['heritage']> = {
  total: 0,
  source: {
    name: 'UNESCO · Eswatini',
    url: 'https://whc.unesco.org/en/statesparties/sz',
  },
  sites: [
    {
      name: 'Mlilwane Wildlife Sanctuary',
      place: 'Ezulwini Valley',
      inscribed: 'Not inscribed',
      detail: 'The sanctuary protects grassland and woodland with trails for visitors.',
      image: photo0,
      imageCredit: 'Vaiz Ha, CC BY 2.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Zabras_in_Mlilwane_Wildlife_Sanctuary.jpg',
    },
    {
      name: 'Hlane Royal National Park',
      place: 'Lowveld',
      inscribed: 'Not inscribed',
      detail: 'The park protects savanna wildlife including rhinos and lions.',
      image: photo1,
      imageCredit: 'Bjørn Christian Tørrissen, CC BY-SA 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Hlane-Basic-Hide-At-Hippo-Pool.JPG',
    },
    {
      name: 'Sibebe Rock',
      place: 'Near Mbabane',
      inscribed: 'Not inscribed',
      detail: 'A massive granite dome rises above the surrounding valley.',
      image: photo2,
      imageCredit: 'theswazigirl, CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Granite_monolith.jpg',
    },
    {
      name: 'Lobamba',
      place: 'Ezulwini Valley',
      inscribed: 'Not inscribed',
      detail: 'The royal and legislative centre hosts major ceremonial events.',
      image: photo3,
      imageCredit: 'Bernard Gagnon, CC BY-SA 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Parliament_building_of_Eswatini,_Lobamba.jpg',
    },
    {
      name: 'Ngwenya Mine',
      place: 'Western highveld',
      inscribed: 'Not inscribed',
      detail: 'The Lion Cavern preserves evidence of ochre mining long before industrial extraction of iron ore.',
      image: photo4,
      imageCredit: 'Heather Dowd, CC BY-SA 2.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Ngwenya_Mine.jpg',
    },
    {
      name: 'Malolotja Nature Reserve',
      place: 'Northwestern highveld',
      inscribed: 'Not inscribed',
      detail: 'Hiking trails cross mountain grassland and descend towards the Komati valley.',
      image: photo5,
      imageCredit: 'René C. Nielsen, CC BY-SA 2.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Malolotja.jpg',
    },
  ],
};
