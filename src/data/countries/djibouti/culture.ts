import type { Culture } from '../../types';
import photo0 from '../somalia/dishes/sambuus.jpg';
import photo1 from './dishes/bariis-iyo-kalluun.jpg';
import photo2 from './dishes/dates.jpg';
import photo3 from '../kenya/drinks/chai.jpg';
import { dress } from './dress';
import { heritage } from './heritage';

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'Arabic, French, Somali and Afar',
        confidence: 'official',
        source: {
          name: 'CIA World Factbook · Djibouti',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/dj.json',
        },
      },
      {
        label: 'National day',
        value: '27 June',
        confidence: 'official',
        source: {
          name: 'CIA World Factbook · Djibouti',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/dj.json',
        },
      },
      {
        label: 'UNESCO World Heritage sites',
        value: '0',
        confidence: 'official',
        source: {
          name: 'UNESCO · Djibouti',
          url: 'https://whc.unesco.org/en/statesparties/dj',
        },
      },
    ],
  },
  dress,
  heritage,
  gastronomy: {
    about: 'Djiboutian cooking combines Somali, Afar, Arab and wider regional influences.',
    dishes: [
      {
        course: 'starter',
        name: 'Sambusa',
        detail: 'Triangular pastries hold a spiced meat or vegetable filling.',
        image: photo0,
        imageCredit: 'Moheen Reeyad, CC BY-SA 4.0',
      },
      {
        course: 'main',
        name: 'Bariis iyo kalluun',
        detail: 'Spiced rice is paired with fish and vegetables in this coastal meal.',
        image: photo1,
        imageCredit: 'Skilla1st, CC BY-SA 4.0',
      },
      {
        course: 'dessert',
        name: 'Dates',
        detail: 'Soft ripe dates accompany tea and are often eaten to break the fast during Ramadan.',
        image: photo2,
        imageCredit: 'Bhaskaranaidu, CC BY-SA 3.0',
      },
    ],
    drinks: [
      {
        name: 'Shaah',
        kind: 'Spiced tea',
        detail: 'Black tea is brewed with spices and often served with milk and sugar.',
        image: photo3,
        imageCredit: 'Kaethe17, CC BY 4.0',
      },
    ],
    ranking: {
      hidden: true,
      reason: 'No verified edition and score.',
    },
  },
  music: [
    {
      name: 'Dhaanto',
      detail: 'Somali dancers move to a lead singer and chorus.',
    },
    {
      name: 'Afar songs',
      detail: 'Group singing accompanies dance at social gatherings.',
    },
    {
      name: 'Buranbur',
      detail: 'Somali women recite rhythmic poetry on ceremonial occasions.',
    },
    {
      name: 'Guitar music',
      detail: 'Djiboutian musicians combine guitar lines with regional rhythms.',
    },
    {
      name: 'Djiboutian pop',
      detail: 'Somali and Afar singers perform with keyboards and percussion.',
    },
  ],
  history: [
    {
      year: '1884',
      event: 'France signed treaties with local rulers along the coast.',
    },
    {
      year: '1896',
      event: 'France established French Somaliland.',
    },
    {
      year: '1946',
      event: 'The territory became an overseas territory of France.',
    },
    {
      year: '1967',
      event: 'The territory was renamed the French Territory of the Afars and the Issas.',
    },
    {
      year: '1977',
      event: 'Djibouti gained independence.',
    },
    {
      year: '1991',
      event: 'Civil war began between government forces and the FRUD rebellion.',
    },
    {
      year: '2000',
      event: 'A peace agreement was signed with a faction of FRUD.',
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
        text: 'Arabic and French are official, with Somali and Afar widely spoken.',
      },
      {
        title: 'Tea',
        text: 'Spiced milk tea is a familiar social drink.',
      },
      {
        title: 'Poetry',
        text: 'Somali oral poetry is performed and discussed in social settings.',
      },
      {
        title: 'Markets',
        text: 'Markets bring together traders selling food, cloth and incense.',
      },
      {
        title: 'Hospitality',
        text: 'Guests may be offered tea or a meal during a visit.',
      },
    ],
    source: {
      name: 'Cultural background · Djibouti',
      url: 'https://en.wikipedia.org/wiki/Djibouti#Culture',
    },
  },
};
