import type { StatSection, Source, Stat } from '../../types';
import { shared, sharedCharts } from './shared';

const SUPPLEMENT: Source = {
  name: 'San Marino Statistics Office, statistics supplement 2025',
  url: 'https://www.statistica.sm/pub2/StatisticaSM/dam/jcr:8c8d58b8-903e-4fcd-a59b-22314f7f1621/Supplemento_2025.pdf',
};

const none = (label: string, note: string): Stat => ({ label, value: 'No comparable figure', confidence: 'unavailable', note });

export const population: StatSection[] = [
  {
    title: 'Census',
    stats: [
      shared['Population'],
      { ...shared['Births minus deaths'], note: 'Far fewer babies are born than would replace their parents.' },
      { label: 'Net migration', value: '+238', year: '2025', confidence: 'computed', note: '391 people moved in and 153 moved away, which is why the population holds steady.', source: SUPPLEMENT },
      shared['Median age'],
    ],
    bars: [sharedCharts['Age structure']],
  },
  {
    title: 'Standard of living',
    livingTier: true,
    stats: [
      shared['Human Development Index'],
      shared['Life expectancy'],
      none('Minimum wage', 'No single national minimum wage figure was found; pay floors come from agreements for each sector.'),
      none('Monthly pay', 'No recent average wage was found.'),
      none('At risk of poverty', 'San Marino is not covered by the European income survey.'),
    ],
  },
  {
    title: 'Safety & fairness',
    stats: [
      shared['Murder rate'],
      shared['Rich–poor gap'],
      shared['House price rise'],
      shared['Corruption'],
    ],
  },
  {
    title: 'Peoples',
    intro: 'Most residents are Sammarinese citizens. Nearly all the foreigners are Italians, and thousands more Italians commute in to work.',
    bars: [
      {
        title: 'Residents by citizenship',
        year: '2025',
        confidence: 'computed',
        source: SUPPLEMENT,
        note: 'Of 34,172 residents on 31 December 2025: 28,154 Sammarinese, 5,179 Italians and 839 others.',
        segments: [
          { label: 'Sammarinese', value: 82.4, color: '#2f6b5a' },
          { label: 'Italian', value: 15.2, color: '#d9b23d' },
          { label: 'Other', value: 2.4, color: '#a8a27a' },
        ],
      },
      {
        title: 'Religion',
        year: '2021',
        confidence: 'estimate',
        pie: true,
        source: { name: 'US State Department, religious freedom report 2022 (via Wikipedia)', url: 'https://en.wikipedia.org/wiki/Demographics_of_San_Marino' },
        note: 'The state does not count religion. Most Christians are Catholics. No religion covers agnostics and atheists.',
        segments: [
          { label: 'Christian', value: 91.5, color: '#a8a27a', icon: 'christian' },
          { label: 'Other religions', value: 1.0, color: '#c98b3a', icon: 'other' },
          { label: 'No religion', value: 7.5, color: '#c9b99a', icon: 'none' },
        ],
      },
    ],
    stats: [
      { label: 'Foreign residents', value: '6,018 (17.6%)', year: '2025', confidence: 'computed', note: 'Residents without Sammarinese citizenship, 31 December 2025.', source: SUPPLEMENT },
      none('Born abroad', 'Residents are published by citizenship, not by country of birth.'),
      { label: 'Largest foreign group', value: 'Italians, 5,179', year: '2025', confidence: 'official', note: '86% of all foreign residents.', source: SUPPLEMENT },
    ],
    items: [
      { name: 'Italy', detail: '5,179 residents (31 Dec 2025)' },
      { name: 'Romania', detail: '163 residents (31 Dec 2025)' },
      { name: 'Ukraine', detail: '85 residents (31 Dec 2025)' },
      { name: 'Argentina', detail: '56 residents (31 Dec 2025)' },
      { name: 'Russia', detail: '51 residents (31 Dec 2025)' },
    ],
  },
];
