import type { CountryProfile } from '../../types';
import flag from './flag.svg';
import { economy } from './economy';
import { politics } from './politics';
import { population } from './population';
import { culture } from './culture';
import { facts } from './facts';
import { geography } from './geography';

export const austria: CountryProfile = {
  id: '040',
  iso3: 'AUT',
  name: 'Austria',
  nativeName: 'Republik Österreich',
  capital: 'Vienna',
  flag,
  updated: '2026-12-18',

  economy,
  politics,
  population,
  culture,
  geography,
  facts,
};
