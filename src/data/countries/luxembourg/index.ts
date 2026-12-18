import type { CountryProfile } from '../../types';
import flag from './flag.svg';
import { economy } from './economy';
import { politics } from './politics';
import { population } from './population';
import { culture } from './culture';
import { facts } from './facts';
import { geography } from './geography';

export const luxembourg: CountryProfile = {
  id: '442',
  iso3: 'LUX',
  name: 'Luxembourg',
  nativeName: 'Groussherzogtum Lëtzebuerg',
  capital: 'Luxembourg City',
  flag,
  updated: '2026-12-18',

  economy,
  politics,
  population,
  culture,
  geography,
  facts,
};
