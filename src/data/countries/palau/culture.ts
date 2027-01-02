import type { Culture } from '../../types';
import photo0 from './dishes/taro-chips.jpg';
import photo1 from '../comoros/dishes/grilled-fish.jpg';
import photo2 from '../micronesia/dishes/coconut-pudding.jpg';
import photo3 from '../maldives/drinks/kurumba.jpg';
import { dress } from './dress';
import { heritage } from './heritage';

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'Palauan and English',
        confidence: 'official',
        source: {
          name: 'World Factbook · Palau',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/ps.json',
        },
      },
      {
        label: 'National day',
        value: '9 July',
        confidence: 'official',
        source: {
          name: 'World Factbook · Palau',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/ps.json',
        },
      },
      {
        label: 'UNESCO World Heritage sites',
        value: '1',
        confidence: 'official',
        source: {
          name: 'UNESCO · Palau',
          url: 'https://whc.unesco.org/en/statesparties/pw',
        },
      },
    ],
  },
  dress,
  heritage,
  gastronomy: {
    about: 'Taro and seafood are important local foods.',
    dishes: [
      {
        course: 'starter',
        name: 'Taro chips',
        detail: 'Thin slices of taro are fried until crisp.',
        image: photo0,
        imageCredit: 'Fumikas Sagisavas, CC0',
      },
      {
        course: 'main',
        name: 'Grilled fish',
        detail:
          'Reef fish is often grilled and served with a starchy accompaniment such as taro. The photograph shows grilled tuna served in Australia.',
        image: photo1,
        imageCredit: 'MDRX, CC BY-SA 4.0',
      },
      {
        course: 'dessert',
        name: 'Coconut pudding',
        detail:
          'Coconut milk is used to prepare a sweet pudding. The photograph shows Puerto Rican tembleque, a related coconut pudding.',
        image: photo2,
        imageCredit: 'Arnold Gatilao from Oakland, CA, USA, CC BY 2.0',
      },
    ],
    drinks: [
      {
        name: 'Coconut water',
        kind: 'Fresh coconut water',
        detail: 'Fresh coconut water is served chilled.',
        image: photo3,
        imageCredit: 'Shameelnurani313, CC BY-SA 4.0',
      },
    ],
    ranking: {
      hidden: true,
      reason: 'No verified edition and score.',
    },
  },
  music: [
    {
      name: 'Chants',
      detail: 'Palauan vocal traditions recount local histories and events.',
    },
    {
      name: 'Dance songs',
      detail: 'Groups sing while dancers perform coordinated movements.',
    },
    {
      name: 'Delal a ngloik',
      detail: 'Women perform this traditional group dance with sung praise songs.',
    },
    {
      name: 'Ruk',
      detail: 'A traditional men’s dance is performed as a sequence of movements.',
    },
    {
      name: 'Church music',
      detail: 'Congregations sing hymns in Palauan and other languages.',
    },
  ],
  history: [
    {
      year: '1899',
      event: 'Spain sold Palau to Germany.',
    },
    {
      year: '1914',
      event: 'Japan seized Palau from Germany.',
    },
    {
      year: '1947',
      event: 'Palau became part of the US-administered Trust Territory of the Pacific Islands.',
    },
    {
      year: '1981',
      event: 'Palau adopted its constitution.',
    },
    {
      year: '1994',
      event: 'The Compact of Free Association took effect and Palau became independent.',
    },
    {
      year: '2015',
      event: 'Palau signed the law establishing its National Marine Sanctuary.',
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
        title: 'Bai',
        text: 'Painted meeting houses depict local stories and clan histories.',
      },
      {
        title: 'Kinship',
        text: 'Women in senior clan positions have a role in selecting traditional chiefs.',
      },
      {
        title: 'First childbirth',
        text: 'An omesurech ceremony honours a mother after the birth of her first child.',
      },
      {
        title: 'Stone paths',
        text: 'Old villages on Babeldaob are linked by paved paths and stone platforms.',
      },
      {
        title: 'Conservation',
        text: 'A customary restriction called a bul can temporarily close a fishing area.',
      },
    ],
    source: {
      name: 'Cultural background · Palau',
      url: 'https://en.wikipedia.org/wiki/Palau#Culture',
    },
  },
};
