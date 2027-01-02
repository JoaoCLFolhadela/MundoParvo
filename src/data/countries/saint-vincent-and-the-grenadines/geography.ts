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
            name: 'World Factbook · Saint Vincent and the Grenadines',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/vc.json',
          },
        },
        {
          label: 'Land border',
          value: '0 km',
          confidence: 'official',
          source: {
            name: 'World Factbook · Saint Vincent and the Grenadines',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/vc.json',
          },
        },
        {
          label: 'Coastline',
          value: '84 km',
          confidence: 'official',
          source: {
            name: 'World Factbook · Saint Vincent and the Grenadines',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/vc.json',
          },
        },
        {
          label: 'Sea zone',
          value: '36,400 km²',
          confidence: 'official',
          source: { name: 'Marine Regions · EEZ', url: 'https://www.marineregions.org/eez.php' },
        },
        highestPoint('VCT'),
        {
          label: 'Lowest point',
          value: 'Caribbean Sea 0 m',
          confidence: 'official',
          source: {
            name: 'World Factbook · Saint Vincent and the Grenadines',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/vc.json',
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
            name: 'World Factbook · Saint Vincent and the Grenadines',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/vc.json',
          },
          note: 'tropical; little seasonal temperature variation; rainy season (May to November)',
        },
        shared['Mean temperature'],
        shared['Rainfall'],
        { label: 'Record high', value: 'No comparable figure', confidence: 'unavailable' },
        { label: 'Record low', value: 'No comparable figure', confidence: 'unavailable' },
        {
          label: 'Main hazard',
          value: 'Volcanic eruptions',
          confidence: 'official',
          source: {
            name: 'World Factbook · Saint Vincent and the Grenadines',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/vc.json',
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
          detail: 'Caribbean, islands between the Caribbean Sea and North Atlantic Ocean, north of Trinidad and Tobago',
        },
        { name: 'Coordinates', detail: '13 15 N, 61 12 W' },
        { name: 'Relief', detail: 'Volcanic, mountainous' },
        { name: 'Land area', detail: '389 km²' },
        { name: 'Inland water', detail: '0 km²' },
        { name: 'Settlement', detail: 'Most of the population is concentrated in and around the capital of Kingstown' },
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
        { name: 'Arable land', detail: '5.1% (2023 est.)' },
        { name: 'Permanent crops', detail: '7.7% (2023 est.)' },
        { name: 'Pasture', detail: '5.1% (2023 est.)' },
        { name: 'Natural resources', detail: 'Hydropower, arable land' },
        { name: 'Farm products', detail: 'Bananas, root vegetables, plantains, spices, coconuts' },
        { name: 'Forest area share', detail: '73.2% (2023 est.)' },
      ],
    },
  ],
  landscapes: [
    { name: 'Saint Vincent', detail: 'A volcanic ridge divides the island’s two coasts.' },
    { name: 'La Soufrière', detail: 'An active volcano dominates the north.' },
    { name: 'Bequia', detail: 'A sheltered bay opens to the west.' },
    { name: 'Tobago Cays', detail: 'A horseshoe reef protects small uninhabited islands.' },
    { name: 'Union Island', detail: 'Steep peaks rise above the southern Grenadines.' },
    { name: 'Mustique', detail: 'Low hills separate beaches and coves.' },
  ],
  climateNormals: {
    city: 'Kingstown',
    period: '1991–2020',
    source: {
      name: 'NASA POWER · gridded climatology',
      url: 'https://power.larc.nasa.gov/api/temporal/climatology/point?parameters=T2M_MAX,T2M_MIN,PRECTOTCORR&community=AG&longitude=-61.22&latitude=13.16&format=JSON&start=1991&end=2020',
    },
    highC: [28.3, 28.3, 28.85, 29.56, 30.05, 29.74, 29.75, 30.38, 30.62, 30.23, 29.44, 28.92],
    lowC: [23.66, 23.12, 24.0, 24.04, 25.13, 25.4, 25.52, 25.91, 25.52, 25.63, 25.42, 24.03],
    rainMm: [26.0, 15.8, 20.8, 21.0, 40.0, 69.0, 74.1, 86.8, 95.7, 101.1, 93.3, 41.2],
  },
};
