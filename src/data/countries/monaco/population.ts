import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const IMSEE_CENSUS: Source = {
  name: 'IMSEE (Monaco Statistics), 2025 Population Census',
  url: 'https://imsee.mc/en/thematics/population/population-census',
};

export const population: StatSection[] = [
  {
    title: 'Census',
    stats: [
      { ...shared['Population'], note: 'Among them are 9,333 Monegasque citizens.' },
      shared['Births minus deaths'],
      { ...shared['Net migration'], note: 'Newcomers drive all the growth; France, the United Kingdom and Italy send the most adults.' },
      { ...shared['Median age'], note: 'Half the residents are older. One of the oldest populations in the world.' },
    ],
    bars: [sharedCharts['Age structure']],
  },
  {
    title: 'Standard of living',
    livingTier: true,
    stats: [
      { label: 'Human Development Index', value: 'No comparable figure', confidence: 'unavailable', note: 'The UN does not work out an index for Monaco.' },
      { ...shared['Life expectancy'], note: 'Among the longest in the world.' },
      {
        label: 'Minimum wage',
        value: '€2,080',
        year: '2026',
        confidence: 'computed',
        note: 'Gross monthly for 39 hours a week from June 2026: the French hourly rate of €12.31, which Monaco follows, times 169 hours. A 5% special allowance is paid on top.',
        source: { name: 'French government, minimum wage from 1 June 2026', url: 'https://www.info.gouv.fr/actualite/le-smic-revalorise-le-1er-juin-2026' },
      },
      {
        label: 'Monthly pay',
        value: '€5,195',
        year: '2025',
        confidence: 'official',
        note: 'Average gross monthly pay in the private sector. The median, the middle wage, is €3,475.',
        source: { name: 'Monaco Tribune, IMSEE private-sector pay 2025', url: 'https://www.monaco-tribune.com/2026/05/salaires-dans-le-secteur-prive-a-monaco-en-2025-ce-que-revele-limsee/' },
      },
      { label: 'At risk of poverty', value: 'No comparable figure', confidence: 'unavailable', note: 'Monaco runs no income survey of this kind.' },
    ],
  },
  {
    title: 'Safety & fairness',
    stats: [
      { ...shared['Murder rate'], note: 'No recent rate is published; killings are very rare.' },
      { ...shared['Rich–poor gap'], note: 'No income survey is published.' },
      { ...shared['House price rise'], note: 'Monaco is not in the international house price series.' },
      { ...shared['Corruption'], note: 'Monaco is not scored in the Corruption Perceptions Index.' },
    ],
  },
  {
    title: 'Peoples',
    intro: 'Monegasques are a minority in their own country: about one resident in four. In all, some 144 nationalities live here.',
    bars: [
      {
        title: 'Residents by citizenship',
        year: '2025',
        confidence: 'computed',
        source: IMSEE_CENSUS,
        note: 'Of 38,857 residents at the end of 2025.',
        segments: [
          { label: 'Monegasque', value: 24.0, color: '#8c3b2e' },
          { label: 'French', value: 21.3, color: '#4f6b7a' },
          { label: 'Italian', value: 19.5, color: '#6f7a5a' },
          { label: 'British', value: 7.9, color: '#c98b3a' },
          { label: 'Other', value: 27.3, color: '#a8a27a' },
        ],
      },
      {
        title: 'Religion',
        year: '2010',
        confidence: 'estimate',
        pie: true,
        source: { name: 'Pew Research Center 2010, via Wikipedia, Monaco', url: 'https://en.wikipedia.org/wiki/Monaco#Religion' },
        note: 'An outside estimate: Monaco counts no religions. Catholicism is the state religion.',
        segments: [
          { label: 'Christian', value: 86.0, color: '#a8a27a', icon: 'christian' },
          { label: 'Jewish', value: 1.7, color: '#4f6b7a', icon: 'jewish' },
          { label: 'Other religions', value: 0.6, color: '#c98b3a', icon: 'other' },
          { label: 'No religion', value: 11.7, color: '#c9b99a', icon: 'none' },
        ],
      },
    ],
    stats: [
      { label: 'Foreign residents', value: '29,524 (76.0%)', year: '2025', confidence: 'computed', note: '38,857 residents minus 9,333 Monegasques.', source: IMSEE_CENSUS },
      {
        label: 'Born abroad',
        value: '70.2%',
        year: '2024',
        confidence: 'estimate',
        note: 'The United Nations count of international migrants as a share of residents.',
        source: { name: 'UN DESA, International Migrant Stock (via Wikipedia, Demographics of Monaco)', url: 'https://en.wikipedia.org/wiki/Demographics_of_Monaco' },
      },
      { label: 'Largest foreign group', value: 'French, 8,270', year: '2025', confidence: 'official', note: '21.3% of residents, just ahead of Italians.', source: IMSEE_CENSUS },
    ],
    items: [
      { name: 'France', detail: '8,270 residents (census, 2025)' },
      { name: 'Italy', detail: '7,559 residents (census, 2025)' },
      { name: 'United Kingdom', detail: '3,081 residents (census, 2025)' },
      { name: 'Switzerland', detail: '1,237 residents (census, 2025)' },
      { name: 'Russia', detail: '1,209 residents (census, 2025)' },
    ],
  },
];
