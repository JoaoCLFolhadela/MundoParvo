import { useEffect, useState } from 'react';
import { loadIndicators, type IndicatorData } from '../data/indicators';

/** undefined while loading, null if no snapshot has been generated. */
export function useIndicators() {
  const [data, setData] = useState<IndicatorData | null | undefined>(undefined);
  useEffect(() => {
    let alive = true;
    loadIndicators().then((d) => alive && setData(d));
    return () => {
      alive = false;
    };
  }, []);
  return data;
}
