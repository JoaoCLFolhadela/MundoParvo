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
            name: 'World Factbook · Tuvalu',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/tv.json',
          },
        },
        {
          label: 'Land border',
          value: '0 km',
          confidence: 'official',
          source: {
            name: 'World Factbook · Tuvalu',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/tv.json',
          },
        },
        {
          label: 'Coastline',
          value: '24 km',
          confidence: 'official',
          source: {
            name: 'World Factbook · Tuvalu',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/tv.json',
          },
        },
        {
          label: 'Sea zone',
          value: '756,300 km²',
          confidence: 'official',
          source: { name: 'Marine Regions · EEZ', url: 'https://www.marineregions.org/eez.php' },
        },
        highestPoint('TUV'),
        {
          label: 'Lowest point',
          value: 'Pacific Ocean 0 m',
          confidence: 'official',
          source: {
            name: 'World Factbook · Tuvalu',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/tv.json',
          },
        },
        longestRiver('TUV'),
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
            name: 'World Factbook · Tuvalu',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/tv.json',
          },
          note: 'tropical; moderated by easterly trade winds (March to November); westerly gales and heavy rain (November to March)',
        },
        { label: 'Mean temperature', value: 'No comparable figure', confidence: 'unavailable' },
        { label: 'Rainfall', value: 'No comparable figure', confidence: 'unavailable' },
        { label: 'Record high', value: 'No comparable figure', confidence: 'unavailable' },
        { label: 'Record low', value: 'No comparable figure', confidence: 'unavailable' },
        {
          label: 'Main hazard',
          value: 'Tropical storms',
          confidence: 'official',
          source: {
            name: 'World Factbook · Tuvalu',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/tv.json',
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
            name: 'World Factbook · Tuvalu',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/tv.json',
          },
        },
      ],
      items: [
        {
          name: 'Setting',
          detail:
            'Oceania, island group consisting of nine coral atolls in the South Pacific Ocean, about half way from Hawaii to Australia',
        },
        { name: 'Coordinates', detail: '8 00 S, 178 00 E' },
        { name: 'Relief', detail: 'Low-lying and narrow coral atolls' },
        { name: 'Land area', detail: '26 km²' },
        { name: 'Inland water', detail: '0 km²' },
        { name: 'Settlement', detail: 'Over half of the population resides on the atoll of Funafuti' },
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
        { name: 'Arable land', detail: '0% (2022 est.)' },
        { name: 'Permanent crops', detail: '60% (2023 est.)' },
        { name: 'Pasture', detail: '0% (2022 est.)' },
        { name: 'Natural resources', detail: 'Fish, coconut (copra)' },
        { name: 'Farm products', detail: 'Coconuts, vegetables, tropical fruits, bananas, root vegetables' },
        { name: 'Forest area share', detail: '34.3% (2023 est.)' },
      ],
    },
  ],
  landscapes: [
    { name: 'Funafuti', detail: 'A narrow reef rim encloses a broad lagoon.' },
    { name: 'Fongafale', detail: 'The main settlement occupies a long slender islet.' },
    { name: 'Nanumea', detail: 'A northern atoll lies close to the equator.' },
    { name: 'Niutao', detail: 'An inland lake occupies part of this reef island.' },
    { name: 'Nukufetau', detail: 'A reef passage provides access to the lagoon.' },
    { name: 'Nui', detail: 'Small islets cluster around a shallow lagoon.' },
  ],
  climateNormals: {
    city: 'Funafuti',
    period: '1991–2020',
    source: {
      name: 'NASA POWER · gridded climatology',
      url: 'https://power.larc.nasa.gov/api/temporal/climatology/point?parameters=T2M_MAX,T2M_MIN,PRECTOTCORR&community=AG&longitude=179.2&latitude=-8.52&format=JSON&start=1991&end=2020',
    },
    highC: [30.64, 30.08, 29.98, 30.09, 30.19, 30.13, 30.05, 29.83, 29.86, 30.23, 30.12, 30.59],
    lowC: [25.64, 25.75, 25.64, 26.27, 26.03, 26.53, 26.13, 26.14, 26.19, 25.46, 26.43, 25.77],
    rainMm: [323.6, 297.5, 269.7, 172.2, 173.3, 169.8, 178.9, 169.0, 145.8, 197.2, 206.7, 282.1],
  },
};
