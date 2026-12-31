import type { Culture } from '../../types';
import photo0 from './dishes/akara.jpg';
import photo1 from '../mali/dishes/tigadegena.jpg';
import photo2 from './dishes/chakery.jpg';
import photo3 from '../ghana/drinks/sobolo.jpg';
import { dress } from './dress';
import { heritage } from './heritage';

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'English, Mandinka and Wolof',
        confidence: 'official',
        source: {
          name: 'CIA World Factbook · The Gambia',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ga.json',
        },
      },
      {
        label: 'National day',
        value: '18 February',
        confidence: 'official',
        source: {
          name: 'CIA World Factbook · The Gambia',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ga.json',
        },
      },
      {
        label: 'UNESCO World Heritage sites',
        value: '2',
        confidence: 'official',
        source: {
          name: 'UNESCO · Gambia',
          url: 'https://whc.unesco.org/en/statesparties/gm',
        },
      },
    ],
  },
  dress,
  heritage,
  gastronomy: {
    about: 'Rice, groundnuts and fish are everyday staples in Gambian cooking.',
    dishes: [
      {
        course: 'starter',
        name: 'Akara',
        detail: 'Fried bean fritters are served hot, often with a pepper sauce.',
        image: photo0,
        imageCredit: 'AkinkuotuFunmi, CC BY-SA 4.0',
      },
      {
        course: 'main',
        name: 'Domoda',
        detail: 'Meat or vegetables simmer in a thick groundnut sauce served with rice.',
        image: photo1,
        imageCredit: 'Marshiayers, CC0',
      },
      {
        course: 'dessert',
        name: 'Chakery',
        detail: 'Sweetened yoghurt is mixed with small grains of millet or couscous.',
        image: photo2,
        imageCredit: 'Atamari, CC BY-SA 3.0',
      },
    ],
    drinks: [
      {
        name: 'Wonjo',
        kind: 'Hibiscus drink',
        detail: 'Dried hibiscus flowers steep in water with sugar and sometimes ginger.',
        image: photo3,
        imageCredit: 'Noahalorwu, CC BY-SA 4.0',
      },
    ],
    ranking: {
      hidden: true,
      reason: 'No verified edition and score.',
    },
  },
  music: [
    {
      name: 'Kora',
      detail: 'Jali musicians play a many-stringed bridge harp.',
    },
    {
      name: 'Jaliyaa',
      detail: 'Hereditary performers preserve genealogies through song and speech.',
    },
    {
      name: 'Sabar',
      detail: 'Wolof communities use a family of drums for dance.',
    },
    {
      name: 'Tassu',
      detail: 'Women perform rhythmic spoken verse at social gatherings.',
    },
    {
      name: 'Kankurang music',
      detail: 'Drumming accompanies the Mandinka masquerade.',
    },
  ],
  history: [
    {
      year: '1456',
      event: 'Portuguese navigators reached the Gambia River.',
    },
    {
      year: '1765',
      event: 'Britain established the colony of Senegambia.',
    },
    {
      year: '1816',
      event: 'The British established Bathurst, now Banjul.',
    },
    {
      year: '1889',
      event: 'Britain and France agreed on much of the colony’s boundary.',
    },
    {
      year: '1965',
      event: 'The Gambia gained independence.',
    },
    {
      year: '1970',
      event: 'The country became a republic.',
    },
    {
      year: '2017',
      event: 'Adama Barrow took office after the 2016 election.',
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
        title: 'Greetings',
        text: 'Greetings often include questions about family and health.',
      },
      {
        title: 'Languages',
        text: 'English is official, while Mandinka, Wolof and other languages are widely spoken.',
      },
      {
        title: 'Jalis',
        text: 'Hereditary oral historians preserve family histories and perform at celebrations.',
      },
      {
        title: 'Clothing',
        text: 'Flowing robes and head wraps are common at formal gatherings.',
      },
      {
        title: 'Tea',
        text: 'Sweet green tea is often prepared and shared slowly.',
      },
    ],
    source: {
      name: 'Cultural background · Gambia',
      url: 'https://en.wikipedia.org/wiki/The_Gambia#Culture',
    },
  },
};
