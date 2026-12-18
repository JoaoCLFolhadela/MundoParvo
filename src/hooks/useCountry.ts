import { useEffect, useState } from 'react';
import { countries, loadCountry } from '../data';
import type { CountryProfile } from '../data/types';

/**
 * The full ledger of a charted country, or null for an uncharted land.
 * Undefined while it is still being fetched.
 */
export function useCountry(id: string | null | undefined): CountryProfile | null | undefined {
  const [state, setState] = useState<{ id: string; profile: CountryProfile | null } | null>(null);
  useEffect(() => {
    if (!id || !(id in countries)) return;
    let live = true;
    loadCountry(id).then((profile) => live && setState({ id, profile }));
    return () => {
      live = false;
    };
  }, [id]);
  if (!id || !(id in countries)) return null;
  return state?.id === id ? state.profile : undefined;
}
