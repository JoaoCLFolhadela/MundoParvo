import type { Culture } from '../../types';
import photo0 from './dishes/ota-ika.jpg';
import photo1 from './dishes/lu-pulu.jpg';
import photo2 from '../dominica/dishes/coconut-drops.jpg';
import photo3 from './drinks/kava.jpg';
import { dress } from './dress';
import { heritage } from './heritage';

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'Tongan and English',
        confidence: 'official',
        source: {
          name: 'World Factbook · Tonga',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/tn.json',
        },
      },
      {
        label: 'National day',
        value: '4 July',
        confidence: 'official',
        source: {
          name: 'World Factbook · Tonga',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/tn.json',
        },
      },
      {
        label: 'UNESCO World Heritage sites',
        value: '0',
        confidence: 'official',
        source: {
          name: 'UNESCO · Tonga',
          url: 'https://whc.unesco.org/en/statesparties/to',
        },
      },
    ],
  },
  dress,
  heritage,
  gastronomy: {
    about: 'Tongan cooking features root crops, coconut and seafood.',
    dishes: [
      {
        course: 'starter',
        name: 'Ota ika',
        detail:
          'Raw fish is marinated in citrus juice and coconut milk. The photo shows a related Polynesian preparation.',
        image: photo0,
        imageCredit: 'Eric Chan, CC BY 2.0',
      },
      {
        course: 'main',
        name: 'Lu pulu',
        detail:
          'Coconut milk and meat are wrapped in taro leaves and cooked until tender. The photograph shows a related taro-leaf dish.',
        image: photo1,
        imageCredit: 'Chedlund808, CC BY-SA 4.0',
      },
      {
        course: 'dessert',
        name: 'Fresh coconut',
        detail:
          'Soft strips of flesh are scooped out of young coconuts. The image shows the coconut before preparation.',
        image: photo2,
        imageCredit: 'Ivar Leidus, CC BY-SA 4.0',
      },
    ],
    drinks: [
      {
        name: 'Kava',
        kind: 'Root infusion',
        detail: 'A drink made from kava root is shared ceremonially.',
        image: photo3,
        imageCredit: 'Sheminghui.WU, CC BY-SA 4.0',
      },
    ],
    ranking: {
      hidden: true,
      reason: 'No verified edition and score.',
    },
  },
  music: [
    {
      name: 'Lakalaka',
      detail: 'Large groups perform choreographed movements with sung speeches.',
    },
    {
      name: "Mā'ulu'ulu",
      detail: 'Seated dancers perform coordinated hand movements to singing.',
    },
    {
      name: 'Tauʻolunga',
      detail: 'A solo dancer performs measured gestures to song.',
    },
    {
      name: 'Meʻetuʻupaki',
      detail: 'A standing dance uses paddles in coordinated movements.',
    },
    {
      name: 'Fangufangu',
      detail: 'A nose flute is a traditional Tongan instrument.',
    },
  ],
  history: [
    {
      year: '1773',
      event: 'James Cook visited Tonga during his second Pacific voyage.',
    },
    {
      year: '1845',
      event: 'Tāufaʻāhau united Tonga under his rule.',
    },
    {
      year: '1875',
      event: 'Tonga adopted its constitution.',
    },
    {
      year: '1900',
      event: 'Tonga became a British protected state.',
    },
    {
      year: '1970',
      event: 'Tonga ended its protected status.',
    },
    {
      year: '2010',
      event: 'Tonga held its first election under major constitutional reforms.',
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
        title: 'Kava circles',
        text: 'Participants sit together as a server distributes cups in a recognised order.',
      },
      {
        title: 'Ngatu',
        text: 'Groups beat and join barkcloth sheets for weddings, funerals and gifts.',
      },
      {
        title: 'Sunday',
        text: 'Religious observance shapes business hours and public activity on Sundays.',
      },
      {
        title: 'Respect',
        text: 'Dress and forms of address vary with rank and family relationships.',
      },
      {
        title: 'Gifts',
        text: 'Fine mats and food are exchanged at major family events.',
      },
    ],
    source: {
      name: 'Cultural background · Tonga',
      url: 'https://en.wikipedia.org/wiki/Tonga#Culture',
    },
  },
};
