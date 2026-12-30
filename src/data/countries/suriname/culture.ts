import type { Culture } from '../../types';
import photo0 from './dishes/cassava-bread.jpg';
import photo1 from './dishes/pom.jpg';
import photo2 from './dishes/klepon.jpg';
import photo3 from './drinks/parbo.jpg';
import { dress } from './dress';
import { heritage } from './heritage';

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'Dutch, Sranan Tongo and Sarnami',
        confidence: 'official',
        source: {
          name: 'CIA World Factbook · Suriname',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/south-america/ns.json',
        },
      },
      {
        label: 'National day',
        value: '25 November',
        confidence: 'official',
        source: {
          name: 'CIA World Factbook · Suriname',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/south-america/ns.json',
        },
      },
      {
        label: 'UNESCO World Heritage sites',
        value: '3',
        confidence: 'official',
        source: {
          name: 'UNESCO · Suriname',
          url: 'https://whc.unesco.org/en/statesparties/sr',
        },
      },
    ],
  },
  dress,
  heritage,
  gastronomy: {
    about: 'Creole ovens and Javanese warungs are part of the same Surinamese food landscape.',
    dishes: [
      {
        course: 'starter',
        name: 'Cassava bread',
        detail: 'Thin rounds of cassava bread dry on racks before being served alongside a meal.',
        image: photo0,
        imageCredit: 'Pvt pauline, CC BY-SA 3.0',
      },
      {
        course: 'main',
        name: 'Pom',
        detail: 'Grated pomtajer surrounds a savoury chicken filling in a citrus-seasoned baked dish.',
        image: photo1,
        imageCredit: 'No machine-readable author provided. Alfredo1980 assumed (based on copyright claims)., CC BY-SA 3.0',
      },
      {
        course: 'dessert',
        name: 'Klepon',
        detail:
          'Glutinous rice balls enclose melted palm sugar and are rolled in coconut, a sweet from the Javanese tradition.',
        image: photo2,
        imageCredit: 'Robijuniarta, CC BY-SA 4.0',
      },
    ],
    drinks: [
      {
        name: 'Parbo',
        kind: 'Lager',
        detail: 'Brewed in Paramaribo, this pale lager is sold in small bottles and in a large bottle nicknamed the djogo.',
        image: photo3,
        imageCredit: 'Solaris010 at Dutch Wikipedia, CC BY-SA 3.0',
      },
    ],
    ranking: {
      hidden: true,
      reason: 'No verified edition and score.',
    },
  },
  music: [
    {
      name: 'Kaseko',
      detail: 'Brass melodies ride over layered drums.',
    },
    {
      name: 'Kawina',
      detail: 'A chorus answers a lead singer over percussion.',
    },
    {
      name: 'Baithak gana',
      detail: 'Harmonium and dholak accompany Indo-Surinamese songs.',
    },
    {
      name: 'Gamelan',
      detail: 'Javanese ensembles combine metallophones and gongs.',
    },
    {
      name: 'Apinti',
      detail: 'Maroon drummers use a talking drum to convey messages.',
    },
  ],
  history: [
    {
      year: '1667',
      event: 'Dutch forces captured the English colony.',
    },
    {
      year: '1863',
      event: 'The Netherlands abolished slavery, followed by compulsory state supervision.',
    },
    {
      year: '1873',
      event: 'The first ship carrying indentured workers from India arrived.',
    },
    {
      year: '1890',
      event: 'The first Javanese contract workers arrived.',
    },
    {
      year: '1954',
      event: 'Suriname gained autonomy within the Kingdom of the Netherlands.',
    },
    {
      year: '1975',
      event: 'Suriname became independent.',
    },
    {
      year: '1987',
      event: 'Voters approved a new constitution.',
    },
  ],
  behaviour: {
    dimensions: [
      {
        id: 'powerDistance',
        name: 'Power distance',
        score: 85,
        low: 'Flat',
        high: 'Hierarchical',
        example: 'How readily a junior employee might question a supervisor.',
        source: {
          name: 'Hofstede · 2015 dimension matrix',
          url: 'https://geerthofstede.com/wp-content/uploads/2016/08/6-dimensions-for-website-2015-08-16.csv',
        },
        year: '2015',
      },
      {
        id: 'individualism',
        name: 'Individualism',
        score: 47,
        low: 'Group',
        high: 'Individual',
        example: 'Whether personal or family goals take priority when choosing work.',
        source: {
          name: 'Hofstede · 2015 dimension matrix',
          url: 'https://geerthofstede.com/wp-content/uploads/2016/08/6-dimensions-for-website-2015-08-16.csv',
        },
        year: '2015',
      },
      {
        id: 'achievement',
        name: 'Achievement drive',
        score: 37,
        low: 'Cooperation',
        high: 'Competition',
        example: 'How much public recognition matters in a workplace.',
        source: {
          name: 'Hofstede · 2015 dimension matrix',
          url: 'https://geerthofstede.com/wp-content/uploads/2016/08/6-dimensions-for-website-2015-08-16.csv',
        },
        year: '2015',
      },
      {
        id: 'uncertainty',
        name: 'Uncertainty avoidance',
        score: 92,
        low: 'Flexible',
        high: 'Structured',
        example: 'The preference for written procedures when facing a new task.',
        source: {
          name: 'Hofstede · 2015 dimension matrix',
          url: 'https://geerthofstede.com/wp-content/uploads/2016/08/6-dimensions-for-website-2015-08-16.csv',
        },
        year: '2015',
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
        title: 'Owru Yari',
        text: 'Firecrackers and street parties mark the last day of the year in Paramaribo.',
      },
      {
        title: 'Keti Koti',
        text: 'July commemorations remember emancipation from slavery and honour ancestors.',
      },
      {
        title: 'Language choice',
        text: 'Dutch is used in schools and government. Sranan Tongo connects speakers from many language communities.',
      },
      {
        title: 'Warungs',
        text: 'Javanese family restaurants serve noodle dishes and snacks across the coastal districts.',
      },
      {
        title: 'River travel',
        text: 'Long motorised boats carry people and supplies between settlements in the interior.',
      },
    ],
    source: {
      name: 'Cultural background · Suriname',
      url: 'https://en.wikipedia.org/wiki/Suriname#Culture',
    },
  },
};
