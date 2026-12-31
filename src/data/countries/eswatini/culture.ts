import type { Culture } from '../../types';
import photo0 from '../botswana/dishes/magwinya.jpg';
import photo1 from '../lesotho/dishes/papa-le-moroho.jpg';
import photo2 from '../botswana/dishes/malva-pudding.jpg';
import { dress } from './dress';
import { heritage } from './heritage';

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'siSwati and English',
        confidence: 'official',
        source: {
          name: 'CIA World Factbook · Eswatini',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/wz.json',
        },
      },
      {
        label: 'National day',
        value: '6 September',
        confidence: 'official',
        source: {
          name: 'CIA World Factbook · Eswatini',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/wz.json',
        },
      },
      {
        label: 'UNESCO World Heritage sites',
        value: '0',
        confidence: 'official',
        source: {
          name: 'UNESCO · Eswatini',
          url: 'https://whc.unesco.org/en/statesparties/sz',
        },
      },
    ],
  },
  dress,
  heritage,
  gastronomy: {
    about: 'Maize and vegetables are staples in Eswatini, alongside beans, meat and seasonal fruit.',
    dishes: [
      {
        course: 'starter',
        name: 'Amagwinya',
        detail: 'Deep-fried dough balls are sold as a filling snack.',
        image: photo0,
        imageCredit: 'NJR ZA, CC BY-SA 3.0',
      },
      {
        course: 'main',
        name: 'Sishwala',
        detail:
          'Thick maize porridge is served with vegetables, beans or meat. The picture shows a regional serving with greens.',
        image: photo1,
        imageCredit: 'Paresh Jai from Nairobi, Kenya, CC BY 2.0',
      },
      {
        course: 'dessert',
        name: 'Malva pudding',
        detail: 'This southern African baked pudding is served warm with a sweet sauce.',
        image: photo2,
        imageCredit: 'Jon Mountjoy, CC BY 2.0',
      },
    ],
    drinks: [
      {
        name: 'Marula wine',
        kind: 'Fermented fruit drink',
        detail: 'Ripe marula fruit is fermented into a seasonal drink.',
      },
    ],
    ranking: {
      hidden: true,
      reason: 'No verified edition and score.',
    },
  },
  music: [
    {
      name: 'Sibhaca',
      detail: 'Men stamp and kick in coordinated dances accompanied by singing.',
    },
    {
      name: 'Umhlanga songs',
      detail: 'Reed Dance participants sing in groups.',
    },
    {
      name: 'Incwala songs',
      detail: 'Ceremonial singing accompanies the kingship ritual.',
    },
    {
      name: 'Makweyana',
      detail: 'A musical bow uses a resonator to amplify the string.',
    },
    {
      name: 'Sibhaca drumming',
      detail: 'Percussion marks the pulse for dancers.',
    },
  ],
  history: [
    {
      year: '1902',
      event: 'Britain established a protectorate over Swaziland.',
    },
    {
      year: '1906',
      event: 'The territory came under British high commissioner administration.',
    },
    {
      year: '1968',
      event: 'Swaziland gained independence.',
    },
    {
      year: '1973',
      event: 'King Sobhuza II repealed the constitution.',
    },
    {
      year: '1986',
      event: 'Mswati III was crowned king.',
    },
    {
      year: '2005',
      event: 'A new constitution was signed.',
    },
    {
      year: '2018',
      event: 'The country’s official name changed to Eswatini.',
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
        text: 'siSwati and English are official languages.',
      },
      {
        title: 'Umhlanga',
        text: 'The annual Reed Dance brings participants together at the royal residence.',
      },
      {
        title: 'Incwala',
        text: 'The kingship ceremony follows a seasonal ritual calendar.',
      },
      {
        title: 'Crafts',
        text: 'Artisans produce woven baskets and grass mats.',
      },
      {
        title: 'Clothing',
        text: 'Beaded ornaments and patterned cloth feature in ceremonial dress.',
      },
    ],
    source: {
      name: 'Cultural background · Eswatini',
      url: 'https://en.wikipedia.org/wiki/Eswatini#Culture',
    },
  },
};
