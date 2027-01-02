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
            name: 'World Factbook · Antigua and Barbuda',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/ac.json',
          },
        },
        {
          label: 'Land border',
          value: '0 km',
          confidence: 'official',
          source: {
            name: 'World Factbook · Antigua and Barbuda',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/ac.json',
          },
        },
        {
          label: 'Coastline',
          value: '153 km',
          confidence: 'official',
          source: {
            name: 'World Factbook · Antigua and Barbuda',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/ac.json',
          },
        },
        {
          label: 'Sea zone',
          value: '111,900 km²',
          confidence: 'official',
          source: { name: 'Marine Regions · EEZ', url: 'https://www.marineregions.org/eez.php' },
        },
        highestPoint('ATG'),
        {
          label: 'Lowest point',
          value: 'Caribbean Sea 0 m',
          confidence: 'official',
          source: {
            name: 'World Factbook · Antigua and Barbuda',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/ac.json',
          },
        },
        longestRiver('ATG'),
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
            name: 'World Factbook · Antigua and Barbuda',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/ac.json',
          },
          note: 'tropical maritime; little seasonal temperature variation',
        },
        shared['Mean temperature'],
        shared['Rainfall'],
        { label: 'Record high', value: 'No comparable figure', confidence: 'unavailable' },
        { label: 'Record low', value: 'No comparable figure', confidence: 'unavailable' },
        {
          label: 'Main hazard',
          value: 'Hurricanes',
          confidence: 'official',
          source: {
            name: 'World Factbook · Antigua and Barbuda',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/ac.json',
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
          detail:
            'Caribbean, islands between the Caribbean Sea and the North Atlantic Ocean, east-southeast of Puerto Rico',
        },
        { name: 'Coordinates', detail: '17 03 N, 61 48 W' },
        { name: 'Relief', detail: 'Mostly low-lying limestone and coral islands, with some higher volcanic areas' },
        { name: 'Land area', detail: '443 km²' },
        { name: 'Inland water', detail: '0 km²' },
        {
          name: 'Settlement',
          detail:
            'The island of Antigua is home to approximately 97% of the population; nearly the entire population of Barbuda lives in Codrington',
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
        { name: 'Arable land', detail: '9.1% (2023 est.)' },
        { name: 'Permanent crops', detail: '2.3% (2023 est.)' },
        { name: 'Pasture', detail: '9.1% (2023 est.)' },
        { name: 'Natural resources', detail: 'Few mineral resources' },
        { name: 'Farm products', detail: 'Tropical fruits, milk, mangoes/guavas, eggs, lemons/limes' },
        { name: 'Forest area share', detail: '18% (2023 est.)' },
      ],
    },
  ],
  landscapes: [
    { name: 'Antigua', detail: 'A low limestone interior gives way to hills in the southwest.' },
    { name: 'Barbuda', detail: 'A low coral island sits north of Antigua.' },
    { name: 'Redonda', detail: 'Steep cliffs surround this small volcanic island.' },
    { name: 'Boggy Peak', detail: 'The Shekerley Mountains culminate in this summit.' },
    { name: 'Codrington Lagoon', detail: 'A sand barrier shelters a broad lagoon on Barbuda.' },
    { name: 'English Harbour', detail: 'A narrow entrance opens into a sheltered anchorage.' },
  ],
  climateNormals: {
    city: "St. John's",
    period: '1991–2020',
    source: {
      name: 'NASA POWER · gridded climatology',
      url: 'https://power.larc.nasa.gov/api/temporal/climatology/point?parameters=T2M_MAX,T2M_MIN,PRECTOTCORR&community=AG&longitude=-61.85&latitude=17.12&format=JSON&start=1991&end=2020',
    },
    highC: [28.3, 28.04, 28.49, 29.21, 30.16, 29.43, 29.62, 30.06, 30.63, 30.53, 29.18, 28.77],
    lowC: [23.1, 22.91, 22.91, 23.51, 24.63, 25.75, 25.76, 26.07, 25.44, 25.69, 24.34, 23.51],
    rainMm: [42.5, 34.7, 35.3, 48.3, 89.3, 87.0, 105.1, 119.7, 148.5, 156.9, 131.4, 73.5],
  },
};
