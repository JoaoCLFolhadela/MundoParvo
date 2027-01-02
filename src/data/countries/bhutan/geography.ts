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
          value: 'China; India',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Bhutan',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/south-asia/bt.json',
          },
        },
        {
          label: 'Land border',
          value: '1,136 km',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Bhutan',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/south-asia/bt.json',
          },
        },
        {
          label: 'Coastline',
          value: '0 km (landlocked)',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Bhutan',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/south-asia/bt.json',
          },
        },
        {
          label: 'Sea zone',
          value: 'None',
          confidence: 'official',
          source: { name: 'Marine Regions · EEZ', url: 'https://www.marineregions.org/eez.php' },
        },
        highestPoint('BTN'),
        {
          label: 'Lowest point',
          value: 'Drangeme Chhu 97 m',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Bhutan',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/south-asia/bt.json',
          },
        },
        longestRiver('BTN'),
      ],
    },
    {
      title: 'Climate',
      stats: [
        {
          label: 'Type',
          value: 'Mountain, Subtropical',
          confidence: 'estimate',
          source: {
            name: 'CIA World Factbook · Bhutan',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/south-asia/bt.json',
          },
          note: 'varies; tropical in southern plains; cool winters and hot summers in central valleys; severe winters and cool summers in Himalayas',
        },
        shared['Mean temperature'],
        shared['Rainfall'],
        {
          label: 'Record high',
          value: '40.0 °C',
          confidence: 'estimate',
          source: {
            name: 'Weather records by country · Wikipedia',
            url: 'https://en.wikipedia.org/wiki/List_of_weather_records',
          },
          note: 'Reported at Phuentsholing.',
          year: '1997',
        },
        { label: 'Record low', value: 'No comparable figure', confidence: 'unavailable' },
        {
          label: 'Main hazard',
          value: 'Mountain storms',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Bhutan',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/south-asia/bt.json',
          },
        },
      ],
    },
    {
      title: 'Terrain',
      stats: [
        {
          label: 'Mean elevation',
          value: '2,220 m',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Bhutan',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/south-asia/bt.json',
          },
        },
      ],
      items: [
        { name: 'Southern plains', detail: 'A narrow lowland fringe meets the Indian border.' },
        { name: 'Lesser Himalaya', detail: 'Steep wooded ridges rise north of the foothills.' },
        { name: 'Inner valleys', detail: 'Towns and terraced fields occupy flatter valley floors.' },
        { name: 'High passes', detail: 'Mountain crossings link valleys running north to south.' },
        { name: 'Alpine meadows', detail: 'Summer grazing lies above the tree line.' },
        { name: 'Glacial lakes', detail: 'Meltwater collects behind ridges of rock debris.' },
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
        { name: 'Hydropower', detail: 'Steep valleys carry rivers towards India.' },
        { name: 'Timber', detail: 'Forests cover much of the mountain terrain.' },
        { name: 'Gypsum', detail: 'Deposits are worked in eastern Bhutan.' },
        { name: 'Dolomite', detail: 'The mineral occurs in the southern foothills.' },
        { name: 'Rice', detail: 'Irrigated terraces follow valley floors.' },
        { name: 'Cardamom', detail: 'The spice grows in the humid south.' },
      ],
    },
  ],
  landscapes: [
    { name: 'Himalaya', detail: 'Glaciers feed rivers near the northern frontier.' },
    { name: 'Paro', detail: 'A broad valley holds farms and the international airport.' },
    { name: 'Phobjikha', detail: 'A high wetland shelters wintering black-necked cranes.' },
    { name: 'Punakha', detail: 'Two rivers meet below the dzong.' },
    { name: 'Bumthang', detail: 'A series of high valleys cuts across central Bhutan.' },
    { name: 'Southern foothills', detail: 'Forested slopes descend towards the plains of India.' },
  ],
  climateNormals: {
    city: 'Thimphu',
    period: '1996–2017',
    source: { name: 'Climate table · Thimphu', url: 'https://en.wikipedia.org/wiki/Thimphu#Climate' },
    highC: [14.8, 16.6, 19.3, 22.4, 24.8, 26.7, 27.0, 27.3, 26.0, 23.7, 19.7, 16.6],
    lowC: [-2.2, 0.3, 3.8, 7.9, 11.6, 15.3, 16.5, 16.1, 14.6, 9.0, 3.2, -0.8],
    rainMm: [6.3, 9.2, 20.4, 29.9, 49.8, 97.7, 152.8, 120.8, 73.9, 43.1, 1.2, 3.7],
  },
};
