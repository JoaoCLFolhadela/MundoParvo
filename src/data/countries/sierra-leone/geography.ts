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
          value: 'Guinea; Liberia',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Sierra Leone',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/sl.json',
          },
        },
        {
          label: 'Land border',
          value: '1,093 km',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Sierra Leone',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/sl.json',
          },
        },
        {
          label: 'Coastline',
          value: '402 km',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Sierra Leone',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/sl.json',
          },
        },
        {
          label: 'Sea zone',
          value: '161,200 km²',
          confidence: 'official',
          source: { name: 'Marine Regions · EEZ', url: 'https://www.marineregions.org/eez.php' },
        },
        highestPoint('SLE'),
        {
          label: 'Lowest point',
          value: 'Atlantic Ocean 0 m',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Sierra Leone',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/sl.json',
          },
        },
        longestRiver('SLE'),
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
            name: 'CIA World Factbook · Sierra Leone',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/sl.json',
          },
          note: 'tropical; hot, humid; summer rainy season (May to December); winter dry season (December to April)',
        },
        shared['Mean temperature'],
        shared['Rainfall'],
        { label: 'Record high', value: 'No comparable figure', confidence: 'unavailable' },
        { label: 'Record low', value: 'No comparable figure', confidence: 'unavailable' },
        {
          label: 'Main hazard',
          value: 'Floods and landslides',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Sierra Leone',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/sl.json',
          },
        },
      ],
    },
    {
      title: 'Terrain',
      stats: [
        {
          label: 'Mean elevation',
          value: '279 m',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Sierra Leone',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/sl.json',
          },
        },
      ],
      items: [
        { name: 'Peninsula', detail: 'A mountainous finger projects into the Atlantic.' },
        { name: 'Coastal plain', detail: 'Low land stretches inland from the shore.' },
        { name: 'Uplands', detail: 'Rolling hills rise towards the east.' },
        { name: 'Mountains', detail: 'The northeastern ranges contain steep summits.' },
        { name: 'Mangroves', detail: 'Tidal mud supports trees along the coast.' },
        { name: 'Floodplains', detail: 'River margins flood during the rainy season.' },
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
        { name: 'Diamonds', detail: 'Alluvial deposits occur in the east around Koidu.' },
        { name: 'Rutile', detail: 'Titanium-bearing mineral sands occur in the south.' },
        { name: 'Bauxite', detail: 'Aluminium ore is mined near Mokanji.' },
        { name: 'Iron ore', detail: 'The Tonkolili district contains large deposits.' },
        { name: 'Gold', detail: 'Small-scale miners work inland deposits.' },
        { name: 'Rice', detail: 'Farmers grow rice in uplands and swamps.' },
      ],
    },
  ],
  landscapes: [
    { name: 'Mount Bintumani', detail: 'The highest peak rises in the Loma Mountains.' },
    { name: 'Loma Mountains', detail: 'Steep forested slopes occupy the northeast.' },
    { name: 'Tiwai Island', detail: 'The Moa River surrounds a forested island.' },
    { name: 'Freetown Peninsula', detail: 'Forested hills rise beside a deep natural harbour.' },
    { name: 'Sewa River', detail: 'A broad river drains the southern interior.' },
    { name: 'Outamba-Kilimi', detail: 'Woodland and river valleys stretch across a northern park.' },
  ],
  climateNormals: {
    city: 'Freetown',
    period: '1961–1990',
    source: { name: 'Climate table · Freetown', url: 'https://en.wikipedia.org/wiki/Freetown#Climate' },
    highC: [29.9, 30.3, 30.9, 31.2, 30.9, 30.1, 28.7, 28.4, 29.0, 29.9, 30.1, 29.7],
    lowC: [23.8, 24.0, 24.4, 24.8, 24.4, 23.6, 23.1, 23.0, 23.1, 23.4, 24.0, 24.1],
    rainMm: [8.0, 6.0, 28.0, 68.0, 214.0, 522.0, 1190.0, 1078.0, 800.0, 333.0, 148.0, 38.0],
  },
};
