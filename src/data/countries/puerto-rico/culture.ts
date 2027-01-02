import type { Culture } from '../../types';
import photo0 from './dishes/alcapurrias.jpg';
import photo1 from './dishes/arroz-con-gandules.jpg';
import photo2 from '../micronesia/dishes/coconut-pudding.jpg';
import photo3 from './drinks/coquito.jpg';
import { dress } from './dress';
import { heritage } from './heritage';

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'Spanish and English',
        confidence: 'official',
        source: {
          name: 'World Factbook · Puerto Rico',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/rq.json',
        },
      },
      {
        label: 'National day',
        value: '25 July (Constitution Day)',
        confidence: 'official',
        source: {
          name: 'World Factbook · Puerto Rico',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/rq.json',
        },
      },
      {
        label: 'UNESCO World Heritage sites',
        value: '1',
        confidence: 'official',
        source: {
          name: 'UNESCO · Puerto Rico',
          url: 'https://whc.unesco.org/en/list/266',
        },
      },
    ],
  },
  dress,
  heritage,
  gastronomy: {
    about: 'Plantains, rice and root vegetables are common in island cooking.',
    dishes: [
      {
        course: 'starter',
        name: 'Alcapurrias',
        detail: 'Fried root vegetable fritters enclose a savoury filling.',
        image: photo0,
        imageCredit: 'Dave Cook (Eating In Translation), CC BY 2.0',
      },
      {
        course: 'main',
        name: 'Arroz con gandules',
        detail: 'Rice is cooked with pigeon peas and seasonings.',
        image: photo1,
        imageCredit: 'Portorricensis, Public domain',
      },
      {
        course: 'dessert',
        name: 'Tembleque',
        detail: 'Coconut milk pudding is chilled and dusted with cinnamon.',
        image: photo2,
        imageCredit: 'Arnold Gatilao from Oakland, CA, USA, CC BY 2.0',
      },
    ],
    drinks: [
      {
        name: 'Coquito',
        kind: 'Coconut and rum',
        detail: 'Coconut milk, spices and often rum make a festive drink.',
        image: photo3,
        imageCredit: 'charlene mcbride, CC BY 2.0',
      },
    ],
    ranking: {
      hidden: true,
      reason: 'No verified edition and score.',
    },
  },
  music: [
    {
      name: 'Bomba',
      detail: "A lead drum responds to a dancer's movements in this Afro-Puerto Rican tradition.",
    },
    {
      name: 'Plena',
      detail: 'Singers tell stories over frame drums called panderetas.',
    },
    {
      name: 'Seis',
      detail: 'Jíbaro singers perform verse with string accompaniment.',
    },
    {
      name: 'Cuatro',
      detail: 'A small plucked string instrument is central to jíbaro ensembles.',
    },
    {
      name: 'Salsa',
      detail: 'Dance orchestras combine brass, percussion and singing.',
    },
  ],
  history: [
    {
      year: '1493',
      event: 'Columbus reached Puerto Rico on his second voyage.',
    },
    {
      year: '1898',
      event: 'Spain ceded Puerto Rico to the United States.',
    },
    {
      year: '1917',
      event: 'The Jones-Shafroth Act granted US citizenship to Puerto Ricans.',
    },
    {
      year: '1948',
      event: 'Puerto Ricans elected their governor by popular vote for the first time.',
    },
    {
      year: '1952',
      event: "Puerto Rico's constitution took effect.",
    },
    {
      year: '2017',
      event: 'Hurricane Maria struck Puerto Rico.',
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
        title: 'Parrandas',
        text: 'Groups visit friends’ homes with music during the Christmas season.',
      },
      {
        title: 'Three Kings Day',
        text: 'Children may leave grass for the kings’ camels on the eve of 6 January.',
      },
      {
        title: 'Santos',
        text: 'Carvers make small wooden figures of saints.',
      },
      {
        title: 'Vejigantes',
        text: 'Festival masks feature bright colours and projecting horns.',
      },
      {
        title: 'Baseball',
        text: 'Winter league games bring professional players to ballparks across the island.',
      },
    ],
    source: {
      name: 'Cultural background · Puerto Rico',
      url: 'https://en.wikipedia.org/wiki/Puerto_Rico#Culture',
    },
  },
};
