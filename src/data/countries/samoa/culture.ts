import type { Culture } from '../../types';
import photo0 from '../fiji/dishes/kokoda.jpg';
import photo1 from '../tonga/dishes/lu-pulu.jpg';
import photo2 from '../dominica/dishes/coconut-drops.jpg';
import photo3 from '../tonga/drinks/kava.jpg';
import { dress } from './dress';
import { heritage } from './heritage';

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'Samoan and English',
        confidence: 'official',
        source: {
          name: 'World Factbook · Samoa',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/ws.json',
        },
      },
      {
        label: 'National day',
        value: '1 June',
        confidence: 'official',
        source: {
          name: 'World Factbook · Samoa',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/ws.json',
        },
      },
      {
        label: 'UNESCO World Heritage sites',
        value: '0',
        confidence: 'official',
        source: {
          name: 'UNESCO · Samoa',
          url: 'https://whc.unesco.org/en/statesparties/ws',
        },
      },
    ],
  },
  dress,
  heritage,
  gastronomy: {
    about: 'Samoan cooking features taro leaves, coconut cream and seafood.',
    dishes: [
      {
        course: 'starter',
        name: 'Oka',
        detail: 'Raw fish is marinated with citrus and coconut milk. The photo shows kokoda, the Fijian version.',
        image: photo0,
        imageCredit: 'yuko_ppp2501, CC BY 2.0',
      },
      {
        course: 'main',
        name: 'Palusami',
        detail: 'Taro leaves are baked around coconut cream and onion.',
        image: photo1,
        imageCredit: 'Chedlund808, CC BY-SA 4.0',
      },
      {
        course: 'dessert',
        name: 'Fresh coconut',
        detail:
          'The tender flesh of a young coconut can be scooped from its shell. The image shows the coconut before preparation.',
        image: photo2,
        imageCredit: 'Ivar Leidus, CC BY-SA 4.0',
      },
    ],
    drinks: [
      {
        name: 'Kava',
        kind: 'Root infusion',
        detail: 'Kava is prepared from the root and shared ceremonially.',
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
      name: 'Siva Samoa',
      detail: 'Dancers communicate through expressive hand movements.',
    },
    {
      name: 'Pese',
      detail: 'Songs accompany social gatherings and performances.',
    },
    {
      name: 'Sasa',
      detail: 'A group performs sharp, coordinated movements while seated or standing.',
    },
    {
      name: "Fa'ataupati",
      detail: 'Performers create rhythms by slapping their bodies.',
    },
    {
      name: 'Lali',
      detail: 'A wooden slit drum can be sounded to announce gatherings.',
    },
  ],
  history: [
    {
      year: '1899',
      event: 'Germany, Britain and the United States agreed to partition the Samoan islands.',
    },
    {
      year: '1900',
      event: 'Germany established its administration in western Samoa.',
    },
    {
      year: '1914',
      event: 'New Zealand occupied German Samoa.',
    },
    {
      year: '1962',
      event: 'Western Samoa became independent.',
    },
    {
      year: '1997',
      event: "The constitution changed the country's name to Samoa.",
    },
    {
      year: '2011',
      event: 'Samoa moved across the International Date Line.',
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
        title: 'Faʻa Samoa',
        text: 'Family obligations and village life are central to the Samoan way of life.',
      },
      {
        title: 'Matai',
        text: 'Title holders represent extended families in village affairs.',
      },
      {
        title: 'Fale',
        text: 'Open-sided houses provide space for gatherings and receiving visitors.',
      },
      {
        title: 'ʻAva',
        text: 'A ceremonial drink is presented to guests in a prescribed order.',
      },
      {
        title: 'Tatau',
        text: 'Specialist tattooists work with hand-tapped tools and traditional patterns.',
      },
    ],
    source: {
      name: 'Cultural background · Samoa',
      url: 'https://en.wikipedia.org/wiki/Samoa#Culture',
    },
  },
};
