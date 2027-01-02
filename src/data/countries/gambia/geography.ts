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
          value: 'Senegal',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · The Gambia',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ga.json',
          },
        },
        {
          label: 'Land border',
          value: '749 km',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · The Gambia',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ga.json',
          },
        },
        {
          label: 'Coastline',
          value: '80 km',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · The Gambia',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ga.json',
          },
        },
        {
          label: 'Sea zone',
          value: '23,200 km²',
          confidence: 'official',
          source: { name: 'Marine Regions · EEZ', url: 'https://www.marineregions.org/eez.php' },
        },
        highestPoint('GMB'),
        {
          label: 'Lowest point',
          value: 'Atlantic Ocean 0 m',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · The Gambia',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ga.json',
          },
        },
        longestRiver('GMB'),
      ],
    },
    {
      title: 'Climate',
      stats: [
        {
          label: 'Type',
          value: 'Tropical savanna',
          confidence: 'estimate',
          source: {
            name: 'CIA World Factbook · The Gambia',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ga.json',
          },
          note: 'tropical; hot, rainy season (June to November); cooler, dry season (November to May)',
        },
        shared['Mean temperature'],
        shared['Rainfall'],
        { label: 'Record high', value: 'No comparable figure', confidence: 'unavailable' },
        { label: 'Record low', value: 'No comparable figure', confidence: 'unavailable' },
        {
          label: 'Main hazard',
          value: 'Drought and flooding',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · The Gambia',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ga.json',
          },
        },
      ],
    },
    {
      title: 'Terrain',
      stats: [
        {
          label: 'Mean elevation',
          value: '34 m',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · The Gambia',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ga.json',
          },
        },
      ],
      items: [
        { name: 'Floodplain', detail: 'Seasonal water spreads across low river margins.' },
        { name: 'Plateau', detail: 'Sandy uplands rise gently above the valley.' },
        { name: 'Estuary', detail: 'Salt water reaches far up the Gambia River.' },
        { name: 'Bolongs', detail: 'Tidal creeks branch through mangroves.' },
        { name: 'Sand beaches', detail: 'Atlantic waves shape the western shore.' },
        { name: 'Mudflats', detail: 'Fine sediment settles beside tidal channels.' },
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
        { name: 'Groundnuts', detail: 'Farmers grow groundnuts as an important cash crop.' },
        { name: 'Rice', detail: 'Floodplain fields support rice cultivation.' },
        { name: 'Fish', detail: 'River and coastal fisheries supply food.' },
        { name: 'Timber', detail: 'Woodlands provide wood and fuel.' },
        { name: 'Salt', detail: 'Salt can be collected from coastal evaporation areas.' },
        { name: 'Sand', detail: 'Sand is used in building construction.' },
      ],
    },
  ],
  landscapes: [
    { name: 'Gambia River', detail: 'A broad tidal estuary narrows towards the east.' },
    { name: 'Bao Bolong', detail: 'Mangrove wetlands border a tributary creek.' },
    { name: 'Kiang West', detail: 'Woodland meets the river’s mangrove fringe.' },
    { name: 'River Gambia National Park', detail: 'Baboon Islands occupy a reach of the river.' },
    { name: 'Tanji', detail: 'A coastal lagoon lies behind sandy beaches.' },
    { name: 'Basse Santa Su', detail: 'Low uplands overlook the upper river floodplain.' },
  ],
  climateNormals: {
    city: 'Banjul',
    period: '1991–2020',
    source: { name: 'Climate table · Banjul', url: 'https://en.wikipedia.org/wiki/Banjul#Climate' },
    highC: [32.5, 33.2, 32.9, 31.8, 31.6, 32.3, 31.8, 31.6, 32.1, 33.6, 34.0, 33.1],
    lowC: [18.3, 18.7, 19.9, 20.3, 21.2, 22.7, 23.7, 23.8, 23.7, 24.1, 22.7, 20.1],
    rainMm: [0.7, 0.9, 0.0, 0.0, 2.5, 76.4, 174.8, 353.6, 244.1, 54.7, 1.3, 0.2],
  },
};
