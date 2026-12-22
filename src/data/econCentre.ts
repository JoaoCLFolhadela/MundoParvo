import data from './generated/econcentre.json';
import notes from './econCentreNotes.json';

/** The world's economic centre of gravity on one date (computed by scripts/fetch-econ-centre.mjs). */
export interface CentrePoint {
  year: number;
  /** Longitude and latitude of the spot straight above the true centre */
  at: [number, number];
  /** How far under the ground the true centre lies */
  depthKm: number;
  /** Nearest large city of today, and how far it is */
  city: string;
  cityKm: number;
  /** Country of today under the spot; null at sea */
  on: string | null;
  /** Per cent of world output */
  share: Record<string, number>;
  /** Early dates, built from broad regional estimates */
  rough?: boolean;
  why: string;
  source: { name: string; url: string };
}

export const CENTRE: CentrePoint[] = data.points.map((p) => ({
  ...p,
  at: p.at as [number, number],
  ...(notes as Record<string, Pick<CentrePoint, 'why' | 'source'>>)[p.year],
}));

export const yearLabel = (year: number) => (year === 1 ? 'AD 1' : String(year));
