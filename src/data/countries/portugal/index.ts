import type { CountryProfile } from '../../types';
import flag from './flag.svg';
import { economy } from './economy';
import { politics } from './politics';
import { population } from './population';
import { culture } from './culture';
import { facts } from './facts';
import { geography } from './geography';

export const portugal: CountryProfile = {
  id: '620',
  iso3: 'PRT',
  name: 'Portugal',
  nativeName: 'República Portuguesa',
  capital: 'Lisbon',
  flag,
  updated: '2026-12-17',

  economy,
  politics,
  population,
  culture,
  geography,
  facts,
};
