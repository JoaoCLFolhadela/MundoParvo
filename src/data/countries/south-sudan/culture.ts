import type { Culture } from '../../types';
import photo0 from './dishes/ful-medames.jpg';
import photo1 from './dishes/bamia.jpg';
import photo2 from './dishes/asida.jpg';
import photo3 from '../sudan/drinks/jabana.jpg';
import { dress } from './dress';
import { heritage } from './heritage';

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'English, Dinka, Nuer and Juba Arabic',
        confidence: 'official',
        source: {
          name: 'World Factbook · South Sudan',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/od.json',
        },
      },
      {
        label: 'National day',
        value: '9 July',
        confidence: 'official',
        source: {
          name: 'World Factbook · South Sudan',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/od.json',
        },
      },
      {
        label: 'UNESCO World Heritage sites',
        value: '1',
        confidence: 'official',
        source: {
          name: 'UNESCO · South Sudan',
          url: 'https://whc.unesco.org/en/statesparties/ss',
        },
      },
    ],
  },
  dress,
  heritage,
  gastronomy: {
    about: 'Sorghum flatbread, beans and vegetable stews feature in local meals.',
    dishes: [
      {
        course: 'starter',
        name: 'Ful medames',
        detail: 'Seasoned fava beans are served with bread.',
        image: photo0,
        imageCredit: 'Abdullah Geelah, CC BY-SA 3.0',
      },
      {
        course: 'main',
        name: 'Bamia',
        detail: 'Okra is cooked into a thick stew.',
        image: photo1,
        imageCredit: 'Tamorlan, CC BY-SA 3.0',
      },
      {
        course: 'dessert',
        name: 'Asida',
        detail: 'Thick flour porridge can be served with a savoury sauce or sweetened.',
        image: photo2,
        imageCredit: 'Mustafa Al-Elq, CC BY-SA 4.0',
      },
    ],
    drinks: [
      {
        name: 'Coffee',
        kind: 'Coffee',
        detail: 'Coffee is shared at social gatherings.',
        image: photo3,
        imageCredit: 'Alzain Mohammed, CC BY-SA 4.0',
      },
    ],
    ranking: {
      hidden: true,
      reason: 'No verified edition and score.',
    },
  },
  music: [
    {
      name: 'Dinka songs',
      detail: 'Singers compose songs about cattle, family and community events.',
    },
    {
      name: 'Nuer songs',
      detail: 'Vocal performance accompanies social gatherings and ceremonies.',
    },
    {
      name: 'Drums',
      detail: 'Different communities use drums to accompany dance and celebration.',
    },
    {
      name: 'Horns',
      detail: 'Horns can be sounded in ensembles or at community events.',
    },
    {
      name: 'Church choirs',
      detail: 'Choirs perform hymns in local languages and English.',
    },
  ],
  history: [
    {
      year: '1956',
      event: 'Sudan became independent with the southern provinces included.',
    },
    {
      year: '1972',
      event: 'The Addis Ababa Agreement established autonomy in the south.',
    },
    {
      year: '1983',
      event: 'The second Sudanese civil war began.',
    },
    {
      year: '2005',
      event: 'The Comprehensive Peace Agreement set out an autonomy period.',
    },
    {
      year: '2011',
      event: 'South Sudan became independent from Sudan.',
    },
    {
      year: '2013',
      event: 'Civil war broke out in South Sudan.',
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
        title: 'Cattle camps',
        text: 'Seasonal movements of herds shape community life in parts of the Nile basin.',
      },
      {
        title: 'Names',
        text: 'Cattle colours and markings inspire personal praise names in some communities.',
      },
      {
        title: 'Wrestling',
        text: 'Teams from different communities meet in organised wrestling contests.',
      },
      {
        title: 'Fishing',
        text: 'Seasonal channels in the Sudd support fishing and canoe travel.',
      },
      {
        title: 'Languages',
        text: 'Juba Arabic often links people who speak different first languages.',
      },
    ],
    source: {
      name: 'Cultural background · South Sudan',
      url: 'https://en.wikipedia.org/wiki/South_Sudan#Culture',
    },
  },
};
