import type { Geography } from '../../types';
import { shared } from './shared';
import { highestPoint } from '../../peaks';
import { longestRiver } from '../../rivers';

export const geography: Geography = {
  sections: [
    {
      title: 'Territory',
      stats: [
        shared['Area'],
        {
          label: 'Neighbours',
          value: 'None',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Maldives',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/south-asia/mv.json',
          },
        },
        {
          label: 'Land border',
          value: '0 km',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Maldives',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/south-asia/mv.json',
          },
        },
        {
          label: 'Coastline',
          value: '644 km',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Maldives',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/south-asia/mv.json',
          },
        },
        {
          label: 'Sea zone',
          value: '925,000 km²',
          confidence: 'official',
          source: { name: 'Marine Regions · EEZ', url: 'https://www.marineregions.org/eez.php' },
        },
        highestPoint('MDV'),
        {
          label: 'Lowest point',
          value: 'Indian Ocean 0 m',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Maldives',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/south-asia/mv.json',
          },
        },
        longestRiver('MDV'),
      ],
    },
    {
      title: 'Climate',
      stats: [
        {
          label: 'Type',
          value: 'Tropical monsoon',
          confidence: 'estimate',
          source: {
            name: 'CIA World Factbook · Maldives',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/south-asia/mv.json',
          },
          note: 'tropical; hot, humid; dry, northeast monsoon (November to March); rainy, southwest monsoon (June to August)',
        },
        { label: 'Mean temperature', value: 'No comparable figure', confidence: 'unavailable' },
        shared['Rainfall'],
        { label: 'Record high', value: 'No comparable figure', confidence: 'unavailable' },
        { label: 'Record low', value: 'No comparable figure', confidence: 'unavailable' },
        {
          label: 'Main hazard',
          value: 'Storm surges',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Maldives',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/south-asia/mv.json',
          },
        },
      ],
    },
    {
      title: 'Terrain',
      stats: [
        {
          label: 'Mean elevation',
          value: '2 m',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Maldives',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/south-asia/mv.json',
          },
        },
      ],
      items: [
        { name: 'Rims', detail: 'Reef crests break incoming waves.' },
        { name: 'Lagoons', detail: 'Sheltered water fills atoll interiors.' },
        { name: 'Passes', detail: 'Currents sweep through gaps in the reefs.' },
        { name: 'Sandbars', detail: 'Seasonal currents shift loose sediment.' },
        { name: 'Islets', detail: 'Reef debris builds land just above sea level.' },
        { name: 'Channels', detail: 'Deep water separates the atolls.' },
      ],
    },
    {
      title: 'Land & resources',
      stats: [
        shared['Forest cover'],
        { label: 'Commonest tree', value: 'No comparable figure', confidence: 'unavailable' },
        shared['Agricultural land'],
        shared['Protected land'],
      ],
      items: [
        { name: 'Tuna', detail: 'Pole-and-line crews catch skipjack.' },
        { name: 'Baitfish', detail: 'Crews collect live bait on reefs.' },
        { name: 'Coconut', detail: 'Palm leaves provide thatch.' },
        { name: 'Fresh water', detail: 'Thin freshwater lenses float above salt water.' },
        { name: 'Sunlight', detail: 'Solar panels supplement diesel generators.' },
        { name: 'Reef sand', detail: 'Broken coral and shells supply island sediment.' },
      ],
    },
  ],
  landscapes: [
    { name: 'Addu', detail: 'Causeways connect several southern islands.' },
    { name: 'Baa', detail: 'Mantas gather in Hanifaru Bay to feed.' },
    { name: 'Ari', detail: 'Reefs enclose a lagoon west of Malé.' },
    { name: 'Fuvahmulah', detail: 'Freshwater lakes occupy hollows on a single oceanic island.' },
    { name: 'Hulhumalé', detail: 'Reclamation created a new island near the capital.' },
    { name: 'Huvadhu', detail: 'Small islands trace the rim of an immense lagoon.' },
  ],
  climateNormals: {
    city: 'Malé',
    period: '1991–2020',
    source: { name: 'Climate table · Malé', url: 'https://en.wikipedia.org/wiki/Malé#Climate' },
    highC: [30.6, 31.0, 31.6, 31.9, 31.5, 31.1, 30.8, 30.7, 30.5, 30.5, 30.4, 30.4],
    lowC: [26.0, 26.3, 26.8, 27.1, 26.6, 26.4, 25.9, 25.9, 25.7, 25.7, 25.5, 25.6],
    rainMm: [86.8, 37.9, 48.6, 127.2, 238.2, 146.1, 198.1, 193.2, 213.7, 245.4, 235.6, 212.2],
  },
};
