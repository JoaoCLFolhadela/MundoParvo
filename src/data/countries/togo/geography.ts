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
          value: 'Benin; Burkina Faso; Ghana',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Togo',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/to.json',
          },
        },
        {
          label: 'Land border',
          value: '1,880 km',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Togo',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/to.json',
          },
        },
        {
          label: 'Coastline',
          value: '56 km',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Togo',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/to.json',
          },
        },
        {
          label: 'Sea zone',
          value: '15,500 km²',
          confidence: 'official',
          source: { name: 'Marine Regions · EEZ', url: 'https://www.marineregions.org/eez.php' },
        },
        highestPoint('TGO'),
        {
          label: 'Lowest point',
          value: 'Atlantic Ocean 0 m',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Togo',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/to.json',
          },
        },
        longestRiver('TGO'),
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
            name: 'CIA World Factbook · Togo',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/to.json',
          },
          note: 'tropical; hot, humid in south; semiarid in north',
        },
        shared['Mean temperature'],
        shared['Rainfall'],
        { label: 'Record high', value: 'No comparable figure', confidence: 'unavailable' },
        {
          label: 'Record low',
          value: '9.8 °C',
          confidence: 'estimate',
          source: {
            name: 'Cosmundus national temperature extremes compilation',
            url: 'https://www.cosmundus.com/en/extreme-temperatures/',
          },
          year: '1911',
          note: 'Reported at Kpalimé.',
        },
        {
          label: 'Main hazard',
          value: 'Flooding',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Togo',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/to.json',
          },
        },
      ],
    },
    {
      title: 'Terrain',
      stats: [
        {
          label: 'Mean elevation',
          value: '236 m',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Togo',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/to.json',
          },
        },
      ],
      items: [
        { name: 'Coastal plain', detail: 'A narrow sandy strip borders the Bight of Benin.' },
        { name: 'Lagoon', detail: 'A shallow basin lies behind the coast.' },
        { name: 'Plateau', detail: 'Interior uplands rise north of the coastal region.' },
        { name: 'Mountains', detail: 'The Atakora chain crosses central Togo.' },
        { name: 'Savanna', detail: 'Grass and scattered trees cover northern plains.' },
        { name: 'River valleys', detail: 'The Mono and Oti drain different parts of the country.' },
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
        { name: 'Phosphate', detail: 'Mines near Hahotoé and Kpogamé supply phosphate rock.' },
        { name: 'Cotton', detail: 'Northern farmers grow cotton for export.' },
        { name: 'Coffee', detail: 'Growers cultivate coffee in the highlands.' },
        { name: 'Cocoa', detail: 'Moist southern districts support cocoa trees.' },
        { name: 'Maize', detail: 'Farmers grow maize across the country.' },
        { name: 'Limestone', detail: 'Quarries near Tabligbo supply cement production.' },
      ],
    },
  ],
  landscapes: [
    { name: 'Atakora Mountains', detail: 'A chain of hills crosses the interior.' },
    { name: 'Lake Togo', detail: 'A shallow lagoon lies inland from the coast.' },
    { name: 'Fazao-Malfakassa', detail: 'Forested ridges run through a central national park.' },
    { name: 'Mono River', detail: 'The river follows part of the eastern frontier.' },
    { name: 'Kara River', detail: 'A winding river drains northern hills.' },
    { name: 'Koutammakou', detail: 'Rocky valleys surround the dwellings of the Batammariba.' },
  ],
  climateNormals: {
    city: 'Lomé',
    period: '1991–2020',
    source: { name: 'Climate table · Lomé', url: 'https://en.wikipedia.org/wiki/Lomé#Climate' },
    highC: [32.8, 33.5, 33.4, 33.1, 32.4, 30.6, 29.3, 28.9, 29.9, 31.4, 32.9, 33.2],
    lowC: [24.0, 25.5, 25.9, 25.6, 24.9, 24.1, 23.8, 23.4, 23.8, 24.0, 24.8, 24.4],
    rainMm: [13.3, 16.4, 67.3, 97.3, 148.8, 180.5, 74.4, 30.1, 72.3, 101.9, 20.4, 7.6],
  },
};
