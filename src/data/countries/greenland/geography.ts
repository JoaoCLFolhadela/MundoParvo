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
          value: 'Canada (Tartupaluk)',
          confidence: 'official',
          source: {
            name: 'Global Affairs Canada · land boundary',
            url: 'https://www.canada.ca/en/global-affairs/news/2022/06/boundary-dispute.html',
          },
        },
        {
          label: 'Land border',
          value: 'Across Tartupaluk (Hans Island)',
          confidence: 'official',
          source: {
            name: 'Global Affairs Canada · land boundary',
            url: 'https://www.canada.ca/en/global-affairs/news/2022/06/boundary-dispute.html',
          },
        },
        {
          label: 'Coastline',
          value: '44,087 km',
          confidence: 'official',
          source: {
            name: 'World Factbook · Greenland',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/north-america/gl.json',
          },
        },
        {
          label: 'Sea zone',
          value: '2.25M km²',
          confidence: 'official',
          source: { name: 'Marine Regions · EEZ', url: 'https://www.marineregions.org/eez.php' },
        },
        highestPoint('GRL'),
        {
          label: 'Lowest point',
          value: 'Atlantic Ocean 0 m',
          confidence: 'official',
          source: {
            name: 'World Factbook · Greenland',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/north-america/gl.json',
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
          value: 'Ice cap, Tundra',
          confidence: 'estimate',
          source: {
            name: 'World Factbook · Greenland',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/north-america/gl.json',
          },
          note: 'arctic to subarctic; cool summers, cold winters',
        },
        shared['Mean temperature'],
        { label: 'Rainfall', value: 'No comparable figure', confidence: 'unavailable' },
        {
          label: 'Record high',
          value: '25.9 °C',
          confidence: 'estimate',
          source: {
            name: 'Danish Meteorological Institute',
            url: 'https://www.dmi.dk/nyheder/2013/gronland-maler-hidtil-hojeste-temperatur-1',
          },
          year: '2013',
          note: 'Reported at Maniitsoq Airport. Danish Meteorological Institute series since 1958.',
        },
        {
          label: 'Record low',
          value: '-69.6 °C',
          confidence: 'estimate',
          source: {
            name: 'WMO',
            url: 'https://wmo.int/media/press-release/wmo-verifies-696degc-greenland-temperature-northern-hemisphere-record',
          },
          year: '1991',
          note: 'Reported at Klinck, Greenland Ice Sheet.',
        },
        {
          label: 'Main hazard',
          value: 'Permafrost thaw',
          confidence: 'official',
          source: {
            name: 'World Factbook · Greenland',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/north-america/gl.json',
          },
        },
      ],
    },
    {
      title: 'Terrain',
      stats: [
        {
          label: 'Mean elevation',
          value: '1,792 m',
          confidence: 'official',
          source: {
            name: 'World Factbook · Greenland',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/north-america/gl.json',
          },
        },
      ],
      items: [
        {
          name: 'Setting',
          detail:
            'Northern North America, island between the Arctic Ocean and the North Atlantic Ocean, northeast of Canada',
        },
        { name: 'Coordinates', detail: '72 00 N, 40 00 W' },
        {
          name: 'Relief',
          detail: 'Flat to gradually sloping icecap covers all but a narrow, mountainous, barren, rocky coast',
        },
        { name: 'Land area', detail: '2,166,086 km² (approximately 1,710,000 km² ice-covered)' },
        { name: 'Ice cover', detail: 'The inland ice sheet covers roughly four fifths of Greenland.' },
        {
          name: 'Settlement',
          detail:
            'Settlement concentrated on the southwest shoreline, with limited settlements scattered along the remaining coast; interior is uninhabited',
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
        { name: 'Arable land', detail: '0% (2022 est.)' },
        { name: 'Permanent crops', detail: '0% (2022 est.)' },
        { name: 'Pasture', detail: '0.6% (2023 est.)' },
        {
          name: 'Natural resources',
          detail:
            'Coal, iron ore, lead, zinc, molybdenum, diamonds, gold, platinum, niobium, tantalite, uranium, fish, seals, whales, hydropower, possible oil and gas',
        },
        { name: 'Farm products', detail: 'Sheep, cattle, reindeer, fish, shellfish' },
        { name: 'Forest area share', detail: '0% (2023 est.)' },
      ],
    },
  ],
  landscapes: [
    { name: 'Ice sheet', detail: 'A continuous mantle of ice covers much of the interior.' },
    { name: 'Ilulissat Icefjord', detail: 'Icebergs drift from a major outlet glacier toward Disko Bay.' },
    { name: 'East Greenland', detail: 'High mountain ranges border the ice sheet.' },
    { name: 'Fjords', detail: 'Long glacial inlets break up the coastline.' },
    { name: 'Disko Island', detail: 'Basalt cliffs border this island west of the mainland.' },
    { name: 'Peary Land', detail: 'A cold polar desert occupies the far north.' },
  ],
  climateNormals: {
    city: 'Nuuk',
    period: '1991–2020',
    source: {
      name: 'NASA POWER · gridded climatology',
      url: 'https://power.larc.nasa.gov/api/temporal/climatology/point?parameters=T2M_MAX,T2M_MIN,PRECTOTCORR&community=AG&longitude=-51.72&latitude=64.18&format=JSON&start=1991&end=2020',
    },
    highC: [5.31, 6.31, 5.33, 7.03, 12.18, 13.7, 14.7, 15.29, 12.16, 9.34, 8.45, 6.53],
    lowC: [-23.37, -26.93, -23.58, -14.38, -12.5, -3.85, 0.05, 0.35, -4.32, -11.5, -14.51, -18.18],
    rainMm: [66.0, 55.9, 56.1, 57.6, 65.4, 74.4, 77.8, 98.9, 102.0, 81.5, 79.8, 71.0],
  },
};
