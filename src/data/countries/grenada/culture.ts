import type { Culture } from '../../types';
import photo0 from '../dominica/dishes/saltfish-fritters.jpg';
import photo1 from './dishes/oil-down.jpg';
import photo2 from './dishes/nutmeg-ice-cream.jpg';
import photo3 from '../belize/drinks/sorrel.jpg';
import { dress } from './dress';
import { heritage } from './heritage';

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'English and Grenadian Creole',
        confidence: 'official',
        source: {
          name: 'World Factbook · Grenada',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/gj.json',
        },
      },
      {
        label: 'National day',
        value: '7 February',
        confidence: 'official',
        source: {
          name: 'World Factbook · Grenada',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/gj.json',
        },
      },
      {
        label: 'UNESCO World Heritage sites',
        value: '0',
        confidence: 'official',
        source: {
          name: 'UNESCO · Grenada',
          url: 'https://whc.unesco.org/en/statesparties/gd',
        },
      },
    ],
  },
  dress,
  heritage,
  gastronomy: {
    about: 'Breadfruit and fragrant nutmeg feature in island cooking.',
    dishes: [
      {
        course: 'starter',
        name: 'Saltfish fritters',
        detail:
          'Small seasoned saltfish fritters are fried until crisp. The pictured fritters are Jamaican stamp and go.',
        image: photo0,
        imageCredit: 'Xaymacan, CC BY-SA 4.0',
      },
      {
        course: 'main',
        name: 'Oil down',
        detail: 'Breadfruit, coconut milk and seasoned meat cook together in one pot.',
        image: photo1,
        imageCredit: 'St. Georges U. S. Embassy, Public domain',
      },
      {
        course: 'dessert',
        name: 'Nutmeg ice cream',
        detail: 'Nutmeg flavours a creamy frozen dessert. The photograph illustrates plain ice cream.',
        image: photo2,
        imageCredit: 'Steven Depolo, CC BY 2.0',
      },
    ],
    drinks: [
      {
        name: 'Sorrel drink',
        kind: 'Hibiscus drink',
        detail: 'Hibiscus is steeped with spices and sweetened.',
        image: photo3,
        imageCredit: 'Emna Mizouni, CC BY-SA 4.0',
      },
    ],
    ranking: {
      hidden: true,
      reason: 'No verified edition and score.',
    },
  },
  music: [
    {
      name: 'Calypso',
      detail: 'Carnival performers sing witty songs about public affairs.',
    },
    {
      name: 'Soca',
      detail: 'Dance music provides a fast beat for Carnival celebrations.',
    },
    {
      name: 'String bands',
      detail: 'Acoustic instruments accompany social dances and songs.',
    },
    {
      name: 'Steelpan',
      detail: 'Tuned steel drums play melodies in ensemble performances.',
    },
    {
      name: 'Big Drum dance',
      detail: "Drumming and singing accompany Carriacou's ceremonial dances.",
    },
  ],
  history: [
    {
      year: '1498',
      event: 'Columbus sighted Grenada during his third voyage.',
    },
    {
      year: '1650',
      event: 'French settlers established a permanent settlement.',
    },
    {
      year: '1763',
      event: 'France ceded Grenada to Britain.',
    },
    {
      year: '1974',
      event: 'Grenada became independent.',
    },
    {
      year: '1979',
      event: 'The New Jewel Movement took power.',
    },
    {
      year: '1983',
      event: "US and Caribbean forces intervened after Maurice Bishop's overthrow and death.",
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
        title: 'Spicemas',
        text: 'Carnival takes place in August and includes early-morning J’ouvert processions.',
      },
      {
        title: 'Jab Jab',
        text: 'Revellers cover themselves in dark oil and carry chains in a masquerade rooted in the history of slavery.',
      },
      {
        title: 'Boatbuilding',
        text: 'Wooden sailing vessels are built on Carriacou and Petite Martinique.',
      },
      {
        title: 'Shakespeare Mas',
        text: 'Carriacou performers recite lines from Julius Caesar during Carnival.',
      },
      {
        title: 'Spice trade',
        text: 'Nutmeg and mace come from different parts of the same fruit.',
      },
    ],
    source: {
      name: 'Cultural background · Grenada',
      url: 'https://en.wikipedia.org/wiki/Grenada#Culture',
    },
  },
};
