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
          value: 'Egypt, Israel and Jordan',
          confidence: 'official',
          source: {
            name: 'World Factbook · Gaza Strip',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/gz.json',
          },
        },
        {
          label: 'Land border',
          value: '550 km (West Bank and Gaza combined)',
          note: 'The Factbook reports 478 km for the West Bank and 72 km for Gaza. The terrain and land-use entries have West Bank coverage.',
          confidence: 'official',
          source: {
            name: 'World Factbook · Gaza Strip',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/gz.json',
          },
        },
        {
          label: 'Coastline',
          value: '40 km (Gaza Strip)',
          confidence: 'official',
          source: {
            name: 'World Factbook · Gaza Strip',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/gz.json',
          },
        },
        {
          label: 'Sea zone',
          value: '1,121 km²',
          confidence: 'official',
          source: { name: 'Marine Regions · EEZ', url: 'https://www.marineregions.org/eez.php' },
        },
        highestPoint('PSE'),
        {
          label: 'Lowest point',
          value: 'Dead Sea -431 m',
          confidence: 'estimate',
          source: {
            name: 'World Factbook · West Bank',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/we.json',
          },
        },
        longestRiver('PSE'),
      ],
    },
    {
      title: 'Climate',
      stats: [
        {
          label: 'Type',
          value: 'Mediterranean, Desert',
          confidence: 'estimate',
          source: {
            name: 'World Factbook · Gaza Strip',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/gz.json',
          },
          note: 'Mediterranean along the coast, with drier conditions toward the Jordan Valley.',
        },
        shared['Mean temperature'],
        shared['Rainfall'],
        { label: 'Record high', value: 'No comparable figure', confidence: 'unavailable' },
        { label: 'Record low', value: 'No comparable figure', confidence: 'unavailable' },
        {
          label: 'Main hazard',
          value: 'Drought',
          confidence: 'official',
          source: {
            name: 'World Factbook · Gaza Strip',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/gz.json',
          },
        },
      ],
    },
    {
      title: 'Terrain',
      stats: [{ label: 'Mean elevation', value: 'No comparable figure', confidence: 'unavailable' }],
      items: [
        { name: 'West Bank · Setting', detail: 'Middle East, west of Jordan, east of Israel' },
        { name: 'West Bank · Coordinates', detail: '32 00 N, 35 15 E' },
        {
          name: 'West Bank · Relief',
          detail: 'Mostly rugged, dissected upland in west, flat plains descending to Jordan River Valley to the east',
        },
        { name: 'West Bank · Land area', detail: '5,640 km²' },
        { name: 'West Bank · Inland water', detail: '220 km²' },
        {
          name: 'West Bank · Population distribution',
          detail:
            'The most populous Palestinian communities in the West Bank are located in the central ridge and western half of its territory; Jewish settlements are located throughout the West Bank, the most populous in the Seam Zone -- between the 1949 Armistice Line and the separation barrier -- and around Jerusalem',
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
        { name: 'West Bank · Arable land', detail: '7% (2023 est.)' },
        { name: 'West Bank · Permanent crops', detail: '11.8% (2023 est.)' },
        { name: 'West Bank · Pasture', detail: '46.1% (2023 est.)' },
        { name: 'West Bank · Natural resources', detail: 'Arable land' },
        { name: 'West Bank · Farm products', detail: 'Tomatoes, cucumbers, olives, poultry, milk' },
        { name: 'West Bank · Forest area share', detail: '1.8% (2023 est.)' },
      ],
    },
  ],
  landscapes: [
    { name: 'West Bank highlands', detail: 'A ridge runs north to south through the West Bank.' },
    { name: 'Jordan Valley', detail: 'Land descends sharply eastward to the river.' },
    { name: 'Dead Sea', detail: 'The western shore lies below sea level.' },
    { name: 'Gaza coastal plain', detail: 'Low sandy terrain borders the Mediterranean.' },
    { name: 'Wadi Gaza', detail: 'A seasonal stream crosses the central Gaza Strip.' },
    { name: 'Jericho oasis', detail: 'Springs support cultivation near the Jordan Valley.' },
  ],
  climateNormals: {
    city: 'Ramallah',
    period: '1991–2020',
    source: {
      name: 'NASA POWER · gridded climatology',
      url: 'https://power.larc.nasa.gov/api/temporal/climatology/point?parameters=T2M_MAX,T2M_MIN,PRECTOTCORR&community=AG&longitude=35.20&latitude=31.90&format=JSON&start=1991&end=2020',
    },
    highC: [25.84, 29.47, 34.63, 38.06, 40.16, 42.52, 41.36, 41.83, 42.04, 38.75, 34.27, 28.68],
    lowC: [-0.57, -0.05, 1.56, 3.6, 10.57, 12.58, 16.41, 18.07, 14.45, 11.34, 3.53, 1.33],
    rainMm: [82.1, 57.6, 38.1, 16.2, 4.3, 0.6, 0.6, 0.3, 1.2, 13.6, 42.3, 74.7],
  },
};
