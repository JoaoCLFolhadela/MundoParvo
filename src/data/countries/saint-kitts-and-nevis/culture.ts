import type { Culture } from '../../types';
import photo0 from '../dominica/dishes/saltfish-fritters.jpg';
import photo1 from './dishes/saltfish-and-dumplings.jpg';
import photo2 from '../jamaica/dishes/gizzada.jpg';
import photo3 from '../belize/drinks/sorrel.jpg';
import { dress } from './dress';
import { heritage } from './heritage';

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'English and Kittitian Creole',
        confidence: 'official',
        source: {
          name: 'World Factbook · Saint Kitts and Nevis',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/sc.json',
        },
      },
      {
        label: 'National day',
        value: '19 September',
        confidence: 'official',
        source: {
          name: 'World Factbook · Saint Kitts and Nevis',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/sc.json',
        },
      },
      {
        label: 'UNESCO World Heritage sites',
        value: '1',
        confidence: 'official',
        source: {
          name: 'UNESCO · Saint Kitts and Nevis',
          url: 'https://whc.unesco.org/en/statesparties/kn',
        },
      },
    ],
  },
  dress,
  heritage,
  gastronomy: {
    about: 'Saltfish and local ground provisions feature in island meals.',
    dishes: [
      {
        course: 'starter',
        name: 'Saltfish fritters',
        detail:
          'Seasoned saltfish batter is fried into small fritters. The pictured fritters are Jamaican stamp and go.',
        image: photo0,
        imageCredit: 'Xaymacan, CC BY-SA 4.0',
      },
      {
        course: 'main',
        name: 'Saltfish and dumplings',
        detail:
          'Salt cod is served with flour dumplings and vegetables. The photo shows the salted cod before cooking.',
        image: photo1,
        imageCredit: 'Sitomon, CC BY-SA 2.0',
      },
      {
        course: 'dessert',
        name: 'Coconut tart',
        detail: 'Sweet coconut filling is baked in pastry. The pictured gizzada is a Jamaican coconut tart.',
        image: photo2,
        imageCredit: 'Xaymacan, CC BY-SA 4.0',
      },
    ],
    drinks: [
      {
        name: 'Sorrel drink',
        kind: 'Hibiscus drink',
        detail: 'Hibiscus makes a bright red sweetened drink.',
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
      name: 'String bands',
      detail: 'Acoustic guitars accompany social songs in the islands.',
    },
    {
      name: 'Christmas sports',
      detail: 'Masqueraders perform music and dance in seasonal celebrations.',
    },
    {
      name: 'Masquerade music',
      detail: 'Drums and fifes accompany traditional costumed performers.',
    },
    {
      name: 'Calypso',
      detail: 'Singers perform topical songs during Carnival.',
    },
    {
      name: 'Steelpan',
      detail: 'Tuned steel drums provide melodies at festivals.',
    },
  ],
  history: [
    {
      year: '1623',
      event: 'English settlement began on Saint Kitts.',
    },
    {
      year: '1713',
      event: 'France ceded Saint Kitts to Britain under the Treaty of Utrecht.',
    },
    {
      year: '1967',
      event: 'Saint Christopher-Nevis-Anguilla became a British associated state.',
    },
    {
      year: '1980',
      event: 'Anguilla formally separated from Saint Kitts and Nevis.',
    },
    {
      year: '1983',
      event: 'Saint Kitts and Nevis gained independence.',
    },
    {
      year: '1998',
      event: 'A referendum on Nevisian secession fell short of the required majority.',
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
        title: 'Sugar Mas',
        text: 'Carnival celebrations span Christmas and New Year on Saint Kitts.',
      },
      {
        title: 'Culturama',
        text: 'Nevis celebrates its cultural heritage around the August emancipation holiday.',
      },
      {
        title: 'Masquerade',
        text: 'Performers in tall feathered headdresses dance through the streets.',
      },
      {
        title: 'Cricket',
        text: 'Warner Park in Basseterre hosts international matches.',
      },
      {
        title: 'Railway',
        text: 'A former sugar railway now carries visitors along the coast.',
      },
    ],
    source: {
      name: 'Cultural background · Saint Kitts and Nevis',
      url: 'https://en.wikipedia.org/wiki/Saint_Kitts_and_Nevis#Culture',
    },
  },
};
