import type { CountryProfile } from '../../types';
import flag from './flag.svg';
import { economy } from './economy';
import { politics } from './politics';
import { population } from './population';
import { culture } from './culture';
import { facts } from './facts';
import { geography } from './geography';

export const belgium: CountryProfile = {
  id: '056',
  iso3: 'BEL',
  name: 'Belgium',
  nativeName: 'België / Belgique / Belgien',
  capital: 'Brussels',
  flag,
  updated: '2026-12-18',

  economy,
  politics,
  population,
  culture,
  geography,
  facts,
};
