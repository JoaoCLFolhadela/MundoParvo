import type { CountryProfile } from '../../types';
import flag from './flag.svg';
import { economy } from './economy';
import { politics } from './politics';
import { population } from './population';
import { culture } from './culture';
import { facts } from './facts';
import { geography } from './geography';

export const unitedKingdom: CountryProfile = {
  id: '826',
  iso3: 'GBR',
  name: 'United Kingdom',
  nativeName: 'United Kingdom of Great Britain and Northern Ireland',
  capital: 'London',
  flag,
  updated: '2026-12-18',

  economy,
  politics,
  population,
  culture,
  geography,
  facts,
};
