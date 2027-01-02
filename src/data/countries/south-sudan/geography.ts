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
          value: 'Central African Republic; Democratic Republic of the Congo; Ethiopia; Kenya; Sudan; Uganda',
          confidence: 'official',
          source: {
            name: 'World Factbook · South Sudan',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/od.json',
          },
        },
        {
          label: 'Land border',
          value: '6,018 km',
          confidence: 'official',
          source: {
            name: 'World Factbook · South Sudan',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/od.json',
          },
        },
        {
          label: 'Coastline',
          value: '0 km (landlocked)',
          confidence: 'official',
          source: {
            name: 'World Factbook · South Sudan',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/od.json',
          },
        },
        {
          label: 'Sea zone',
          value: 'None',
          confidence: 'official',
          source: { name: 'Marine Regions · EEZ', url: 'https://www.marineregions.org/eez.php' },
        },
        highestPoint('SSD'),
        {
          label: 'Lowest point',
          value: 'White Nile 381 m',
          confidence: 'official',
          source: {
            name: 'World Factbook · South Sudan',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/od.json',
          },
        },
        longestRiver('SSD'),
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
            name: 'World Factbook · South Sudan',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/od.json',
          },
          note: 'hot with seasonal rainfall influenced by the annual shift of the Inter-Tropical Convergence Zone; rainfall heaviest in upland areas of the south and diminishes to the north',
        },
        shared['Mean temperature'],
        shared['Rainfall'],
        {
          label: 'Record high',
          value: '47.3 °C',
          confidence: 'estimate',
          source: {
            name: 'Cosmundus national extremes compilation',
            url: 'https://www.cosmundus.com/en/extreme-temperatures/',
          },
          year: '1985',
          note: 'Reported at Renk.',
        },
        { label: 'Record low', value: 'No comparable figure', confidence: 'unavailable' },
        {
          label: 'Main hazard',
          value: 'Seasonal flooding',
          confidence: 'official',
          source: {
            name: 'World Factbook · South Sudan',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/od.json',
          },
        },
      ],
    },
    {
      title: 'Terrain',
      stats: [{ label: 'Mean elevation', value: 'No comparable figure', confidence: 'unavailable' }],
      items: [
        { name: 'Setting', detail: 'East-Central Africa; south of Sudan, north of Uganda and Kenya, west of Ethiopia' },
        { name: 'Coordinates', detail: '8 00 N, 30 00 E' },
        {
          name: 'Relief',
          detail:
            'Plains in the north and center rise to southern highlands along the border with Uganda and Kenya; the White Nile, flowing north out of the uplands of Central Africa, is the major geographic feature of the country; The Sudd (a name derived from floating vegetation that hinders navigation) is a large swampy area of more than 100,000 km² fed by the waters of the White Nile that dominates the center of the country',
        },
        { name: 'White Nile', detail: 'The river runs north from the Ugandan border.' },
        { name: 'Seasonal wetlands', detail: 'Water levels rise across the Sudd during the rains.' },
        {
          name: 'Settlement',
          detail:
            'Clusters found in urban areas, particularly in the western interior and around the White Nile, as shown in this population distribution map',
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
        { name: 'Arable land', detail: '3.9% (2023 est.)' },
        { name: 'Permanent crops', detail: '0.1% (2023 est.)' },
        { name: 'Pasture', detail: '40.8% (2023 est.)' },
        {
          name: 'Natural resources',
          detail:
            'Hydropower, fertile agricultural land, gold, diamonds, petroleum, hardwoods, limestone, iron ore, copper, chromium ore, zinc, tungsten, mica, silver',
        },
        { name: 'Farm products', detail: 'Milk, cassava, sorghum, goat milk, vegetables' },
        { name: 'Forest area share', detail: '11.3% (2023 est.)' },
      ],
    },
  ],
  landscapes: [
    { name: 'White Nile', detail: 'The river flows north through Juba.' },
    { name: 'Sudd', detail: 'Seasonal floods expand extensive papyrus wetlands.' },
    { name: 'Imatong Mountains', detail: 'Peaks rise near the Ugandan frontier.' },
    { name: 'Boma Plateau', detail: 'An elevated plain lies near Ethiopia.' },
    { name: 'Bahr el Ghazal', detail: 'A network of western rivers drains toward the Nile.' },
    { name: 'Clay plains', detail: 'Floodwater spreads across nearly level ground during the rains.' },
  ],
  climateNormals: {
    city: 'Juba',
    period: '1991–2020',
    source: {
      name: 'NASA POWER · gridded climatology',
      url: 'https://power.larc.nasa.gov/api/temporal/climatology/point?parameters=T2M_MAX,T2M_MIN,PRECTOTCORR&community=AG&longitude=31.58&latitude=4.85&format=JSON&start=1991&end=2020',
    },
    highC: [42.03, 44.74, 43.96, 44.13, 42.07, 39.66, 38.71, 36.93, 40.25, 40.52, 40.03, 40.91],
    lowC: [16.0, 18.4, 20.3, 20.56, 20.08, 19.34, 18.59, 19.23, 19.18, 19.42, 17.23, 16.39],
    rainMm: [6.2, 10.5, 25.4, 58.5, 136.1, 127.8, 143.5, 146.3, 117.9, 106.6, 45.0, 22.6],
  },
};
