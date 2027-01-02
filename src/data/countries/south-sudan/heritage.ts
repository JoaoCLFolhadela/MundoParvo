import type { Culture } from '../../types';
import photo0 from './heritage/sudd.jpg';
import photo1 from './heritage/white-nile.jpg';
import photo2 from './heritage/nimule-national-park.jpg';
import photo3 from './heritage/imatong-mountains.jpg';

export const heritage: NonNullable<Culture['heritage']> = {
  total: 1,
  source: {
    name: 'UNESCO · South Sudan',
    url: 'https://whc.unesco.org/en/statesparties/ss',
  },
  sites: [
    {
      name: 'Boma National Park',
      place: 'Jonglei',
      inscribed: '2026',
      detail: 'Seasonal wetlands and grasslands support migrating antelope.',
    },
    {
      name: 'Bandingilo National Park',
      place: 'Central Equatoria',
      inscribed: '2026',
      detail: 'Grasslands and floodplains form part of the great migration landscape.',
    },
    {
      name: 'Sudd',
      place: 'Upper Nile Basin',
      inscribed: 'Not inscribed',
      detail: 'The White Nile spreads into an extensive wetland of reeds and channels.',
      image: photo0,
      imageCredit: 'NASA, Public domain',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Sudd_swamp.jpg',
    },
    {
      name: 'White Nile',
      place: 'Juba',
      inscribed: 'Not inscribed',
      detail: 'The river passes Juba before widening into the Sudd farther north.',
      image: photo1,
      imageCredit: 'User DEMOSH on flickr.com, CC BY 2.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Sudan_Juba_bridge.jpg',
    },
    {
      name: 'Nimule National Park',
      place: 'Eastern Equatoria',
      inscribed: 'Not inscribed',
      detail: 'Riverine forest and rapids mark the Nile near the southern border.',
      image: photo2,
      imageCredit: 'Bior ajang, CC BY-SA 4.0',
      imagePage:
        'https://commons.wikimedia.org/wiki/File:The_view_of_River_Nile_from_REI_residential_areas_in_nimule_Game_Park.jpg',
    },
    {
      name: 'Imatong Mountains',
      place: 'Eastern Equatoria',
      inscribed: 'Not inscribed',
      detail: 'Forested mountains rise near the border with Uganda.',
      image: photo3,
      imageCredit: 'NASA World Wind, Public domain',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Sudan_Kinyeti.jpg',
    },
  ],
};
