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
            name: 'CIA World Factbook · Mauritius',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/mp.json',
          },
        },
        {
          label: 'Land border',
          value: '0 km',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Mauritius',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/mp.json',
          },
        },
        {
          label: 'Coastline',
          value: '177 km',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Mauritius',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/mp.json',
          },
        },
        {
          label: 'Sea zone',
          value: '1.94M km²',
          confidence: 'official',
          source: { name: 'Marine Regions · EEZ', url: 'https://www.marineregions.org/eez.php' },
        },
        highestPoint('MUS'),
        {
          label: 'Lowest point',
          value: 'Indian Ocean 0 m',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Mauritius',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/mp.json',
          },
        },
        longestRiver('MUS'),
      ],
    },
    {
      title: 'Climate',
      stats: [
        {
          label: 'Type',
          value: 'Tropical monsoon, Tropical savanna',
          confidence: 'estimate',
          source: {
            name: 'CIA World Factbook · Mauritius',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/mp.json',
          },
          note: 'tropical, modified by southeast trade winds; warm, dry winter (May to November); hot, wet, humid summer (November to May)',
        },
        shared['Mean temperature'],
        shared['Rainfall'],
        { label: 'Record high', value: 'No comparable figure', confidence: 'unavailable' },
        { label: 'Record low', value: 'No comparable figure', confidence: 'unavailable' },
        {
          label: 'Main hazard',
          value: 'Cyclones',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Mauritius',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/mp.json',
          },
        },
      ],
    },
    {
      title: 'Terrain',
      stats: [{ label: 'Mean elevation', value: 'No comparable figure', confidence: 'unavailable' }],
      items: [
        { name: 'Central plateau', detail: 'A cool rainy upland holds several major towns.' },
        { name: 'Basalt peaks', detail: 'Erosion has left steep remnants of old volcanic cones.' },
        { name: 'Coastal plain', detail: 'Sugar cane grows between the plateau and the sea.' },
        { name: 'Reef lagoons', detail: 'Calm shallow water separates much of the coast from offshore breakers.' },
        { name: 'River gorges', detail: 'Streams cut steep ravines into volcanic rock.' },
        { name: 'Outer islands', detail: 'Volcanic islands and coral islets extend across the Indian Ocean.' },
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
        { name: 'Sugar cane', detail: 'Fields supply mills and power plants.' },
        { name: 'Fish', detail: 'Port Louis is a centre for tuna processing.' },
        { name: 'Tea', detail: 'Plantations occupy the cool uplands.' },
        { name: 'Water', detail: 'Reservoirs collect rain from the plateau.' },
        { name: 'Salt', detail: 'Traditional salt pans survive at Tamarin.' },
        { name: 'Bagasse', detail: 'Mills burn crushed cane fibre to generate power.' },
      ],
    },
  ],
  landscapes: [
    { name: 'Le Morne', detail: 'A steep basalt mountain overlooks a lagoon.' },
    { name: 'Black River Gorges', detail: 'Deep valleys cut through upland forest.' },
    { name: 'Chamarel', detail: 'Weathered volcanic soil forms bands of colour.' },
    { name: 'Trou aux Cerfs', detail: 'A wooded volcanic crater sits near Curepipe.' },
    { name: 'Rodrigues', detail: 'A broad lagoon surrounds this smaller island.' },
    { name: 'Île aux Aigrettes', detail: 'Coral limestone supports remnants of coastal forest.' },
  ],
  climateNormals: {
    city: 'Port Louis',
    period: 'Monthly averages',
    source: { name: 'Climate table · Port Louis', url: 'https://en.wikipedia.org/wiki/Port_Louis#Climate' },
    highC: [31.5, 31.4, 31.5, 30.7, 29.3, 27.6, 26.7, 26.8, 27.7, 28.8, 30.2, 31.1],
    lowC: [24.1, 24.0, 23.8, 23.0, 21.5, 19.9, 19.3, 19.1, 19.4, 20.4, 21.8, 23.2],
    rainMm: [131.0, 160.0, 83.0, 87.0, 48.0, 24.0, 18.0, 19.0, 17.0, 15.0, 24.0, 85.0],
  },
};
