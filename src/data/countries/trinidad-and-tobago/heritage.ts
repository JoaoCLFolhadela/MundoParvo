import type { Culture } from '../../types';
import photo0 from './heritage/pigeon-point.jpg';
import photo1 from './heritage/asa-wright-nature-centre.jpg';
import photo2 from './heritage/queens-park-savannah.jpg';
import photo3 from './heritage/temple-in-the-sea.jpg';
import photo4 from './heritage/caroni-swamp.jpg';
import photo5 from './heritage/fort-king-george.jpg';

export const heritage: NonNullable<Culture['heritage']> = {
  total: 0,
  source: {
    name: 'UNESCO · Trinidad and Tobago',
    url: 'https://whc.unesco.org/en/statesparties/tt',
  },
  sites: [
    {
      name: 'Pigeon Point',
      place: 'Tobago',
      inscribed: 'Not inscribed',
      detail: 'A thatched jetty projects into sheltered water near Buccoo Reef.',
      image: photo0,
      imageCredit: 'Kp93, CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Pigeon_Point_beach.jpg',
    },
    {
      name: 'Asa Wright Nature Centre',
      place: 'Arima Valley',
      inscribed: 'Not inscribed',
      detail: 'A former estate protects forest frequented by hummingbirds and oilbirds.',
      image: photo1,
      imageCredit: 'Jimfbleak at English Wikipedia, CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Asa_Wright_Center.jpg',
    },
    {
      name: 'Queen’s Park Savannah',
      place: 'Port of Spain',
      inscribed: 'Not inscribed',
      detail: 'The broad open ground hosts Carnival performances.',
      image: photo2,
      imageCredit: 'Grueslayer, CC BY-SA 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:TnT_Port_of_Spain_3.jpg',
    },
    {
      name: 'Temple in the Sea',
      place: 'Waterloo',
      inscribed: 'Not inscribed',
      detail: 'A causeway leads to a Hindu shrine built offshore in the Gulf of Paria.',
      image: photo3,
      imageCredit: 'neiljs, CC BY 2.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Waterloo_Temple,_Trinidad.jpg',
    },
    {
      name: 'Caroni Swamp',
      place: 'Western Trinidad',
      inscribed: 'Not inscribed',
      detail: 'Boat channels lead to the evening roosts of scarlet ibis.',
      image: photo4,
      imageCredit: 'Chris Fitzpatrick, CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Caronipanchrisfitzpatrick.JPG',
    },
    {
      name: 'Fort King George',
      place: 'Scarborough',
      inscribed: 'Not inscribed',
      detail: 'A hilltop fort and lighthouse overlook the harbour of Tobago.',
      image: photo5,
      imageCredit: 'Anneli Salo, CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Fort_King_George_and_Lighthouse_C_IMG_2842.JPG',
    },
  ],
};
