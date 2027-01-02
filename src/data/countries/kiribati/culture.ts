import type { Culture } from '../../types';
import photo0 from '../dominica/dishes/coconut-drops.jpg';
import photo1 from '../comoros/dishes/grilled-fish.jpg';
import photo2 from './dishes/breadfruit.jpg';
import photo3 from '../maldives/drinks/kurumba.jpg';
import { dress } from './dress';
import { heritage } from './heritage';

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'Gilbertese and English',
        confidence: 'official',
        source: {
          name: 'World Factbook · Kiribati',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/kr.json',
        },
      },
      {
        label: 'National day',
        value: '12 July',
        confidence: 'official',
        source: {
          name: 'World Factbook · Kiribati',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/kr.json',
        },
      },
      {
        label: 'UNESCO World Heritage sites',
        value: '1',
        confidence: 'official',
        source: {
          name: 'UNESCO · Kiribati',
          url: 'https://whc.unesco.org/en/statesparties/ki',
        },
      },
    ],
  },
  dress,
  heritage,
  gastronomy: {
    about: 'Fish, coconut and breadfruit are important island foods.',
    dishes: [
      {
        course: 'starter',
        name: 'Coconut flesh',
        detail: 'Fresh coconut flesh is cut into small pieces.',
        image: photo0,
        imageCredit: 'Ivar Leidus, CC BY-SA 4.0',
      },
      {
        course: 'main',
        name: 'Tuna',
        detail: 'Fresh tuna is eaten cooked or raw. The photograph shows grilled tuna served in Australia.',
        image: photo1,
        imageCredit: 'MDRX, CC BY-SA 4.0',
      },
      {
        course: 'dessert',
        name: 'Breadfruit',
        detail: 'Ripe breadfruit develops a softer texture and sweeter flavour. The fruit can be roasted.',
        image: photo2,
        imageCredit: 'Hans Hillewaert, CC BY-SA 3.0',
      },
    ],
    drinks: [
      {
        name: 'Coconut water',
        kind: 'Fresh coconut water',
        detail: 'Fresh young coconuts provide a local drink.',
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
      name: 'Te ruoia',
      detail: 'Singers perform coordinated group dances and songs.',
    },
    {
      name: 'Te kabuti',
      detail: 'Women perform this dance form with coordinated movements.',
    },
    {
      name: 'Te riri ni mwaie',
      detail: 'A fringed dancing skirt moves in time with performers.',
    },
    {
      name: 'Body percussion',
      detail: 'Clapping and stamping mark the pulse of dance songs.',
    },
    {
      name: 'Church hymns',
      detail: 'Congregations sing in Gilbertese and English.',
    },
  ],
  history: [
    {
      year: '1892',
      event: 'Britain declared a protectorate over the Gilbert and Ellice Islands.',
    },
    {
      year: '1900',
      event: 'Banaba was annexed to the protectorate.',
    },
    {
      year: '1916',
      event: 'The protectorate became a British colony.',
    },
    {
      year: '1974',
      event: 'The Ellice Islands voted to separate from the colony.',
    },
    {
      year: '1977',
      event: 'The Gilbert Islands became self-governing.',
    },
    {
      year: '1979',
      event: 'Kiribati gained independence.',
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
        title: 'Maneaba',
        text: 'Community meetings take place under the broad roof of a shared meeting house.',
      },
      {
        title: 'Seating',
        text: 'Family groups have customary places within a maneaba.',
      },
      {
        title: 'Canoes',
        text: 'Outrigger canoes carry fishers between lagoon and ocean.',
      },
      {
        title: 'Babai',
        text: 'Growers dig pits to cultivate giant swamp taro near the freshwater lens.',
      },
      {
        title: 'Weaving',
        text: 'Pandanus leaves are dried and plaited into mats.',
      },
    ],
    source: {
      name: 'Cultural background · Kiribati',
      url: 'https://en.wikipedia.org/wiki/Kiribati#Culture',
    },
  },
};
