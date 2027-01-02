import type { Geography } from '../../types';
import { shared } from './shared';
import { highestPoint } from '../../peaks';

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
            name: 'World Factbook · São Tomé and Príncipe',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/tp.json',
          },
        },
        {
          label: 'Land border',
          value: '0 km',
          confidence: 'official',
          source: {
            name: 'World Factbook · São Tomé and Príncipe',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/tp.json',
          },
        },
        {
          label: 'Coastline',
          value: '209 km',
          confidence: 'official',
          source: {
            name: 'World Factbook · São Tomé and Príncipe',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/tp.json',
          },
        },
        {
          label: 'Sea zone',
          value: '131,400 km²',
          confidence: 'official',
          source: { name: 'Marine Regions · EEZ', url: 'https://www.marineregions.org/eez.php' },
        },
        highestPoint('STP'),
        {
          label: 'Lowest point',
          value: 'Atlantic Ocean 0 m',
          confidence: 'official',
          source: {
            name: 'World Factbook · São Tomé and Príncipe',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/tp.json',
          },
        },
        { label: 'Longest river', value: 'No comparable figure', confidence: 'unavailable' },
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
            name: 'World Factbook · São Tomé and Príncipe',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/tp.json',
          },
          note: 'tropical; hot, humid; one rainy season (October to May)',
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
            name: 'World Factbook · São Tomé and Príncipe',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/tp.json',
          },
        },
      ],
    },
    {
      title: 'Terrain',
      stats: [{ label: 'Mean elevation', value: 'No comparable figure', confidence: 'unavailable' }],
      items: [
        {
          name: 'Setting',
          detail: 'Central Africa, islands in the Gulf of Guinea, just north of the Equator, west of Gabon',
        },
        { name: 'Coordinates', detail: '1 00 N, 7 00 E' },
        { name: 'Relief', detail: 'Volcanic, mountainous' },
        { name: 'Land area', detail: '964 km²' },
        { name: 'Inland water', detail: '0 km²' },
        {
          name: 'Settlement',
          detail:
            "Sao Tome, the capital city, has roughly a quarter of the nation's population; Santo Antonio is the largest town on Principe; the northern areas of both islands have the highest population densities, as shown in this population distribution map",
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
        { name: 'Arable land', detail: '4.2% (2023 est.)' },
        { name: 'Permanent crops', detail: '39.6% (2023 est.)' },
        { name: 'Pasture', detail: '1% (2023 est.)' },
        { name: 'Natural resources', detail: 'Fish, hydropower' },
        { name: 'Farm products', detail: 'Plantains, oil palm fruit, taro, bananas, fruits' },
        { name: 'Forest area share', detail: '57.5% (2023 est.)' },
      ],
    },
  ],
  landscapes: [
    { name: 'São Tomé', detail: 'Steep volcanic ridges cross the larger island.' },
    { name: 'Príncipe', detail: 'Eroded volcanic peaks rise over forested valleys.' },
    { name: 'Pico Cão Grande', detail: 'A needle of resistant rock towers over the southern forest.' },
    { name: 'Pico de São Tomé', detail: 'The highest peak stands in the island’s interior.' },
    { name: 'Rolas', detail: 'The equator crosses this small southern island.' },
    { name: 'Bays', detail: 'Sheltered inlets break up Príncipe’s coast.' },
  ],
  climateNormals: {
    city: 'São Tomé',
    period: '1991–2020',
    source: {
      name: 'NASA POWER · gridded climatology',
      url: 'https://power.larc.nasa.gov/api/temporal/climatology/point?parameters=T2M_MAX,T2M_MIN,PRECTOTCORR&community=AG&longitude=6.73&latitude=0.34&format=JSON&start=1991&end=2020',
    },
    highC: [29.19, 29.47, 29.73, 29.34, 28.86, 28.08, 26.85, 26.79, 27.33, 28.11, 28.3, 28.49],
    lowC: [24.74, 25.07, 25.46, 25.05, 23.71, 22.67, 21.79, 22.2, 23.04, 24.37, 24.39, 24.71],
    rainMm: [130.2, 113.0, 173.0, 184.2, 135.8, 45.9, 24.5, 21.1, 39.6, 109.7, 149.4, 129.6],
  },
};
