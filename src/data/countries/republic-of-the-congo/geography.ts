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
          value: 'Angola; Cameroon; Central African Republic; Democratic Republic of the Congo; Gabon',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Republic of the Congo',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/cf.json',
          },
        },
        {
          label: 'Land border',
          value: '5,554 km',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Republic of the Congo',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/cf.json',
          },
        },
        {
          label: 'Coastline',
          value: '169 km',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Republic of the Congo',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/cf.json',
          },
        },
        {
          label: 'Sea zone',
          value: '33,900 km²',
          confidence: 'official',
          source: { name: 'Marine Regions · EEZ', url: 'https://www.marineregions.org/eez.php' },
        },
        highestPoint('COG'),
        {
          label: 'Lowest point',
          value: 'Atlantic Ocean 0 m',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Republic of the Congo',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/cf.json',
          },
        },
        longestRiver('COG'),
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
            name: 'CIA World Factbook · Republic of the Congo',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/cf.json',
          },
          note: 'tropical; rainy season (March to June); dry season (June to October); persistent high temperatures and humidity; particularly enervating climate astride the Equator',
        },
        shared['Mean temperature'],
        shared['Rainfall'],
        {
          label: 'Record high',
          value: '39.6 °C',
          confidence: 'estimate',
          source: {
            name: 'CRI-IRC weather records review',
            url: 'https://www.cri-irc.org/la-terre-traverse-sa-deuxieme-annee-consecutive-la-plus-chaude-jamais-enregistree/',
          },
          year: '2024',
          note: 'Reported at Impfondo.',
        },
        {
          label: 'Record low',
          value: '8.9 °C',
          confidence: 'estimate',
          source: {
            name: 'Cosmundus national temperature extremes compilation',
            url: 'https://www.cosmundus.com/en/extreme-temperatures/',
          },
          year: '1954',
          note: 'Reported at Sibiti.',
        },
        {
          label: 'Main hazard',
          value: 'River flooding',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Republic of the Congo',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/cf.json',
          },
        },
      ],
    },
    {
      title: 'Terrain',
      stats: [
        {
          label: 'Mean elevation',
          value: '430 m',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Republic of the Congo',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/cf.json',
          },
        },
      ],
      items: [
        { name: 'Coastal plain', detail: 'Low land borders the Atlantic near Pointe-Noire.' },
        { name: 'Mountains', detail: 'The Mayombe hills rise inland.' },
        { name: 'Valley', detail: 'The Niari crosses the southern interior.' },
        { name: 'Plateau', detail: 'Sandy uplands spread across the centre.' },
        { name: 'Swamps', detail: 'Waterlogged forest covers northern basins.' },
        { name: 'River basin', detail: 'The Congo receives drainage from much of the country.' },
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
        { name: 'Oil', detail: 'Offshore fields near Pointe-Noire produce petroleum.' },
        { name: 'Timber', detail: 'Northern forests contain valuable hardwoods.' },
        { name: 'Potash', detail: 'The coastal region contains potash deposits.' },
        { name: 'Iron ore', detail: 'The western interior contains iron deposits.' },
        { name: 'Cassava', detail: 'Farmers grow cassava as a staple crop.' },
        { name: 'Hydropower', detail: 'The Djoué River supports a hydroelectric plant.' },
      ],
    },
  ],
  landscapes: [
    { name: 'Congo River', detail: 'The broad river passes between Brazzaville and Kinshasa.' },
    { name: 'Niari Valley', detail: 'A long valley cuts across the south.' },
    { name: 'Bateke Plateau', detail: 'Sandy grasslands rise north of Brazzaville.' },
    { name: 'Sangha', detail: 'A northern river drains into the Congo.' },
    { name: 'Mayombe', detail: 'Forested hills rise inland from Pointe-Noire.' },
    { name: 'Lake Télé', detail: 'A shallow lake lies in the northern swamp forest.' },
  ],
  climateNormals: {
    city: 'Brazzaville',
    period: '1991–2020',
    source: { name: 'Climate table · Brazzaville', url: 'https://en.wikipedia.org/wiki/Brazzaville#Climate' },
    highC: [30.9, 31.7, 32.5, 32.6, 31.4, 28.9, 28.1, 29.1, 30.9, 31.2, 31.2, 30.8],
    lowC: [22.6, 22.3, 22.9, 22.9, 22.6, 20.6, 19.5, 20.5, 21.7, 22.3, 22.3, 22.4],
    rainMm: [159.5, 136.6, 188.7, 168.8, 132.0, 9.4, 3.0, 10.8, 42.6, 163.5, 263.6, 216.4],
  },
};
