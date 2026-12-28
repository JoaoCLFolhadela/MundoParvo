import type { CountryLedger } from '../../types';
import { economy } from './economy';
import { politics } from './politics';
import { population } from './population';
import { culture } from './culture';
import { geography } from './geography';

export const cameroon: CountryLedger = {
  economy,
  politics,
  population,
  culture,
  geography,
};
