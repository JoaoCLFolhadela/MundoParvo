import type { Culture } from '../../types';
import photo0 from './dishes/fish-cakes.jpg';
import photo1 from './dishes/cou-cou.jpg';
import photo2 from './dishes/gizzada.jpg';
import photo3 from './drinks/rum-punch.jpg';
import { dress } from './dress';
import { heritage } from './heritage';

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'English and Bajan',
        confidence: 'official',
        source: {
          name: 'CIA World Factbook · Barbados',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/bb.json',
        },
      },
      {
        label: 'National day',
        value: '30 November',
        confidence: 'official',
        source: {
          name: 'CIA World Factbook · Barbados',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/bb.json',
        },
      },
      {
        label: 'UNESCO World Heritage sites',
        value: '1',
        confidence: 'official',
        source: {
          name: 'UNESCO · Barbados',
          url: 'https://whc.unesco.org/en/statesparties/bb',
        },
      },
    ],
  },
  dress,
  heritage,
  gastronomy: {
    about:
      'Salted fish, cornmeal and okra are staples of Bajan kitchens. Coconut fills pastries sold at bakeries and stalls.',
    dishes: [
      {
        course: 'starter',
        name: 'Fish cakes',
        detail: 'Flaked salt cod, herbs and chilli go into small spoonfuls of batter fried until crisp.',
        image: photo0,
        imageCredit: 'Jon Sullivan, Public domain',
      },
      {
        course: 'main',
        name: 'Cou-cou',
        detail:
          'Cooks stir cornmeal and sliced okra together until smooth and serve it with seasoned flying fish. The example shows a regional version of the cornmeal dish.',
        image: photo1,
        imageCredit: 'KINGBROBLOXZZZ, CC BY-SA 4.0',
      },
      {
        course: 'dessert',
        name: 'Gizzada',
        detail: 'A pastry shell holds a sweet filling of grated coconut and spice.',
        image: photo2,
        imageCredit: 'The original uploader was ChildofMidnight at English Wikipedia ., CC BY 2.0',
      },
    ],
    drinks: [
      {
        name: 'Rum punch',
        kind: 'Cocktail',
        detail: 'Lime, sugar, rum and water follow the familiar Caribbean sour, sweet, strong and weak proportions.',
        image: photo3,
        imageCredit: 'Aneil Lutchman, CC BY-SA 2.0',
      },
    ],
    ranking: {
      hidden: true,
      reason: 'No verified edition and score.',
    },
  },
  music: [
    {
      name: 'Tuk',
      detail: 'Pennywhistle melodies ride over bass and snare drums.',
    },
    {
      name: 'Spouge',
      detail: 'Jackie Opel helped create this Barbadian dance style.',
    },
    {
      name: 'Calypso',
      detail: 'Singers compete during Crop Over.',
    },
    {
      name: 'Soca',
      detail: 'Road songs accompany Grand Kadooment bands.',
    },
    {
      name: 'Landship',
      detail: 'Performers imitate a ship’s movements to tuk music.',
    },
  ],
  history: [
    {
      year: '1627',
      event: 'English settlers established a colony at Holetown.',
    },
    {
      year: '1640s',
      event: 'Sugar plantations expanded using enslaved African labour.',
    },
    {
      year: '1816',
      event: 'Bussa’s rebellion challenged slavery.',
    },
    {
      year: '1838',
      event: 'The apprenticeship system ended.',
    },
    {
      year: '1966',
      event: 'Barbados became independent.',
    },
    {
      year: '1973',
      event: 'Barbados helped found CARICOM.',
    },
    {
      year: '2021',
      event: 'A president replaced the monarch as head of state.',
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
        title: 'Crop Over',
        text: 'The old celebration of the sugar harvest now includes calypso competitions and a costumed finale.',
      },
      {
        title: 'Oistins',
        text: 'A Friday fish fry brings diners, vendors and performers to the waterfront.',
      },
      {
        title: 'Road tennis',
        text: 'A low board divides a small court where players use wooden paddles.',
      },
      {
        title: 'Landship',
        text: 'Social groups model ranks and movements on a ship’s crew.',
      },
      {
        title: 'Rum shops',
        text: 'Small neighbourhood bars also function as meeting places for conversation and dominoes.',
      },
    ],
    source: {
      name: 'Cultural background · Barbados',
      url: 'https://en.wikipedia.org/wiki/Barbados#Culture',
    },
  },
};
