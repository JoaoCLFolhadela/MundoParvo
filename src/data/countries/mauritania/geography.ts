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
          value: 'Algeria; Mali; Morocco; Senegal',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Mauritania',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/mr.json',
          },
        },
        {
          label: 'Land border',
          value: '5,002 km',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Mauritania',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/mr.json',
          },
        },
        {
          label: 'Coastline',
          value: '754 km',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Mauritania',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/mr.json',
          },
        },
        {
          label: 'Sea zone',
          value: '173,700 km²',
          confidence: 'official',
          source: { name: 'Marine Regions · EEZ', url: 'https://www.marineregions.org/eez.php' },
        },
        highestPoint('MRT'),
        {
          label: 'Lowest point',
          value: 'Sebkhet Te-n-Dghamcha -5 m',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Mauritania',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/mr.json',
          },
        },
        longestRiver('MRT'),
      ],
    },
    {
      title: 'Climate',
      stats: [
        {
          label: 'Type',
          value: 'Desert',
          confidence: 'estimate',
          source: {
            name: 'CIA World Factbook · Mauritania',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/mr.json',
          },
          note: 'desert; constantly hot, dry, dusty',
        },
        shared['Mean temperature'],
        shared['Rainfall'],
        {
          label: 'Record high',
          value: '49.1 °C',
          confidence: 'estimate',
          source: {
            name: 'Spherama national temperature extremes compilation',
            url: 'https://spherama.com/classements/climats/temperatures/classement-des-records-de-temperature-maximale-monde.php',
          },
          year: '2010',
          note: 'Reported at Tidjikja.',
        },
        {
          label: 'Record low',
          value: '1 °C',
          confidence: 'estimate',
          source: {
            name: 'Cosmundus national temperature extremes compilation',
            url: 'https://www.cosmundus.com/en/extreme-temperatures/',
          },
          year: '1946',
          note: 'Reported at Bir Moghrein.',
        },
        {
          label: 'Main hazard',
          value: 'Drought',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Mauritania',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/mr.json',
          },
        },
      ],
    },
    {
      title: 'Terrain',
      stats: [
        {
          label: 'Mean elevation',
          value: '276 m',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Mauritania',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/mr.json',
          },
        },
      ],
      items: [
        { name: 'Dunes', detail: 'Wind piles sand into long desert ridges.' },
        { name: 'Plateau', detail: 'Rocky uplands rise above the surrounding sands.' },
        { name: 'Erg', detail: 'Broad fields of dunes occupy the interior.' },
        { name: 'Hamada', detail: 'Bare rock surfaces cover parts of the Sahara.' },
        { name: 'Tidal flats', detail: 'Shallow coastal waters expose broad banks at low tide.' },
        { name: 'Floodplain', detail: 'The Senegal River supports seasonal flooding in the south.' },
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
        { name: 'Iron ore', detail: 'Mines near Zouérat supply iron ore.' },
        { name: 'Copper', detail: 'The Guelb Moghrein mine produces copper and gold.' },
        { name: 'Gold', detail: 'Gold occurs in the northern desert interior.' },
        { name: 'Fish', detail: 'Rich Atlantic waters support major fisheries.' },
        { name: 'Gypsum', detail: 'Large deposits occur near the coast.' },
        { name: 'Gas', detail: 'Offshore gas fields lie near the maritime border with Senegal.' },
      ],
    },
  ],
  landscapes: [
    { name: 'Adrar Plateau', detail: 'Rocky cliffs rise above the Sahara in the north.' },
    { name: 'Chinguetti', detail: 'Sand dunes surround the historic oasis town.' },
    { name: 'Banc d’Arguin', detail: 'Shallow tidal flats fringe the Atlantic coast.' },
    { name: 'Senegal River', detail: 'A river valley marks much of the southern frontier.' },
    { name: 'Tagant', detail: 'A rocky plateau stands in central Mauritania.' },
    { name: 'Richat Structure', detail: 'Concentric rock rings mark the desert near Ouadane.' },
  ],
  climateNormals: {
    city: 'Nouakchott',
    period: '1991–2020',
    source: { name: 'Climate table · Nouakchott', url: 'https://en.wikipedia.org/wiki/Nouakchott#Climate' },
    highC: [29.1, 30.6, 32.1, 33.5, 33.7, 34.1, 31.4, 32.3, 34.6, 35.8, 33.2, 30.0],
    lowC: [14.5, 15.3, 16.9, 18.2, 19.8, 21.7, 23.2, 24.3, 24.5, 22.4, 19.1, 15.8],
    rainMm: [1.0, 1.0, 0.0, 0.0, 0.0, 1.0, 11.0, 51.0, 36.0, 8.0, 3.0, 1.0],
  },
};
