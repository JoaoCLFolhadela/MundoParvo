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
            name: 'World Factbook · Tonga',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/tn.json',
          },
        },
        {
          label: 'Land border',
          value: '0 km',
          confidence: 'official',
          source: {
            name: 'World Factbook · Tonga',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/tn.json',
          },
        },
        {
          label: 'Coastline',
          value: '419 km',
          confidence: 'official',
          source: {
            name: 'World Factbook · Tonga',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/tn.json',
          },
        },
        {
          label: 'Sea zone',
          value: '668,000 km²',
          confidence: 'official',
          source: { name: 'Marine Regions · EEZ', url: 'https://www.marineregions.org/eez.php' },
        },
        highestPoint('TON'),
        {
          label: 'Lowest point',
          value: 'Pacific Ocean 0 m',
          confidence: 'official',
          source: {
            name: 'World Factbook · Tonga',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/tn.json',
          },
        },
        longestRiver('TON'),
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
            name: 'World Factbook · Tonga',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/tn.json',
          },
          note: 'tropical; modified by trade winds; warm season (December to May), cool season (May to December)',
        },
        { label: 'Mean temperature', value: 'No comparable figure', confidence: 'unavailable' },
        { label: 'Rainfall', value: 'No comparable figure', confidence: 'unavailable' },
        {
          label: 'Record high',
          value: '35 °C',
          confidence: 'estimate',
          source: {
            name: 'Tonga State of Environment Report',
            url: 'https://tonga-data.sprep.org/system/files/Tonga%20SOE%20high-res.pdf#page=59',
          },
          year: '1979',
          note: 'Reported at Vavaʻu.',
        },
        {
          label: 'Record low',
          value: '8.7 °C',
          confidence: 'estimate',
          source: {
            name: 'Tonga State of Environment Report',
            url: 'https://tonga-data.sprep.org/system/files/Tonga%20SOE%20high-res.pdf#page=59',
          },
          year: '1994',
          note: 'Reported at Fuaʻamotu.',
        },
        {
          label: 'Main hazard',
          value: 'Cyclones',
          confidence: 'official',
          source: {
            name: 'World Factbook · Tonga',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/tn.json',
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
            'Oceania, archipelago in the South Pacific Ocean, about two-thirds of the way from Hawaii to New Zealand',
        },
        { name: 'Coordinates', detail: '20 00 S, 175 00 W' },
        {
          name: 'Relief',
          detail:
            'Mostly flat islands with limestone bedrock formed from uplifted coral formation; others have limestone overlying volcanic rock',
        },
        { name: 'Land area', detail: '717 km²' },
        { name: 'Inland water', detail: '30 km²' },
        {
          name: 'Settlement',
          detail:
            "Over two thirds of the population lives on the island of Tongatapu; only 45 of the nation's 171 islands are occupied",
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
        { name: 'Arable land', detail: '27.8% (2023 est.)' },
        { name: 'Permanent crops', detail: '15.3% (2023 est.)' },
        { name: 'Pasture', detail: '5.6% (2023 est.)' },
        { name: 'Natural resources', detail: 'Arable land, fish' },
        { name: 'Farm products', detail: 'Coconuts, pumpkins/squash, cassava, sweet potatoes, vegetables' },
        { name: 'Forest area share', detail: '12.1% (2023 est.)' },
      ],
    },
  ],
  landscapes: [
    { name: 'Tongatapu', detail: 'Raised coral limestone forms a low main island.' },
    { name: 'Vavaʻu', detail: 'Deep inlets separate limestone islands.' },
    { name: 'Haʻapai', detail: 'Coral islands and volcanic cones share the central group.' },
    { name: 'Tofua', detail: 'A large lake fills a volcanic caldera.' },
    { name: 'ʻEua', detail: 'Cliffs rise above the eastern shore.' },
    { name: 'Tonga Trench', detail: 'A deep subduction trench lies east of the island arc.' },
  ],
  climateNormals: {
    city: 'Nukuʻalofa',
    period: '1991–2020',
    source: {
      name: 'NASA POWER · gridded climatology',
      url: 'https://power.larc.nasa.gov/api/temporal/climatology/point?parameters=T2M_MAX,T2M_MIN,PRECTOTCORR&community=AG&longitude=-175.2&latitude=-21.14&format=JSON&start=1991&end=2020',
    },
    highC: [28.87, 29.26, 28.83, 28.44, 27.34, 26.59, 25.75, 25.63, 25.76, 26.4, 27.58, 28.49],
    lowC: [22.82, 24.25, 23.24, 22.87, 20.52, 20.17, 19.09, 18.35, 18.52, 19.71, 20.72, 22.07],
    rainMm: [185.4, 183.3, 193.4, 177.6, 106.0, 95.4, 67.0, 85.9, 76.5, 85.2, 111.9, 119.0],
  },
};
