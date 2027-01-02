import type { Culture } from '../../types';
import photo0 from './dishes/saltfish-fritters.jpg';
import photo1 from './dishes/crab-back.jpg';
import photo2 from './dishes/coconut-drops.jpg';
import photo3 from '../belize/drinks/sorrel.jpg';
import { dress } from './dress';
import { heritage } from './heritage';

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'English and Dominican Creole',
        confidence: 'official',
        source: {
          name: 'World Factbook · Dominica',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/do.json',
        },
      },
      {
        label: 'National day',
        value: '3 November',
        confidence: 'official',
        source: {
          name: 'World Factbook · Dominica',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/do.json',
        },
      },
      {
        label: 'UNESCO World Heritage sites',
        value: '1',
        confidence: 'official',
        source: {
          name: 'UNESCO · Dominica',
          url: 'https://whc.unesco.org/en/statesparties/dm',
        },
      },
    ],
  },
  dress,
  heritage,
  gastronomy: {
    about: 'Dominican Creole cooking draws on local root crops, greens and seafood.',
    dishes: [
      {
        course: 'starter',
        name: 'Saltfish fritters',
        detail:
          'Pieces of salt cod are folded into batter and fried until crisp. The pictured fritters are Jamaican stamp and go.',
        image: photo0,
        imageCredit: 'Xaymacan, CC BY-SA 4.0',
      },
      {
        course: 'main',
        name: 'Crab back',
        detail: 'Seasoned land crab is served in its shell. The photograph shows a Louisiana version of stuffed crab.',
        image: photo1,
        imageCredit: 'Quinn Dombrowski, CC BY-SA 2.0',
      },
      {
        course: 'dessert',
        name: 'Coconut drops',
        detail:
          'Coconut pieces are cooked with sugar into a chewy sweet. The image shows the coconut before preparation.',
        image: photo2,
        imageCredit: 'Ivar Leidus, CC BY-SA 4.0',
      },
    ],
    drinks: [
      {
        name: 'Sorrel drink',
        kind: 'Hibiscus drink',
        detail: 'Hibiscus sepals are steeped and sweetened.',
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
      name: 'Bouyon',
      detail: 'A fast dance style blends traditional rhythms with electronic sounds.',
    },
    {
      name: 'Cadence-lypso',
      detail: 'Dominican bands developed a dance style combining regional influences.',
    },
    {
      name: 'Bèlè',
      detail: 'Drumming, singing and dancing accompany rural celebrations.',
    },
    {
      name: 'Lapo kabwit',
      detail: 'Goatskin drums provide a driving pulse for dancing.',
    },
    {
      name: 'Calypso',
      detail: 'Carnival singers perform topical songs and competitions.',
    },
  ],
  history: [
    {
      year: '1763',
      event: 'France ceded Dominica to Britain.',
    },
    {
      year: '1834',
      event: 'Emancipation took effect in the British Caribbean.',
    },
    {
      year: '1967',
      event: 'Dominica became a British associated state.',
    },
    {
      year: '1978',
      event: 'Dominica gained independence.',
    },
    {
      year: '1979',
      event: 'Hurricane David devastated Dominica.',
    },
    {
      year: '2017',
      event: 'Hurricane Maria struck the island.',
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
        title: 'Kalinago weaving',
        text: 'Artisans use larouma reeds to weave patterned baskets.',
      },
      {
        title: 'Creole Day',
        text: 'Schools and workplaces celebrate Creole heritage with local food and dress.',
      },
      {
        title: 'Storytelling',
        text: 'Stories about the trickster Compère Lapin circulate in Kwéyòl.',
      },
      {
        title: 'Mas Dominik',
        text: 'Street processions and traditional masquerades precede Lent.',
      },
      {
        title: 'Village feasts',
        text: 'Patron saint celebrations bring residents and returning relatives together.',
      },
    ],
    source: {
      name: 'Cultural background · Dominica',
      url: 'https://en.wikipedia.org/wiki/Dominica#Culture',
    },
  },
};
