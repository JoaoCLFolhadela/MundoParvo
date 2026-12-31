import type { Culture } from '../../types';
import photo0 from './dishes/dates.jpg';
import photo1 from './dishes/thieboudienne.jpg';
import photo2 from '../senegal/dishes/thiakry.jpg';
import photo3 from './drinks/mint-tea.jpg';
import { dress } from './dress';
import { heritage } from './heritage';

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'Arabic, Pulaar, Soninke and Wolof',
        confidence: 'official',
        source: {
          name: 'CIA World Factbook · Mauritania',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/mr.json',
        },
      },
      {
        label: 'National day',
        value: '28 November',
        confidence: 'official',
        source: {
          name: 'CIA World Factbook · Mauritania',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/mr.json',
        },
      },
      {
        label: 'UNESCO World Heritage sites',
        value: '2',
        confidence: 'official',
        source: {
          name: 'UNESCO · Mauritania',
          url: 'https://whc.unesco.org/en/statesparties/mr',
        },
      },
    ],
  },
  dress,
  heritage,
  gastronomy: {
    about: 'Mauritanian meals reflect Saharan and Senegal River traditions, with grains, fish and dates.',
    dishes: [
      {
        course: 'starter',
        name: 'Dates',
        detail: 'Dates from oasis palms are offered in small portions, often with milk or tea.',
        image: photo0,
        imageCredit: 'Nepenthes, CC BY-SA 3.0',
      },
      {
        course: 'main',
        name: 'Thieboudienne',
        detail: 'Fish, rice and vegetables cook together in a seasoned broth.',
        image: photo1,
        imageCredit: 'Dormeroom1, CC BY-SA 4.0',
      },
      {
        course: 'dessert',
        name: 'Thiakry',
        detail: 'Millet granules mixed with sweetened cultured milk make a cool dessert across the Senegal River region.',
        image: photo2,
        imageCredit: 'Atamari, CC BY-SA 3.0',
      },
    ],
    drinks: [
      {
        name: 'Mint tea',
        kind: 'Green tea',
        detail: 'Strong green tea is brewed with mint and sugar and poured into small glasses.',
        image: photo3,
        imageCredit: 'Dahahmed, CC BY-SA 4.0',
      },
    ],
    ranking: {
      hidden: true,
      reason: 'No verified edition and score.',
    },
  },
  music: [
    {
      name: 'Ardine',
      detail: 'A harp associated with women singers accompanies Moorish poetry.',
    },
    {
      name: 'Tidinit',
      detail: 'A plucked lute supports traditional praise singing.',
    },
    {
      name: 'Sung poetry',
      detail: 'Griots perform verses at weddings and other gatherings.',
    },
    {
      name: 'Halpulaar music',
      detail: 'Singers and instrumentalists perform along the Senegal River valley.',
    },
    {
      name: 'Moorish modes',
      detail: 'Melodic modes shape the progression of a performance.',
    },
  ],
  history: [
    {
      year: '1903',
      event: 'France declared a protectorate over Mauritania.',
    },
    {
      year: '1920',
      event: 'Mauritania became a colony within French West Africa.',
    },
    {
      year: '1957',
      event: 'Nouakchott was chosen as the future capital.',
    },
    {
      year: '1960',
      event: 'Mauritania gained independence.',
    },
    {
      year: '1978',
      event: 'A military coup removed President Moktar Ould Daddah.',
    },
    {
      year: '1981',
      event: 'The government issued a decree abolishing slavery.',
    },
    {
      year: '2007',
      event: 'Mauritania held a competitive presidential election after a transition.',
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
        text: 'Arabic is official. Pulaar, Soninke and Wolof are also spoken.',
      },
      {
        title: 'Tea',
        text: 'Hosts often prepare several small glasses of sweet mint tea.',
      },
      {
        title: 'Hospitality',
        text: 'Guests may be offered tea and a place to sit.',
      },
      {
        title: 'Clothing',
        text: 'The melhfa and daraa are widely worn in Moorish communities.',
      },
      {
        title: 'Poetry',
        text: 'Oral poetry remains important at social and cultural gatherings.',
      },
    ],
    source: {
      name: 'Cultural background · Mauritania',
      url: 'https://en.wikipedia.org/wiki/Mauritania#Culture',
    },
  },
};
