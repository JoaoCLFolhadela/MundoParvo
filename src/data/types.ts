import type { IndicatorKey } from './indicators';

/** How trustworthy a figure is. Shown in the UI so estimates are never mistaken for official data. */
export type Confidence =
  | 'official' // taken from an official/primary source (stats office, government, parliament)
  | 'computed' // derived by us from official figures (formula in `note`)
  | 'estimate'; // approximate / secondary source, needs verification

export interface Source {
  name: string;
  url: string;
}

export interface Stat {
  label: string;
  /** Links the stat to a world time series, for its world rank and trend chart */
  indicator?: IndicatorKey;
  /** Lead with this stat in the tab's 3–4 headline numbers (otherwise picked automatically) */
  headline?: boolean;
  value: string;
  year?: string;
  note?: string;
  confidence: Confidence | 'unavailable';
  source?: Source;
}

/** A proportional bar, e.g. "share of GVA" or "age structure". Values are percentages. */
export interface ShareBar {
  title: string;
  /** Said after the title when the split counts something other than what the title suggests */
  measure?: 'by jobs' | 'by sales';
  year?: string;
  confidence: Confidence;
  source?: Source;
  /** `icon` names a small symbol drawn beside the label (see ReligionIcons) */
  segments: { label: string; value: number; color: string; icon?: ReligionIconId }[];
  /** How the split was worked out, shown when the bar is opened */
  note?: string;
  /** Draw as a pie: the legend shows on hover (tap on phone) */
  pie?: boolean;
}

/** Faith symbols shown in the Religion legend */
export type ReligionIconId = 'catholic' | 'protestant' | 'christian' | 'muslim' | 'hindu' | 'buddhist' | 'jewish' | 'other' | 'none';

export interface StatSection {
  title: string;
  /** Lead the section with the overall Standard of living tier medallion (from HDI) */
  livingTier?: boolean;
  intro?: string;
  stats?: Stat[];
  bars?: ShareBar[];
  /** Simple named list, e.g. largest companies */
  items?: { name: string; detail: string }[];
  /** Company cards: logo, name and revenue; sector, profit and caveats fold away */
  companies?: Company[];
  /** Heading over the bars and stats when the section also has companies */
  shareTitle?: string;
}

export interface Company {
  name: string;
  /** Bundled company logo (Wikimedia Commons); falls back to the initials crest */
  logo?: string;
  /** Letters on the crest */
  initials: string;
  /** Crest colour */
  color: string;
  sector: string;
  /** Key figure, e.g. '€36 bn' */
  figure: string;
  /** What the figure is, e.g. 'sales 2025' */
  figureLabel: string;
  /** One short line, shown under the name */
  detail?: string;
  /** Caveats and comparisons, shown when the card is opened */
  note?: string;
  confidence: Confidence;
  source?: Source;
  sourceName?: string;
}

export interface Party {
  short: string;
  name: string;
  seats: number;
  color: string;
  ideology: string;
  /** Left–right position used for seating in the hemicycle: -3 (far left) to +3 (far right) */
  spectrum: number;
  inGovernment?: boolean;
}

export type LawStatus = 'legal' | 'restricted' | 'banned' | 'unverified';

export interface Law {
  source?: Source;
  topic: string;
  status: LawStatus;
  summary: string;
  since?: string;
  confidence: Confidence;
}

/** A head of state or government. Portrait and bio show on hover. */
export interface Leader {
  title: string;
  name: string;
  since: string;
  /** Bundled image URL (import the file so Vite ships it) */
  portrait?: string;
  /** Who made the photo and its licence, shown under it */
  portraitCredit?: string;
  /** Two or three sentences, from the person's Wikipedia article */
  bio?: string;
  wiki?: string;
}

export interface Politics {
  system: string;
  /** What the system means, shown on hover or tap */
  systemDefinition?: string;
  headOfState: Leader;
  headOfGovernment: Leader & { party: string };
  /** Who the Political compass shows where no party governs, such as a royal family. */
  compassRuler?: Pick<Party, 'short' | 'name' | 'ideology' | 'color'>;
  parliament: {
    name: string;
    seats: number;
    lastElection: string;
    nextElection: string;
    source: Source;
    composition?: 'appointed' | 'single-party' | 'nonpartisan' | 'complete';
    parties: Party[];
  };
  /** Who actually wields power in this country's version of its system */
  power?: {
    holders: { name: string; role: string; detail: string }[];
    source?: Source;
  };
  ideas: { title: string; text: string }[];
  laws: Law[];
  lawSources: Source[];
}

export type TemperamentId =
  | 'powerDistance' | 'individualism' | 'achievement' | 'uncertainty' | 'longTerm' | 'indulgence' | 'trust';

export interface Dress {
  name: string;
  /** Where it is worn, e.g. "Minho" */
  region: string;
  /** Bundled image URL */
  image: string;
  imageCredit: string;
  /** Commons file page, for the licence */
  imagePage: string;
  /** Shown when the card is opened */
  detail: string;
  wiki?: string;
  /** 'top' where the usual crop would cut off a hat */
  frame?: 'top';
}

/** Yearly visitors to a heritage site */
export interface Visitors {
  count: number;
  /** For rounded published figures: "about 6 million", "over 1 million" */
  qualifier?: 'about' | 'over';
  year: string;
  confidence: Confidence;
  source: Source;
  /** What the figure covers when it isn't the whole site, e.g. "Clérigos Tower" */
  covers?: string;
  note?: string;
}

export interface HeritageSite {
  name: string;
  place: string;
  /** Year inscribed on the UNESCO list */
  inscribed: string;
  /** Bundled image URL. Left out, with its credit, where no good free photo exists. */
  image?: string;
  imageCredit?: string;
  /** Commons file page, for the licence */
  imagePage?: string;
  /** 'top' where the wide crop would cut off a tower or summit */
  frame?: 'top';
  /** Shown when the card is opened */
  detail: string;
  wiki?: string;
  /** Left out when no yearly count is published */
  visitors?: Visitors;
}

export interface Drink {
  name: string;
  /** Plain kind: Wine, Beer, Spirit, Liqueur, Soft drink, Hot drink… */
  kind: string;
  detail: string;
  /** Bundled photo URL (Wikimedia Commons, freely licensed) */
  image?: string;
  /** Author and licence, e.g. "Mon Œil, CC BY 2.0" */
  imageCredit?: string;
  /** A drawing on parchment rather than a photo: its tile is filled with the parchment */
  frame?: 'drawn';
}

/** The one drink a country is shown with, after its dessert */
export const signatureDrink = (culture: Culture): Drink | undefined => culture.gastronomy.drinks?.[0];

export interface Culture {
  customs: StatSection;
  /** UNESCO World Heritage: well-known sites, with pictures */
  heritage?: { total: number; note?: string; source: Source; sites: HeritageSite[] };
  /** Traditional dress, by region: exactly three picture cards, like heritage */
  dress: Dress[];
  gastronomy: {
    /** One or two plain sentences on what the cuisine is built on */
    about?: string;
    /** World cuisine ranking (TasteAtlas): place, field size, score out of 5 and edition, e.g. "2026/27" */
    ranking?: { hidden: true; reason: string } | { rank: number; of: number; score: number; edition: string; source: Source; /** Set while the rank or score is a guess or unchecked: it stays in the data but is not shown */ hidden?: boolean };
    /** Exactly three, in menu order: a starter, a main dish and a dessert */
    dishes: {
      course: 'starter' | 'main' | 'dessert';
      name: string;
      detail: string;
      /** Bundled photo URL (Wikimedia Commons, freely licensed) */
      image?: string;
      /** Author and licence, e.g. "Mon Œil, CC BY 2.0" */
      imageCredit?: string;
      /** Set when a centred 4:3 crop cuts the dish: keep the top, or show the photo whole */
      frame?: 'top' | 'whole' | 'drawn';
    }[];
    /** The signature drink comes first and is the only one shown (`signatureDrink`); any after it are kept unshown */
    drinks?: Drink[];
  };
  music: { name: string; detail: string }[];
  /** Short timeline of key events, oldest first: at most eight */
  history: { year: string; event: string }[];
  behaviour: {
    /** Cultural dimension scores, 0–100 */
    /** Scores 0–100. `id` picks the icons shown at each end of the axis. */
    dimensions: {
      id: TemperamentId;
      name: string;
      score: number | null;
      low: string;
      high: string;
      /** Set when a dimension comes from a different source than `behaviour.source` */
      source?: Source;
      year?: string;
      note?: string;
      /** What this score looks like in this country, one or two sentences */
      example?: string;
    }[];
    source: Source;
    traits: { title: string; text: string }[];
  };
}

export interface Geography {
  /** e.g. Territory, Climate, Terrain, Land & resources */
  sections: StatSection[];
  /** Notable landscapes / natural regions, shown as a roster */
  landscapes?: { name: string; detail: string }[];
  /** Monthly climate normals for one reference city (12 values each, Jan–Dec) */
  climateNormals?: {
    city: string;
    period: string;
    source: Source;
    highC: number[];
    lowC: number[];
    rainMm: number[];
  };
}

/** The small part of a country that loads with the map (countries/<name>/meta.ts). */
export interface CountryMeta {
  /** ISO 3166-1 numeric code, as used by the world-atlas map ids */
  id: string;
  iso3: string;
  name: string;
  nativeName: string;
  capital: string;
  /** Bundled flag image: the public domain SVG from Wikimedia Commons, in the flag's true shape and with its own width and height; emoji flags show as letters on Windows */
  flag: string;
  /** Date the profile was last reviewed (YYYY-MM-DD) */
  updated: string;
  /** Pool for the "Fact of the Day"; one is picked per calendar day */
  facts: string[];
}

/** The ledger sections (countries/<name>/index.ts), loaded only when the country is opened. */
export interface CountryLedger {
  economy: StatSection[];
  politics: Politics;
  population: StatSection[];
  culture: Culture;
  geography: Geography;
  /** What no other state does, on the overview. Written for the microstates. */
  unusual?: { title: string; text: string }[];
}

/** A whole country: its meta.ts and index.ts together. */
export interface CountryProfile extends CountryMeta, CountryLedger {}
