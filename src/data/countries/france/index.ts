import type { CountryProfile } from '../../types';
import flag from './flag.svg';
import { economy } from './economy';
import { politics } from './politics';
import { population } from './population';
import { culture } from './culture';
import { facts } from './facts';
import { geography } from './geography';

export const france: CountryProfile = {
  id: '250',
  iso3: 'FRA',
  name: 'France',
  nativeName: 'République française',
  capital: 'Paris',
  flag,
  updated: '2026-12-18',

  economy,
  politics,
  population,
  culture,
  geography,
  facts,
};
