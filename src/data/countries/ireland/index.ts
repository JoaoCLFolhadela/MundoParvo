import type { CountryProfile } from '../../types';
import flag from './flag.svg';
import { economy } from './economy';
import { politics } from './politics';
import { population } from './population';
import { culture } from './culture';
import { facts } from './facts';
import { geography } from './geography';

export const ireland: CountryProfile = {
  id: '372',
  iso3: 'IRL',
  name: 'Ireland',
  nativeName: 'Éire',
  capital: 'Dublin',
  flag,
  updated: '2026-12-18',

  economy,
  politics,
  population,
  culture,
  geography,
  facts,
};
