import type { Culture } from '../../types';
import photo0 from '../dominica/dishes/coconut-drops.jpg';
import photo1 from './dishes/taro.jpg';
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
        value: 'Marshallese and English',
        confidence: 'official',
        source: {
          name: 'World Factbook · Marshall Islands',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/rm.json',
        },
      },
      {
        label: 'National day',
        value: '1 May',
        confidence: 'official',
        source: {
          name: 'World Factbook · Marshall Islands',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/rm.json',
        },
      },
      {
        label: 'UNESCO World Heritage sites',
        value: '1',
        confidence: 'official',
        source: {
          name: 'UNESCO · Marshall Islands',
          url: 'https://whc.unesco.org/en/statesparties/mh',
        },
      },
    ],
  },
  dress,
  heritage,
  gastronomy: {
    about: 'Coconut, breadfruit and fish are important atoll foods.',
    dishes: [
      {
        course: 'starter',
        name: 'Fresh coconut',
        detail: 'Coconut flesh is sliced and eaten fresh.',
        image: photo0,
        imageCredit: 'Ivar Leidus, CC BY-SA 4.0',
      },
      {
        course: 'main',
        name: 'Taro',
        detail: 'Taro is cooked and served as a starch. The image shows peeled corms before cooking.',
        image: photo1,
        imageCredit: '국립국어원, CC BY-SA 2.0 kr',
      },
      {
        course: 'dessert',
        name: 'Coconut pudding',
        detail:
          'Coconut milk is used in sweet preparations. The photograph shows Puerto Rican tembleque, a related coconut pudding.',
        image: photo2,
        imageCredit: 'Arnold Gatilao from Oakland, CA, USA, CC BY 2.0',
      },
    ],
    drinks: [
      {
        name: 'Coconut water',
        kind: 'Fresh coconut water',
        detail: 'Water from young coconuts is drunk fresh.',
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
      name: 'Stick dance',
      detail: 'Marshallese performers coordinate stick movements with sung rhythms.',
    },
    {
      name: 'Jōbwa',
      detail: 'A traditional performance combines group movement and chanting.',
    },
    {
      name: 'Bwebwenato',
      detail: 'Oral storytelling preserves community histories and songs.',
    },
    {
      name: 'Church hymns',
      detail: 'Choirs sing in Marshallese and English.',
    },
    {
      name: 'Guitar songs',
      detail: 'String accompaniment supports contemporary island singing.',
    },
  ],
  history: [
    {
      year: '1885',
      event: 'Germany established a protectorate over the Marshall Islands.',
    },
    {
      year: '1914',
      event: 'Japan seized the islands from Germany.',
    },
    {
      year: '1947',
      event: 'The islands became part of the US-administered Trust Territory of the Pacific Islands.',
    },
    {
      year: '1979',
      event: 'The Marshall Islands adopted a constitution.',
    },
    {
      year: '1986',
      event: 'The Compact of Free Association with the United States took effect.',
    },
    {
      year: '1991',
      event: 'The Marshall Islands joined the United Nations.',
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
        text: 'Stick charts represent the interaction of ocean swells with islands.',
      },
      {
        title: 'Canoes',
        text: 'Outrigger sailing canoes connect communities and carry fishers to the reef.',
      },
      {
        title: 'Land tenure',
        text: 'Rights to land traditionally pass through the maternal line.',
      },
      {
        title: 'Basketry',
        text: 'Weavers work with pandanus and coconut fibres.',
      },
      {
        title: 'First birthdays',
        text: 'Families may mark a child’s first birthday with a gathering called a kemem.',
      },
    ],
    source: {
      name: 'Cultural background · Marshall Islands',
      url: 'https://en.wikipedia.org/wiki/Marshall_Islands#Culture',
    },
  },
};
