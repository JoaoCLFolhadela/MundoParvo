import type { Culture } from '../../types';
import photo0 from './dishes/fry-jack.jpg';
import photo1 from './dishes/hudut.jpg';
import photo2 from '../cuba/dishes/flan.jpg';
import photo3 from './drinks/sorrel.jpg';
import { dress } from './dress';
import { heritage } from './heritage';

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'English, Spanish, Kriol, Maya languages and Garifuna',
        confidence: 'official',
        source: {
          name: 'CIA World Factbook · Belize',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/bh.json',
        },
      },
      {
        label: 'National day',
        value: '21 September',
        confidence: 'official',
        source: {
          name: 'CIA World Factbook · Belize',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/bh.json',
        },
      },
      {
        label: 'UNESCO World Heritage sites',
        value: '1',
        confidence: 'official',
        source: {
          name: 'UNESCO · Belize',
          url: 'https://whc.unesco.org/en/statesparties/bz',
        },
      },
    ],
  },
  dress,
  heritage,
  gastronomy: {
    about: 'Creole, Maya, Mestizo and Garifuna cooks use coconut, plantain, maize and seafood in different combinations.',
    dishes: [
      {
        course: 'starter',
        name: 'Fry jack',
        detail: 'A piece of dough inflates in hot oil and is served with beans or eggs.',
        image: photo0,
        imageCredit: 'US Embassy Belize, Public domain',
      },
      {
        course: 'main',
        name: 'Hudut',
        detail: 'Garifuna cooks serve fish in a coconut broth beside pounded plantain.',
        image: photo1,
        imageCredit: 'Ted Obermayer, CC BY 2.0',
      },
      {
        course: 'dessert',
        name: 'Flan',
        detail: 'A caramel layer turns into a sauce when the chilled custard is inverted.',
        image: photo2,
        imageCredit: 'Popo le Chien, CC BY-SA 3.0',
      },
    ],
    drinks: [
      {
        name: 'Sorrel',
        kind: 'Hibiscus drink',
        detail: 'Dried hibiscus calyces steep with spices to make a ruby-red drink served at Christmas.',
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
      name: 'Punta',
      detail: 'Garifuna drums accompany fast hip movements.',
    },
    {
      name: 'Punta rock',
      detail: 'Pen Cayetano helped bring electric instruments into punta.',
    },
    {
      name: 'Paranda',
      detail: 'Guitar accompanies Garifuna storytelling.',
    },
    {
      name: 'Brukdown',
      detail: 'Creole dance bands use accordion and percussion.',
    },
    {
      name: 'Brass bands',
      detail: 'Local ensembles accompany street celebrations.',
    },
  ],
  history: [
    {
      year: '1798',
      event: 'British settlers and enslaved workers repel a Spanish force at St George’s Caye.',
    },
    {
      year: '1862',
      event: 'British Honduras becomes a Crown colony.',
    },
    {
      year: '1961',
      event: 'Hurricane Hattie devastates Belize City.',
    },
    {
      year: '1964',
      event: 'British Honduras gains internal self-government.',
    },
    {
      year: '1970',
      event: 'Belmopan becomes the capital.',
    },
    {
      year: '1973',
      event: 'The colony takes the name Belize.',
    },
    {
      year: '1981',
      event: 'Belize becomes independent.',
    },
    {
      year: '1996',
      event: 'UNESCO inscribes the reef reserve system.',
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
        title: 'Settlement Day',
        text: 'Garifuna communities reenact arrivals by canoe each November.',
      },
      {
        title: 'Kriol',
        text: 'Belizean Kriol connects speakers from different language communities.',
      },
      {
        title: 'Market day',
        text: 'San Ignacio’s Saturday market brings produce from the surrounding farms.',
      },
      {
        title: 'September celebrations',
        text: 'Parades connect St George’s Caye Day with Independence Day.',
      },
      {
        title: 'Garinagu drumming',
        text: 'Dancers and drummers respond to one another’s movements.',
      },
    ],
    source: {
      name: 'Cultural background · Belize',
      url: 'https://en.wikipedia.org/wiki/Belize#Culture',
    },
  },
};
