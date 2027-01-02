import type { Culture } from '../../types';
import photo0 from '../palau/dishes/taro-chips.jpg';
import photo1 from './dishes/laplap.jpg';
import photo2 from '../papua-new-guinea/dishes/ripe-bananas.jpg';
import photo3 from '../tonga/drinks/kava.jpg';
import { dress } from './dress';
import { heritage } from './heritage';

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'Bislama, English and French',
        confidence: 'official',
        source: {
          name: 'World Factbook · Vanuatu',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/nh.json',
        },
      },
      {
        label: 'National day',
        value: '30 July',
        confidence: 'official',
        source: {
          name: 'World Factbook · Vanuatu',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/nh.json',
        },
      },
      {
        label: 'UNESCO World Heritage sites',
        value: '1',
        confidence: 'official',
        source: {
          name: 'UNESCO · Vanuatu',
          url: 'https://whc.unesco.org/en/statesparties/vu',
        },
      },
    ],
  },
  dress,
  heritage,
  gastronomy: {
    about: 'Vanuatu’s traditional cooking relies on root crops and coconut.',
    dishes: [
      {
        course: 'starter',
        name: 'Taro chips',
        detail: 'Thin slices of taro are fried for a crisp snack.',
        image: photo0,
        imageCredit: 'Fumikas Sagisavas, CC0',
      },
      {
        course: 'main',
        name: 'Laplap',
        detail: 'Grated root vegetables are covered in coconut milk and baked in an earth oven.',
        image: photo1,
        imageCredit: 'Lenzo Nimoho, CC BY-SA 4.0',
      },
      {
        course: 'dessert',
        name: 'Ripe bananas',
        detail: 'Sweet varieties of banana are eaten fresh. The image compares banana varieties.',
        image: photo2,
        imageCredit: 'TimothyPilgrim, CC BY-SA 3.0',
      },
    ],
    drinks: [
      {
        name: 'Kava',
        kind: 'Root infusion',
        detail: 'Pounded kava roots are mixed with water for a traditional drink.',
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
      name: 'String bands',
      detail: 'Acoustic guitars and ukuleles accompany songs in Vanuatu.',
    },
    {
      name: 'Water music',
      detail: 'Women on Gaua perform intricate rhythms by striking water.',
    },
    {
      name: 'Slit drums',
      detail: 'Carved wooden drums are played in ritual and musical settings.',
    },
    {
      name: 'Rom dance',
      detail: 'Masked performers dance to percussion and singing on Ambrym.',
    },
    {
      name: 'Church singing',
      detail: 'Congregations sing hymns in local languages and Bislama.',
    },
  ],
  history: [
    {
      year: '1606',
      event: 'An expedition led by Pedro Fernandes de Queirós reached Espiritu Santo.',
    },
    {
      year: '1906',
      event: 'France and Britain established the New Hebrides condominium.',
    },
    {
      year: '1942',
      event: 'Allied forces established bases in the New Hebrides.',
    },
    {
      year: '1971',
      event: 'The New Hebrides Cultural Association was founded.',
    },
    {
      year: '1980',
      event: 'Vanuatu gained independence.',
    },
    {
      year: '2008',
      event: "Chief Roi Mata's Domain entered the UNESCO World Heritage List.",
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
        title: 'Kastom',
        text: 'The term covers local practices and knowledge that differ from island to island.',
      },
      {
        title: 'Nakamal',
        text: 'A meeting place can serve both community discussion and kava drinking.',
      },
      {
        title: 'Land diving',
        text: 'On southern Pentecost, men jump from wooden towers with vines fastened to their ankles.',
      },
      {
        title: 'Sand drawings',
        text: 'Artists trace intricate designs in a continuous line on the ground.',
      },
      {
        title: 'Village exchange',
        text: 'Pigs and woven mats are exchanged at ceremonies in several communities.',
      },
    ],
    source: {
      name: 'Cultural background · Vanuatu',
      url: 'https://en.wikipedia.org/wiki/Vanuatu#Culture',
    },
  },
};
