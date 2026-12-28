import type { CountryLedger } from '../../types';
import { economy } from './economy';
import { politics } from './politics';
import { population } from './population';
import { culture } from './culture';
import { geography } from './geography';

export const sriLanka: CountryLedger = {
  economy,
  politics,
  population,
  culture,
  geography,
};
