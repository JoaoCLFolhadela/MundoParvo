import type { Culture } from '../../types';
import photo0 from './dishes/chakalaka.jpg';
import photo1 from './dishes/papa-le-moroho.jpg';
import photo2 from '../botswana/dishes/malva-pudding.jpg';
import photo3 from './drinks/joala.jpg';
import { dress } from './dress';
import { heritage } from './heritage';

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'Sesotho and English',
        confidence: 'official',
        source: {
          name: 'CIA World Factbook · Lesotho',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/lt.json',
        },
      },
      {
        label: 'National day',
        value: '4 October',
        confidence: 'official',
        source: {
          name: 'CIA World Factbook · Lesotho',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/lt.json',
        },
      },
      {
        label: 'UNESCO World Heritage sites',
        value: '1',
        confidence: 'official',
        source: {
          name: 'UNESCO · Lesotho',
          url: 'https://whc.unesco.org/en/statesparties/ls',
        },
      },
    ],
  },
  dress,
  heritage,
  gastronomy: {
    about: 'Maize and sorghum porridges anchor meals alongside greens, beans and slow-cooked meat.',
    dishes: [
      {
        course: 'starter',
        name: 'Chakalaka',
        detail: 'A spicy vegetable relish of southern Africa accompanies grilled meat and porridge.',
        image: photo0,
        imageCredit: 'philipp from cape town, south africa, CC BY 2.0',
      },
      {
        course: 'main',
        name: 'Papa le moroho',
        detail: 'A firm mound of maize porridge is served with cooked leafy greens.',
        image: photo1,
        imageCredit: 'Paresh Jai from Nairobi, Kenya, CC BY 2.0',
      },
      {
        course: 'dessert',
        name: 'Malva pudding',
        detail: 'This southern African sponge absorbs a sweet sauce while still warm.',
        image: photo2,
        imageCredit: 'Jon Mountjoy, CC BY 2.0',
      },
    ],
    drinks: [
      {
        name: 'Joala',
        kind: 'Sorghum beer',
        detail: 'Fermented grain produces a cloudy beer shared at gatherings across the region.',
        image: photo3,
        imageCredit: 'Ntentema, CC BY-SA 4.0',
      },
    ],
    ranking: {
      hidden: true,
      reason: 'No verified edition and score.',
    },
  },
  music: [
    {
      name: 'Lesiba',
      detail: 'A feather attached to a string vibrates as the player breathes.',
    },
    {
      name: 'Famo',
      detail: 'Accordion and drums accompany sung poetry.',
    },
    {
      name: 'Mokhibo',
      detail: 'Kneeling dancers move their shoulders in rhythm.',
    },
    {
      name: 'Mohobelo',
      detail: 'Dancers stamp and leap in formation.',
    },
    {
      name: 'Mamokhorong',
      detail: 'A bow draws sound from a single string.',
    },
  ],
  history: [
    {
      year: '1824',
      event: 'Moshoeshoe I established his stronghold at Thaba Bosiu.',
    },
    {
      year: '1868',
      event: 'Basutoland came under British protection.',
    },
    {
      year: '1871',
      event: 'The Cape Colony took over administration.',
    },
    {
      year: '1884',
      event: 'Direct British rule resumed.',
    },
    {
      year: '1966',
      event: 'Basutoland became independent as Lesotho.',
    },
    {
      year: '1993',
      event: 'Parliamentary elections restored civilian government.',
    },
    {
      year: '2002',
      event: 'A mixed electoral system combined constituency and proportional seats.',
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
        title: 'Greetings',
        text: 'The Sesotho greeting khotso invokes peace.',
      },
      {
        title: 'Pitšo',
        text: 'A chief can call a public meeting where community members discuss local decisions.',
      },
      {
        title: 'Blankets',
        text: 'A blanket can mark a wedding or a coming-of-age ceremony as well as provide warmth.',
      },
      {
        title: 'Horses',
        text: 'Riders use mountain tracks to reach grazing grounds and villages beyond paved roads.',
      },
      {
        title: 'Celebrations',
        text: 'Ululation and group singing accompany many family milestones.',
      },
    ],
    source: {
      name: 'Cultural background · Lesotho',
      url: 'https://en.wikipedia.org/wiki/Lesotho#Culture',
    },
  },
};
