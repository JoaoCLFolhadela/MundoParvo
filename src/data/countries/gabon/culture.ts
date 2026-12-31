import type { Culture } from '../../types';
import photo0 from './dishes/atanga.jpg';
import photo1 from './dishes/nyembwe.jpg';
import photo2 from './dishes/banana-bread.jpg';
import photo3 from '../ghana/drinks/palmwine.jpg';
import { dress } from './dress';
import { heritage } from './heritage';

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'French and Fang',
        confidence: 'official',
        source: {
          name: 'CIA World Factbook · Gabon',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/gb.json',
        },
      },
      {
        label: 'National day',
        value: '17 August',
        confidence: 'official',
        source: {
          name: 'CIA World Factbook · Gabon',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/gb.json',
        },
      },
      {
        label: 'UNESCO World Heritage sites',
        value: '2',
        confidence: 'official',
        source: {
          name: 'UNESCO · Gabon',
          url: 'https://whc.unesco.org/en/statesparties/ga',
        },
      },
    ],
  },
  dress,
  heritage,
  gastronomy: {
    about: 'Palm nuts, cassava and plantain feature in Gabonese cooking, with fish and chicken served in rich sauces.',
    dishes: [
      {
        course: 'starter',
        name: 'Atanga',
        detail: 'Boiled African plums soften into a buttery savoury snack often eaten with bread.',
        image: photo0,
        imageCredit: 'DiHM, CC BY-SA 4.0',
      },
      {
        course: 'main',
        name: 'Nyembwe',
        detail: 'Palm nuts yield a rich sauce often served with chicken and cassava.',
        image: photo1,
        imageCredit: 'Mabiala serge, CC BY-SA 4.0',
      },
      {
        course: 'dessert',
        name: 'Banana bread',
        detail: 'A sweet loaf uses ripe bananas, a familiar local fruit.',
        image: photo2,
        imageCredit: 'Shisma, CC BY 4.0',
      },
    ],
    drinks: [
      {
        name: 'Palm wine',
        kind: 'Palm sap drink',
        detail: 'Fresh palm sap is sweet and can ferment rapidly.',
        image: photo3,
        imageCredit: 'Dhruvarahjs at ml.wikipedia, CC BY 3.0',
      },
    ],
    ranking: {
      hidden: true,
      reason: 'No verified edition and score.',
    },
  },
  music: [
    {
      name: 'Mvet',
      detail: 'Ekang performers accompany long narrative poems on a stringed instrument.',
    },
    {
      name: 'Bwiti songs',
      detail: 'Initiatory ceremonies use singing, percussion and harp accompaniment.',
    },
    {
      name: 'Ngombi',
      detail: 'The arched harp features in several ceremonial traditions.',
    },
    {
      name: 'Moungongo',
      detail: 'A musical bow is sounded with a vibrating string.',
    },
    {
      name: 'Gabonese zouk',
      detail: 'Artists such as Oliver N’Goma developed a local zouk sound.',
    },
  ],
  history: [
    {
      year: '1472',
      event: 'Portuguese navigators reached the Gabon estuary.',
    },
    {
      year: '1839',
      event: 'French naval officers signed a treaty with local rulers at the estuary.',
    },
    {
      year: '1849',
      event: 'Freed captives from an intercepted slave ship settled at Libreville.',
    },
    {
      year: '1910',
      event: 'Gabon became part of French Equatorial Africa.',
    },
    {
      year: '1960',
      event: 'Gabon gained independence from France.',
    },
    {
      year: '1967',
      event: 'Omar Bongo became president.',
    },
    {
      year: '2023',
      event: 'A military coup removed President Ali Bongo.',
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
        title: 'Languages',
        text: 'French is the official language. Fang, Myene and other languages are also spoken.',
      },
      {
        title: 'Greetings',
        text: 'A greeting often precedes a request or business conversation.',
      },
      {
        title: 'Ceremonies',
        text: 'Family gatherings can include music and dance.',
      },
      {
        title: 'Bwiti',
        text: 'Some communities maintain initiation traditions with distinct rules of participation.',
      },
      {
        title: 'Crafts',
        text: 'Carvers make masks and figures associated with particular communities.',
      },
    ],
    source: {
      name: 'Cultural background · Gabon',
      url: 'https://en.wikipedia.org/wiki/Gabon#Culture',
    },
  },
};
