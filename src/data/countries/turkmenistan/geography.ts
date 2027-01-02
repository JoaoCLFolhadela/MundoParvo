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
          value: 'Afghanistan; Iran; Kazakhstan; Uzbekistan',
          confidence: 'official',
          source: {
            name: 'World Factbook · Turkmenistan',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-asia/tx.json',
          },
        },
        {
          label: 'Land border',
          value: '4,158 km',
          confidence: 'official',
          source: {
            name: 'World Factbook · Turkmenistan',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-asia/tx.json',
          },
        },
        {
          label: 'Coastline',
          value: 'Caspian Sea coast only',
          confidence: 'official',
          source: {
            name: 'World Factbook · Turkmenistan',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-asia/tx.json',
          },
        },
        {
          label: 'Sea zone',
          value: '61,200 km²',
          confidence: 'official',
          source: { name: 'Marine Regions · EEZ', url: 'https://www.marineregions.org/eez.php' },
        },
        highestPoint('TKM'),
        {
          label: 'Lowest point',
          value:
            'Vpadina Akchanaya (Sarygamysh Koli is a lake in northern Turkmenistan with a water level that fluctuates above and below the elevation of Vpadina Akchanaya, the lake has dropped as low as -110 m) -81 m',
          confidence: 'official',
          source: {
            name: 'World Factbook · Turkmenistan',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-asia/tx.json',
          },
        },
        longestRiver('TKM'),
      ],
    },
    {
      title: 'Climate',
      stats: [
        {
          label: 'Type',
          value: 'Desert',
          confidence: 'estimate',
          source: {
            name: 'World Factbook · Turkmenistan',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-asia/tx.json',
          },
          note: 'subtropical desert',
        },
        shared['Mean temperature'],
        shared['Rainfall'],
        {
          label: 'Record high',
          value: '50.1 °C',
          confidence: 'estimate',
          source: {
            name: 'Turkmenistan national climate communication',
            url: 'https://unfccc.int/sites/default/files/resource/Turkmenistan%20INC.pdf#page=20',
          },
          year: '1983',
          note: 'Reported at Repetek.',
        },
        { label: 'Record low', value: 'No comparable figure', confidence: 'unavailable' },
        {
          label: 'Main hazard',
          value: 'Earthquakes',
          confidence: 'official',
          source: {
            name: 'World Factbook · Turkmenistan',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-asia/tx.json',
          },
        },
      ],
    },
    {
      title: 'Terrain',
      stats: [
        {
          label: 'Mean elevation',
          value: '230 m',
          confidence: 'official',
          source: {
            name: 'World Factbook · Turkmenistan',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-asia/tx.json',
          },
        },
      ],
      items: [
        { name: 'Setting', detail: 'Central Asia, bordering the Caspian Sea, between Iran and Kazakhstan' },
        { name: 'Coordinates', detail: '40 00 N, 60 00 E' },
        {
          name: 'Relief',
          detail:
            'Flat-to-rolling sandy desert with dunes rising to mountains in the south; low mountains along border with Iran; borders Caspian Sea in west',
        },
        { name: 'Land area', detail: '469,930 km²' },
        { name: 'Inland water', detail: '18,170 km²' },
        {
          name: 'Settlement',
          detail:
            'The most densely populated areas are the southern, eastern, and northeastern oases; approximately 50% of the population lives in and around the capital of Ashgabat',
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
        { name: 'Arable land', detail: '3.4% (2023 est.)' },
        { name: 'Permanent crops', detail: '0.1% (2023 est.)' },
        { name: 'Pasture', detail: '80.8% (2023 est.)' },
        { name: 'Natural resources', detail: 'Petroleum, natural gas, sulfur, salt' },
        { name: 'Farm products', detail: 'Milk, wheat, potatoes, cotton, watermelons' },
        { name: 'Forest area share', detail: '5% (2023 est.)' },
      ],
    },
  ],
  landscapes: [
    { name: 'Karakum', detail: 'Sand desert occupies most of the country.' },
    { name: 'Kopet Dag', detail: 'Mountains follow the Iranian border.' },
    { name: 'Amu Darya', detail: 'The river flows along part of the eastern frontier.' },
    { name: 'Caspian coast', detail: 'Low plains meet the world’s largest inland body of water.' },
    { name: 'Kara-Bogaz-Gol', detail: 'A narrow inlet feeds a highly saline lagoon.' },
    { name: 'Murghab', detail: 'The river spreads into an inland delta near Mary.' },
  ],
  climateNormals: {
    city: 'Ashgabat',
    period: '1991–2020',
    source: {
      name: 'NASA POWER · gridded climatology',
      url: 'https://power.larc.nasa.gov/api/temporal/climatology/point?parameters=T2M_MAX,T2M_MIN,PRECTOTCORR&community=AG&longitude=58.33&latitude=37.96&format=JSON&start=1991&end=2020',
    },
    highC: [23.29, 27.57, 35.89, 37.6, 42.11, 44.42, 43.65, 42.56, 40.41, 37.18, 31.5, 30.01],
    lowC: [-15.54, -17.1, -10.33, -5.31, 1.28, 8.21, 14.03, 9.63, 5.18, -4.47, -12.15, -11.4],
    rainMm: [16.7, 26.6, 35.0, 27.9, 18.3, 6.9, 3.7, 1.9, 3.3, 9.3, 18.9, 14.3],
  },
};
