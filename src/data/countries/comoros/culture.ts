import type { Culture } from '../../types';
import photo0 from '../kenya/dishes/samosa.jpg';
import photo1 from './dishes/grilled-fish.jpg';
import photo2 from '../tajikistan/dishes/halva.jpg';
import photo3 from '../maldives/drinks/kurumba.jpg';
import { dress } from './dress';
import { heritage } from './heritage';

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'Comorian, Arabic and French',
        confidence: 'official',
        source: {
          name: 'World Factbook · Comoros',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/cn.json',
        },
      },
      {
        label: 'National day',
        value: '6 July',
        confidence: 'official',
        source: {
          name: 'World Factbook · Comoros',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/cn.json',
        },
      },
      {
        label: 'UNESCO World Heritage sites',
        value: '1',
        confidence: 'official',
        source: {
          name: 'UNESCO · Comoros',
          url: 'https://whc.unesco.org/en/statesparties/km',
        },
      },
    ],
  },
  dress,
  heritage,
  gastronomy: {
    about: 'Comorian rice, seafood and aromatic spices reflect the islands’ Indian Ocean connections.',
    dishes: [
      {
        course: 'starter',
        name: 'Samboussa',
        detail: 'Triangular pastries enclose a savoury filling.',
        image: photo0,
        imageCredit: 'Ryan Snyder, CC BY 2.0',
      },
      {
        course: 'main',
        name: 'Grilled fish',
        detail:
          'Fresh fish from the Indian Ocean is seasoned and grilled. The photograph shows grilled tuna served in Australia.',
        image: photo1,
        imageCredit: 'MDRX, CC BY-SA 4.0',
      },
      {
        course: 'dessert',
        name: 'Halwa',
        detail: 'A sweet cooked confection is served in small pieces.',
        image: photo2,
        imageCredit: 'Shuhrenataxmedov, CC BY-SA 3.0',
      },
    ],
    drinks: [
      {
        name: 'Coconut water',
        kind: 'Fresh coconut water',
        detail: 'Fresh coconut water is drunk from the nut.',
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
      name: 'Twarab',
      detail: 'Comorian ensembles perform songs influenced by the wider Swahili coast.',
    },
    {
      name: 'Debaa',
      detail: 'Women perform coordinated movements and devotional songs.',
    },
    {
      name: 'Mbiwi',
      detail: 'Women dance to the sharp rhythm of striking wooden sticks.',
    },
    {
      name: 'Goma',
      detail: 'Drumming and group dancing feature at social celebrations.',
    },
    {
      name: 'Shigoma',
      detail: 'A traditional dance is accompanied by percussion and singing.',
    },
  ],
  history: [
    {
      year: '1886',
      event: 'France established a protectorate over the Comoros.',
    },
    {
      year: '1912',
      event: 'The islands became a French colony.',
    },
    {
      year: '1975',
      event: 'The Comoros declared independence from France.',
    },
    {
      year: '1978',
      event: 'Ali Soilih was overthrown in a coup.',
    },
    {
      year: '2001',
      event: 'The Fomboni Accords set out a new power-sharing arrangement.',
    },
    {
      year: '2018',
      event: 'A constitutional referendum ended the rotating presidency system.',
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
        title: 'Grand mariage',
        text: 'A series of wedding ceremonies can bring extended families together over several days.',
      },
      {
        title: 'Perfume',
        text: 'Ylang-ylang flowers are distilled for fragrant oil.',
      },
      {
        title: 'Stone towns',
        text: 'Carved doors frame entrances in old Swahili trading quarters.',
      },
      {
        title: 'Scented paste',
        text: 'Some women apply a fragrant sandalwood paste called msindzano.',
      },
      {
        title: 'Island speech',
        text: 'The local forms of Comorian differ between the islands.',
      },
    ],
    source: {
      name: 'Cultural background · Comoros',
      url: 'https://en.wikipedia.org/wiki/Comoros#Culture',
    },
  },
};
