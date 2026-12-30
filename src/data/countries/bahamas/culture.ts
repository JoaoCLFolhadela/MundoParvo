import type { Culture } from '../../types';
import photo0 from './dishes/conch-salad.jpg';
import photo1 from './dishes/cracked-conch.jpg';
import photo2 from './dishes/guava-duff.jpg';
import photo3 from './drinks/goombay-smash.jpg';
import { dress } from './dress';
import { heritage } from './heritage';

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'English and Bahamian Creole',
        confidence: 'official',
        source: {
          name: 'CIA World Factbook · Bahamas',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/bf.json',
        },
      },
      {
        label: 'National day',
        value: '10 July',
        confidence: 'official',
        source: {
          name: 'CIA World Factbook · Bahamas',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/bf.json',
        },
      },
      {
        label: 'UNESCO World Heritage sites',
        value: '0',
        confidence: 'official',
        source: {
          name: 'UNESCO · Bahamas',
          url: 'https://whc.unesco.org/en/statesparties/bs',
        },
      },
    ],
  },
  dress,
  heritage,
  gastronomy: {
    about: 'Conch is chopped raw with citrus, fried in batter or served cracked and breaded with peas and rice.',
    dishes: [
      {
        course: 'starter',
        name: 'Conch salad',
        detail: 'Fresh conch is diced with onion, tomato, peppers and citrus juice.',
        image: photo0,
        imageCredit: 'Hannah On The Go, CC BY 3.0',
      },
      {
        course: 'main',
        name: 'Cracked conch',
        detail: 'Tenderised conch is coated and fried, then served with peas and rice.',
        image: photo1,
        imageCredit: ' (WT-shared) Jpatokal at wts wikivoyage, CC BY-SA 4.0',
      },
      {
        course: 'dessert',
        name: 'Guava duff',
        detail: 'Guava is rolled into a dough that cooks in steam or hot water and is sliced under a rich sauce.',
        image: photo2,
        imageCredit: 'LittleT889, CC BY 4.0',
      },
    ],
    drinks: [
      {
        name: 'Goombay Smash',
        kind: 'Cocktail',
        detail: 'A rum and pineapple drink associated with Green Turtle Cay in the Abacos.',
        image: photo3,
        imageCredit: 'Sarah Kelemen Garber from New York, CC BY 2.0',
      },
    ],
    ranking: {
      hidden: true,
      reason: 'No verified edition and score.',
    },
  },
  music: [
    {
      name: 'Rake and scrape',
      detail: 'A metal saw supplies a rasping beat.',
    },
    {
      name: 'Junkanoo',
      detail: 'Cowbells and goatskin drums propel street processions.',
    },
    {
      name: 'Goombay',
      detail: 'The name refers both to a drum and to dance music.',
    },
    {
      name: 'Rhyming spirituals',
      detail: 'A lead voice improvises over group singing.',
    },
    {
      name: 'Quadrille',
      detail: 'Couples dance figures to local string and accordion music.',
    },
  ],
  history: [
    {
      year: '1492',
      event: 'Columbus landed on the Lucayan island of Guanahani.',
    },
    {
      year: '1648',
      event: 'English settlers established a community on Eleuthera.',
    },
    {
      year: '1718',
      event: 'Woodes Rogers arrived to suppress piracy.',
    },
    {
      year: '1838',
      event: 'Apprenticeship ended after emancipation.',
    },
    {
      year: '1967',
      event: 'Majority rule began.',
    },
    {
      year: '1973',
      event: 'The Bahamas became independent.',
    },
    {
      year: '2019',
      event: 'Hurricane Dorian devastated Abaco and Grand Bahama.',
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
        title: 'Shacks',
        text: 'Junkanoo groups call their workshops shacks. Members build costumes together over many months.',
      },
      {
        title: 'Rush-out',
        text: 'Groups parade to drums and cowbells on Boxing Day and New Year’s Day.',
      },
      {
        title: 'Regattas',
        text: 'Island communities gather to race traditional sailing sloops.',
      },
      {
        title: 'Straw work',
        text: 'Plaited palm strips become baskets and bags for use at home and for sale.',
      },
      {
        title: 'Fish fry',
        text: 'Waterside stalls offer conch, fish and side dishes at communal tables.',
      },
    ],
    source: {
      name: 'Cultural background · Bahamas',
      url: 'https://en.wikipedia.org/wiki/Bahamas#Culture',
    },
  },
};
