// What the partners have spent on the station, year by year, in millions of their own currency.
// Only PUBLISHED yearly figures are in REAL. A missing year is a gap, not zero spending.
//   US     Congressional Research Service IB93017 (1985-2005), RL33568 (2006-2009), R43419 (2010, 2021-2026)
//          and NASA budget books (2013, 2015-2020). Appropriations, operating plans or requests, not
//          always what was paid out. Crew and cargo transport is left out from 2013 on; early years
//          include Space Station Freedom, the design the ISS grew from. 2013 is the line less transport.
//          2011, 2012 and 2014 are left out because the figures found include transport.
//   Japan  JAXA/MEXT paper of April 2014 (2010-2012 actual, 2013-2014 budget); MEXT programme review
//          sheets (2019-2022 actual, station grant only); MEXT 2023 budget. The three count a little differently.
// ESTIMATED spreads one published total evenly over its years. Internal only: the page does not show it.
//   Europe  8 billion euros over the whole programme (ESA), taken as 1996-2025
//   Russia  under 10 billion dollars up to 2018 (Koptev, RIA Novosti), taken as 1998-2018
//   Japan   826 billion yen to 2013 less the 2010-2013 years above, over 1987-2009
//   Canada  2.2 billion Canadian dollars to 2017 (Canadian Space Agency), taken as 1986-2017
// Euros use the European Central Bank's yearly average rate (Eurostat ert_bil_eur_a; 2026: January to November).

type Currency = 'USD' | 'JPY' | 'CAD' | 'EUR'
type Years = Record<number, number>

export const FIRST = 1985
export const LAST = 2026

const RATES: Record<Exclude<Currency, 'EUR'>, number[]> = {
  // one value per year, 1985 to 2026; units per euro
  USD: [0.7631, 0.9842, 1.1544, 1.1825, 1.1017, 1.2734, 1.2392, 1.2981, 1.171, 1.1895, 1.308, 1.2697, 1.134, 1.1211, 1.0658, 0.9236, 0.8956, 0.9456, 1.1312, 1.2439, 1.2441, 1.2556, 1.3705, 1.4708, 1.3948, 1.3257, 1.392, 1.2848, 1.3281, 1.3285, 1.1095, 1.1069, 1.1297, 1.181, 1.1195, 1.1422, 1.1827, 1.053, 1.0813, 1.0824, 1.13, 1.1528],
  JPY: [180.56, 165, 166.6, 151.46, 151.94, 183.66, 166.49, 164.22, 130.15, 121.32, 123.01, 138.08, 137.08, 146.41, 121.32, 99.47, 108.68, 118.06, 130.97, 134.44, 136.85, 146.02, 161.25, 152.45, 130.34, 116.24, 110.96, 102.49, 129.66, 140.31, 134.31, 120.2, 126.71, 130.4, 122.01, 121.85, 129.88, 138.03, 151.99, 163.85, 169.04],
  CAD: [1.042, 1.3673, 1.5302, 1.4559, 1.3043, 1.4854, 1.4198, 1.5686, 1.5107, 1.6247, 1.7948, 1.7315, 1.5692, 1.6651, 1.584, 1.3706, 1.3864, 1.4838, 1.5817, 1.6167, 1.5087, 1.4237, 1.4678, 1.5594, 1.585, 1.3651, 1.3761, 1.2842, 1.3684, 1.4661, 1.4186, 1.4659, 1.4647, 1.5294, 1.4855, 1.53, 1.4826, 1.3695, 1.4595, 1.4821, 1.5787],
}

/** The same amount for every year from `from` to `to`. */
const even = (total: number, from: number, to: number): Years =>
  Object.fromEntries(Array.from({ length: to - from + 1 }, (_, i) => [from + i, total / (to - from + 1)]))

export interface Partner {
  name: string
  color: string
  currency: Currency
  real: Years
  estimated: Years
  /** What is known in all, shown in the key. */
  total: string
}

export const PARTNERS: Partner[] = [
  {
    name: 'United States', color: '#3987e5', currency: 'USD', total: '€112 billion to 2022', estimated: {},
    real: {
      1985: 150, 1986: 205, 1987: 410, 1988: 425, 1989: 900, 1990: 1750, 1991: 1900, 1992: 2029, 1993: 2100,
      1994: 2106, 1995: 2113, 1996: 2144, 1997: 2149, 1998: 2441, 1999: 2270, 2000: 2323, 2001: 2115, 2002: 2093,
      2003: 1810, 2004: 2085, 2005: 2058, 2006: 1972, 2008: 2209, 2009: 2060, 2010: 2313, 2013: 1245,
      2015: 1525, 2016: 1436, 2017: 1451, 2018: 1493, 2019: 1462, 2020: 1516, 2021: 1322, 2022: 1262,
      2023: 1286, 2024: 1241, 2025: 1180, 2026: 1240,
    },
  },
  { name: 'Europe', color: '#c98500', currency: 'EUR', total: '€8 billion in all', real: {}, estimated: even(8000, 1996, 2025) },
  { name: 'Russia', color: '#9085e9', currency: 'USD', total: 'Under €8.5 billion to 2018', real: {}, estimated: even(10000, 1998, 2018) },
  {
    name: 'Japan', color: '#199e70', currency: 'JPY', total: '€6.4 billion to 2013',
    real: { 2010: 40400, 2011: 39900, 2012: 38800, 2013: 38000, 2014: 35700, 2019: 33688, 2020: 39143, 2021: 36922, 2022: 22085, 2023: 19529 },
    estimated: even(826000 - 40400 - 39900 - 38800 - 38000, 1987, 2009),
  },
  { name: 'Canada', color: '#e66767', currency: 'CAD', total: '€1.5 billion to 2017', real: {}, estimated: even(2200, 1986, 2017) },
]

/** A partner's spending in one year, in millions of euros, or nothing if there is no figure. */
export function spent(partner: Partner, year: number, withEstimates: boolean) {
  const real = partner.real[year]
  const value = real ?? (withEstimates ? partner.estimated[year] : undefined)
  if (value === undefined) return undefined
  const rate = partner.currency === 'EUR' ? 1 : RATES[partner.currency][year - FIRST]
  return { euros: value / rate, estimated: real === undefined }
}
