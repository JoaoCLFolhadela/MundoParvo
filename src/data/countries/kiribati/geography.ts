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
            name: 'World Factbook · Kiribati',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/kr.json',
          },
        },
        {
          label: 'Land border',
          value: '0 km',
          confidence: 'official',
          source: {
            name: 'World Factbook · Kiribati',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/kr.json',
          },
        },
        {
          label: 'Coastline',
          value: '1,143 km',
          confidence: 'official',
          source: {
            name: 'World Factbook · Kiribati',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/kr.json',
          },
        },
        {
          label: 'Sea zone',
          value: '3.46M km²',
          confidence: 'official',
          source: { name: 'Marine Regions · EEZ', url: 'https://www.marineregions.org/eez.php' },
        },
        highestPoint('KIR'),
        {
          label: 'Lowest point',
          value: 'Pacific Ocean 0 m',
          confidence: 'official',
          source: {
            name: 'World Factbook · Kiribati',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/kr.json',
          },
        },
        longestRiver('KIR'),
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
            name: 'World Factbook · Kiribati',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/kr.json',
          },
          note: 'tropical; marine, hot and humid, moderated by trade winds',
        },
        shared['Mean temperature'],
        { label: 'Rainfall', value: 'No comparable figure', confidence: 'unavailable' },
        { label: 'Record high', value: 'No comparable figure', confidence: 'unavailable' },
        { label: 'Record low', value: 'No comparable figure', confidence: 'unavailable' },
        {
          label: 'Main hazard',
          value: 'Coastal flooding',
          confidence: 'official',
          source: {
            name: 'World Factbook · Kiribati',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/kr.json',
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
            name: 'World Factbook · Kiribati',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/kr.json',
          },
        },
      ],
      items: [
        {
          name: 'Setting',
          detail:
            'Oceania, group of 32 coral atolls and one raised coral island in the Pacific Ocean, straddling the Equator; the capital Tarawa is about halfway between Hawaii and Australia',
        },
        { name: 'Coordinates', detail: '1 25 N, 173 00 E' },
        { name: 'Relief', detail: 'Mostly low-lying coral atolls surrounded by extensive reefs' },
        { name: 'Land area', detail: '811 km²' },
        { name: 'Inland water', detail: '0 km²' },
        {
          name: 'Settlement',
          detail:
            'Consists of three archipelagos spread out over an area roughly the size of India; the eastern Line Islands and central Phoenix Islands are sparsely populated, but the western Gilbert Islands are some of the most densely settled places on earth, with the main island of South Tarawa boasting a population density similar to Tokyo or Hong Kong',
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
        { name: 'Arable land', detail: '2.5% (2023 est.)' },
        { name: 'Permanent crops', detail: '39.5% (2023 est.)' },
        { name: 'Pasture', detail: '0% (2022 est.)' },
        { name: 'Natural resources', detail: 'Phosphate (production discontinued in 1979), coconuts (copra), fish' },
        { name: 'Farm products', detail: 'Coconuts, bananas, vegetables, taro, tropical fruits' },
        { name: 'Forest area share', detail: '1.3% (2023 est.)' },
      ],
    },
  ],
  landscapes: [
    { name: 'Gilbert Islands', detail: 'A north–south chain of atolls straddles the equator.' },
    { name: 'Phoenix Islands', detail: 'Remote reefs and islands lie east of the Gilberts.' },
    { name: 'Line Islands', detail: 'The eastern group includes Kiritimati.' },
    { name: 'Banaba', detail: 'Raised coral limestone distinguishes the island from low atolls.' },
    { name: 'Tarawa', detail: 'A triangular reef encloses a large lagoon.' },
    { name: 'Kiritimati', detail: 'Shallow lagoons and salt flats cut into the coral island.' },
  ],
  climateNormals: {
    city: 'South Tarawa',
    period: '1991–2020',
    source: {
      name: 'NASA POWER · gridded climatology',
      url: 'https://power.larc.nasa.gov/api/temporal/climatology/point?parameters=T2M_MAX,T2M_MIN,PRECTOTCORR&community=AG&longitude=172.98&latitude=1.33&format=JSON&start=1991&end=2020',
    },
    highC: [30.18, 29.8, 29.88, 29.5, 29.77, 30.41, 29.91, 30.16, 30.19, 29.88, 30.05, 30.28],
    lowC: [25.11, 24.83, 25.29, 25.63, 25.69, 25.83, 25.65, 25.34, 25.75, 25.46, 25.56, 25.12],
    rainMm: [191.9, 145.5, 192.5, 177.6, 118.1, 140.1, 118.1, 111.9, 90.6, 107.6, 106.8, 198.7],
  },
};
