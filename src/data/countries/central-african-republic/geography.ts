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
          value: 'Cameroon; Chad; Democratic Republic of the Congo, Republic of the Congo; South Sudan; Sudan',
          confidence: 'official',
          source: {
            name: 'World Factbook · Central African Republic',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ct.json',
          },
        },
        {
          label: 'Land border',
          value: '5,920 km',
          confidence: 'official',
          source: {
            name: 'World Factbook · Central African Republic',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ct.json',
          },
        },
        {
          label: 'Coastline',
          value: '0 km (landlocked)',
          confidence: 'official',
          source: {
            name: 'World Factbook · Central African Republic',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ct.json',
          },
        },
        {
          label: 'Sea zone',
          value: 'None',
          confidence: 'official',
          source: { name: 'Marine Regions · EEZ', url: 'https://www.marineregions.org/eez.php' },
        },
        highestPoint('CAF'),
        {
          label: 'Lowest point',
          value: 'Oubangui River 335 m',
          confidence: 'official',
          source: {
            name: 'World Factbook · Central African Republic',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ct.json',
          },
        },
        longestRiver('CAF'),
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
            name: 'World Factbook · Central African Republic',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ct.json',
          },
          note: 'tropical; hot, dry winters; mild to hot, wet summers',
        },
        shared['Mean temperature'],
        shared['Rainfall'],
        {
          label: 'Record high',
          value: '45 °C',
          confidence: 'estimate',
          source: {
            name: 'Cosmundus national extremes compilation',
            url: 'https://www.cosmundus.com/en/extreme-temperatures/',
          },
          year: '1985',
          note: 'Reported at Birao.',
        },
        { label: 'Record low', value: 'No comparable figure', confidence: 'unavailable' },
        {
          label: 'Main hazard',
          value: 'Harmattan winds',
          confidence: 'official',
          source: {
            name: 'World Factbook · Central African Republic',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ct.json',
          },
        },
      ],
    },
    {
      title: 'Terrain',
      stats: [
        {
          label: 'Mean elevation',
          value: '635 m',
          confidence: 'official',
          source: {
            name: 'World Factbook · Central African Republic',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ct.json',
          },
        },
      ],
      items: [
        { name: 'Setting', detail: 'Central Africa, north of Democratic Republic of the Congo' },
        { name: 'Coordinates', detail: '7 00 N, 21 00 E' },
        { name: 'Relief', detail: 'Vast, flat to rolling plateau; scattered hills in northeast and southwest' },
        { name: 'Land area', detail: '622,984 km²' },
        { name: 'Inland water', detail: '0 km²' },
        {
          name: 'Settlement',
          detail:
            'Majority of residents live in the western and central areas of the country, especially in and around the capital of Bangui, as shown in this population distribution map',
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
        { name: 'Arable land', detail: '2.9% (2023 est.)' },
        { name: 'Permanent crops', detail: '1.4% (2023 est.)' },
        { name: 'Pasture', detail: '4.8% (2023 est.)' },
        { name: 'Natural resources', detail: 'Diamonds, uranium, timber, gold, oil, hydropower' },
        { name: 'Farm products', detail: 'Cassava, groundnuts, yams, coffee, maize' },
        { name: 'Forest area share', detail: '72.5% (2023 est.)' },
      ],
    },
  ],
  landscapes: [
    { name: 'Northern plains', detail: 'Savanna grades into the drier Chad basin.' },
    { name: 'Ubangi', detail: 'This broad river follows much of the southern frontier.' },
    { name: 'Bongo Massif', detail: 'Uplands rise in the northeast.' },
    { name: 'Yadé Massif', detail: 'High ground straddles the western border with Cameroon.' },
    { name: 'Sangha basin', detail: 'Lowland rainforests occupy the southwest.' },
    { name: 'Watershed', detail: 'The central plateau divides drainage toward the Congo and Lake Chad.' },
  ],
  climateNormals: {
    city: 'Bangui',
    period: '1991–2020',
    source: {
      name: 'NASA POWER · gridded climatology',
      url: 'https://power.larc.nasa.gov/api/temporal/climatology/point?parameters=T2M_MAX,T2M_MIN,PRECTOTCORR&community=AG&longitude=18.55&latitude=4.36&format=JSON&start=1991&end=2020',
    },
    highC: [42.05, 42.7, 42.41, 41.6, 40.79, 36.98, 36.71, 33.61, 34.92, 36.58, 38.24, 41.0],
    lowC: [13.42, 14.39, 18.32, 19.97, 19.06, 19.32, 18.49, 18.73, 18.43, 19.12, 15.21, 13.94],
    rainMm: [15.2, 42.4, 94.9, 113.4, 129.3, 146.4, 183.5, 217.3, 179.4, 186.9, 71.7, 17.1],
  },
};
