import type { CountryProfile } from '../../types';
import flag from './flag.svg';
import { economy } from './economy';
import { politics } from './politics';
import { population } from './population';
import { culture } from './culture';
import { facts } from './facts';
import { geography } from './geography';

export const switzerland: CountryProfile = {
  id: '756',
  iso3: 'CHE',
  name: 'Switzerland',
  nativeName: 'Schweizerische Eidgenossenschaft',
  capital: 'Bern',
  flag,
  updated: '2026-12-18',

  economy,
  politics,
  population,
  culture,
  geography,
  facts,
};
