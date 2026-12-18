import type { CountryProfile } from './types';
import { portugal } from './countries/portugal/index';
import { germany } from './countries/germany/index';

import { austria } from './countries/austria/index';
import { ireland } from './countries/ireland/index';

import { belgium } from './countries/belgium/index';

/** All charted countries, keyed by ISO 3166-1 numeric id (matches world-atlas ids). */
export const countries: Record<string, CountryProfile> = {
  [portugal.id]: portugal,
  [germany.id]: germany,
  [austria.id]: austria,
  [ireland.id]: ireland,
  [belgium.id]: belgium,
};
