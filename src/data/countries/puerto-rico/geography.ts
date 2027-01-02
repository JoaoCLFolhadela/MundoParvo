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
            name: 'World Factbook · Puerto Rico',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/rq.json',
          },
        },
        {
          label: 'Land border',
          value: '0 km',
          confidence: 'official',
          source: {
            name: 'World Factbook · Puerto Rico',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/rq.json',
          },
        },
        {
          label: 'Coastline',
          value: '501 km',
          confidence: 'official',
          source: {
            name: 'World Factbook · Puerto Rico',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/rq.json',
          },
        },
        {
          label: 'Sea zone',
          value: '155,200 km²',
          confidence: 'official',
          source: { name: 'Marine Regions · EEZ', url: 'https://www.marineregions.org/eez.php' },
        },
        highestPoint('PRI'),
        {
          label: 'Lowest point',
          value: 'Caribbean Sea 0 m',
          confidence: 'official',
          source: {
            name: 'World Factbook · Puerto Rico',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/rq.json',
          },
        },
        longestRiver('PRI'),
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
            name: 'World Factbook · Puerto Rico',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/rq.json',
          },
          note: 'tropical marine, mild; little seasonal temperature variation',
        },
        shared['Mean temperature'],
        shared['Rainfall'],
        { label: 'Record high', value: 'No comparable figure', confidence: 'unavailable' },
        {
          label: 'Record low',
          value: '4.4 °C',
          confidence: 'estimate',
          source: { name: 'US National Weather Service', url: 'https://www.weather.gov/sju/climo_extremes' },
          year: '1911',
          note: 'Reported at Aibonito 1S.',
        },
        {
          label: 'Main hazard',
          value: 'Hurricanes',
          confidence: 'official',
          source: {
            name: 'World Factbook · Puerto Rico',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/rq.json',
          },
        },
      ],
    },
    {
      title: 'Terrain',
      stats: [
        {
          label: 'Mean elevation',
          value: '261 m',
          confidence: 'official',
          source: {
            name: 'World Factbook · Puerto Rico',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/rq.json',
          },
        },
      ],
      items: [
        {
          name: 'Setting',
          detail:
            'Caribbean, island between the Caribbean Sea and the North Atlantic Ocean, east of the Dominican Republic',
        },
        { name: 'Coordinates', detail: '18 15 N, 66 30 W' },
        {
          name: 'Relief',
          detail:
            'Mostly mountains with coastal plain in north; precipitous mountains to the sea on west coast; sandy beaches along most coastal areas',
        },
        { name: 'Land area', detail: '8,959 km²' },
        { name: 'Inland water', detail: '145 km²' },
        {
          name: 'Settlement',
          detail:
            'Population clusters tend to be found along the coast, with the largest of these in and around San Juan; an exception is a sizeable population located in the interior of the island immediately south of the capital around Caguas; most of the interior, particularly in the western half of the island, is dominated by the Cordillera Central mountains, where population density is low',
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
        { name: 'Arable land', detail: '5.7% (2023 est.)' },
        { name: 'Permanent crops', detail: '1.8% (2023 est.)' },
        { name: 'Pasture', detail: '11.6% (2023 est.)' },
        { name: 'Natural resources', detail: 'Some copper and nickel; potential for onshore and offshore oil' },
        { name: 'Farm products', detail: 'Milk, plantains, bananas, tomatoes, chicken' },
        { name: 'Forest area share', detail: '50.3% (2023 est.)' },
      ],
    },
  ],
  landscapes: [
    { name: 'Cordillera Central', detail: 'A mountain spine crosses the main island.' },
    { name: 'Northern karst', detail: 'Limestone hills enclose sinkholes and caves.' },
    { name: 'El Yunque', detail: 'Wet mountain forest covers the Luquillo range.' },
    { name: 'Mona', detail: 'A limestone plateau rises between Puerto Rico and Hispaniola.' },
    { name: 'Vieques', detail: 'A long island shelters a bioluminescent bay.' },
    { name: 'Southern plain', detail: 'Drier lowlands face the Caribbean Sea.' },
  ],
  climateNormals: {
    city: 'San Juan',
    period: '1991–2020',
    source: {
      name: 'NASA POWER · gridded climatology',
      url: 'https://power.larc.nasa.gov/api/temporal/climatology/point?parameters=T2M_MAX,T2M_MIN,PRECTOTCORR&community=AG&longitude=-66.11&latitude=18.47&format=JSON&start=1991&end=2020',
    },
    highC: [30.73, 31.4, 32.28, 32.66, 32.58, 32.48, 32.11, 32.34, 32.49, 32.0, 31.42, 31.39],
    lowC: [20.02, 20.4, 20.32, 21.1, 22.22, 24.27, 24.35, 24.76, 24.81, 24.4, 22.98, 21.0],
    rainMm: [73.2, 63.8, 78.7, 88.2, 141.0, 98.4, 114.1, 139.2, 180.6, 164.0, 154.5, 84.0],
  },
};
