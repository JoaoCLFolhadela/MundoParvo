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
          value: 'Cameroon; Gabon',
          confidence: 'official',
          source: {
            name: 'World Factbook · Equatorial Guinea',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ek.json',
          },
        },
        {
          label: 'Land border',
          value: '528 km',
          confidence: 'official',
          source: {
            name: 'World Factbook · Equatorial Guinea',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ek.json',
          },
        },
        {
          label: 'Coastline',
          value: '296 km',
          confidence: 'official',
          source: {
            name: 'World Factbook · Equatorial Guinea',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ek.json',
          },
        },
        {
          label: 'Sea zone',
          value: '305,500 km²',
          confidence: 'official',
          source: { name: 'Marine Regions · EEZ', url: 'https://www.marineregions.org/eez.php' },
        },
        highestPoint('GNQ'),
        {
          label: 'Lowest point',
          value: 'Atlantic Ocean 0 m',
          confidence: 'official',
          source: {
            name: 'World Factbook · Equatorial Guinea',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ek.json',
          },
        },
        longestRiver('GNQ'),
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
            name: 'World Factbook · Equatorial Guinea',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ek.json',
          },
          note: 'tropical; always hot, humid',
        },
        shared['Mean temperature'],
        shared['Rainfall'],
        { label: 'Record high', value: 'No comparable figure', confidence: 'unavailable' },
        { label: 'Record low', value: 'No comparable figure', confidence: 'unavailable' },
        {
          label: 'Main hazard',
          value: 'Flash floods',
          confidence: 'official',
          source: {
            name: 'World Factbook · Equatorial Guinea',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ek.json',
          },
        },
      ],
    },
    {
      title: 'Terrain',
      stats: [
        {
          label: 'Mean elevation',
          value: '577 m',
          confidence: 'official',
          source: {
            name: 'World Factbook · Equatorial Guinea',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ek.json',
          },
        },
      ],
      items: [
        { name: 'Setting', detail: 'Central Africa, bordering the Bight of Biafra, between Cameroon and Gabon' },
        { name: 'Coordinates', detail: '2 00 N, 10 00 E' },
        { name: 'Relief', detail: 'Coastal plains rise to interior hills; islands are volcanic' },
        { name: 'Land area', detail: '28,051 km²' },
        { name: 'Inland water', detail: '0 km²' },
        {
          name: 'Settlement',
          detail:
            'The two large cities are Bata on the mainland and the capital Malabo on the island of Bioko; small communities are scattered throughout the mainland and the five inhabited islands, as shown in this population distribution map',
        },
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
        { name: 'Arable land', detail: '1.9% (2023 est.)' },
        { name: 'Permanent crops', detail: '1.7% (2023 est.)' },
        { name: 'Pasture', detail: '0.2% (2023 est.)' },
        {
          name: 'Natural resources',
          detail: 'Petroleum, natural gas, timber, gold, bauxite, diamonds, tantalum, sand and gravel, clay',
        },
        { name: 'Farm products', detail: 'Sweet potatoes, cassava, plantains, oil palm fruit, root vegetables' },
        { name: 'Forest area share', detail: '86.4% (2023 est.)' },
      ],
    },
  ],
  landscapes: [
    { name: 'Río Muni', detail: 'The mainland extends inland from the Gulf of Guinea.' },
    { name: 'Bioko', detail: 'Volcanic peaks dominate the island skyline.' },
    { name: 'Pico Basilé', detail: 'The highest summit stands south of Malabo.' },
    { name: 'Annobón', detail: 'A crater lake occupies part of this volcanic island.' },
    { name: 'Mbini', detail: 'The river crosses the mainland toward the Atlantic.' },
    { name: 'Corisco', detail: 'A small island lies in the bay near Gabon.' },
  ],
  climateNormals: {
    city: 'Ciudad de la Paz',
    period: '1991–2020',
    source: {
      name: 'NASA POWER · gridded climatology',
      url: 'https://power.larc.nasa.gov/api/temporal/climatology/point?parameters=T2M_MAX,T2M_MIN,PRECTOTCORR&community=AG&longitude=10.82&latitude=1.59&format=JSON&start=1991&end=2020',
    },
    highC: [34.2, 34.63, 31.97, 30.55, 30.18, 30.0, 30.23, 30.01, 29.99, 28.93, 30.37, 31.87],
    lowC: [16.45, 17.9, 18.72, 19.14, 17.44, 17.78, 16.51, 16.87, 17.21, 18.1, 18.86, 16.9],
    rainMm: [95.5, 111.6, 211.7, 211.5, 187.2, 96.3, 44.6, 74.4, 180.3, 354.0, 294.0, 133.6],
  },
};
