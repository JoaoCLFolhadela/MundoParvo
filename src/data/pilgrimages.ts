/**
 * God mode pilgrim roads (Faith tab): the great walks of faith, drawn as lines over any map mode.
 * Each road is a list of stops along the way, not a surveyed track: enough to show where it runs.
 * Where a road ends at a holy site pin, it ends on the pin's own spot. Facts from each road's Wikipedia
 * article (checked Dec 2026).
 */

import type { Landmark } from './landmarks';

export interface Pilgrimage {
  name: string;
  /** The faith whose ink the line is drawn in (same symbols and inks as the holy site pins) */
  faith: NonNullable<Landmark['faith']>;
  /** Who walks it, when the faith's symbol alone does not say */
  creed?: string;
  /** Stops along the way, [longitude, latitude], in walking order */
  path: [number, number][];
  /** A circuit (Shikoku) or a ring of places visited in turn (Kumbh Mela) closes back on its start */
  loop?: boolean;
  /** Not one road but places visited in turn: drawn dotted, not dashed */
  circuit?: boolean;
  /** Where it runs, as people say it */
  where: string;
  /** Length as people give it ("780 km"), or the number of stops for a circuit */
  length: string;
  /** Since when it has been walked, where that is known */
  dates?: string;
  /** 1 = famous, shown from the world view; 2 = shown once zoomed in */
  tier: 1 | 2;
  note: string;
  /** English Wikipedia article title */
  wiki: string;
}

const SANTIAGO: [number, number] = [-8.5446, 42.8806];
const MECCA: [number, number] = [39.826, 21.4225];
const MEDINA: [number, number] = [39.6111, 24.4672];

export const PILGRIMAGES: Pilgrimage[] = [
  // ── Christian ──
  {
    name: 'Camino Francés', faith: 'catholic', tier: 1, wiki: 'French Way',
    where: 'France and northern Spain', length: '780 km', dates: 'Walked since the Middle Ages',
    path: [[-1.237, 43.163], [-1.319, 43.009], [-1.645, 42.812], [-1.815, 42.672], [-2.030, 42.670], [-2.445, 42.465], [-2.953, 42.441], [-3.704, 42.344], [-4.406, 42.267], [-5.030, 42.370], [-5.567, 42.599], [-6.056, 42.457], [-6.598, 42.546], [-7.043, 42.708], [-7.414, 42.781], [-8.015, 42.914], SANTIAGO],
    note: 'The main Way of St James, over the Pyrenees and across northern Spain to the apostle’s tomb at Santiago. Those who finish get a certificate, the Compostela, from the Pilgrim’s Office.',
  },
  {
    name: 'Camino Português', faith: 'catholic', tier: 1, wiki: 'Portuguese Way',
    where: 'Portugal and Galicia, Spain', length: '610 km from Lisbon', dates: 'Walked since the Middle Ages',
    path: [[-9.139, 38.722], [-8.990, 38.955], [-8.683, 39.236], [-8.410, 39.603], [-8.429, 40.211], [-8.611, 41.149], [-8.616, 41.531], [-8.584, 41.767], [-8.644, 42.033], [-8.646, 42.431], [-8.660, 42.739], SANTIAGO],
    note: 'The second most walked Way of St James, north through Coimbra and Porto, then over the Minho into Galicia. Many start in Porto, 260 km from Santiago.',
  },
  {
    name: 'Via Francigena', faith: 'catholic', tier: 2, wiki: 'Via Francigena',
    where: 'England, France, Switzerland and Italy', length: '2,000 km', dates: 'First recorded in 876',
    path: [[1.0830, 51.2798], [1.858, 50.951], [2.777, 50.291], [4.031, 49.258], [5.140, 47.860], [6.024, 47.238], [6.633, 46.520], [7.170, 45.869], [7.315, 45.737], [8.423, 45.320], [9.158, 45.185], [10.503, 43.843], [11.331, 43.318], [12.104, 42.420], [12.4534, 41.9022]],
    note: 'Canterbury to Rome over the Great St Bernard Pass. Archbishop Sigeric wrote down his stops, about 80 of them, on his way home in 990, and the modern route still follows his list.',
  },
  {
    name: 'Fátima walk', faith: 'catholic', tier: 2, wiki: 'Sanctuary of Fátima',
    where: 'Portugal', length: '130 km from Lisbon', dates: 'Apparitions of 1917',
    path: [[-9.139, 38.722], [-8.990, 38.955], [-8.683, 39.236], [-8.620, 39.420], [-8.6716, 39.6317]],
    note: 'Each year pilgrims walk to Fátima for the 13 May and 13 October anniversaries of the apparitions of 1917, many of them from Lisbon along the Tagus valley.',
  },
  {
    name: 'St Olav’s Way', faith: 'christian', creed: 'Christian', tier: 2, wiki: "Pilgrim's Route",
    where: 'Norway', length: '640 km',
    path: [[10.75, 59.91], [11.07, 60.79], [10.47, 61.11], [9.80, 61.60], [9.12, 62.07], [9.69, 62.59], [10.397, 63.427]],
    note: 'Oslo to the tomb of King Olav, the Viking king made a saint, in Nidaros Cathedral at Trondheim. Pilgrims’ shelters from before the Reformation still stand along it, and it is waymarked again for walkers today.',
  },

  // ── Muslim ──
  {
    name: 'Hajj road from Damascus', faith: 'muslim', tier: 1, wiki: 'History of the Hajj',
    where: 'Syria, Jordan and Saudi Arabia', length: '1,300 km to Medina', dates: 'Travelled for centuries',
    path: [[36.3069, 33.5115], [36.10, 32.62], [35.73, 30.19], [36.57, 28.38], [37.95, 26.79], MEDINA, MECCA],
    note: 'One of the great caravan roads of the Hajj, south from Damascus through the desert to Medina and on to Mecca. The Hejaz Railway, built along it, reached Medina in 1908.',
  },
  {
    name: 'Darb Zubaydah', faith: 'muslim', tier: 2, wiki: 'Zubaydah Trail',
    where: 'Iraq and Saudi Arabia', length: '1,140 km', dates: 'Built in the 8th century',
    path: [[44.40, 32.03], [43.30, 29.30], [42.03, 27.10], [41.07, 24.64], [40.22, 21.93], MECCA],
    note: 'The road from Kufa to Mecca, named for Zubaydah, wife of Caliph Harun al-Rashid, who paid for its wells, cisterns and rest stops across the desert.',
  },
  {
    name: 'Arbaeen walk', faith: 'muslim', creed: 'Shia Muslim', tier: 2, wiki: "Arba'in pilgrimage",
    where: 'Najaf to Karbala, Iraq', length: '80 km', dates: 'In the millions since 2003',
    path: [[44.3143, 32.0003], [44.20, 32.30], [44.0321, 32.6163]],
    note: 'Forty days after Ashura, Shia Muslims walk to the shrine of Imam Husayn at Karbala. About 20 million have come in some years, one of the largest yearly gatherings on Earth.',
  },

  // ── Hindu ──
  {
    name: 'Kumbh Mela', faith: 'hindu', tier: 1, wiki: 'Kumbh Mela', circuit: true, loop: true,
    where: 'Four river cities of India', length: '4 cities in turn',
    path: [[78.164, 29.946], [81.8853, 25.4223], [73.790, 20.000], [75.780, 23.180]],
    note: 'Not a road but a festival that moves between Haridwar, Prayagraj, Nashik and Ujjain, each holding it about every 12 years. Pilgrims bathe in the holy river to wash away their sins. The 2025 Maha Kumbh at Prayagraj counted about 660 million visits.',
  },
  {
    name: 'Char Dham', faith: 'hindu', tier: 2, wiki: 'Chota Char Dham',
    where: 'Uttarakhand, India', length: '4 shrines',
    path: [[78.27, 30.09], [78.46, 31.01], [78.94, 30.99], [79.067, 30.735], [79.49, 30.744]],
    note: 'Four Himalayan shrines at the sources of the Ganges and Yamuna, visited west to east. Open only from mid April to Diwali, before snow closes the mountain roads.',
  },

  // ── Buddhist ──
  {
    name: 'Shikoku 88 temples', faith: 'buddhist', tier: 1, wiki: 'Shikoku Pilgrimage', loop: true,
    where: 'Shikoku, Japan', length: '1,200 km', dates: 'In Kūkai’s footsteps, 9th century',
    path: [[134.50, 34.16], [134.55, 34.07], [134.53, 33.73], [134.35, 33.52], [134.18, 33.25], [133.58, 33.55], [133.28, 33.40], [133.01, 32.72], [132.72, 32.94], [132.56, 33.22], [132.54, 33.51], [132.80, 33.85], [133.00, 34.07], [133.20, 33.92], [133.66, 34.13], [133.79, 34.23], [134.05, 34.34], [134.18, 34.21]],
    note: 'A loop of 88 temples round the island, in the footsteps of the monk Kūkai. Pilgrims wear white and carry a wooden staff. On foot it takes 30 to 60 days.',
  },
  {
    name: 'Footsteps of the Buddha', faith: 'buddhist', tier: 2, wiki: 'Buddhist pilgrimage sites',
    where: 'Nepal and India', length: '4 places',
    path: [[83.2758, 27.4697], [84.9912, 24.6959], [83.022, 25.381], [83.89, 26.74]],
    note: 'The four places the Buddha himself told followers to visit: Lumbini where he was born, Bodh Gaya where he woke to the truth, Sarnath where he first taught, and Kushinagar where he died.',
  },

  // ── Shinto and Buddhist ──
  {
    name: 'Kumano Kodō', faith: 'other', creed: 'Shinto and Buddhist', tier: 2, wiki: 'Kumano Kodō',
    where: 'Kii Peninsula, Japan', length: '70 to 160 km', dates: 'Walked since the 10th century',
    path: [[135.38, 33.73], [135.52, 33.79], [135.773, 33.84], [135.98, 33.73], [135.89, 33.67]],
    note: 'Forest trails through the mountains to the three Grand Shrines of Kumano, walked by retired emperors in the Middle Ages.',
  },
];

const CREED: Record<Pilgrimage['faith'], string> = {
  catholic: 'Catholic', protestant: 'Protestant', christian: 'Christian', muslim: 'Muslim', hindu: 'Hindu', buddhist: 'Buddhist', jewish: 'Jewish', other: 'Sacred',
};

/** "Catholic pilgrim road", "Hindu festival circuit": the first words of a road's card */
export const pilgrimageLabel = (p: Pilgrimage) => `${p.creed ?? CREED[p.faith]} ${p.circuit ? 'pilgrim circuit' : 'pilgrim road'}`;
