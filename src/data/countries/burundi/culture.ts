import type { Culture } from '../../types';
import photo0 from '../kenya/dishes/samosa.jpg';
import photo1 from './dishes/ugali.jpg';
import photo2 from './dishes/mandazi.jpg';
import photo3 from './drinks/coffee.jpg';
import { dress } from './dress';
import { heritage } from './heritage';

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'Kirundi, French and English',
        confidence: 'official',
        source: {
          name: 'CIA World Factbook · Burundi',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/by.json',
        },
      },
      {
        label: 'National day',
        value: '1 July',
        confidence: 'official',
        source: {
          name: 'CIA World Factbook · Burundi',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/by.json',
        },
      },
      {
        label: 'UNESCO World Heritage sites',
        value: '0',
        confidence: 'official',
        source: {
          name: 'UNESCO · Burundi',
          url: 'https://whc.unesco.org/en/statesparties/bi',
        },
      },
    ],
  },
  dress,
  heritage,
  gastronomy: {
    about: 'Beans, cassava, bananas and fish from Lake Tanganyika appear in Burundian meals.',
    dishes: [
      {
        course: 'starter',
        name: 'Sambusa',
        detail: 'A crisp triangular pastry encloses a spiced savoury filling.',
        image: photo0,
        imageCredit: 'Ryan Snyder, CC BY 2.0',
      },
      {
        course: 'main',
        name: 'Ugali',
        detail: 'A firm maize or cassava porridge accompanies beans, greens or fish.',
        image: photo1,
        imageCredit: 'Paresh Jai from Nairobi, Kenya, CC BY 2.0',
      },
      {
        course: 'dessert',
        name: 'Mandazi',
        detail: 'Light fried dough is mildly sweet and often flavoured with cardamom.',
        image: photo2,
        imageCredit: 'The original uploader was ChildofMidnight at English Wikipedia ., CC BY 2.0',
      },
    ],
    drinks: [
      {
        name: 'Coffee',
        kind: 'Hot drink',
        detail: 'Burundi’s highland coffee is brewed for a fragrant hot drink.',
        image: photo3,
        imageCredit: 'Claudeni5, CC BY-SA 4.0',
      },
    ],
    ranking: {
      hidden: true,
      reason: 'No verified edition and score.',
    },
  },
  music: [
    {
      name: 'Royal drum dance',
      detail: 'A central drum guides a synchronized ensemble and dancers.',
    },
    {
      name: 'Inanga',
      detail: 'A trough zither accompanies sung or spoken narratives.',
    },
    {
      name: 'Ikembe',
      detail: 'A small plucked lamellophone provides a bright repeating sound.',
    },
    {
      name: 'Akazehe',
      detail: 'Women exchange melodic greetings in overlapping voices.',
    },
    {
      name: 'Umwirongi',
      detail: 'A flute accompanies pastoral and social music.',
    },
  ],
  history: [
    {
      year: '17th century',
      event: 'Oral accounts trace the rise of the monarchy to the era of Ntare Rushatsi.',
    },
    {
      year: '1890',
      event: 'European powers assigned the region to German East Africa.',
    },
    {
      year: '1916',
      event: 'Belgian forces occupied the kingdom during the First World War.',
    },
    {
      year: '1962',
      event: 'Burundi gained independence as a monarchy.',
    },
    {
      year: '1966',
      event: 'The monarchy was abolished.',
    },
    {
      year: '1993',
      event: 'The assassination of President Melchior Ndadaye triggered widespread violence.',
    },
    {
      year: '2000',
      event: 'The Arusha peace agreement was signed.',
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
        text: 'Kirundi is widely spoken alongside French and English.',
      },
      {
        title: 'Greetings',
        text: 'People commonly exchange greetings before discussing business.',
      },
      {
        title: 'Drums',
        text: 'Royal drum performances mark important public occasions.',
      },
      {
        title: 'Basketry',
        text: 'Woven baskets are used in households and as gifts.',
      },
      {
        title: 'Akazehe',
        text: 'Melodic greetings traditionally exchanged by women can communicate personal news.',
      },
    ],
    source: {
      name: 'Cultural background · Burundi',
      url: 'https://en.wikipedia.org/wiki/Burundi#Culture',
    },
  },
};
