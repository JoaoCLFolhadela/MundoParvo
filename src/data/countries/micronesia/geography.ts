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
            name: 'World Factbook · Micronesia',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/fm.json',
          },
        },
        {
          label: 'Land border',
          value: '0 km',
          confidence: 'official',
          source: {
            name: 'World Factbook · Micronesia',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/fm.json',
          },
        },
        {
          label: 'Coastline',
          value: '6,112 km',
          confidence: 'official',
          source: {
            name: 'World Factbook · Micronesia',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/fm.json',
          },
        },
        {
          label: 'Sea zone',
          value: '3.02M km²',
          confidence: 'official',
          source: { name: 'Marine Regions · EEZ', url: 'https://www.marineregions.org/eez.php' },
        },
        highestPoint('FSM'),
        {
          label: 'Lowest point',
          value: 'Pacific Ocean 0 m',
          confidence: 'official',
          source: {
            name: 'World Factbook · Micronesia',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/fm.json',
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
            name: 'World Factbook · Micronesia',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/fm.json',
          },
          note: 'tropical; heavy year-round rainfall, especially in the eastern islands; located on southern edge of the typhoon belt with occasionally severe damage',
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
            name: 'World Factbook · Micronesia',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/fm.json',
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
            'Oceania, island group in the North Pacific Ocean, about three-quarters of the way from Hawaii to Indonesia',
        },
        { name: 'Coordinates', detail: '6 55 N, 158 15 E' },
        {
          name: 'Relief',
          detail:
            'Islands vary geologically from high mountainous islands to low, coral atolls; volcanic outcroppings on Pohnpei, Kosrae, and Chuuk',
        },
        { name: 'Land area', detail: '702 km²' },
        { name: 'Inland water', detail: '0 km² (fresh water only)' },
        {
          name: 'Settlement',
          detail:
            'The majority of the population lives in the coastal areas of the high islands; the mountainous interior is largely uninhabited; less than half of the population lives in urban areas',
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
        { name: 'Permanent crops', detail: '0% (2022 est.)' },
        { name: 'Pasture', detail: '4.3% (2023 est.)' },
        { name: 'Natural resources', detail: 'Timber, marine products, deep-seabed minerals, phosphate' },
        { name: 'Farm products', detail: 'Coconuts, cassava, vegetables, sweet potatoes, bananas' },
        { name: 'Forest area share', detail: '92.2% (2023 est.)' },
      ],
    },
  ],
  landscapes: [
    { name: 'Pohnpei', detail: 'Streams descend from a mountainous volcanic interior.' },
    { name: 'Kosrae', detail: 'Steep wooded peaks rise behind mangrove shores.' },
    { name: 'Chuuk Lagoon', detail: 'A broad barrier reef encloses a group of high islands.' },
    { name: 'Yap', detail: 'A reef surrounds the closely spaced main islands.' },
    { name: 'Outer islands', detail: 'Low coral atolls stretch across the western Pacific.' },
    { name: 'Ant Atoll', detail: 'A ring of small islets encloses a lagoon near Pohnpei.' },
  ],
  climateNormals: {
    city: 'Palikir',
    period: '1991–2020',
    source: {
      name: 'NASA POWER · gridded climatology',
      url: 'https://power.larc.nasa.gov/api/temporal/climatology/point?parameters=T2M_MAX,T2M_MIN,PRECTOTCORR&community=AG&longitude=158.16&latitude=6.91&format=JSON&start=1991&end=2020',
    },
    highC: [29.36, 29.33, 29.67, 29.76, 29.79, 29.5, 29.59, 29.56, 30.1, 29.93, 29.98, 29.85],
    lowC: [25.59, 24.38, 25.78, 26.0, 26.03, 26.05, 25.66, 25.58, 25.93, 26.02, 26.03, 25.69],
    rainMm: [204.0, 159.9, 220.1, 249.3, 287.1, 240.9, 266.3, 252.3, 268.5, 270.6, 256.8, 250.2],
  },
};
