import type { Culture } from '../../types';
import photo0 from './dishes/akara.jpg';
import photo1 from './dishes/palm-butter.jpg';
import photo2 from './dishes/fried-plantains.jpg';
import photo3 from './drinks/ginger-beer.jpg';
import { dress } from './dress';
import { heritage } from './heritage';

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'English, Kpelle and Liberian English',
        confidence: 'official',
        source: {
          name: 'CIA World Factbook · Liberia',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/li.json',
        },
      },
      {
        label: 'National day',
        value: '26 July',
        confidence: 'official',
        source: {
          name: 'CIA World Factbook · Liberia',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/li.json',
        },
      },
      {
        label: 'UNESCO World Heritage sites',
        value: '0',
        confidence: 'official',
        source: {
          name: 'UNESCO · Liberia',
          url: 'https://whc.unesco.org/en/statesparties/lr',
        },
      },
    ],
  },
  dress,
  heritage,
  gastronomy: {
    about: 'Rice anchors many Liberian meals, served with leafy stews and sauces.',
    dishes: [
      {
        course: 'starter',
        name: 'Akara',
        detail: 'Bean fritters make a crisp snack, often eaten with pepper sauce.',
        image: photo0,
        imageCredit: 'AkinkuotuFunmi, CC BY-SA 4.0',
      },
      {
        course: 'main',
        name: 'Palm butter',
        detail: 'Palm fruit pulp forms a rich sauce for meat or fish served over rice.',
        image: photo1,
        imageCredit: 'blk24ga, CC BY 3.0',
      },
      {
        course: 'dessert',
        name: 'Fried plantains',
        detail:
          'Slices of ripe plantain turn golden at the edges as their sugars caramelise. The plate shown includes cassava leaves.',
        image: photo2,
        imageCredit: 'blk24ga, CC BY 3.0',
      },
    ],
    drinks: [
      {
        name: 'Ginger beer',
        kind: 'Ginger drink',
        detail: 'Fresh ginger gives this sweet drink a strong, warming flavour.',
        image: photo3,
        imageCredit: 'Aatu Dorochenko, CC BY-SA 4.0',
      },
    ],
    ranking: {
      hidden: true,
      reason: 'No verified edition and score.',
    },
  },
  music: [
    {
      name: 'Gumbe',
      detail: 'A square frame drum gives the music its name.',
    },
    {
      name: 'Kru music',
      detail: 'Coastal communities sing work and social songs.',
    },
    {
      name: 'Sussu music',
      detail: 'Drums and call-and-response singing accompany dancing.',
    },
    {
      name: 'Hipco',
      detail: 'Liberian English rap addresses daily life and politics.',
    },
    {
      name: 'Liberian gospel',
      detail: 'Choirs combine church singing with local rhythms.',
    },
  ],
  history: [
    {
      year: '1822',
      event: 'Black settlers from the United States arrived at Cape Mesurado.',
    },
    {
      year: '1847',
      event: 'Liberia declared independence.',
    },
    {
      year: '1862',
      event: 'The United States recognized Liberia.',
    },
    {
      year: '1980',
      event: 'Samuel Doe seized power in a coup.',
    },
    {
      year: '1989',
      event: 'The first civil war began.',
    },
    {
      year: '2003',
      event: 'A peace agreement ended the second civil war.',
    },
    {
      year: '2006',
      event: 'Ellen Johnson Sirleaf took office as president.',
    },
  ],
  behaviour: {
    dimensions: [
      {
        id: 'powerDistance',
        name: 'Power distance',
        score: null,
        low: 'Flat',
        high: 'Hierarchical',
        example: 'How readily a junior employee might question a supervisor.',
      },
      {
        id: 'individualism',
        name: 'Individualism',
        score: null,
        low: 'Group',
        high: 'Individual',
        example: 'Whether personal or family goals take priority when choosing work.',
      },
      {
        id: 'achievement',
        name: 'Achievement drive',
        score: null,
        low: 'Cooperation',
        high: 'Competition',
        example: 'How much public recognition matters in a workplace.',
      },
      {
        id: 'uncertainty',
        name: 'Uncertainty avoidance',
        score: null,
        low: 'Flexible',
        high: 'Structured',
        example: 'The preference for written procedures when facing a new task.',
      },
      {
        id: 'longTerm',
        name: 'Long-term orientation',
        score: null,
        low: 'Tradition',
        high: 'Future',
        example: 'The weight given to future returns when making a purchase.',
      },
      {
        id: 'indulgence',
        name: 'Indulgence',
        score: null,
        low: 'Restraint',
        high: 'Indulgence',
        example: 'The importance attached to time off and leisure.',
      },
      {
        id: 'trust',
        name: 'Trust in strangers',
        score: null,
        low: 'Cautious',
        high: 'Trusting',
        example: 'How readily people extend trust beyond their circle.',
      },
    ],
    traits: [
      {
        title: 'Languages',
        text: 'English is official and many indigenous languages are spoken.',
      },
      {
        title: 'Markets',
        text: 'Market stalls sell fresh produce, cloth and prepared food.',
      },
      {
        title: 'Greetings',
        text: 'A conversation commonly begins with a personal greeting.',
      },
      {
        title: 'Church',
        text: 'Christian congregations hold services and community gatherings.',
      },
      {
        title: 'Crafts',
        text: 'Weavers make patterned textiles from strips of cloth.',
      },
    ],
    source: {
      name: 'Cultural background · Liberia',
      url: 'https://en.wikipedia.org/wiki/Liberia#Culture',
    },
  },
};
