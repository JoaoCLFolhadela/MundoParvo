import type { Culture } from '../../types';
import photo0 from '../barbados/dishes/fish-cakes.jpg';
import photo1 from './dishes/green-fig-and-saltfish.jpg';
import photo2 from './dishes/coconut-cake.jpg';
import photo3 from '../belize/drinks/sorrel.jpg';
import { dress } from './dress';
import { heritage } from './heritage';

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'English and Kwéyòl',
        confidence: 'official',
        source: {
          name: 'World Factbook · Saint Lucia',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/st.json',
        },
      },
      {
        label: 'National day',
        value: '22 February',
        confidence: 'official',
        source: {
          name: 'World Factbook · Saint Lucia',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/st.json',
        },
      },
      {
        label: 'UNESCO World Heritage sites',
        value: '1',
        confidence: 'official',
        source: {
          name: 'UNESCO · Saint Lucia',
          url: 'https://whc.unesco.org/en/statesparties/lc',
        },
      },
    ],
  },
  dress,
  heritage,
  gastronomy: {
    about: 'Green bananas, saltfish and Creole seasonings feature in local meals.',
    dishes: [
      {
        course: 'starter',
        name: 'Accra',
        detail: 'Saltfish is mixed with flour and seasoning and fried. The photo shows a Barbadian fish cake.',
        image: photo0,
        imageCredit: 'Jon Sullivan, Public domain',
      },
      {
        course: 'main',
        name: 'Green fig and saltfish',
        detail:
          'Boiled green bananas are served with salted cod and vegetables. The photo shows a green banana side dish served with chicken.',
        image: photo1,
        imageCredit: 'anaxmedia, CC BY-SA 2.0',
      },
      {
        course: 'dessert',
        name: 'Coconut cake',
        detail: 'A sweet cake is enriched with coconut.',
        image: photo2,
        imageCredit: 'heymrleej, CC BY-SA 2.0',
      },
    ],
    drinks: [
      {
        name: 'Sorrel drink',
        kind: 'Hibiscus drink',
        detail: 'Hibiscus flowers are steeped to make a sweet drink.',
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
      name: 'Kwadril',
      detail: 'A caller guides sets of dancers through a Creole quadrille.',
    },
    {
      name: 'Débòt',
      detail: 'A drummer signals changes in this traditional play-song dance.',
    },
    {
      name: 'Yonbòt',
      detail: 'Singing and dancing form part of this traditional play-song genre.',
    },
    {
      name: 'Soca',
      detail: 'Carnival dancers move to fast, syncopated rhythms.',
    },
    {
      name: 'Dennery Segment',
      detail: 'A modern dance sound combines energetic percussion and electronic production.',
    },
  ],
  history: [
    {
      year: '1814',
      event: 'France ceded Saint Lucia to Britain.',
    },
    {
      year: '1834',
      event: 'Emancipation took effect in the British Caribbean.',
    },
    {
      year: '1958',
      event: 'Saint Lucia joined the short-lived West Indies Federation.',
    },
    {
      year: '1967',
      event: 'Saint Lucia became a British associated state.',
    },
    {
      year: '1979',
      event: 'Saint Lucia gained independence.',
    },
    {
      year: '1992',
      event: 'Saint Lucia held its first jazz festival.',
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
        title: 'La Rose',
        text: 'Members of a flower society celebrate the rose with songs and a ceremonial court.',
      },
      {
        title: 'La Marguerite',
        text: 'A second flower society holds its own feast in October.',
      },
      {
        title: 'Jounen Kwéyòl',
        text: 'Creole Day highlights language, local dishes and crafts.',
      },
      {
        title: 'Canaries',
        text: 'Fishing communities on the west coast hold local feasts.',
      },
      {
        title: 'Literature',
        text: 'Poet and playwright Derek Walcott drew on the landscapes around Castries.',
      },
    ],
    source: {
      name: 'Cultural background · Saint Lucia',
      url: 'https://en.wikipedia.org/wiki/Saint_Lucia#Culture',
    },
  },
};
