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
          value: 'Guatemala; Mexico',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Belize',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/bh.json',
          },
        },
        {
          label: 'Land border',
          value: '542 km',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Belize',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/bh.json',
          },
        },
        {
          label: 'Coastline',
          value: '386 km',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Belize',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/bh.json',
          },
        },
        {
          label: 'Sea zone',
          value: '34,500 km²',
          confidence: 'official',
          source: { name: 'Marine Regions · EEZ', url: 'https://www.marineregions.org/eez.php' },
        },
        highestPoint('BLZ'),
        {
          label: 'Lowest point',
          value: 'Caribbean Sea 0 m',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Belize',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/bh.json',
          },
        },
        longestRiver('BLZ'),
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
            name: 'CIA World Factbook · Belize',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/bh.json',
          },
          note: 'tropical; very hot and humid; rainy season (May to November); dry season (February to May)',
        },
        shared['Mean temperature'],
        shared['Rainfall'],
        {
          label: 'Record high',
          value: '42.3 °C',
          confidence: 'estimate',
          source: {
            name: 'Weather records by country · Wikipedia',
            url: 'https://en.wikipedia.org/wiki/List_of_weather_records',
          },
          note: 'Reported at Barton Creek.',
          year: '2024',
        },
        { label: 'Record low', value: 'No comparable figure', confidence: 'unavailable' },
        {
          label: 'Main hazard',
          value: 'Hurricanes',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Belize',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/bh.json',
          },
        },
      ],
    },
    {
      title: 'Terrain',
      stats: [
        {
          label: 'Mean elevation',
          value: '173 m',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Belize',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/bh.json',
          },
        },
      ],
      items: [
        { name: 'Northern plain', detail: 'Low limestone country extends across the Mexican border.' },
        { name: 'Southern mountains', detail: 'Thick forest covers deeply cut ridges.' },
        { name: 'Coastal lagoons', detail: 'Narrow beaches separate shallow water from the sea.' },
        { name: 'Cayes', detail: 'Sand and coral islands form a chain offshore.' },
        { name: 'Atolls', detail: 'Rings of coral surround deep lagoons beyond the barrier reef.' },
        { name: 'Caves', detail: 'Underground rivers cut passages through limestone.' },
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
        { name: 'Timber', detail: 'Mahogany shaped the early export economy.' },
        { name: 'Sugar cane', detail: 'Fields cluster in the north.' },
        { name: 'Bananas', detail: 'Plantations lie mainly in the south.' },
        { name: 'Citrus', detail: 'The Stann Creek Valley grows oranges.' },
        { name: 'Hydropower', detail: 'Dams harness the Macal River.' },
        { name: 'Seafood', detail: 'Reef fisheries include lobster and conch.' },
      ],
    },
  ],
  landscapes: [
    { name: 'Barrier reef', detail: 'A long coral ridge shelters the coast.' },
    { name: 'Great Blue Hole', detail: 'A submerged sinkhole opens inside Lighthouse Reef.' },
    { name: 'Maya Mountains', detail: 'Rugged highlands rise in the south.' },
    { name: 'Mountain Pine Ridge', detail: 'Open pine woodland grows on granite uplands.' },
    { name: 'New River', detail: 'A lagoon lies beside the ruins of Lamanai.' },
    { name: 'Ambergris Caye', detail: 'A narrow island follows the northern reef.' },
  ],
  climateNormals: {
    city: 'Belmopan',
    period: '1991–2020',
    source: { name: 'Climate table · Belmopan', url: 'https://en.wikipedia.org/wiki/Belmopan#Climate' },
    highC: [28.2, 29.7, 31.2, 33.5, 34.1, 32.7, 32.2, 32.6, 32.5, 31.2, 29.4, 28.6],
    lowC: [19.1, 19.2, 19.8, 21.7, 23.1, 23.8, 23.3, 23.2, 23.2, 22.5, 20.7, 19.8],
    rainMm: [135.2, 51.3, 48.5, 41.4, 119.3, 259.9, 245.3, 226.1, 221.8, 244.2, 201.9, 134.9],
  },
};
