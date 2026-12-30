import type { Culture } from '../../types';
import photo0 from './dishes/platanos-fritos.jpg';
import photo1 from './dishes/pupusas.jpg';
import photo2 from './dishes/tres-leches.jpg';
import horchata from './drinks/horchata-de-morro.jpg';
import { dress } from './dress';
import { heritage } from './heritage';

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'Spanish and Nawat',
        confidence: 'official',
        source: {
          name: 'CIA World Factbook · El Salvador',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/es.json',
        },
      },
      {
        label: 'National day',
        value: '15 September',
        confidence: 'official',
        source: {
          name: 'CIA World Factbook · El Salvador',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/es.json',
        },
      },
      {
        label: 'UNESCO World Heritage sites',
        value: '1',
        confidence: 'official',
        source: {
          name: 'UNESCO · El Salvador',
          url: 'https://whc.unesco.org/en/statesparties/sv',
        },
      },
    ],
  },
  dress,
  heritage,
  gastronomy: {
    about: 'Maize dough, fresh cheese and tangy pickled cabbage come together at the pupusería.',
    dishes: [
      {
        course: 'starter',
        name: 'Plátanos fritos',
        detail: 'Ripe plantain slices caramelise in the pan and are served with cream or beans.',
        image: photo0,
        imageCredit: 'Dmitri Lytov, CC BY-SA 3.0',
      },
      {
        course: 'main',
        name: 'Pupusas',
        detail: 'Thick griddled maize cakes enclose beans, cheese or pork and are served with curtido.',
        image: photo1,
        imageCredit: 'JMRAFFi, CC BY-SA 4.0',
      },
      {
        course: 'dessert',
        name: 'Tres leches',
        detail: 'A light sponge absorbs a mixture of three milks before it is topped with cream.',
        image: photo2,
        imageCredit: '@joefoodie, CC BY 2.0',
      },
    ],
    drinks: [
      {
        name: 'Horchata de morro',
        kind: 'Seed drink',
        image: horchata,
        imageCredit: 'Commonswiki12345, CC BY-SA 4.0',
        detail: 'Toasted morro seeds are ground with rice, cinnamon and other ingredients, then mixed with water or milk.',
      },
    ],
    ranking: {
      hidden: true,
      reason: 'No verified edition and score.',
    },
  },
  music: [
    {
      name: 'Xuc',
      detail: 'Paquito Palaviccini developed this dance rhythm.',
    },
    {
      name: 'Cumbia',
      detail: 'Dance orchestras give the Colombian style a Salvadoran sound.',
    },
    {
      name: 'Marimba',
      detail: 'Wooden keys sound over resonators.',
    },
    {
      name: 'Chanchona',
      detail: 'A large string bass anchors eastern rural ensembles.',
    },
    {
      name: 'Nueva canción',
      detail: 'Groups such as Yolocamba I Ta sang about social struggles.',
    },
  ],
  history: [
    {
      year: '1524',
      event: 'Pedro de Alvarado enters the territory of the Pipil.',
    },
    {
      year: '1821',
      event: 'Central America declares independence from Spain.',
    },
    {
      year: '1841',
      event: 'El Salvador becomes an independent republic after the regional federation breaks up.',
    },
    {
      year: '1932',
      event: 'The military kills thousands following an uprising in the west.',
    },
    {
      year: '1980',
      event: 'Archbishop Óscar Romero is assassinated during Mass.',
    },
    {
      year: '1992',
      event: 'The Chapultepec Peace Accords end the civil war.',
    },
    {
      year: '2001',
      event: 'The US dollar enters circulation as legal tender.',
    },
    {
      year: '2019',
      event: 'Nayib Bukele wins the presidency.',
    },
  ],
  behaviour: {
    dimensions: [
      {
        id: 'powerDistance',
        name: 'Power distance',
        score: 66,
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
        score: 19,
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
        score: 40,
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
        score: 94,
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
        score: 20,
        low: 'Tradition',
        high: 'Future',
        example: 'The weight given to future returns when making a purchase.',
        source: {
          name: 'Hofstede · 2015 dimension matrix',
          url: 'https://geerthofstede.com/wp-content/uploads/2016/08/6-dimensions-for-website-2015-08-16.csv',
        },
        year: '2015',
      },
      {
        id: 'indulgence',
        name: 'Indulgence',
        score: 89,
        low: 'Restraint',
        high: 'Indulgence',
        example: 'The importance attached to time off and leisure.',
        source: {
          name: 'Hofstede · 2015 dimension matrix',
          url: 'https://geerthofstede.com/wp-content/uploads/2016/08/6-dimensions-for-website-2015-08-16.csv',
        },
        year: '2015',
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
        title: 'Pupuserías',
        text: 'Neighbours gather around griddles for an evening meal.',
      },
      {
        title: 'August festivities',
        text: 'San Salvador celebrates its patron with processions in early August.',
      },
      {
        title: 'Day of the Cross',
        text: 'Families decorate crosses with fruit and flowers in May.',
      },
      {
        title: 'La Palma painting',
        text: 'Small wooden objects carry bright scenes of village life.',
      },
      {
        title: 'Guanaco',
        text: 'Many Salvadorans use this informal name for themselves.',
      },
    ],
    source: {
      name: 'Cultural background · El Salvador',
      url: 'https://en.wikipedia.org/wiki/El_Salvador#Culture',
    },
  },
};
