/*
 * The shape of a world's ledger (a planet, or the Moon): the space counterpart of a country's.
 * One file per world in `worlds/`, loaded only when its ledger is opened. Every ledger has the same five tabs.
 * Words are short and plain. No "≈", and nothing is labelled an estimate on screen: note that in a code comment.
 */

export interface Photo {
  /** Imported file in `photos/<world>/`. Without it nothing shows; `alt` says what belongs there */
  src?: string;
  /** What it shows, in a few words */
  alt: string;
  /** Only when the licence requires one to be shown */
  credit?: string;
}

/** A small thing with a name, a picture if there is one, one line beside it and a sentence or two */
export interface Item {
  name: string;
  /** A short figure or date, shown beside the name */
  value?: string;
  text: string;
  photo?: Photo;
}

export type Block =
  /** Label and value rows. `note` is a sentence that opens on a press */
  | { type: 'rows'; title: string; rows: { label: string; value: string; note?: string }[] }
  /** Cards, two to a row when they have photos */
  | { type: 'items'; title: string; items: Item[] }
  /** The inside, from the surface down. `km` is how thick each part is */
  | { type: 'inside'; title: string; layers: { name: string; km: number; colour: string; text: string }[] }
  /** Shown in the trends window, not in its tab. A line through a day or a year. `x` runs from 0 to 1 and `ticks` name places along it */
  | { type: 'curve'; title: string; unit: string; note?: string; ticks: { x: number; label: string }[]; lines: { name: string; points: [x: number, y: number][] }[] }
  /** What happened, oldest first. 'worked', 'partly', 'failed', or 'coming' (still on its way) */
  | { type: 'timeline'; title: string; events: { year: number; name: string; who: string; outcome: 'worked' | 'partly' | 'failed' | 'coming'; text: string; photo?: Photo }[] };

export type TabId = 'geography' | 'life' | 'satellites' | 'exploration' | 'stories';

export interface WorldLedger {
  /** Same id as in the space view, e.g. 'mars' */
  id: string;
  name: string;
  /** A few words under the name */
  line: string;
  /** Month the figures were last looked over, e.g. 'December 2026' */
  updated: string;
  hero: Photo;
  /** One a day, in turn */
  facts: string[];
  /** The overview's tiles, for what is no planet. A planet's come from `planets.ts` */
  tiles?: [label: string, value: string][];
  /** Earth = 1, for the weight over there of what is no planet. A planet's comes from `planets.ts` */
  gravity?: number
  /** Rows under the tiles of the overview */
  about: [label: string, value: string][];
  /** How long a person would last outside without a suit, and why: one or two sentences (Life tab) */
  unprotected?: string;
  /** Life shows `lifeIntro`, this world's score from `habitability.ts`, then its blocks */
  tabs: Record<TabId, Block[]> & { life: Block[] };
  lifeIntro: string;
  sources: { label: string; url: string; for: string }[];
}
