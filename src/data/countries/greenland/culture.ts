import type { Culture } from '../../types';
import photo0 from './dishes/mattak.jpg';
import photo1 from './dishes/dried-fish.jpg';
import photo2 from './dishes/celebration-cake.jpg';
import photo3 from './drinks/coffee.jpg';
import { dress } from './dress';
import { heritage } from './heritage';

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'Greenlandic and Danish',
        confidence: 'official',
        source: {
          name: 'World Factbook · Greenland',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/north-america/gl.json',
        },
      },
      {
        label: 'National day',
        value: '21 June',
        confidence: 'official',
        source: {
          name: 'World Factbook · Greenland',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/north-america/gl.json',
        },
      },
      {
        label: 'UNESCO World Heritage sites',
        value: '3',
        confidence: 'official',
        source: {
          name: 'UNESCO · Greenland',
          url: 'https://whc.unesco.org/en/statesparties/dk',
        },
      },
    ],
  },
  dress,
  heritage,
  gastronomy: {
    about: 'Fish, seal and other local foods reflect Arctic conditions.',
    dishes: [
      {
        course: 'starter',
        name: 'Mattak',
        detail: 'Whale skin and blubber are sliced into bite-sized pieces.',
        image: photo0,
        imageCredit: 'Lisa Risager, CC BY-SA 2.0',
      },
      {
        course: 'main',
        name: 'Dried fish',
        detail: 'Small fish such as capelin are hung or spread out to dry in the cool air.',
        image: photo1,
        imageCredit: 'Kim Hansen, CC BY-SA 3.0',
      },
      {
        course: 'dessert',
        name: 'Celebration cake',
        detail:
          'Families serve coffee and cakes at a kaffemik to mark birthdays and other milestones. The photo shows a Danish birthday cake.',
        image: photo2,
        imageCredit: 'Malene Thyssen, CC BY-SA 3.0',
      },
    ],
    drinks: [
      {
        name: 'Coffee',
        kind: 'Coffee',
        detail: 'Coffee is served during social gatherings and celebrations.',
        image: photo3,
        imageCredit: 'Bex Walton, CC BY 2.0',
      },
    ],
    ranking: {
      hidden: true,
      reason: 'No verified edition and score.',
    },
  },
  music: [
    {
      name: 'Inuit drum dancing',
      detail: 'A frame drum accompanies songs and expressive movement.',
    },
    {
      name: 'Mask dance',
      detail: 'A performer uses facial expressions and movement in Greenlandic traditions.',
    },
    {
      name: 'Katajjaq',
      detail: 'Partners exchange rhythmic throat sounds in Inuit vocal games.',
    },
    {
      name: 'Kalaallit songs',
      detail: 'Greenlandic-language songs range from hymns to popular music.',
    },
    {
      name: 'Choral singing',
      detail: 'Community choirs perform traditional and contemporary repertoire.',
    },
  ],
  history: [
    {
      year: '1721',
      event: 'Hans Egede established a Danish-Norwegian mission in Greenland.',
    },
    {
      year: '1953',
      event: "Greenland became part of the Danish realm under Denmark's revised constitution.",
    },
    {
      year: '1973',
      event: 'Greenland joined the European Economic Community with Denmark.',
    },
    {
      year: '1979',
      event: 'Home rule took effect.',
    },
    {
      year: '1985',
      event: 'Greenland withdrew from the European Economic Community.',
    },
    {
      year: '2009',
      event: 'The Self-Government Act came into force.',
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
        title: 'Kaffemik',
        text: 'Families open their homes for coffee and cake to mark personal milestones.',
      },
      {
        title: 'Kayaks',
        text: 'The qajaq developed as a narrow hunting craft for Arctic waters.',
      },
      {
        title: 'Dog sleds',
        text: 'Teams of Greenland dogs still travel over snow and ice in northern and eastern districts.',
      },
      {
        title: 'Carving',
        text: 'Artists carve small figures called tupilait from materials including bone and antler.',
      },
      {
        title: 'Winter sun',
        text: 'Communities above the Arctic Circle celebrate the return of daylight after the polar night.',
      },
    ],
    source: {
      name: 'Cultural background · Greenland',
      url: 'https://en.wikipedia.org/wiki/Greenland#Culture',
    },
  },
};
