import data from './generated/econcentre.json';
import notes from './econCentreNotes.json';

/** The world's economic centre of gravity on one date (computed by scripts/fetch-econ-centre.mjs). */
export interface CentrePoint {
  year: number;
  /** Longitude and latitude of the spot straight above the true centre */
  at: [number, number];
  /** The ten largest economies, by today's borders, with their per cent of world output */
  top: [string, number][];
  /**
   * Early dates: broad regional estimates, smaller countries getting a slice of their region's output by
   * population. Kept for the record only; estimates are never labelled in the UI.
   */
  rough?: boolean;
  why: string;
  source: { name: string; url: string };
}

export const CENTRE: CentrePoint[] = data.points.map((p) => ({
  ...p,
  at: p.at as [number, number],
  top: p.top as [string, number][],
  ...(notes as Record<string, Pick<CentrePoint, 'why' | 'source'>>)[p.year],
}));

export const yearLabel = (year: number) => (year === 1 ? 'AD 1' : String(year));
