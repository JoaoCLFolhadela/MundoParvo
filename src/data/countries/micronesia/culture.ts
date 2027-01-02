import type { Culture } from '../../types';
import photo0 from '../dominica/dishes/coconut-drops.jpg';
import photo1 from './dishes/tuna-poke.jpg';
import photo2 from './dishes/coconut-pudding.jpg';
import photo3 from '../maldives/drinks/kurumba.jpg';
import { dress } from './dress';
import { heritage } from './heritage';

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'English, Chuukese, Pohnpeian, Kosraean and Yapese',
        confidence: 'official',
        source: {
          name: 'World Factbook · Micronesia',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/fm.json',
        },
      },
      {
        label: 'National day',
        value: '10 May',
        confidence: 'official',
        source: {
          name: 'World Factbook · Micronesia',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/fm.json',
        },
      },
      {
        label: 'UNESCO World Heritage sites',
        value: '1',
        confidence: 'official',
        source: {
          name: 'UNESCO · Micronesia',
          url: 'https://whc.unesco.org/en/statesparties/fm',
        },
      },
    ],
  },
  dress,
  heritage,
  gastronomy: {
    about: 'Breadfruit, taro and reef fish are important local foods.',
    dishes: [
      {
        course: 'starter',
        name: 'Fresh coconut',
        detail: 'Fresh coconut flesh can be sliced into soft strips.',
        image: photo0,
        imageCredit: 'Ivar Leidus, CC BY-SA 4.0',
      },
      {
        course: 'main',
        name: 'Tuna poke',
        detail: 'Raw fish is cut into pieces and seasoned.',
        image: photo1,
        imageCredit: 'Aquateamhungerforce, CC BY-SA 4.0',
      },
      {
        course: 'dessert',
        name: 'Coconut pudding',
        detail:
          'Coconut milk gives a soft pudding its rich flavour. The photograph shows Puerto Rican tembleque, a related coconut pudding.',
        image: photo2,
        imageCredit: 'Arnold Gatilao from Oakland, CA, USA, CC BY 2.0',
      },
    ],
    drinks: [
      {
        name: 'Coconut water',
        kind: 'Fresh coconut water',
        detail: 'Fresh coconut water is widely available.',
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
      name: 'Chanting',
      detail: 'Groups sing rhythmically for community dances in Micronesia.',
    },
    {
      name: 'Chuukese dance songs',
      detail: 'Singers accompany coordinated dance movements with repeated phrases.',
    },
    {
      name: 'Pohnpeian dance',
      detail: 'Performers sing and move in groups at ceremonies.',
    },
    {
      name: 'Yapese stick dance',
      detail: 'Dancers strike sticks in time to sung chants.',
    },
    {
      name: 'Church singing',
      detail: 'Hymns are sung in local languages in congregations.',
    },
  ],
  history: [
    {
      year: '1899',
      event: 'Spain sold the Caroline Islands to Germany.',
    },
    {
      year: '1914',
      event: 'Japan seized the islands from Germany.',
    },
    {
      year: '1920',
      event: 'The League of Nations granted Japan a mandate over the islands.',
    },
    {
      year: '1947',
      event: 'The islands became part of the US-administered Trust Territory of the Pacific Islands.',
    },
    {
      year: '1979',
      event: 'The constitution of the Federated States of Micronesia took effect.',
    },
    {
      year: '1986',
      event: 'The Compact of Free Association with the United States took effect.',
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
        title: 'Navigation',
        text: 'Navigators in the outer islands of Yap learn to read stars, swells and currents.',
      },
      {
        title: 'Stone money',
        text: 'Ownership of large rai stones can change without anyone moving them.',
      },
      {
        title: 'Sakau',
        text: 'On Pohnpei, a drink made from pepper roots accompanies formal gatherings.',
      },
      {
        title: 'Meeting houses',
        text: 'Yapese communities maintain thatched buildings for village business.',
      },
      {
        title: 'Island ties',
        text: 'Traditional exchange voyages link Yap with outlying atolls.',
      },
    ],
    source: {
      name: 'Cultural background · Micronesia',
      url: 'https://en.wikipedia.org/wiki/Micronesia#Culture',
    },
  },
};
