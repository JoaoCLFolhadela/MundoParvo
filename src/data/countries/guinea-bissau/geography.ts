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
          value: 'Guinea; Senegal',
          confidence: 'official',
          source: {
            name: 'World Factbook · Guinea-Bissau',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/pu.json',
          },
        },
        {
          label: 'Land border',
          value: '762 km',
          confidence: 'official',
          source: {
            name: 'World Factbook · Guinea-Bissau',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/pu.json',
          },
        },
        {
          label: 'Coastline',
          value: '350 km',
          confidence: 'official',
          source: {
            name: 'World Factbook · Guinea-Bissau',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/pu.json',
          },
        },
        {
          label: 'Sea zone',
          value: '107,100 km²',
          confidence: 'official',
          source: { name: 'Marine Regions · EEZ', url: 'https://www.marineregions.org/eez.php' },
        },
        highestPoint('GNB'),
        {
          label: 'Lowest point',
          value: 'Atlantic Ocean 0 m',
          confidence: 'official',
          source: {
            name: 'World Factbook · Guinea-Bissau',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/pu.json',
          },
        },
        longestRiver('GNB'),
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
            name: 'World Factbook · Guinea-Bissau',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/pu.json',
          },
          note: 'tropical; generally hot and humid; monsoonal-type rainy season (June to November) with southwesterly winds; dry season (December to May) with northeasterly harmattan winds',
        },
        shared['Mean temperature'],
        shared['Rainfall'],
        {
          label: 'Record high',
          value: '43.6 °C',
          confidence: 'estimate',
          source: {
            name: 'Cosmundus national extremes compilation',
            url: 'https://www.cosmundus.com/en/extreme-temperatures/',
          },
          year: '1969',
          note: 'Reported at Bafatá.',
        },
        { label: 'Record low', value: 'No comparable figure', confidence: 'unavailable' },
        {
          label: 'Main hazard',
          value: 'Harmattan haze',
          confidence: 'official',
          source: {
            name: 'World Factbook · Guinea-Bissau',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/pu.json',
          },
        },
      ],
    },
    {
      title: 'Terrain',
      stats: [
        {
          label: 'Mean elevation',
          value: '70 m',
          confidence: 'official',
          source: {
            name: 'World Factbook · Guinea-Bissau',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/pu.json',
          },
        },
      ],
      items: [
        { name: 'Setting', detail: 'Western Africa, bordering the North Atlantic Ocean, between Guinea and Senegal' },
        { name: 'Coordinates', detail: '12 00 N, 15 00 W' },
        {
          name: 'Relief',
          detail:
            'Mostly low-lying coastal plain with a deeply indented estuarine coastline rising to savanna in east; numerous off-shore islands including the Arquipelago Dos Bijagos consisting of 18 main islands and many small islets',
        },
        { name: 'Land area', detail: '28,120 km²' },
        { name: 'Inland water', detail: '8,005 km²' },
        {
          name: 'Settlement',
          detail:
            'Approximately one fifth of the population lives in the capital city of Bissau along the Atlantic coast; the remainder is distributed among the eight mainly rural regions, as shown in this population distribution map',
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
        { name: 'Arable land', detail: '14.1% (2023 est.)' },
        { name: 'Permanent crops', detail: '8.9% (2023 est.)' },
        { name: 'Pasture', detail: '6.9% (2023 est.)' },
        {
          name: 'Natural resources',
          detail: 'Fish, timber, phosphates, bauxite, clay, granite, limestone, unexploited deposits of petroleum',
        },
        { name: 'Farm products', detail: 'Rice, groundnuts, cashews, root vegetables, oil palm fruit' },
        { name: 'Forest area share', detail: '75% (2023 est.)' },
      ],
    },
  ],
  landscapes: [
    { name: 'Bijagós', detail: 'Tidal channels separate dozens of islands.' },
    { name: 'Geba', detail: 'The river widens into a broad estuary near Bissau.' },
    { name: 'Cacheu', detail: 'Mangroves line the lower river.' },
    { name: 'Coastal plain', detail: 'Tides penetrate far inland across low ground.' },
    { name: 'Boé', detail: 'The southeastern landscape rises toward Guinea.' },
    { name: 'Bolama', detail: 'This island lies near the mouth of the Geba estuary.' },
  ],
  climateNormals: {
    city: 'Bissau',
    period: '1991–2020',
    source: {
      name: 'NASA POWER · gridded climatology',
      url: 'https://power.larc.nasa.gov/api/temporal/climatology/point?parameters=T2M_MAX,T2M_MIN,PRECTOTCORR&community=AG&longitude=-15.58&latitude=11.86&format=JSON&start=1991&end=2020',
    },
    highC: [37.31, 38.99, 40.39, 41.58, 41.37, 39.13, 33.32, 34.12, 31.88, 33.32, 37.38, 37.68],
    lowC: [10.73, 12.93, 14.37, 18.52, 20.1, 22.0, 22.55, 22.74, 22.35, 20.78, 16.25, 12.31],
    rainMm: [0.6, 0.0, 0.3, 0.6, 19.2, 134.1, 363.9, 477.7, 349.8, 166.5, 10.2, 0.0],
  },
};
