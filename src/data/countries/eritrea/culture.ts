import type { Culture } from '../../types';
import photo0 from '../ethiopia/dishes/sambusa.jpg';
import photo1 from './dishes/tsebhi.jpg';
import photo2 from '../ethiopia/dishes/himbasha.jpg';
import photo3 from '../ethiopia/drinks/buna.jpg';
import { dress } from './dress';
import { heritage } from './heritage';

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'Tigrinya, Tigre and Arabic',
        confidence: 'official',
        source: {
          name: 'World Factbook · Eritrea',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/er.json',
        },
      },
      {
        label: 'National day',
        value: '24 May',
        confidence: 'official',
        source: {
          name: 'World Factbook · Eritrea',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/er.json',
        },
      },
      {
        label: 'UNESCO World Heritage sites',
        value: '1',
        confidence: 'official',
        source: {
          name: 'UNESCO · Eritrea',
          url: 'https://whc.unesco.org/en/statesparties/er',
        },
      },
    ],
  },
  dress,
  heritage,
  gastronomy: {
    about: 'Fermented flatbread and spicy stews are central to many meals.',
    dishes: [
      {
        course: 'starter',
        name: 'Sambusa',
        detail: 'Fried pastry triangles hold a spiced savoury filling.',
        image: photo0,
        imageCredit: 'Moheen Reeyad, CC BY-SA 4.0',
      },
      {
        course: 'main',
        name: 'Tsebhi',
        detail: 'A spicy stew is served with injera.',
        image: photo1,
        imageCredit: 'John Beso, CC BY-SA 3.0',
      },
      {
        course: 'dessert',
        name: 'Himbasha',
        detail: 'A slightly sweet spiced bread is shaped into a round loaf.',
        image: photo2,
        imageCredit: 'Temesgen Woldezion (edited by Merhawie Woldezion), CC BY-SA 2.5',
      },
    ],
    drinks: [
      {
        name: 'Coffee',
        kind: 'Coffee',
        detail: 'Coffee is roasted and brewed for a ceremonial serving.',
        image: photo3,
        imageCredit: 'sameffron, CC BY-SA 2.0',
      },
    ],
    ranking: {
      hidden: true,
      reason: 'No verified edition and score.',
    },
  },
  music: [
    {
      name: 'Krar',
      detail: 'A bowl lyre accompanies songs in Eritrea and Ethiopia.',
    },
    {
      name: 'Wata',
      detail: 'A one-string bowed fiddle accompanies singers and dancers.',
    },
    {
      name: 'Kebero',
      detail: 'A double-headed drum accompanies religious and secular music.',
    },
    {
      name: 'Tigrinya dance music',
      detail: 'Group dances use rhythmic steps and shoulder movements.',
    },
    {
      name: 'Massenqo',
      detail: 'A bowed string instrument accompanies solo singing.',
    },
  ],
  history: [
    {
      year: '1890',
      event: 'Italy established the colony of Eritrea.',
    },
    {
      year: '1941',
      event: 'British forces defeated Italian forces in Eritrea.',
    },
    {
      year: '1952',
      event: 'Eritrea became an autonomous unit federated with Ethiopia.',
    },
    {
      year: '1962',
      event: 'Ethiopia ended the federation and annexed Eritrea.',
    },
    {
      year: '1993',
      event: 'A referendum confirmed Eritrean independence.',
    },
    {
      year: '2018',
      event: 'Eritrea and Ethiopia signed a declaration of peace and friendship.',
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
        title: 'Coffee ceremony',
        text: 'Hosts roast beans, grind them and brew coffee in a clay pot.',
      },
      {
        title: 'Shared meals',
        text: 'Diners tear pieces of injera to pick up portions of stew.',
      },
      {
        title: 'Cycling',
        text: 'Road races attract crowds along Asmara’s streets.',
      },
      {
        title: 'Evening walks',
        text: 'The centre of Asmara is a popular place for an evening promenade.',
      },
      {
        title: 'Religious calendars',
        text: 'Orthodox Christian and Muslim holidays shape public and family gatherings.',
      },
    ],
    source: {
      name: 'Cultural background · Eritrea',
      url: 'https://en.wikipedia.org/wiki/Eritrea#Culture',
    },
  },
};
