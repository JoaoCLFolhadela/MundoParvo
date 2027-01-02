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
            name: 'World Factbook · Marshall Islands',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/rm.json',
          },
        },
        {
          label: 'Land border',
          value: '0 km',
          confidence: 'official',
          source: {
            name: 'World Factbook · Marshall Islands',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/rm.json',
          },
        },
        {
          label: 'Coastline',
          value: '370.4 km',
          confidence: 'official',
          source: {
            name: 'World Factbook · Marshall Islands',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/rm.json',
          },
        },
        {
          label: 'Sea zone',
          value: '2.01M km²',
          confidence: 'official',
          source: { name: 'Marine Regions · EEZ', url: 'https://www.marineregions.org/eez.php' },
        },
        highestPoint('MHL'),
        {
          label: 'Lowest point',
          value: 'Pacific Ocean 0 m',
          confidence: 'official',
          source: {
            name: 'World Factbook · Marshall Islands',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/rm.json',
          },
        },
        longestRiver('MHL'),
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
            name: 'World Factbook · Marshall Islands',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/rm.json',
          },
          note: 'tropical; hot and humid; wet season May to November; islands border typhoon belt',
        },
        { label: 'Mean temperature', value: 'No comparable figure', confidence: 'unavailable' },
        { label: 'Rainfall', value: 'No comparable figure', confidence: 'unavailable' },
        { label: 'Record high', value: 'No comparable figure', confidence: 'unavailable' },
        { label: 'Record low', value: 'No comparable figure', confidence: 'unavailable' },
        {
          label: 'Main hazard',
          value: 'Typhoons',
          confidence: 'official',
          source: {
            name: 'World Factbook · Marshall Islands',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/rm.json',
          },
        },
      ],
    },
    {
      title: 'Terrain',
      stats: [
        {
          label: 'Mean elevation',
          value: '2 m',
          confidence: 'official',
          source: {
            name: 'World Factbook · Marshall Islands',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/rm.json',
          },
        },
      ],
      items: [
        {
          name: 'Setting',
          detail:
            'Oceania, consists of 29 atolls and five isolated islands in the North Pacific Ocean, about halfway between Hawaii and Australia; the atolls and islands are situated in two, almost-parallel island chains - the Ratak (Sunrise) group and the Ralik (Sunset) group; the total number of islands and islets is about 1,225; 22 of the atolls and four of the islands are uninhabited',
        },
        { name: 'Coordinates', detail: '9 00 N, 168 00 E' },
        { name: 'Relief', detail: 'Low coral limestone and sand islands' },
        { name: 'Land area', detail: '181 km²' },
        { name: 'Inland water', detail: '0 km²' },
        {
          name: 'Settlement',
          detail:
            "Most people live in urban clusters on many of the country's islands; more than two thirds of the population lives on the atolls of Majuro and Ebeye",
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
        { name: 'Arable land', detail: '2.8% (2023 est.)' },
        { name: 'Permanent crops', detail: '36.1% (2023 est.)' },
        { name: 'Pasture', detail: '0% (2022 est.)' },
        { name: 'Natural resources', detail: 'Coconut products, marine products, deep seabed minerals' },
        { name: 'Farm products', detail: 'Coconuts' },
        { name: 'Forest area share', detail: '53.9% (2023 est.)' },
      ],
    },
  ],
  landscapes: [
    { name: 'Ratak', detail: 'The eastern chain is known as the sunrise chain.' },
    { name: 'Ralik', detail: 'The western chain is known as the sunset chain.' },
    { name: 'Kwajalein', detail: 'A long reef surrounds an extensive lagoon.' },
    { name: 'Majuro', detail: 'A thin strip of land curves around the capital’s lagoon.' },
    { name: 'Bikini', detail: 'Small coral islands form the rim of the atoll.' },
    { name: 'Jaluit', detail: 'Numerous islets fringe a lagoon in the southwest.' },
  ],
  climateNormals: {
    city: 'Majuro',
    period: '1991–2020',
    source: {
      name: 'NASA POWER · gridded climatology',
      url: 'https://power.larc.nasa.gov/api/temporal/climatology/point?parameters=T2M_MAX,T2M_MIN,PRECTOTCORR&community=AG&longitude=171.38&latitude=7.1&format=JSON&start=1991&end=2020',
    },
    highC: [29.41, 29.27, 29.24, 29.3, 29.4, 29.3, 29.55, 29.93, 30.11, 29.71, 29.86, 29.72],
    lowC: [24.98, 25.82, 25.91, 26.04, 25.83, 25.73, 25.39, 25.63, 26.03, 26.02, 26.09, 25.96],
    rainMm: [168.6, 134.8, 170.5, 230.7, 220.7, 223.5, 249.6, 234.0, 249.6, 275.6, 257.4, 222.6],
  },
};
