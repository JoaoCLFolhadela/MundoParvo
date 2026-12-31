import type { Culture } from '../../types';
import photo0 from './heritage/lake-assal.jpg';
import photo1 from './heritage/lake-abbe.jpg';
import photo2 from './heritage/day-forest-national-park.jpg';
import photo3 from './heritage/gulf-of-tadjoura.jpg';
import photo4 from './heritage/djibouti-city.jpg';
import photo5 from './heritage/tadjoura.jpg';

export const heritage: NonNullable<Culture['heritage']> = {
  total: 0,
  source: {
    name: 'UNESCO · Djibouti',
    url: 'https://whc.unesco.org/en/statesparties/dj',
  },
  sites: [
    {
      name: 'Lake Assal',
      place: 'Afar Depression',
      inscribed: 'Not inscribed',
      detail: 'A salt lake lies below sea level in a stark volcanic landscape.',
      image: photo0,
      imageCredit: 'NASA, Public domain',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Lake_Assal_NASA.jpg',
    },
    {
      name: 'Lake Abbe',
      place: 'Ethiopian border',
      inscribed: 'Not inscribed',
      detail: 'Limestone chimneys rise beside the saline lake.',
      image: photo1,
      imageCredit: 'Rolf Cosar, CC BY 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Lac_Abbe-02.JPG',
    },
    {
      name: 'Day Forest National Park',
      place: 'Goda Mountains',
      inscribed: 'Not inscribed',
      detail: 'Mountain woodland shelters the endemic Djibouti francolin.',
      image: photo2,
      imageCredit: 'Singlab, CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Goda_Mountains_-_National_Park_of_For%C3%AAt_du_Day.jpg',
    },
    {
      name: 'Gulf of Tadjoura',
      place: 'Gulf of Aden',
      inscribed: 'Not inscribed',
      detail: 'The long inlet connects Djibouti’s coast with the Gulf of Aden.',
      image: photo3,
      imageCredit: 'Skilla1st, CC BY-SA 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Photo_of_Gulf_Of_Tadjoura.png',
    },
    {
      name: 'Djibouti City',
      place: 'Coastal capital',
      inscribed: 'Not inscribed',
      detail: 'The port city has markets and an old colonial quarter.',
      image: photo4,
      imageCredit: 'Middayexpress (derivative work), CC BY-SA 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Djibcapital.jpg',
    },
    {
      name: 'Tadjoura',
      place: 'Northern shore',
      inscribed: 'Not inscribed',
      detail: 'The historic coastal town is a centre of Afar settlement.',
      image: photo5,
      imageCredit: 'Driss 19:28, 3. Jul. 2007 (CEST), CC BY-SA 2.0 de',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Tagore.jpg',
    },
  ],
};
