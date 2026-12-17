import { useEffect, useState } from 'react';
import { loadEnergy, type EnergyData } from '../data/energy';

/** undefined while loading, null if no energy snapshot has been generated. */
export function useEnergy() {
  const [data, setData] = useState<EnergyData | null | undefined>(undefined);
  useEffect(() => {
    let alive = true;
    loadEnergy().then((d) => alive && setData(d));
    return () => {
      alive = false;
    };
  }, []);
  return data;
}
