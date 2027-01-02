import type { Culture } from '../../types';
import photo0 from '../dominica/dishes/coconut-drops.jpg';
import photo1 from './dishes/breadfruit.jpg';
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
        value: 'Nauruan and English',
        confidence: 'official',
        source: {
          name: 'World Factbook · Nauru',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/nr.json',
        },
      },
      {
        label: 'National day',
        value: '31 January',
        confidence: 'official',
        source: {
          name: 'World Factbook · Nauru',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/nr.json',
        },
      },
      {
        label: 'UNESCO World Heritage sites',
        value: '0',
        confidence: 'official',
        source: {
          name: 'UNESCO · Nauru',
          url: 'https://whc.unesco.org/en/statesparties/nr',
        },
      },
    ],
  },
  dress,
  heritage,
  gastronomy: {
    about: 'Fish and coconuts feature in local cooking.',
    dishes: [
      {
        course: 'starter',
        name: 'Coconut flesh',
        detail: 'Fresh coconut is eaten in small pieces.',
        image: photo0,
        imageCredit: 'Ivar Leidus, CC BY-SA 4.0',
      },
      {
        course: 'main',
        name: 'Breadfruit',
        detail:
          'Breadfruit is cooked and served as a starchy food. The photo shows breadfruit slices from the Philippines.',
        image: photo1,
        imageCredit: 'whologwhy, CC BY 2.0',
      },
      {
        course: 'dessert',
        name: 'Coconut pudding',
        detail:
          'Coconut milk makes a rich sweet pudding. The photograph shows Puerto Rican tembleque, a related coconut pudding.',
        image: photo2,
        imageCredit: 'Arnold Gatilao from Oakland, CA, USA, CC BY 2.0',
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
      name: 'Traditional chants',
      detail: 'Nauruan singers preserve local stories and memories in song.',
    },
    {
      name: 'Dance songs',
      detail: 'Groups perform coordinated movements to vocal rhythms.',
    },
    {
      name: 'Body percussion',
      detail: 'Clapping can support the pulse of group singing.',
    },
    {
      name: 'Church hymns',
      detail: 'Christian congregations sing together in worship.',
    },
    {
      name: 'String music',
      detail: 'Guitars accompany contemporary social singing.',
    },
  ],
  history: [
    {
      year: '1888',
      event: 'Germany annexed Nauru.',
    },
    {
      year: '1919',
      event: 'The postwar settlement placed Nauru under a League of Nations mandate.',
    },
    {
      year: '1947',
      event: 'A UN trusteeship replaced the earlier mandate.',
    },
    {
      year: '1968',
      event: 'Nauru became independent.',
    },
    {
      year: '1970',
      event: 'Nauru acquired the phosphate mining assets.',
    },
    {
      year: '1999',
      event: 'Nauru joined the United Nations.',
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
        title: 'Angam Day',
        text: 'The October holiday commemorates the recovery of the Nauruan population.',
      },
      {
        title: 'Frigatebirds',
        text: 'Catching and training frigatebirds is a traditional island skill.',
      },
      {
        title: 'Sport',
        text: 'Australian rules football draws local teams and spectators.',
      },
      {
        title: 'Fishing',
        text: 'Anglers fish both along the reef and in deeper water offshore.',
      },
      {
        title: 'Districts',
        text: 'Community identity is closely tied to the island’s fourteen districts.',
      },
    ],
    source: {
      name: 'Cultural background · Nauru',
      url: 'https://en.wikipedia.org/wiki/Nauru#Culture',
    },
  },
};
