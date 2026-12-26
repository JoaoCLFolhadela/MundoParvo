import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const NBS_2025: Source = {
  name: 'National Bureau of Statistics of China, Statistical Communiqué on the 2025 National Economic and Social Development (28 Feb 2026)',
  url: 'https://www.stats.gov.cn/english/PressRelease/202602/t20260228_1962661.html',
};
const FITCH: Source = {
  name: 'Fitch affirms China at A, stable (June 2026), via Asharq Al-Awsat',
  url: 'https://english.aawsat.com/business/5284231-fitch-affirms-chinas-credit-rating',
};
const PBOC: Source = {
  name: 'People’s Bank of China',
  url: 'http://www.pbc.gov.cn/en/3688006/index.html',
};
const OWID_ENERGY: Source = {
  name: 'Our World in Data energy dataset (Ember, Energy Institute)',
  url: 'https://github.com/owid/energy-data',
};
const WNA: Source = {
  name: 'World Nuclear Association: Nuclear Power in China (updated 14 Dec 2026)',
  url: 'https://world-nuclear.org/information-library/country-profiles/countries-a-f/china-nuclear-power',
};
const FORTUNE: Source = {
  name: 'Fortune China 500, 2026 edition (2025 revenue)',
  url: 'https://www.fortunechina.com/fortune500/c/2026-07/21/content_475324.htm',
};

const SECTOR_COLORS = {
  farming: '#6f7a5a', industry: '#8c3b2e', construction: '#a8a27a',
  trade: '#c98b3a', state: '#4f6b7a', other: '#9a7f6a',
};

const FX_NOTE = 'Converted at 8.1247 yuan per euro, the 2025 average used across this atlas.';

export const economy: StatSection[] = [
  {
    title: 'Treasury',
    stats: [
      { ...shared['GDP'], note: 'The world’s second-largest economy at market exchange rates and the largest in purchasing-power terms. It covers mainland China, not Hong Kong, Macau or Taiwan.' },
      { ...shared['GDP per capita'], note: 'GDP divided by population, in euros. The average hides large gaps between coastal cities such as Shanghai and Beijing and inland provinces.' },
      { ...shared['GDP growth'], note: 'Growth met the government’s target of about 5%.' },
      { ...shared['Unemployment'], note: 'Youth unemployment is far higher.' },
      { ...shared['Inflation'], note: 'Consumer prices, annual average: almost flat. Factory-gate prices fell for more than three years from late 2022, and weak demand and falling property prices raised worries about deflation.' },
      { ...shared['Exports'], note: 'Goods and services. China is the world’s largest exporter of goods, with a record trade surplus in 2025 despite higher United States tariffs.' },
      { ...shared['Public debt'], note: 'China\'s official debt ratio is much lower, while adding off-budget local borrowing gives a much higher one.' },
      shared['Budget balance'],
      {
        label: 'Credit rating',
        value: 'A (Fitch), A1, A+',
        year: '2026',
        confidence: 'official',
        note: 'Fitch A, stable (affirmed June 2026, after a cut from A+ in 2025); Moody’s A1, outlook raised to stable in April 2026; S&P A+, stable. All are upper-medium grades.',
        source: FITCH,
      },
      { label: 'Currency', value: 'Renminbi (yuan, ¥)', note: `Issued by the People’s Bank of China, which manages the exchange rate within a band around a daily reference rate and controls capital flows. ${FX_NOTE}`, confidence: 'official', source: PBOC },
    ],
  },
  {
    title: 'Spending',
    stats: [
      { ...shared['Military spending'], note: 'In money terms China is second only to the United States.' },
      { ...shared['Education spending'], note: 'Government spending on education. China has long had a target of at least 4% of GDP from public funds.' },
      { ...shared['Health spending'] },
    ],
  },
  {
    title: 'Industry & trade',
    stats: [],
    bars: [
      {
        title: 'What it makes',
        pie: true,
        year: '2025',
        confidence: 'computed',
        source: NBS_2025,
        note: 'Value added by sector as a share of GDP of 140,188 billion yuan (preliminary). Industry includes mining, manufacturing and utilities; manufacturing alone is about a quarter of GDP, and China makes about three tenths of the world’s manufactured output. Trade covers wholesale, retail, transport, post, hotels and catering. The last slice combines all other services, including government, schools and health.',
        segments: [
          { label: 'Farming & fishing', value: 6.7, color: SECTOR_COLORS.farming },
          { label: 'Industry & energy', value: 29.7, color: SECTOR_COLORS.industry },
          { label: 'Construction', value: 6.2, color: SECTOR_COLORS.construction },
          { label: 'Trade, transport & tourism', value: 16.7, color: SECTOR_COLORS.trade },
          { label: 'Finance, property & other', value: 40.7, color: SECTOR_COLORS.other },
        ],
      },
      {
        title: 'What it exports',
        pie: true,
        year: '2025',
        confidence: 'computed',
        source: NBS_2025,
        note: 'Shares of goods exports worth 26,989 billion yuan, grouped from the statistics office’s commodity table. Electronics and machinery is its “mechanical and electrical products” total without whole motor vehicles; integrated circuits and computers are the biggest single items.',
        segments: [
          { label: 'Electronics & machinery', value: 57.2, color: '#4f6b7a' },
          { label: 'Clothes, textiles & shoes', value: 8.9, color: '#c98b3a' },
          { label: 'Plastics & rolled steel', value: 5.0, color: '#6f7a5a' },
          { label: 'Motor vehicles', value: 3.8, color: '#8c3b2e' },
          { label: 'Furniture, toys & bags', value: 3.4, color: '#a8a27a' },
          { label: 'Other goods', value: 21.7, color: '#d8cdb0' },
        ],
      },
    ],
  },
  {
    title: 'Energy',
    stats: [
      { ...shared['Power produced'], note: 'Electricity generated: the most in the world, about a third of the global total.' },
      { ...shared['Power per capita'], note: 'Electricity generated divided by residents.' },
      { ...shared['Renewable electricity'], note: 'Hydro 13.4%, wind 9.9%, solar 8.3% and bioenergy 2.1%. China installs more new wind and solar capacity each year than the rest of the world combined.' },
      { ...shared['Energy use per capita'], note: 'All primary energy (power, heating, transport and industry), divided by residents. Heavy industry pushes the figure up.' },
      { ...shared['CO2 per capita'], note: 'From coal, oil, gas and industry, in one year. China is by far the largest total emitter, about three tenths of the world’s; goods made for export count here. It has pledged to peak emissions before 2030 and reach carbon neutrality before 2060.' },
      {
        label: 'Top power source',
        value: 'Coal, 57.8%',
        year: '2024',
        confidence: 'official',
        note: 'Hydro (13.4%) and wind (9.9%) followed. China mines and burns more than half of the world’s coal. The coal share is falling: about 54% in 2025.',
        source: OWID_ENERGY,
      },
      {
        label: 'Nuclear reactors',
        value: '66 running',
        year: '2026',
        confidence: 'official',
        note: 'Operable reactors on the mainland in mid-December 2026, with 41 more under construction, the most of any country.',
        source: WNA,
      },
      { ...shared['Power imports'], note: 'Much of the exported power goes to Hong Kong and Macau.' },
    ],
    bars: [
      { ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
    ],
  },
  {
    title: 'Great companies',
    companies: [
      {
        name: 'State Grid', initials: 'SG', color: '#00826b', sector: 'Power grid',
        figure: '€491.5 bn', figureLabel: 'revenue 2025', detail: 'State-owned operator of most of the country’s power grid; net profit about €9.8 bn',
        note: 'Revenue of 555.4 billion US dollars in the Fortune China 500. ' + FX_NOTE,
        confidence: 'computed', source: FORTUNE, sourceName: 'Fortune China 500, 2026',
      },
      {
        name: 'China National Petroleum', initials: 'CN', color: '#c4413a', sector: 'Oil and gas',
        figure: '€355.7 bn', figureLabel: 'revenue 2025', detail: 'State oil and gas group, parent of PetroChina; net profit about €18.7 bn',
        note: 'Revenue of 401.9 billion US dollars. ' + FX_NOTE,
        confidence: 'computed', source: FORTUNE, sourceName: 'Fortune China 500, 2026',
      },
      {
        name: 'Sinopec Group', initials: 'SP', color: '#d0021b', sector: 'Oil refining and chemicals',
        figure: '€322.2 bn', figureLabel: 'revenue 2025', detail: 'State-owned refiner and fuel retailer; net profit about €4.5 bn',
        note: 'Revenue of 364.0 billion US dollars. ' + FX_NOTE,
        confidence: 'computed', source: FORTUNE, sourceName: 'Fortune China 500, 2026',
      },
      {
        name: 'China State Construction', initials: 'CS', color: '#2a62a8', sector: 'Construction and property',
        figure: '€256.5 bn', figureLabel: 'revenue 2025', detail: 'State-owned builder of towers, roads and housing; net profit about €2.8 bn',
        note: 'Revenue of 289.9 billion US dollars. ' + FX_NOTE,
        confidence: 'computed', source: FORTUNE, sourceName: 'Fortune China 500, 2026',
      },
      {
        name: 'ICBC', initials: 'IC', color: '#b5232a', sector: 'Banking',
        figure: '€186.4 bn', figureLabel: 'revenue 2025', detail: 'Industrial and Commercial Bank of China, the largest bank by assets; net profit about €45.4 bn',
        note: 'Revenue of 210.6 billion US dollars. A bank’s revenue is mostly interest, so it is not quite comparable with sales of goods. ' + FX_NOTE,
        confidence: 'computed', source: FORTUNE, sourceName: 'Fortune China 500, 2026',
      },
    ],
    shareTitle: 'Their share of the economy',
    intro:
      'China’s largest firms are mostly owned by the state, and many of the most dynamic ones, such as Huawei, BYD, Alibaba and Tencent, are private or privately run. Sales are not value added, so they can rival GDP. The list is of mainland firms; Taiwan’s Foxconn parent, which Fortune includes, is left out.',
    bars: [
      {
        title: 'Who makes the business economy',
        confidence: 'estimate',
        note: 'No official split of the whole business economy by firm size was found.',
        segments: [],
      },
    ],
    stats: [
      {
        label: 'Top 5 firms',
        value: '9% of GDP',
        year: '2025',
        confidence: 'computed',
        note: '(€491.5 + 355.7 + 322.2 + 256.5 + 186.4 bn) = €1,612 bn ÷ GDP of €17,260 bn. Some revenue is earned abroad.',
        source: FORTUNE,
      },
      {
        label: 'Large firms',
        value: 'No comparable figure',
        confidence: 'official',
        note: 'China does not publish value added of the business economy by firm size in a way that can be compared with EU figures. Officials often say the private sector gives over 60% of GDP, which is a different measure.',
      },
    ],
  },
];
