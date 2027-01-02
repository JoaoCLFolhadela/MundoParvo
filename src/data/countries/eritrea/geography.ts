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
          value: 'Djibouti; Ethiopia; Sudan',
          confidence: 'official',
          source: {
            name: 'World Factbook · Eritrea',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/er.json',
          },
        },
        {
          label: 'Land border',
          value: '1,840 km',
          confidence: 'official',
          source: {
            name: 'World Factbook · Eritrea',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/er.json',
          },
        },
        {
          label: 'Coastline',
          value: '2,234 km (mainland on Red Sea 1,151 km; islands in Red Sea 1,083 km)',
          confidence: 'official',
          source: {
            name: 'World Factbook · Eritrea',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/er.json',
          },
        },
        {
          label: 'Sea zone',
          value: '78,500 km²',
          confidence: 'official',
          source: { name: 'Marine Regions · EEZ', url: 'https://www.marineregions.org/eez.php' },
        },
        highestPoint('ERI'),
        {
          label: 'Lowest point',
          value: 'near Kulul within the Danakil Depression -75 m',
          confidence: 'official',
          source: {
            name: 'World Factbook · Eritrea',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/er.json',
          },
        },
        longestRiver('ERI'),
      ],
    },
    {
      title: 'Climate',
      stats: [
        {
          label: 'Type',
          value: 'Desert, Semi-arid, Mountain',
          confidence: 'estimate',
          source: {
            name: 'World Factbook · Eritrea',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/er.json',
          },
          note: 'hot, dry desert strip along Red Sea coast; cooler and wetter in the central highlands (up to 61 cm of rainfall annually, heaviest June to September); semiarid in western hills and lowlands',
        },
        shared['Mean temperature'],
        shared['Rainfall'],
        {
          label: 'Record high',
          value: '48 °C',
          confidence: 'estimate',
          source: {
            name: 'Cosmundus national extremes compilation',
            url: 'https://www.cosmundus.com/en/extreme-temperatures/',
          },
          year: '1960',
          note: 'Reported at Massawa.',
        },
        { label: 'Record low', value: 'No comparable figure', confidence: 'unavailable' },
        {
          label: 'Main hazard',
          value: 'Drought',
          confidence: 'official',
          source: {
            name: 'World Factbook · Eritrea',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/er.json',
          },
        },
      ],
    },
    {
      title: 'Terrain',
      stats: [
        {
          label: 'Mean elevation',
          value: '853 m',
          confidence: 'official',
          source: {
            name: 'World Factbook · Eritrea',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/er.json',
          },
        },
      ],
      items: [
        { name: 'Setting', detail: 'Eastern Africa, bordering the Red Sea, between Djibouti and Sudan' },
        { name: 'Coordinates', detail: '15 00 N, 39 00 E' },
        {
          name: 'Relief',
          detail:
            'Dominated by extension of Ethiopian north-south trending highlands, descending on the east to a coastal desert plain, on the northwest to hilly terrain and on the southwest to flat-to-rolling plains',
        },
        { name: 'Land area', detail: '101,000 km²' },
        { name: 'Inland water', detail: '16,600 km²' },
        {
          name: 'Settlement',
          detail:
            'Density is highest in the center of the country, in and around the cities of Asmara (capital) and Keren; smaller settlements exist in the north and south, as shown in this population distribution map',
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
        { name: 'Permanent crops', detail: '0% (2023 est.)' },
        { name: 'Pasture', detail: '56.9% (2023 est.)' },
        { name: 'Natural resources', detail: 'Gold, potash, zinc, copper, salt, possibly oil and natural gas, fish' },
        { name: 'Farm products', detail: 'Sorghum, milk, barley, vegetables, root vegetables' },
        { name: 'Forest area share', detail: '12% (2023 est.)' },
      ],
    },
  ],
  landscapes: [
    { name: 'Highlands', detail: 'A plateau surrounds Asmara above the coastal heat.' },
    { name: 'Eastern escarpment', detail: 'Steep slopes fall toward the Red Sea.' },
    { name: 'Danakil', detail: 'Part of this arid depression lies below sea level.' },
    { name: 'Dahlak', detail: 'Coral islands lie offshore from Massawa.' },
    { name: 'Western lowlands', detail: 'Seasonal rivers drain toward Sudan.' },
    { name: 'Buri Peninsula', detail: 'A rocky projection separates two Red Sea bays.' },
  ],
  climateNormals: {
    city: 'Asmara',
    period: '1991–2020',
    source: {
      name: 'NASA POWER · gridded climatology',
      url: 'https://power.larc.nasa.gov/api/temporal/climatology/point?parameters=T2M_MAX,T2M_MIN,PRECTOTCORR&community=AG&longitude=38.93&latitude=15.33&format=JSON&start=1991&end=2020',
    },
    highC: [33.33, 35.3, 37.41, 38.27, 38.61, 38.26, 36.95, 35.34, 35.22, 33.88, 32.73, 31.72],
    lowC: [9.03, 5.94, 9.95, 12.67, 14.15, 17.17, 16.24, 16.39, 13.3, 11.7, 10.06, 7.02],
    rainMm: [3.7, 5.7, 15.8, 29.4, 20.8, 36.3, 148.2, 163.4, 32.7, 13.6, 6.3, 3.1],
  },
};
