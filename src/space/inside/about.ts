// What "About this module" tells, by the part's name in iss.ts. Figures as in Wikipedia's articles, read December 2026 (INSIDE_SOURCES)
export interface About {
  /** What it is for, in a sentence */
  job: string
  /** What the name means, where it means something */
  name?: string
  owner: string
  builder: string
  launched: string
  carrier: string
  /** Metres: length and width */
  size: [number, number]
  /** Tonnes, on the day or once in orbit, whichever its article gives */
  weight: number
}

export const ABOUT: Record<string, About> = {
  Unity: {
    job: 'It links the Russian half of the station with the American half.',
    owner: 'United States',
    builder: 'Boeing, Huntsville',
    launched: '4 December 1998',
    carrier: 'Shuttle Endeavour',
    size: [5.5, 4.6],
    weight: 11.6,
  },
  Destiny: {
    job: 'This is the main American laboratory, where the crew carries out experiments.',
    owner: 'United States',
    builder: 'Boeing, Huntsville',
    launched: '7 February 2001',
    carrier: 'Shuttle Atlantis',
    size: [8.5, 4.3],
    weight: 14.5,
  },
  Harmony: {
    job: 'It joins the American, European and Japanese laboratories and passes them electric power.',
    owner: 'United States',
    builder: 'Thales Alenia, Turin',
    launched: '23 October 2007',
    carrier: 'Shuttle Discovery',
    size: [6.7, 4.4],
    weight: 14.3,
  },
  Columbus: {
    job: 'This is Europe’s laboratory, and the largest thing Europe has added to the station.',
    owner: 'Europe',
    builder: 'Thales Alenia, Turin',
    launched: '7 February 2008',
    carrier: 'Shuttle Atlantis',
    size: [6.9, 4.5],
    weight: 10.3,
  },
  Kibo: {
    job: 'This is Japan’s laboratory, where the crew carries out experiments.',
    name: 'Hope',
    owner: 'Japan',
    builder: 'JAXA, Tsukuba',
    launched: '31 May 2008',
    carrier: 'Shuttle Discovery',
    size: [11.2, 4.4],
    weight: 15.9,
  },
  Quest: {
    job: 'This is the main doorway the crew uses to go out on spacewalks.',
    owner: 'United States',
    builder: 'Boeing, Huntsville',
    launched: '12 July 2001',
    carrier: 'Shuttle Atlantis',
    size: [5.5, 4],
    weight: 6.1,
  },
  Tranquility: {
    job: 'It holds equipment that keeps the crew alive, a toilet and exercise machines.',
    name: 'After the Moon’s Sea of Tranquility',
    owner: 'United States',
    builder: 'Thales Alenia, Turin',
    launched: '8 February 2010',
    carrier: 'Shuttle Endeavour',
    size: [6.7, 4.5],
    weight: 19,
  },
  Cupola: {
    job: 'The crew comes here to watch the Earth and ships arriving.',
    name: 'Dome, in Italian',
    owner: 'United States',
    builder: 'Thales Alenia, Turin',
    launched: '8 February 2010',
    carrier: 'Shuttle Endeavour',
    size: [1.5, 3],
    weight: 1.8,
  },
  Leonardo: {
    job: 'This is where the station stores spare parts, supplies and waste.',
    owner: 'United States',
    builder: 'Italian Space Agency',
    launched: '24 February 2011',
    carrier: 'Shuttle Discovery',
    size: [6.6, 4.6],
    weight: 9.9,
  },
  BEAM: {
    job: 'It began as a test of inflatable rooms and is now used for storage.',
    owner: 'United States',
    builder: 'Bigelow, North Las Vegas',
    launched: '8 April 2016',
    carrier: 'Falcon 9 rocket',
    size: [4, 3.2],
    weight: 1.4,
  },
  Zarya: {
    job: 'It powered and steered the young station, and today mostly stores things.',
    name: 'Sunrise',
    owner: 'United States',
    builder: 'Khrunichev, Moscow',
    launched: '20 November 1998',
    carrier: 'Proton rocket',
    size: [12.6, 4.1],
    weight: 19.3,
  },
  Zvezda: {
    job: 'This is the centre of the Russian half, where its crew lives.',
    name: 'Star',
    owner: 'Russia',
    builder: 'Energia, Korolev',
    launched: '12 July 2000',
    carrier: 'Proton rocket',
    size: [13.1, 4.4],
    weight: 20.3,
  },
  Poisk: {
    job: 'Russian ships dock here, and crews go out on spacewalks.',
    name: 'Search',
    owner: 'Russia',
    builder: 'Energia, Korolev',
    launched: '10 November 2009',
    carrier: 'Soyuz rocket',
    size: [4, 2.6],
    weight: 3.7,
  },
  Rassvet: {
    job: 'It is a store room, and a place for Russian ships to dock.',
    name: 'First light',
    owner: 'Russia',
    builder: 'Energia, Korolev',
    launched: '14 May 2010',
    carrier: 'Shuttle Atlantis',
    size: [6, 2.4],
    weight: 5.1,
  },
  Nauka: {
    job: 'This is Russia’s laboratory, where the crew carries out experiments.',
    name: 'Science',
    owner: 'Russia',
    builder: 'Khrunichev, Moscow',
    launched: '21 July 2021',
    carrier: 'Proton rocket',
    size: [13.1, 4.3],
    weight: 20.4,
  },
  Prichal: {
    job: 'It is a junction, with places for more ships to dock.',
    name: 'Pier',
    owner: 'Russia',
    builder: 'Energia, Korolev',
    launched: '24 November 2021',
    carrier: 'Soyuz rocket',
    size: [4.9, 3.3],
    weight: 3.9,
  },
}
