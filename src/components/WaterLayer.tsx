import { memo, useEffect, useState } from 'react';

/** Lakes and rivers in the map's own frame (scripts/fetch-land.mjs); a river's number is its size, 1 the greatest */
interface Water {
  lakes: string[];
  rivers: [size: number, d: string][];
}

let water: Promise<Water> | null = null;
const loadWater = () =>
  (water ??= fetch(`${import.meta.env.BASE_URL}relief/water.json`)
    .then((r) => (r.ok ? (r.json() as Promise<Water>) : Promise.reject(new Error(r.statusText))))
    .catch(() => {
      // Try again the next time the layer comes up
      water = null;
      return { lakes: [], rivers: [] };
    }));

/**
 * The water on the terrain layer, drawn as lines so that it stays sharp however close one looks.
 * The small rivers only come out up close.
 */
export const WaterLayer = memo(function WaterLayer({ near }: { near: boolean }) {
  const [data, setData] = useState<Water | null>(null);
  useEffect(() => {
    let live = true;
    loadWater().then((w) => live && setData(w));
    return () => { live = false; };
  }, []);
  if (!data) return null;
  return (
    <g pointerEvents="none" className="water-layer">
      {data.lakes.map((d, i) => <path key={i} d={d} className="lake" />)}
      {data.rivers.map(([size, d], i) => (size < 3 || near) && <path key={i} d={d} className={`river r${size}`} />)}
    </g>
  );
});
