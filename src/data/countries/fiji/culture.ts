import type { Culture } from '../../types';
import photo0 from './dishes/kokoda.jpg';
import photo1 from './dishes/lovo.jpg';
import photo2 from './dishes/gulab-jamun.jpg';
import photo3 from './drinks/yaqona.jpg';
import { dress } from './dress';
import { heritage } from './heritage';

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'Fijian, English and Fiji Hindi',
        confidence: 'official',
        source: {
          name: 'CIA World Factbook · Fiji',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/fj.json',
        },
      },
      {
        label: 'National day',
        value: '10 October',
        confidence: 'official',
        source: {
          name: 'CIA World Factbook · Fiji',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/fj.json',
        },
      },
      {
        label: 'UNESCO World Heritage sites',
        value: '1',
        confidence: 'official',
        source: {
          name: 'UNESCO · Fiji',
          url: 'https://whc.unesco.org/en/statesparties/fj',
        },
      },
    ],
  },
  dress,
  heritage,
  gastronomy: {
    about: 'Taro, cassava and coconut milk feature in island cooking, alongside Indo-Fijian curries and breads.',
    dishes: [
      {
        course: 'starter',
        name: 'Kokoda',
        detail: 'Fish cured in citrus juice is dressed with coconut milk, onions and chilli.',
        image: photo0,
        imageCredit: 'yuko_ppp2501, CC BY 2.0',
      },
      {
        course: 'main',
        name: 'Lovo',
        detail: 'Food is wrapped in leaves and cooked over heated stones in a covered earth oven.',
        image: photo1,
        imageCredit: 'Jaejay77, CC BY-SA 4.0',
      },
      {
        course: 'dessert',
        name: 'Gulab jamun',
        detail: 'Indo-Fijian families make syrup-soaked sweets for Diwali and weddings. Local versions are often elongated.',
        image: photo2,
        imageCredit: 'Prakrutim, CC BY-SA 4.0',
      },
    ],
    drinks: [
      {
        name: 'Yaqona',
        kind: 'Kava',
        detail: 'The roots of the plant shown are pounded and strained with water for a shared ceremonial drink.',
        image: photo3,
        imageCredit: 'Forest & Kim Starr, CC BY 3.0',
      },
    ],
    ranking: {
      hidden: true,
      reason: 'No verified edition and score.',
    },
  },
  music: [
    {
      name: 'Meke',
      detail: 'Singers and dancers recount stories together.',
    },
    {
      name: 'Lali',
      detail: 'A hollow wooden drum carries signals over long distances.',
    },
    {
      name: 'Serenades',
      detail: 'Groups sing in close harmony with guitars.',
    },
    {
      name: 'Bhajan',
      detail: 'Devotional singing in Indo-Fijian communities.',
    },
    {
      name: 'Farewell song',
      detail: 'Isa Lei is often sung to departing guests.',
    },
  ],
  history: [
    {
      year: '1874',
      event: 'Chiefs cede Fiji to Britain at Levuka.',
    },
    {
      year: '1879',
      event: 'The Leonidas brings the first indentured workers from India.',
    },
    {
      year: '1882',
      event: 'Suva replaces Levuka as capital.',
    },
    {
      year: '1970',
      event: 'Fiji becomes independent.',
    },
    {
      year: '1987',
      event: 'Two military coups lead to a republic.',
    },
    {
      year: '2006',
      event: 'The military takes power again.',
    },
    {
      year: '2013',
      event: 'A new constitution establishes a single parliamentary chamber.',
    },
    {
      year: '2014',
      event: 'Elections restore parliamentary government.',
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
        title: 'Sevusevu',
        text: 'Visitors may present yaqona roots when formally entering a village.',
      },
      {
        title: 'Talanoa',
        text: 'Extended conversation allows participants to share accounts and perspectives.',
      },
      {
        title: 'Solesolevaki',
        text: 'Neighbours pool labour for a shared village task.',
      },
      {
        title: 'Diwali',
        text: 'Lamps and shared sweets mark the festival in Indo-Fijian homes.',
      },
      {
        title: 'Tabua',
        text: 'A polished whale tooth can mark a solemn request or apology.',
      },
    ],
    source: {
      name: 'Cultural background · Fiji',
      url: 'https://en.wikipedia.org/wiki/Fiji#Culture',
    },
  },
};
