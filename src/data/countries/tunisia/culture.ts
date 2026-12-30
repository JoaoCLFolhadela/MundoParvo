import type { Culture } from '../../types';
import photo0 from './dishes/brik.jpg';
import photo1 from './dishes/lablabi.jpg';
import photo2 from './dishes/makroudh.jpg';
import photo3 from './drinks/mint-tea.jpg';
import { dress } from './dress';
import { heritage } from './heritage';

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'Arabic, French and Amazigh languages',
        confidence: 'official',
        source: {
          name: 'CIA World Factbook · Tunisia',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ts.json',
        },
      },
      {
        label: 'National day',
        value: '20 March',
        confidence: 'official',
        source: {
          name: 'CIA World Factbook · Tunisia',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ts.json',
        },
      },
      {
        label: 'UNESCO World Heritage sites',
        value: '9',
        confidence: 'official',
        source: {
          name: 'UNESCO · Tunisia',
          url: 'https://whc.unesco.org/en/statesparties/tn',
        },
      },
    ],
  },
  dress,
  heritage,
  gastronomy: {
    about: 'Olive oil, harissa and preserved lemon give Tunisian dishes their characteristic heat and acidity.',
    dishes: [
      {
        course: 'starter',
        name: 'Brik',
        detail: 'A thin pastry wrapper encloses an egg, often with tuna, parsley and capers.',
        image: photo0,
        imageCredit: 'Muckster, CC BY 3.0',
      },
      {
        course: 'main',
        name: 'Lablabi',
        detail: 'Chickpeas and their hot broth are ladled over torn bread, then seasoned with cumin and harissa.',
        image: photo1,
        imageCredit: "Habib M'henni, CC BY-SA 4.0",
      },
      {
        course: 'dessert',
        name: 'Makroudh',
        detail: 'Semolina pastries enclose a ribbon of date paste and are dipped in syrup.',
        image: photo2,
        imageCredit: 'Credits to Mourad Ben Abdallah / Wikimedia Commons, Public domain',
      },
    ],
    drinks: [
      {
        name: 'Mint tea',
        kind: 'Tea',
        detail: 'Sweet tea infused with mint is sometimes served with pine nuts.',
        image: photo3,
        imageCredit: 'sky#walker, CC BY-SA 2.0',
      },
    ],
    ranking: {
      hidden: true,
      reason: 'No verified edition and score.',
    },
  },
  music: [
    {
      name: 'Malouf',
      detail: 'An Andalusian inheritance arranged in suites.',
    },
    {
      name: 'Mezoued',
      detail: 'A bagpipe gives this popular style its name.',
    },
    {
      name: 'Stambeli',
      detail: 'Healing ceremonies combine metal clappers and bass lute.',
    },
    {
      name: 'Oud',
      detail: 'Anouar Brahem brings the fretless lute into jazz ensembles.',
    },
    {
      name: 'Hedi Jouini',
      detail: 'A composer remembered for songs in Tunisian Arabic.',
    },
  ],
  history: [
    {
      year: '146 BC',
      event: 'Rome destroys Carthage at the end of the Third Punic War.',
    },
    {
      year: '670',
      event: 'Arab forces found Kairouan.',
    },
    {
      year: '1574',
      event: 'The Ottomans take Tunis from Spain.',
    },
    {
      year: '1881',
      event: 'The Treaty of Bardo establishes a French protectorate.',
    },
    {
      year: '1956',
      event: 'Tunisia gains independence from France.',
    },
    {
      year: '1957',
      event: 'The republic replaces the monarchy.',
    },
    {
      year: '2011',
      event: 'Protests force President Ben Ali from office.',
    },
    {
      year: '2022',
      event: 'A referendum approves a constitution that expands presidential power.',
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
        title: 'Café tables',
        text: 'Cafés are meeting places for conversation and card games.',
      },
      {
        title: 'Friday couscous',
        text: 'Families often gather around a shared platter on Friday.',
      },
      {
        title: 'Jasmine',
        text: 'Vendors assemble small scented bouquets known as machmoum.',
      },
      {
        title: 'Medina trades',
        text: 'Some souks take their names from the crafts once concentrated there.',
      },
      {
        title: 'Hammam',
        text: 'Neighbourhood steam baths combine washing with a social visit.',
      },
    ],
    source: {
      name: 'Cultural background · Tunisia',
      url: 'https://en.wikipedia.org/wiki/Tunisia#Culture',
    },
  },
};
