/**
 * God mode wars of today (Military tab): where armed conflicts are being fought, drawn as hatched areas
 * over any map mode. Each area is a rough outline of where the fighting is, not a front line.
 * Facts from English Wikipedia's "List of ongoing armed conflicts" and each war's article (read Dec 2026).
 * Tolls are as the articles give them; most wars have no full count, and every figure is a floor.
 */

export interface Conflict {
  name: string;
  /** When this war began, "YYYY-MM"; the card counts how long it has run */
  since: string;
  /** Older roots, when the war is a new phase of an older one ("War since 2014") */
  roots?: string;
  /** Ceasefire or other change, when it is no longer open war */
  status?: string;
  /** 1 = a major war (10,000+ deaths a year), 2 = a smaller one */
  tier: 1 | 2;
  /** The two camps, main members only */
  sides: [string[], string[]];
  /** Toll lines, label then value: Killed, Wounded, Displaced, Killed in 2026... */
  toll: [string, string][];
  where: string;
  note: string;
  /** Rough outlines of the fighting, each [longitude, latitude][] */
  areas: [number, number][][];
  /** Where the marker sits (the middle of the first area if left out) */
  at?: [number, number];
  /** English Wikipedia article title */
  wiki: string;
}

export const CONFLICTS: Conflict[] = [
  {
    name: 'Russo-Ukrainian War', since: '2022-02', roots: 'War since 2014', tier: 1, wiki: 'Russo-Ukrainian war (2022–present)',
    sides: [['Russia', 'North Korea'], ['Ukraine']],
    toll: [
      ['Killed or wounded', '1.27–2 million (to June 2026)'],
      ['Killed in 2026', '56,251'],
      ['Displaced', '8 million, and 6–7 million abroad'],
    ],
    where: 'Eastern and southern Ukraine, Crimea, Russian border regions',
    note: 'Russia’s full-scale invasion, the largest and deadliest war in Europe since 1945. Russia holds about a fifth of Ukraine.',
    at: [37.4, 47.9],
    areas: [[
      [37.6, 50.4], [38.4, 50.1], [39.8, 49.6], [40.2, 48.9], [39.7, 47.8], [38.3, 47.1], [37.5, 47.0], [35.5, 46.4], [36.6, 45.4],
      [35.4, 45.0], [33.4, 44.5], [32.5, 45.4], [33.6, 46.1], [32.0, 46.5], [32.6, 46.65], [33.4, 46.8], [34.4, 47.4], [35.3, 47.5],
      [36.3, 47.7], [37.0, 48.2], [37.6, 48.6], [37.8, 49.1], [37.6, 49.6],
    ]],
  },
  {
    name: 'Gaza war', since: '2023-10', status: 'Ceasefire, with Israeli strikes going on', tier: 1, wiki: 'Gaza war',
    sides: [['Israel'], ['Hamas', 'Islamic Jihad']],
    toll: [
      ['Killed in Gaza', '82,146+ (November 2026)'],
      ['Killed in Israel', '1,195 on 7 October 2023'],
      ['Wounded', '176,234+ in Gaza'],
    ],
    where: 'Gaza Strip and southern Israel',
    note: 'Israel’s war in Gaza after the Hamas attack of 7 October 2023. Most of Gaza’s buildings are damaged or destroyed.',
    areas: [[[34.22, 31.32], [34.37, 31.22], [34.56, 31.59], [34.49, 31.6], [34.36, 31.47]]],
  },
  {
    name: 'Iran war', since: '2026-02', tier: 1, wiki: '2026 Iran war',
    sides: [['United States', 'Israel'], ['Iran', 'Houthis', 'Iraqi militias']],
    toll: [
      ['Killed', 'Thousands; no full count yet'],
      ['Wounded', 'Tens of thousands'],
    ],
    where: 'Iran, the Gulf states, Iraq, Israel, the Strait of Hormuz',
    note: 'American and Israeli strikes on Iran killed its Supreme Leader, Ali Khamenei. A US naval blockade has cut Iran’s oil exports to nothing, and fuel prices have soared worldwide.',
    areas: [[
      [44.0, 39.4], [48.0, 38.4], [49.0, 37.6], [53.9, 37.3], [56.0, 38.0], [60.5, 36.6], [61.2, 35.6], [60.7, 33.5], [60.9, 31.5],
      [61.8, 30.8], [61.6, 29.0], [62.6, 28.0], [63.3, 26.6], [61.6, 25.2], [57.3, 25.8], [56.2, 27.1], [54.0, 26.6], [51.4, 27.9],
      [50.1, 30.2], [48.5, 29.9], [47.7, 31.4], [46.1, 33.0], [45.4, 34.0], [45.8, 35.8], [44.8, 37.1], [44.2, 38.4],
    ]],
  },
  {
    name: 'Lebanon war', since: '2026-03', roots: 'Fighting since October 2023', status: 'Ceasefire since 16 April 2026, Israeli strikes go on', tier: 1, wiki: '2026 Lebanon war',
    sides: [['Israel'], ['Hezbollah']],
    toll: [
      ['Killed', '4,390 in Lebanon, 42 Israelis'],
      ['Wounded', '12,429 in Lebanon'],
      ['Displaced', '1.2 million+ in Lebanon'],
    ],
    where: 'Southern Lebanon, the Bekaa valley, northern Israel',
    note: 'Israel and Hezbollah went back to open war in March 2026, and Israeli troops hold parts of southern Lebanon.',
    areas: [[[35.1, 33.08], [35.6, 33.27], [35.82, 33.25], [36.05, 33.6], [36.4, 34.05], [36.1, 34.2], [35.85, 33.9], [35.55, 33.6], [35.3, 33.45]]],
  },
  {
    name: 'Yemeni civil war', since: '2014-09', tier: 1, wiki: 'Yemeni civil war (2014–present)',
    sides: [['Houthis'], ['Yemeni government', 'Saudi-led coalition']],
    toll: [
      ['Killed', '150,000+; 227,000 with famine and disease'],
      ['Killed in 2026', '13,876'],
    ],
    where: 'All of Yemen, and ships in the Red Sea',
    note: 'The Houthis took the capital in 2014 and Saudi Arabia led a coalition against them. Their missiles and drones also hit ships in the Red Sea and Israel.',
    areas: [[[42.7, 15.6], [43.2, 13.3], [45.0, 12.8], [48.5, 14.0], [52.2, 15.6], [52.0, 19.0], [49.0, 18.6], [47.4, 16.9], [46.4, 17.3], [44.0, 17.4], [43.2, 16.7]]],
  },
  {
    name: 'Sudanese civil war', since: '2023-04', tier: 1, wiki: 'Sudanese civil war (2023–present)',
    sides: [['Sudanese army'], ['Rapid Support Forces']],
    toll: [
      ['Killed', '150,000–400,000, very uncertain'],
      ['Killed in 2026', '14,518 (with South Sudan)'],
      ['Displaced', '14 million+, 4.5 million abroad'],
    ],
    where: 'Darfur, Kordofan, Khartoum and the Nile valley',
    note: 'The army and the paramilitary RSF went to war over who runs the state. It has caused the largest displacement crisis in the world.',
    areas: [[
      [22.4, 14.0], [22.0, 12.6], [22.9, 10.9], [24.6, 9.0], [26.5, 9.6], [29.6, 9.7], [32.0, 11.0], [33.6, 12.6], [33.5, 14.8],
      [33.0, 16.3], [32.3, 16.0], [29.0, 16.5], [25.0, 19.5], [24.0, 19.8], [23.8, 16.5], [22.9, 15.6],
    ]],
  },
  {
    name: 'Myanmar civil war', since: '2021-02', tier: 1, wiki: 'Myanmar civil war (2021–present)',
    sides: [['Military junta'], ['National Unity Government', 'Ethnic armies']],
    toll: [
      ['Killed', '89,200–96,000+ (to January 2026)'],
      ['Killed in 2026', '10,451'],
      ['Displaced', 'Nearly 3 million'],
    ],
    where: 'Across Myanmar, worst in Rakhine, Kachin, Shan and Karen',
    note: 'Began with the army’s coup of February 2021. Pro-democracy fighters and old ethnic armies now hold much of the country’s borderlands.',
    at: [96.0, 21.5],
    areas: [[
      [92.3, 20.8], [93.2, 22.2], [93.4, 24.0], [94.6, 25.2], [95.2, 26.8], [96.7, 27.4], [97.5, 28.2], [98.6, 27.5], [98.7, 25.9],
      [97.7, 24.0], [98.9, 23.2], [99.5, 22.1], [100.2, 21.4], [99.0, 20.0], [98.3, 19.0], [97.6, 17.0], [98.5, 15.8], [98.6, 13.0],
      [99.1, 10.3], [98.5, 10.0], [97.6, 14.8], [97.6, 16.5], [96.0, 16.3], [94.3, 15.9], [94.6, 17.6], [93.6, 19.4],
    ]],
  },
  {
    name: 'War in the Sahel', since: '2012-01', tier: 1, wiki: 'War in the Sahel',
    sides: [['Mali', 'Burkina Faso', 'Niger'], ['JNIM (al-Qaeda)', 'Islamic State Sahel', 'Tuareg rebels']],
    toll: [
      ['Killed', '68,933+'],
      ['Killed in 2026', '23,528 (with the Maghreb)'],
      ['Displaced', '3 million'],
    ],
    where: 'Mali, Burkina Faso and western Niger',
    note: 'Jihadist and separatist revolts that grew out of the 2012 war in northern Mali. Militants hold or contest large parts of all three countries.',
    at: [-1.0, 14.6],
    areas: [[
      [-4.8, 15.6], [-3.0, 17.5], [-0.5, 18.5], [1.3, 20.6], [4.2, 19.3], [4.2, 16.4], [4.9, 13.8], [3.6, 11.7], [2.0, 11.4],
      [0.0, 11.0], [-2.8, 9.8], [-4.8, 10.3], [-5.5, 11.6], [-5.0, 13.6], [-6.0, 14.4],
    ]],
  },
  {
    name: 'Somali civil war', since: '2009-01', roots: 'Civil war since 1991', tier: 2, wiki: 'Somali Civil War (2009–present)',
    sides: [['Somalia', 'African Union'], ['al-Shabaab']],
    toll: [
      ['Soldiers killed', '35,450+ (2009–2025)'],
      ['Rebels killed', '40,568+ (2009–2025)'],
      ['Killed in 2026', '7,616'],
    ],
    where: 'Southern and central Somalia',
    note: 'The government and African Union troops fight al-Shabaab, an al-Qaeda branch that still holds much of the countryside.',
    areas: [[[41.0, -1.6], [42.0, -0.6], [45.3, 2.0], [47.8, 4.5], [48.9, 6.0], [47.6, 6.6], [46.5, 5.9], [44.8, 4.8], [42.6, 4.2], [41.0, 3.9], [40.9, 2.5]]],
  },
  {
    name: 'Eastern Congo war', since: '2022-03', roots: 'Fighting since 2004', tier: 2, wiki: 'M23 campaign (2022–present)',
    sides: [['DR Congo', 'Local militias'], ['M23 (backed by Rwanda)', 'ADF (Islamic State)']],
    toll: [
      ['Killed in 2026', '4,510'],
    ],
    where: 'North Kivu, South Kivu and Ituri, DR Congo',
    note: 'The Rwanda-backed M23 rebels hold large parts of the Kivu provinces, rich in minerals. More than 120 armed groups fight in the east.',
    areas: [[[29.0, 3.4], [30.8, 3.5], [31.2, 2.2], [30.0, 0.6], [29.6, -1.4], [29.1, -2.4], [29.4, -4.4], [28.8, -4.8], [27.9, -3.7], [27.4, -1.6], [27.6, 0.6], [28.0, 2.2]]],
  },
  {
    name: 'Boko Haram insurgency', since: '2009-07', tier: 2, wiki: 'Boko Haram insurgency',
    sides: [['Nigeria', 'Cameroon', 'Chad', 'Niger'], ['Boko Haram', 'Islamic State West Africa']],
    toll: [
      ['Killed', '350,000, of them 35,000 in fighting'],
      ['Killed in 2026', '3,650 in Nigeria'],
      ['Displaced', '2.4 million'],
    ],
    where: 'North-east Nigeria and the Lake Chad basin',
    note: 'An Islamist revolt against the Nigerian state that spread around Lake Chad. Most of the dead died of the hunger and disease it brought.',
    areas: [[[11.5, 13.2], [12.5, 14.0], [13.6, 14.4], [14.6, 13.6], [14.4, 12.0], [14.0, 10.6], [13.1, 10.0], [11.9, 10.6], [11.0, 11.8]]],
  },
  {
    name: 'Ethiopian civil conflict', since: '2018-04', tier: 2, wiki: 'Ethiopian civil conflict (2018–present)',
    sides: [['Ethiopia'], ['Fano (Amhara)', 'Oromo Liberation Army']],
    toll: [
      ['Killed', '100,000+ (since 2018)'],
      ['Killed in 2026', '7,293'],
      ['Displaced', '2.75 million'],
    ],
    where: 'Amhara and Oromia; Tigray until 2022',
    note: 'A chain of wars since 2018: Tigray, then revolts in Oromia and, since 2023, the Fano militias in Amhara.',
    areas: [[[36.2, 12.6], [36.6, 13.8], [38.4, 13.4], [39.9, 12.9], [40.2, 11.0], [39.6, 9.6], [38.0, 9.0], [36.4, 9.0], [35.3, 8.8], [34.9, 9.6], [35.8, 10.8]]],
  },
  {
    name: 'Afghanistan–Pakistan war', since: '2026-02', roots: 'Insurgencies since 2004', status: 'Ceasefires in March and May, fighting again since September', tier: 2, wiki: '2026 Afghanistan–Pakistan war',
    sides: [['Pakistan'], ['Afghanistan (Taliban)', 'Pakistani Taliban (TTP)']],
    toll: [
      ['Civilians killed', '730 in Pakistan (to October 2026)'],
      ['Afghan civilians', '1,100 killed or wounded'],
      ['Killed in 2026', '2,365 in all Pakistan’s wars'],
    ],
    where: 'The Afghan border, Khyber Pakhtunkhwa and Balochistan',
    note: 'Pakistan struck Pakistani Taliban camps in Afghanistan, and the two countries went to open war. Baloch separatists fight on in the south.',
    at: [69.6, 31.2],
    areas: [[
      [71.6, 36.2], [72.3, 35.0], [71.8, 33.7], [70.8, 32.1], [70.0, 30.5], [68.3, 29.8], [67.0, 28.6], [66.0, 27.5], [64.6, 26.5],
      [62.2, 25.5], [61.6, 26.3], [61.4, 28.4], [62.6, 29.5], [66.3, 29.9], [67.8, 31.6], [69.3, 32.4], [69.8, 33.8], [70.9, 35.0], [71.0, 36.3],
    ]],
  },
  {
    name: 'Mexican drug war', since: '2006-12', tier: 2, wiki: 'Mexican drug war',
    sides: [['Mexico'], ['Drug cartels']],
    toll: [
      ['Killed', '358,000–417,000'],
      ['Killed in 2026', '7,116'],
    ],
    where: 'Across Mexico, worst in Sinaloa, Michoacán, Guerrero and the north-east',
    note: 'The state has fought the drug cartels with the army since 2006, and the cartels fight each other for the routes into the United States.',
    areas: [
      [[-108.9, 26.3], [-107.4, 25.4], [-105.6, 22.9], [-105.3, 20.5], [-103.8, 18.6], [-101.6, 17.6], [-98.6, 16.3], [-98.4, 17.4], [-100.2, 19.0], [-101.2, 20.2], [-102.8, 21.6], [-104.5, 24.4], [-106.5, 26.6], [-108.4, 27.2]],
      [[-99.6, 27.5], [-97.4, 25.9], [-97.8, 24.0], [-99.2, 24.0], [-100.0, 26.0]],
    ],
  },
  {
    name: 'Haitian gang war', since: '2018-07', tier: 2, wiki: 'Haitian crisis',
    sides: [['Haiti and foreign police'], ['Armed gangs']],
    toll: [
      ['Killed in 2026', '3,415'],
      ['Displaced', '600,000+ (2024)'],
    ],
    where: 'Port-au-Prince and the Artibonite valley',
    note: 'Gangs control most of the capital and its roads, and the state has all but collapsed.',
    areas: [[[-72.9, 18.6], [-72.2, 18.4], [-71.85, 18.6], [-71.9, 19.4], [-72.8, 19.5], [-73.0, 19.0]]],
  },
  {
    name: 'Colombian conflict', since: '1964-05', tier: 2, wiki: 'Colombian conflict',
    sides: [['Colombia'], ['ELN', 'FARC dissidents', 'Drug gangs']],
    toll: [
      ['Killed', '450,000'],
      ['Killed in 2026', '1,966'],
      ['Displaced', '4.7–5.7 million'],
    ],
    where: 'Catatumbo, Cauca and the Pacific coast',
    note: 'The longest war of the Americas. The FARC made peace in 2016, but the ELN and splinter groups fight on over drug land.',
    areas: [
      [[-73.5, 9.0], [-72.6, 8.9], [-72.4, 8.0], [-73.2, 7.8]],
      [[-77.9, 2.6], [-76.6, 3.2], [-75.9, 2.4], [-76.7, 1.2], [-78.6, 1.4]],
    ],
  },
  {
    name: 'Syrian clashes', since: '2024-12', roots: 'Civil war 2011–2024', tier: 2, wiki: 'Aftermath of the Syrian civil war',
    sides: [['Syrian government'], ['Assad loyalists', 'Druze militias']],
    toll: [
      ['Killed', '14,431 (December 2024 – December 2026)'],
      ['Killed in 2026', '1,891'],
    ],
    where: 'Suwayda in the south and the Alawite coast',
    note: 'After Assad fell in December 2024, the new government has fought his loyalists on the coast and Druze militias in Suwayda.',
    areas: [
      [[36.2, 33.3], [37.2, 33.0], [37.0, 32.3], [36.3, 32.5], [35.9, 32.7]],
      [[35.8, 35.9], [36.2, 35.9], [36.4, 35.1], [36.0, 34.7], [35.9, 35.2]],
    ],
  },
  {
    name: 'Anglophone Crisis', since: '2017-09', tier: 2, wiki: 'Anglophone Crisis',
    sides: [['Cameroon'], ['Ambazonian separatists']],
    toll: [
      ['Killed', '6,000+ civilians (to January 2023)'],
      ['Killed in 2026', '1,853'],
      ['Displaced', '700,000 (2021)'],
    ],
    where: 'North-West and South-West regions, Cameroon',
    note: 'Separatists in Cameroon’s English-speaking west fight for their own state, Ambazonia.',
    areas: [[[8.6, 4.1], [9.6, 3.9], [10.2, 5.2], [11.0, 6.4], [10.6, 7.0], [9.8, 6.5], [9.0, 5.6]]],
  },
  {
    name: 'Cabo Delgado insurgency', since: '2017-10', tier: 2, wiki: 'Insurgency in Cabo Delgado',
    sides: [['Mozambique', 'Rwanda'], ['Islamic State Mozambique']],
    toll: [
      ['Killed', '6,570, of them 2,759 civilians'],
      ['Displaced', '1.5 million (August 2026)'],
    ],
    where: 'Cabo Delgado, northern Mozambique',
    note: 'An Islamist revolt in Mozambique’s far north, next to one of Africa’s largest gas projects.',
    areas: [[[39.4, -10.5], [40.6, -10.5], [40.6, -12.2], [40.4, -13.4], [39.6, -13.2], [38.6, -11.6]]],
  },
];

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

/** "February 2022" */
export function sinceLabel(c: Conflict) {
  const [y, m] = c.since.split('-').map(Number);
  return `${MONTHS[m - 1]} ${y}`;
}

/** How long it has run: "4 years, 10 months", "9 months" */
export function runningFor(c: Conflict, now = new Date()) {
  const [y, m] = c.since.split('-').map(Number);
  const months = (now.getFullYear() - y) * 12 + now.getMonth() + 1 - m;
  const yrs = Math.floor(months / 12);
  const mo = months % 12;
  const part = (n: number, w: string) => `${n} ${w}${n === 1 ? '' : 's'}`;
  if (!yrs) return part(Math.max(1, mo), 'month');
  return mo ? `${part(yrs, 'year')}, ${part(mo, 'month')}` : part(yrs, 'year');
}
