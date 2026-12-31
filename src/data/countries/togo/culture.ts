import type { Culture } from '../../types';
import photo0 from './dishes/abl.jpg';
import photo1 from './dishes/fufu.jpg';
import photo2 from './dishes/kuli-kuli.jpg';
import photo3 from './drinks/bissap.jpg';
import { dress } from './dress';
import { heritage } from './heritage';

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'French, Ewe and Kabiyè',
        confidence: 'official',
        source: {
          name: 'CIA World Factbook · Togo',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/to.json',
        },
      },
      {
        label: 'National day',
        value: '27 April',
        confidence: 'official',
        source: {
          name: 'CIA World Factbook · Togo',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/to.json',
        },
      },
      {
        label: 'UNESCO World Heritage sites',
        value: '1',
        confidence: 'official',
        source: {
          name: 'UNESCO · Togo',
          url: 'https://whc.unesco.org/en/statesparties/tg',
        },
      },
    ],
  },
  dress,
  heritage,
  gastronomy: {
    about: 'Togolese meals draw on maize, cassava, yam and leafy sauces.',
    dishes: [
      {
        course: 'starter',
        name: 'Ablɔ',
        detail: 'Small steamed rice or maize cakes are often served with fish and chilli.',
        image: photo0,
        imageCredit: 'Rayman3640, CC BY-SA 3.0',
      },
      {
        course: 'main',
        name: 'Fufu',
        detail: 'Pounded yam makes a smooth dough eaten with a sauce or soup.',
        image: photo1,
        imageCredit: 'Eggi at German Wikipedia, CC BY-SA 2.0 de',
      },
      {
        course: 'dessert',
        name: 'Kuli-kuli',
        detail: 'Sweet or savoury groundnut cakes are fried until crisp. The sweet version makes a small snack.',
        image: photo2,
        imageCredit: 'Kwameghana, CC BY-SA 4.0',
      },
    ],
    drinks: [
      {
        name: 'Bissap',
        kind: 'Hibiscus drink',
        detail: 'Dried hibiscus calyces are brewed and sweetened, sometimes with ginger.',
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
      name: 'Agbadza',
      detail: 'Ewe dancers follow a lead drum and supporting rhythms.',
    },
    {
      name: 'Gahu',
      detail: 'A lively Ewe dance uses drums, bells and rattles.',
    },
    {
      name: 'Kabye music',
      detail: 'Drumming and singing accompany community ceremonies.',
    },
    {
      name: 'Afro-pop',
      detail: 'Togolese performers blend local rhythms with contemporary production.',
    },
    {
      name: 'Bambara music',
      detail: 'Northern traditions include voices and percussion at festivities.',
    },
  ],
  history: [
    {
      year: '1884',
      event: 'Germany established a protectorate over Togoland.',
    },
    {
      year: '1914',
      event: 'British and French forces occupied German Togoland.',
    },
    {
      year: '1922',
      event: 'The League of Nations approved mandates for the divided territory.',
    },
    {
      year: '1956',
      event: 'British Togoland voted to join the Gold Coast.',
    },
    {
      year: '1960',
      event: 'French Togoland became independent as Togo.',
    },
    {
      year: '1963',
      event: 'President Sylvanus Olympio was killed in a coup.',
    },
    {
      year: '1992',
      event: 'A new constitution was approved by referendum.',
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
        text: 'French is official, with Ewe and Kabiyè among widely spoken languages.',
      },
      {
        title: 'Greetings',
        text: 'A polite greeting is customary before asking for help.',
      },
      {
        title: 'Markets',
        text: 'Lomé’s markets are important centres of trade in food and textiles.',
      },
      {
        title: 'Cloth',
        text: 'Printed and woven fabrics are worn at celebrations.',
      },
      {
        title: 'Festival',
        text: 'The Guin New Year rites include communal observances in southern Togo.',
      },
    ],
    source: {
      name: 'Cultural background · Togo',
      url: 'https://en.wikipedia.org/wiki/Togo#Culture',
    },
  },
};
