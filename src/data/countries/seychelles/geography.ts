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
            name: 'CIA World Factbook · Seychelles',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/se.json',
          },
        },
        {
          label: 'Land border',
          value: '0 km',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Seychelles',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/se.json',
          },
        },
        {
          label: 'Coastline',
          value: '491 km',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Seychelles',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/se.json',
          },
        },
        {
          label: 'Sea zone',
          value: '1.35M km²',
          confidence: 'official',
          source: { name: 'Marine Regions · EEZ', url: 'https://www.marineregions.org/eez.php' },
        },
        highestPoint('SYC'),
        {
          label: 'Lowest point',
          value: 'Indian Ocean 0 m',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Seychelles',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/se.json',
          },
        },
        longestRiver('SYC'),
      ],
    },
    {
      title: 'Climate',
      stats: [
        {
          label: 'Type',
          value: 'Tropical rainforest',
          confidence: 'estimate',
          source: {
            name: 'CIA World Factbook · Seychelles',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/se.json',
          },
          note: 'tropical marine; humid; cooler season during southeast monsoon (late May to September); warmer season during northwest monsoon (March to May)',
        },
        shared['Mean temperature'],
        shared['Rainfall'],
        { label: 'Record high', value: 'No comparable figure', confidence: 'unavailable' },
        { label: 'Record low', value: 'No comparable figure', confidence: 'unavailable' },
        {
          label: 'Main hazard',
          value: 'Coastal flooding',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Seychelles',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/se.json',
          },
        },
      ],
    },
    {
      title: 'Terrain',
      stats: [{ label: 'Mean elevation', value: 'No comparable figure', confidence: 'unavailable' }],
      items: [
        { name: 'Granite', detail: 'Continental rock forms the inner islands.' },
        { name: 'Atolls', detail: 'Coral rings enclose shallow lagoons farther out.' },
        { name: 'Glacis', detail: 'Smooth rock slopes rise above forests.' },
        { name: 'Beaches', detail: 'Sand collects between headlands.' },
        { name: 'Shelf', detail: 'A broad submerged bank surrounds Mahé.' },
        { name: 'Reefs', detail: 'Fringing coral buffers sheltered shores.' },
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
        { name: 'Tuna', detail: 'Victoria is a landing and processing port.' },
        { name: 'Cinnamon', detail: 'Bark was once a major export.' },
        { name: 'Coconut', detail: 'Dried kernels yield copra.' },
        { name: 'Vanilla', detail: 'Growers pollinate flowers by hand.' },
        { name: 'Coco de mer', detail: 'Native palms produce exceptionally heavy seeds.' },
        { name: 'Fish', detail: 'Small boats catch snapper on the Seychelles Bank.' },
      ],
    },
  ],
  landscapes: [
    { name: 'Mahé', detail: 'Steep granite peaks rise above the capital.' },
    { name: 'Praslin', detail: 'Giant palms shade the Vallée de Mai.' },
    { name: 'La Digue', detail: 'Rounded boulders line Anse Source d’Argent.' },
    { name: 'Aldabra', detail: 'Tidal passes connect an atoll lagoon with the ocean.' },
    { name: 'Silhouette', detail: 'Cloud forest grows on high slopes.' },
    { name: 'Bird Island', detail: 'Sooty terns nest on a low coral island.' },
  ],
  climateNormals: {
    city: 'Victoria',
    period: '1991–2020',
    source: {
      name: 'Climate table · Victoria, Seychelles',
      url: 'https://en.wikipedia.org/wiki/Victoria,_Seychelles#Climate',
    },
    highC: [30.1, 30.6, 31.3, 31.7, 30.9, 29.5, 28.7, 28.8, 29.4, 30.1, 30.4, 30.5],
    lowC: [24.6, 25.3, 25.4, 25.6, 25.9, 25.1, 24.3, 24.4, 24.7, 24.9, 24.7, 24.6],
    rainMm: [426.6, 250.8, 204.5, 196.3, 171.4, 121.8, 79.9, 114.9, 183.6, 191.2, 214.9, 298.1],
  },
};
