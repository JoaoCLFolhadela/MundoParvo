import type { Culture } from '../../types';
import photo0 from '../barbados/dishes/fish-cakes.jpg';
import photo1 from '../barbados/dishes/cou-cou.jpg';
import photo2 from '../barbados/dishes/gizzada.jpg';
import photo3 from './drinks/pineapple-juice.jpg';
import { dress } from './dress';
import { heritage } from './heritage';

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'English and Antiguan Creole',
        confidence: 'official',
        source: {
          name: 'World Factbook · Antigua and Barbuda',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/ac.json',
        },
      },
      {
        label: 'National day',
        value: '1 November',
        confidence: 'official',
        source: {
          name: 'World Factbook · Antigua and Barbuda',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/ac.json',
        },
      },
      {
        label: 'UNESCO World Heritage sites',
        value: '1',
        confidence: 'official',
        source: {
          name: 'UNESCO · Antigua and Barbuda',
          url: 'https://whc.unesco.org/en/statesparties/ag',
        },
      },
    ],
  },
  dress,
  heritage,
  gastronomy: {
    about: 'Antiguan and Barbudan cooking combines cornmeal, root vegetables and salted fish.',
    dishes: [
      {
        course: 'starter',
        name: 'Saltfish fritters',
        detail:
          'Saltfish is mixed into a seasoned batter and fried in small portions. The photo shows a Barbadian fish cake.',
        image: photo0,
        imageCredit: 'Jon Sullivan, Public domain',
      },
      {
        course: 'main',
        name: 'Fungi and pepperpot',
        detail:
          'Cornmeal fungi is served with a slow-cooked vegetable and meat stew. The image shows cou-cou, a related Caribbean cornmeal dish.',
        image: photo1,
        imageCredit: 'KINGBROBLOXZZZ, CC BY-SA 4.0',
      },
      {
        course: 'dessert',
        name: 'Coconut tart',
        detail:
          'A pastry shell holds a sweet coconut filling. The pictured coconut tart is a regional example from Barbados.',
        image: photo2,
        imageCredit: 'The original uploader was ChildofMidnight at English Wikipedia ., CC BY 2.0',
      },
    ],
    drinks: [
      {
        name: 'Pineapple juice',
        kind: 'Pineapple juice',
        detail: 'Juice of the local black pineapple is a refreshing drink.',
        image: photo3,
        imageCredit: 'El Mono Español, CC BY-SA 4.0',
      },
    ],
    ranking: {
      hidden: true,
      reason: 'No verified edition and score.',
    },
  },
  music: [
    {
      name: 'Benna',
      detail: 'Antiguan singers use topical lyrics to comment on community events.',
    },
    {
      name: 'Calypso',
      detail: 'Singers tell stories and comment on public life over a dance rhythm.',
    },
    {
      name: 'Steelpan',
      detail: 'Steel bands play tuned drums at Carnival.',
    },
    {
      name: 'Soca',
      detail: 'Fast dance rhythms feature in Carnival performances.',
    },
    {
      name: 'Gospel',
      detail: 'Church choirs sing in harmony during worship.',
    },
  ],
  history: [
    {
      year: '1493',
      event: 'Columbus reached Antigua on his second voyage.',
    },
    {
      year: '1632',
      event: 'English settlers established a colony on Antigua.',
    },
    {
      year: '1834',
      event: 'The abolition of slavery began in the British colonies.',
    },
    {
      year: '1967',
      event: 'Antigua became an associated state of Britain.',
    },
    {
      year: '1981',
      event: 'Antigua and Barbuda became independent.',
    },
    {
      year: '2017',
      event: 'Hurricane Irma devastated Barbuda and forced an evacuation.',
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
        title: 'Carnival',
        text: 'The summer parade commemorates emancipation and brings steel bands and costumed groups into St John’s.',
      },
      {
        title: 'Cricket',
        text: 'The Antigua Recreation Ground is closely associated with batter Viv Richards.',
      },
      {
        title: 'Sailing',
        text: 'Antigua Sailing Week brings racing crews to the south coast.',
      },
      {
        title: 'Sunday gathering',
        text: 'Shirley Heights is known for its Sunday music and barbecue.',
      },
      {
        title: 'Market day',
        text: 'Vendors bring produce from across Antigua to the public market in St John’s.',
      },
    ],
    source: {
      name: 'Cultural background · Antigua and Barbuda',
      url: 'https://en.wikipedia.org/wiki/Antigua_and_Barbuda#Culture',
    },
  },
};
