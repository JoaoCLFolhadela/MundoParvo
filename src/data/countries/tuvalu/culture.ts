import type { Culture } from '../../types';
import photo0 from '../dominica/dishes/coconut-drops.jpg';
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
        value: 'Tuvaluan and English',
        confidence: 'official',
        source: {
          name: 'World Factbook · Tuvalu',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/tv.json',
        },
      },
      {
        label: 'National day',
        value: '1 October',
        confidence: 'official',
        source: {
          name: 'World Factbook · Tuvalu',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/tv.json',
        },
      },
      {
        label: 'UNESCO World Heritage sites',
        value: '0',
        confidence: 'official',
        source: {
          name: 'UNESCO · Tuvalu',
          url: 'https://whc.unesco.org/en/statesparties/tv',
        },
      },
    ],
  },
  dress,
  heritage,
  gastronomy: {
    about: 'Pulaka, coconut and fish are important atoll foods.',
    dishes: [
      {
        course: 'starter',
        name: 'Coconut flesh',
        detail: 'Fresh coconut is cut into small pieces.',
        image: photo0,
        imageCredit: 'Ivar Leidus, CC BY-SA 4.0',
      },
      {
        course: 'main',
        name: 'Tuna',
        detail: 'Fresh tuna is cooked or served raw. The photograph shows grilled tuna served in Australia.',
        image: photo1,
        imageCredit: 'MDRX, CC BY-SA 4.0',
      },
      {
        course: 'dessert',
        name: 'Coconut pudding',
        detail:
          'Coconut cream is used in sweet puddings. The photograph shows Puerto Rican tembleque, a related coconut pudding.',
        image: photo2,
        imageCredit: 'Arnold Gatilao from Oakland, CA, USA, CC BY 2.0',
      },
    ],
    drinks: [
      {
        name: 'Coconut water',
        kind: 'Fresh coconut water',
        detail: 'Fresh coconut water is drunk from young nuts.',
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
      name: 'Fatele',
      detail: 'Groups sing and dance to a driving rhythm played on a wooden box.',
    },
    {
      name: 'Hiva',
      detail: 'Traditional songs accompany social and ceremonial events.',
    },
    {
      name: 'Te titi tao',
      detail: 'Dancers wear fringed skirts in traditional performances.',
    },
    {
      name: 'Drumming',
      detail: 'Rhythmic accompaniment supports group singing and dance.',
    },
    {
      name: 'Church hymns',
      detail: 'Congregations sing in Tuvaluan and English.',
    },
  ],
  history: [
    {
      year: '1892',
      event: 'Britain declared a protectorate over the Ellice Islands.',
    },
    {
      year: '1916',
      event: 'The Ellice Islands became part of the Gilbert and Ellice Islands Colony.',
    },
    {
      year: '1974',
      event: 'Voters chose separation from the Gilbert Islands.',
    },
    {
      year: '1975',
      event: 'The separate colony adopted the name Tuvalu.',
    },
    {
      year: '1978',
      event: 'Tuvalu gained independence.',
    },
    {
      year: '2000',
      event: 'Tuvalu joined the United Nations.',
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
        title: 'Falekaupule',
        text: 'An island assembly brings elders together to discuss community affairs.',
      },
      {
        title: 'Maneapa',
        text: 'The communal meeting hall hosts feasts and performances.',
      },
      {
        title: 'Pulaka pits',
        text: 'People dig below the surface of an atoll to cultivate giant swamp taro.',
      },
      {
        title: 'Weaving',
        text: 'Pandanus mats are made for household use and ceremonial gifts.',
      },
      {
        title: 'Island ties',
        text: 'Residents of Funafuti maintain associations linked to their home islands.',
      },
    ],
    source: {
      name: 'Cultural background · Tuvalu',
      url: 'https://en.wikipedia.org/wiki/Tuvalu#Culture',
    },
  },
};
