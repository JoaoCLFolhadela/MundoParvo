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
          value: 'Brazil; French Guiana; Guyana',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Suriname',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/south-america/ns.json',
          },
        },
        {
          label: 'Land border',
          value: '1,907 km',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Suriname',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/south-america/ns.json',
          },
        },
        {
          label: 'Coastline',
          value: '386 km',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Suriname',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/south-america/ns.json',
          },
        },
        {
          label: 'Sea zone',
          value: '133,900 km²',
          confidence: 'official',
          source: { name: 'Marine Regions · EEZ', url: 'https://www.marineregions.org/eez.php' },
        },
        highestPoint('SUR'),
        {
          label: 'Lowest point',
          value: 'unnamed location in the coastal plain -2 m',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Suriname',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/south-america/ns.json',
          },
        },
        longestRiver('SUR'),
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
            name: 'CIA World Factbook · Suriname',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/south-america/ns.json',
          },
          note: 'tropical; moderated by trade winds',
        },
        shared['Mean temperature'],
        shared['Rainfall'],
        { label: 'Record high', value: 'No comparable figure', confidence: 'unavailable' },
        { label: 'Record low', value: 'No comparable figure', confidence: 'unavailable' },
        {
          label: 'Main hazard',
          value: 'Floods',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Suriname',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/south-america/ns.json',
          },
        },
      ],
    },
    {
      title: 'Terrain',
      stats: [
        {
          label: 'Mean elevation',
          value: '246 m',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Suriname',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/south-america/ns.json',
          },
        },
      ],
      items: [
        { name: 'Mud coast', detail: 'Currents move sediment west along the shore.' },
        { name: 'Ridges', detail: 'Old beach deposits mark former coastlines.' },
        { name: 'Marshes', detail: 'Water collects between sandy ridges.' },
        { name: 'Savanna', detail: 'White sands support open vegetation.' },
        { name: 'Shield', detail: 'Ancient rocks form southern uplands.' },
        { name: 'Rapids', detail: 'Rivers cross hard rock ledges inland.' },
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
        { name: 'Gold', detail: 'Rosebel is a large open-pit mining area.' },
        { name: 'Bauxite', detail: 'Mining once supplied an aluminium industry.' },
        { name: 'Water', detail: 'Afobaka Dam generates electricity.' },
        { name: 'Timber', detail: 'Forests cover much of the interior.' },
        { name: 'Rice', detail: 'Paddies surround Nieuw Nickerie.' },
        { name: 'Oil', detail: 'Onshore fields operate in Saramacca.' },
      ],
    },
  ],
  landscapes: [
    { name: 'Brownsberg', detail: 'A forested ridge overlooks a reservoir.' },
    { name: 'Voltzberg', detail: 'Bare granite rises above rainforest.' },
    { name: 'Galibi', detail: 'Turtles nest near the Marowijne estuary.' },
    { name: 'Bigi Pan', detail: 'Shallow lagoons draw migratory shorebirds.' },
    { name: 'Tafelberg', detail: 'A sandstone plateau stands in the interior.' },
    { name: 'Brokopondo', detail: 'Flooded valleys form a branching lake.' },
  ],
  climateNormals: {
    city: 'Paramaribo',
    period: '1991–2020',
    source: { name: 'Climate table · Paramaribo', url: 'https://en.wikipedia.org/wiki/Paramaribo#Climate' },
    highC: [29.2, 29.4, 28.7, 29.9, 30.0, 30.2, 30.7, 31.5, 32.0, 32.1, 31.2, 30.0],
    lowC: [24.1, 23.2, 23.5, 24.5, 23.7, 24.4, 24.4, 24.6, 25.1, 25.1, 24.8, 24.2],
    rainMm: [172.7, 146.2, 130.5, 215.8, 306.6, 295.6, 234.3, 147.7, 90.3, 86.5, 125.7, 183.7],
  },
};
