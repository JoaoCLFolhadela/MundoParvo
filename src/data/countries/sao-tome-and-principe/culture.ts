import type { Culture } from '../../types';
import photo0 from '../liberia/dishes/fried-plantains.jpg';
import photo1 from './dishes/calulu.jpg';
import photo2 from '../dominica/dishes/coconut-drops.jpg';
import photo3 from './drinks/chocolate-drink.jpg';
import { dress } from './dress';
import { heritage } from './heritage';

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'Portuguese and Forro',
        confidence: 'official',
        source: {
          name: 'World Factbook · São Tomé and Príncipe',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/tp.json',
        },
      },
      {
        label: 'National day',
        value: '12 July',
        confidence: 'official',
        source: {
          name: 'World Factbook · São Tomé and Príncipe',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/tp.json',
        },
      },
      {
        label: 'UNESCO World Heritage sites',
        value: '1',
        confidence: 'official',
        source: {
          name: 'UNESCO · São Tomé and Príncipe',
          url: 'https://whc.unesco.org/en/statesparties/st',
        },
      },
    ],
  },
  dress,
  heritage,
  gastronomy: {
    about: 'São Tomé and Príncipe’s cooking features fish, tropical fruit and plantain.',
    dishes: [
      {
        course: 'starter',
        name: 'Fried plantain',
        detail: 'Plantain slices are fried until sweet and golden.',
        image: photo0,
        imageCredit: 'blk24ga, CC BY 3.0',
      },
      {
        course: 'main',
        name: 'Calulu',
        detail: 'Fish is simmered with vegetables, herbs and palm oil.',
        image: photo1,
        imageCredit: 'elingunnur, CC BY 3.0',
      },
      {
        course: 'dessert',
        name: 'Doce de coco',
        detail: 'Grated coconut is cooked with sugar into sweets. The image shows the coconut before preparation.',
        image: photo2,
        imageCredit: 'Ivar Leidus, CC BY-SA 4.0',
      },
    ],
    drinks: [
      {
        name: 'Chocolate drink',
        kind: 'Chocolate drink',
        detail: 'Local cocoa can be made into a warm drink.',
        image: photo3,
        imageCredit: '|| UggBoy♥UggGirl || PHOTO || WORLD || TRAVEL ||, CC BY 2.0',
      },
    ],
    ranking: {
      hidden: true,
      reason: 'No verified edition and score.',
    },
  },
  music: [
    {
      name: 'Ússua',
      detail: 'A traditional dance combines music, courtship gestures and formal dress.',
    },
    {
      name: 'Socopé',
      detail: 'A syncopated musical tradition accompanies social dancing.',
    },
    {
      name: 'Puita',
      detail: 'A friction drum provides a distinctive rhythmic sound.',
    },
    {
      name: 'Tchiloli',
      detail: 'A staged dramatic performance combines spoken roles, music and dance.',
    },
    {
      name: 'Dêxa',
      detail: 'Songs and dance feature in local musical traditions.',
    },
  ],
  history: [
    {
      year: '1875',
      event: 'The abolition of slavery was decreed in the Portuguese islands.',
    },
    {
      year: '1900',
      event: "Cocoa became the islands' leading export crop.",
    },
    {
      year: '1953',
      event: 'The Batepá massacre took place.',
    },
    {
      year: '1974',
      event: 'Portugal recognised the right of the islands to independence.',
    },
    {
      year: '1975',
      event: 'São Tomé and Príncipe gained independence.',
    },
    {
      year: '1991',
      event: 'The first multiparty legislative election was held.',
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
        title: 'Tchiloli',
        text: 'Performers stage a long drama about the court of Charlemagne.',
      },
      {
        title: 'Auto de Floripes',
        text: 'Príncipe stages an annual street drama around the feast of Saint Lawrence.',
      },
      {
        title: 'Roças',
        text: 'Former plantation settlements remain home to many families.',
      },
      {
        title: 'Cocoa',
        text: 'Growers ferment and dry beans before they are shipped or made into chocolate.',
      },
      {
        title: 'Creoles',
        text: 'Forro and the creole of Príncipe have distinct linguistic histories.',
      },
    ],
    source: {
      name: 'Cultural background · São Tomé and Príncipe',
      url: 'https://en.wikipedia.org/wiki/S%C3%A3o_Tom%C3%A9_and_Pr%C3%ADncipe#Culture',
    },
  },
};
