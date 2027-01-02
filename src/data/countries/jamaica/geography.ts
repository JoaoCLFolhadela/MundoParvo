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
            name: 'CIA World Factbook · Jamaica',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/jm.json',
          },
        },
        {
          label: 'Land border',
          value: '0 km',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Jamaica',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/jm.json',
          },
        },
        {
          label: 'Coastline',
          value: '1,022 km',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Jamaica',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/jm.json',
          },
        },
        {
          label: 'Sea zone',
          value: '257,800 km²',
          confidence: 'official',
          source: { name: 'Marine Regions · EEZ', url: 'https://www.marineregions.org/eez.php' },
        },
        highestPoint('JAM'),
        {
          label: 'Lowest point',
          value: 'Caribbean Sea 0 m',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Jamaica',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/jm.json',
          },
        },
        longestRiver('JAM'),
      ],
    },
    {
      title: 'Climate',
      stats: [
        {
          label: 'Type',
          value: 'Tropical savanna, Tropical rainforest',
          confidence: 'estimate',
          source: {
            name: 'CIA World Factbook · Jamaica',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/jm.json',
          },
          note: 'tropical; hot, humid; temperate interior',
        },
        shared['Mean temperature'],
        shared['Rainfall'],
        { label: 'Record high', value: 'No comparable figure', confidence: 'unavailable' },
        { label: 'Record low', value: 'No comparable figure', confidence: 'unavailable' },
        {
          label: 'Main hazard',
          value: 'Hurricanes',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Jamaica',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/jm.json',
          },
        },
      ],
    },
    {
      title: 'Terrain',
      stats: [
        {
          label: 'Mean elevation',
          value: '18 m',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Jamaica',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/jm.json',
          },
        },
      ],
      items: [
        { name: 'Eastern highlands', detail: 'The highest ridges lie in the east.' },
        { name: 'Limestone plateau', detail: 'Rainwater dissolves the central limestone into caves and hollows.' },
        { name: 'Alluvial plains', detail: 'Rivers have laid down deep soils near the south coast.' },
        { name: 'Coastal cliffs', detail: 'Waves undercut limestone along exposed stretches.' },
        { name: 'Wetlands', detail: 'Mangroves grow in sheltered coastal water.' },
        { name: 'Reefs', detail: 'Coral grows along shallow offshore shelves.' },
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
        { name: 'Bauxite', detail: 'The ore occurs in pockets in limestone.' },
        { name: 'Limestone', detail: 'The rock supplies the cement industry.' },
        { name: 'Gypsum', detail: 'A mineral used in plaster and cement.' },
        { name: 'Coffee', detail: 'High elevations support Blue Mountain coffee.' },
        { name: 'Sugar cane', detail: 'Cane provides molasses for rum.' },
        { name: 'Fish', detail: 'Pedro Bank supports fishing for conch.' },
      ],
    },
  ],
  landscapes: [
    { name: 'Blue Mountains', detail: 'Steep forested slopes rise east of Kingston.' },
    { name: 'Cockpit Country', detail: 'Limestone hollows alternate with rounded hills.' },
    { name: 'Black River', detail: 'Wetlands spread along the lower river.' },
    { name: 'Palisadoes', detail: 'A narrow spit shelters Kingston Harbour.' },
    { name: 'John Crow Mountains', detail: 'A wet limestone range faces the northeast coast.' },
    { name: 'Pedro Bank', detail: 'A shallow submarine bank stretches south of the island.' },
  ],
  climateNormals: {
    city: 'Kingston',
    period: '1991–2020',
    source: { name: 'Climate table · Kingston, Jamaica', url: 'https://en.wikipedia.org/wiki/Kingston,_Jamaica#Climate' },
    highC: [30.9, 30.9, 30.9, 31.5, 31.9, 32.6, 33.1, 33.1, 32.9, 32.3, 31.9, 31.4],
    lowC: [22.9, 22.8, 23.3, 24.2, 25.1, 25.9, 26.0, 25.9, 25.7, 25.1, 24.4, 23.5],
    rainMm: [14.6, 8.8, 24.8, 27.9, 98.6, 65.3, 56.0, 102.0, 184.7, 161.8, 88.3, 40.8],
  },
};
