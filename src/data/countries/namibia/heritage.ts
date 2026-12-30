import type { Culture } from '../../types';
import photo0 from './heritage/etosha-national-park.jpg';
import photo1 from './heritage/twyfelfontein.jpg';
import photo2 from './heritage/fish-river-canyon.jpg';
import photo3 from './heritage/spitzkoppe.jpg';
import photo4 from './heritage/skeleton-coast.jpg';
import photo5 from './heritage/namib-sand-sea.jpg';

export const heritage: NonNullable<Culture['heritage']> = {
  total: 2,
  source: {
    name: 'UNESCO · Namibia',
    url: 'https://whc.unesco.org/en/statesparties/na',
  },
  sites: [
    {
      name: 'Etosha National Park',
      place: 'North',
      inscribed: 'Not inscribed',
      detail: 'Waterholes draw herds to the edge of a pale salt pan.',
      image: photo0,
      imageCredit: 'Yathin S Krishnappa, CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Dust_Cloud_in_Etosha_National_Park.jpg',
    },
    {
      name: 'Twyfelfontein',
      place: 'Kunene',
      inscribed: '2007',
      detail: 'Engraved sandstone slabs show giraffes, rhinos and tracks.',
      image: photo1,
      imageCredit: 'Mike from Vancouver, Canada, CC BY 2.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Twyfelfontein_16.jpg',
    },
    {
      name: 'Fish River Canyon',
      place: 'South',
      inscribed: 'Not inscribed',
      detail: 'A series of bends cuts deep into the plateau near the South African border.',
      image: photo2,
      imageCredit: 'RudiBosbouer, CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Fish_River_Canyon_from_Main_View_Point.jpg',
    },
    {
      name: 'Spitzkoppe',
      place: 'Erongo',
      inscribed: 'Not inscribed',
      detail: 'Rounded granite peaks and natural arches rise from flat desert.',
      image: photo3,
      imageCredit: 'Hp.Baumeler, CC BY-SA 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Spitzkoppe_year_2006.jpg',
    },
    {
      name: 'Skeleton Coast',
      place: 'Atlantic coast',
      inscribed: 'Not inscribed',
      detail: 'Fog and surf made this an exceptionally dangerous coast for ships.',
      image: photo4,
      imageCredit: 'Domenico Convertini from Zurich, Schweiz, CC BY-SA 2.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Skeleton_Coast,_Namibia_(17104105848).jpg',
    },
    {
      name: 'Namib Sand Sea',
      place: 'Namib-Naukluft',
      inscribed: '2013',
      detail: 'Fog supplies moisture to animals and plants living among immense dunes.',
      image: photo5,
      imageCredit: 'Jeff Schmaltz, MODIS Land Rapid Response Team, NASA GSFC, Public domain',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Namib_desert_MODIS.jpg',
    },
  ],
};
