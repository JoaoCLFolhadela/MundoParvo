import type { Culture } from '../../types';
import photo0 from './heritage/nelson-s-dockyard.jpg';
import photo1 from './heritage/shirley-heights.jpg';
import photo2 from './heritage/devil-s-bridge.jpg';
import photo3 from './heritage/st-john-s-cathedral.jpg';
import photo4 from './heritage/betty-s-hope.jpg';
import photo5 from './heritage/boggy-peak.jpg';

export const heritage: NonNullable<Culture['heritage']> = {
  total: 1,
  source: {
    name: 'UNESCO · Antigua and Barbuda',
    url: 'https://whc.unesco.org/en/statesparties/ag',
  },
  sites: [
    {
      name: "Nelson's Dockyard",
      place: 'English Harbour',
      inscribed: '2016',
      detail: 'The restored naval dockyard preserves Georgian-era buildings around the harbour.',
      image: photo0,
      imageCredit: 'David Stanley, CC BY 2.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Nelson%27s_Dockyard.jpg',
    },
    {
      name: 'Shirley Heights',
      place: 'English Harbour',
      inscribed: 'Not inscribed',
      detail: 'The hilltop lookout overlooks the harbour and the old dockyard.',
      image: photo1,
      imageCredit: 'Z_dead from London, UK, CC BY 2.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Shirley_Heights_Antigua.jpg',
    },
    {
      name: "Devil's Bridge",
      place: 'Indian Town Point',
      inscribed: 'Not inscribed',
      detail: 'Atlantic waves have carved a natural limestone arch.',
      image: photo2,
      imageCredit: 'John.honsberger, CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Devils_Bridge,_Antigua.JPG',
    },
    {
      name: "St. John's Cathedral",
      place: "St. John's",
      inscribed: 'Not inscribed',
      detail: "The cathedral's twin towers rise above the capital.",
      image: photo3,
      imageCredit: "D'Arcy Norman, CC BY 2.0",
      imagePage: 'https://commons.wikimedia.org/wiki/File:Exploring_st-_john%27s_antigua_-_5.jpg',
    },
    {
      name: "Betty's Hope",
      place: 'Parish of Saint Peter',
      inscribed: 'Not inscribed',
      detail: 'Restored windmill towers mark a former sugar plantation.',
      image: photo4,
      imageCredit: 'Bijou1995, CC BY-SA 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Sugarmill_-_Betty%27s_Hope.jpg',
    },
    {
      name: 'Boggy Peak',
      place: 'Antigua',
      inscribed: 'Not inscribed',
      detail: 'The highest point on Antigua rises in the Shekerley Mountains.',
      image: photo5,
      imageCredit: 'dearinaima, CC BY 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Boggy_Peak.JPG',
    },
  ],
};
