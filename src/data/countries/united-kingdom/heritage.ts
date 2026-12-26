import type { Culture } from '../../types';
// Photos: Wikimedia Commons, as used on each site's English Wikipedia article
import tower from './heritage/tower-of-london.jpg';
import edinburgh from './heritage/edinburgh.jpg';
import stonehenge from './heritage/stonehenge.jpg';
import westminster from './heritage/westminster.jpg';
import causeway from './heritage/giants-causeway.jpg';
import bath from './heritage/bath.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const heritage: NonNullable<Culture['heritage']> = {
  total: 35,
  note: 'Ordered by yearly visitors where a count is published, then by fame. The UK list includes four sites in overseas territories.',
  source: { name: 'Wikipedia, World Heritage Sites in the United Kingdom (from the UNESCO list)', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_the_United_Kingdom' },
  sites: [
    {
      name: 'Tower of London',
      place: 'London',
      inscribed: '1988',
      image: tower,
      imageCredit: '[Duncan] from Nottingham, CC BY 2.0',
      imagePage: commons('Tower_of_London_from_the_Shard_(8515883950).jpg'),
      detail: 'A Norman fortress begun by William the Conqueror in about 1078, later a royal palace, prison and mint. It holds the Crown Jewels and is guarded by the Yeoman Warders.',
      wiki: 'https://en.wikipedia.org/wiki/Tower_of_London',
      visitors: { count: 2817852, year: '2025', confidence: 'official', source: { name: 'Historic Royal Palaces via ALVA, as cited on Wikipedia', url: 'https://en.wikipedia.org/wiki/Tower_of_London' }, note: 'Paid admissions to the Tower in 2025.' },
    },
    {
      name: 'Old and New Towns of Edinburgh',
      place: 'Edinburgh',
      inscribed: '1995',
      image: edinburgh,
      imageCredit: 'Daniel Kraft, CC BY-SA 3.0',
      imagePage: commons('Edinburgh_Castle_from_Esplanade_20211019.jpg'),
      detail: 'The medieval Old Town on its volcanic ridge and the planned Georgian New Town below it, linked to Edinburgh Castle, which dominates the skyline.',
      wiki: 'https://en.wikipedia.org/wiki/Edinburgh_Castle',
      visitors: { count: 2044963, year: '2025', confidence: 'official', covers: 'Edinburgh Castle', source: { name: 'ALVA, as cited on Wikipedia', url: 'https://en.wikipedia.org/wiki/Edinburgh_Castle' }, note: 'The castle only, Scotland’s second most visited attraction; the streets of the Old and New Towns are free and not counted.' },
    },
    {
      name: 'Palace of Westminster and Westminster Abbey',
      place: 'London',
      inscribed: '1987',
      image: westminster,
      imageCredit: 'ThatsTheBoss, CC0',
      imagePage: commons('Palace_of_Westminster_as_seen_from_Westminster_Bridge.jpg'),
      detail: 'The Gothic Revival seat of Parliament, rebuilt after the 1834 fire, with Big Ben’s Elizabeth Tower, beside the abbey where monarchs have been crowned since 1066.',
      wiki: 'https://en.wikipedia.org/wiki/Palace_of_Westminster',
      visitors: { count: 1610182, year: '2025', confidence: 'official', covers: 'Westminster Abbey', source: { name: 'ALVA', url: 'https://www.alva.org.uk/details.cfm?p=423' } },
    },
    {
      name: 'Stonehenge, Avebury and Associated Sites',
      place: 'Wiltshire',
      inscribed: '1986',
      image: stonehenge,
      imageCredit: 'garethwiscombe, CC BY 2.0',
      imagePage: commons('Stonehenge2007_07_30.jpg'),
      detail: 'A ring of standing stones raised about 5,000 years ago, with giant sarsens brought from nearby and smaller bluestones from Wales, set beside the larger Avebury stone circle.',
      wiki: 'https://en.wikipedia.org/wiki/Stonehenge',
      visitors: { count: 1253397, year: '2025', confidence: 'official', covers: 'Stonehenge', source: { name: 'ALVA', url: 'https://www.alva.org.uk/details.cfm?p=423' } },
    },
    {
      name: 'City of Bath',
      place: 'Somerset',
      inscribed: '1987',
      image: bath,
      imageCredit: 'Diliff, CC BY 2.5',
      imagePage: commons('Roman_Baths_in_Bath_Spa,_England_-_July_2006.jpg'),
      detail: 'A Roman spa town built around hot springs, later reshaped with Georgian crescents of honey-coloured stone. The Roman Baths lie below the street.',
      wiki: 'https://en.wikipedia.org/wiki/Roman_Baths_(Bath)',
      visitors: { count: 1034160, year: '2025', confidence: 'official', covers: 'Roman Baths', source: { name: 'ALVA', url: 'https://www.alva.org.uk/details.cfm?p=423' } },
    },
    {
      name: 'Giant’s Causeway and Causeway Coast',
      place: 'County Antrim',
      inscribed: '1986',
      image: causeway,
      imageCredit: 'code poet, CC BY-SA 2.0',
      imagePage: commons('Causeway-code_poet-4.jpg'),
      detail: 'About 40,000 interlocking basalt columns formed by volcanic activity 50–60 million years ago, and said in legend to be a road built by the giant Finn McCool.',
      wiki: 'https://en.wikipedia.org/wiki/Giant%27s_Causeway',
      visitors: { count: 678233, year: '2025', confidence: 'official', covers: 'Giant’s Causeway', source: { name: 'ALVA', url: 'https://www.alva.org.uk/details.cfm?p=423' } },
    },
  ],
};
