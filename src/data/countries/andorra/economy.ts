import type { StatSection, Source } from '../../types';
import { shared } from './shared';
import { POWER_SOURCES } from '../../energy';

const IMF_2026: Source = {
  name: 'IMF, Andorra 2026 Article IV mission statement (9 Mar 2026)',
  url: 'https://www.imf.org/en/news/articles/2026/03/09/cs-principality-of-andorra-staff-concluding-statement-of-the-2026-article-iv-mission',
};
const AEX: Source = {
  name: 'Government of Andorra, Andorra in Figures 2025',
  url: 'https://www.ccis.ad/wp-content/uploads/2026/12/AeX_2025_202601216_ENG.pdf',
};
const FACTBOOK: Source = {
  name: 'CIA World Factbook, Andorra',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/an.json',
};
const FEDA: Source = {
  name: 'FEDA, electricity supplied in 2025',
  url: 'https://www.feda.ad/feda-comunica/sala-de-premsa/notes-de-premsa/el-75-de-l2019electricitat-subministrada-el-2025-va-ser-provinent-de-fonts-renovables',
};
const DIARI = (path: string): Source => ({ name: 'Diari d’Andorra', url: `https://www.diariandorra.ad/nacional/${path}` });
const ALTO = (path: string): Source => ({ name: 'Alto.ad, company results 2025', url: `https://www.alto.ad/business/${path}` });

/** Power source inks, the same as the map's Energy layers */
const POWER = Object.fromEntries(POWER_SOURCES.map((p) => [p.id, p.colour])) as Record<(typeof POWER_SOURCES)[number]['id'], string>;

export const economy: StatSection[] = [
  {
    title: 'Treasury',
    stats: [
      { ...shared['GDP'], note: 'The national statistics office puts 2025 GDP at €3,983 million.' },
      { ...shared['GDP per capita'], note: 'National figure for 2025: €44,726.' },
      { ...shared['GDP growth'], note: 'The IMF’s early reading for 2025 was 2.9%.' },
      { label: 'Unemployment', value: '1.3%', year: '2025', confidence: 'estimate', note: 'Average for the year. One of the lowest rates anywhere; employers struggle to fill jobs.', source: IMF_2026 },
      { label: 'Inflation', value: '2.7%', year: '2025', confidence: 'official', note: 'Consumer prices, national statistics. The IMF’s yearly average is 2.4%.', source: AEX },
      { label: 'Exports', value: '€2.9 bn', year: '2023', confidence: 'estimate', note: 'Goods and services, mostly spending by visitors. US$3.17 bn at 0.925 euros per dollar. Goods alone were only €197 million in 2025.', source: FACTBOOK },
      { ...shared['Public debt'], note: 'All public bodies together: €1,209 million in 2025.' },
      shared['Budget balance'],
      { label: 'Credit rating', value: 'A−', year: '2026', confidence: 'official', note: 'S&P (outlook raised to positive in May 2026) and Fitch (stable). Moody’s rates it Baa1, positive.', source: DIARI('260509/standard-poor-s-millora-perspectiva-d-estable-positiva_195800.html') },
      { label: 'Currency', value: 'Euro (€)', note: 'Used by agreement with the EU since 2012. Andorra strikes its own coins but no banknotes. Before that the franc and peseta circulated.', confidence: 'official' },
    ],
  },
  {
    title: 'Spending',
    stats: [
      { ...shared['Military spending'], note: 'Andorra has no army. France and Spain have promised to consult on its defence if needed.' },
      shared['Education spending'],
      shared['Health spending'],
    ],
  },
  {
    title: 'Industry & trade',
    stats: [],
    bars: [
      {
        title: 'What it makes',
        pie: true,
        year: '2024',
        confidence: 'estimate',
        source: FACTBOOK,
        note: 'Share of GDP by sector. Services are chiefly shops, hotels and skiing, banking, property and public services. The rest is mostly taxes on products.',
        segments: [
          { label: 'Services', value: 77.6, color: '#c98b3a' },
          { label: 'Industry & building', value: 12.8, color: '#8c3b2e' },
          { label: 'Farming', value: 0.5, color: '#6f7a5a' },
          { label: 'Taxes & other', value: 9.1, color: '#d8cdb0' },
        ],
      },
      { title: 'What it exports', confidence: 'estimate', segments: [], note: 'No reliable breakdown by product was found. The largest goods named for 2023 were paintings, integrated circuits, cars, orthopaedic devices and clothing.' },
    ],
  },
  {
    title: 'Energy',
    stats: [
      { label: 'Power produced', value: '0.13 TWh', year: '2025', confidence: 'computed', note: 'Home production covered 23% of the 584 GWh used.', source: FEDA },
      { label: 'Power per capita', value: '1,500 kWh', year: '2025', confidence: 'computed', note: 'Electricity made at home divided by 89,058 residents.', source: FEDA },
      { label: 'Renewable electricity', value: '81%', year: '2025', confidence: 'computed', note: 'Water and sun in the output of the public utility, FEDA (93 of 115 GWh). Counting imports, 75% of the power supplied was renewable.', source: FEDA },
      { label: 'Energy use per capita', value: 'No comparable figure', confidence: 'official', note: 'No total for all fuels is published on the same basis as other countries.' },
      shared['CO2 per capita'],
      { label: 'Top power source', value: 'Hydro, 74%', year: '2025', confidence: 'computed', note: 'Share of FEDA’s own output: 85 of 115 GWh.', source: FEDA },
      { label: 'Nuclear reactors', value: 'None, ever', year: '2026', confidence: 'official', note: 'Some nuclear power arrives with imports from France and Spain.', source: FEDA },
      { label: 'Power imports', value: '77% of use', year: '2025', confidence: 'computed', note: 'Bought from France and Spain.', source: FEDA },
    ],
    bars: [
      {
        title: 'Where power comes from',
        pie: true,
        year: '2025',
        confidence: 'computed',
        source: FEDA,
        note: 'FEDA’s own production of 115 GWh, not the imports. The heat plant is at Soldeu.',
        segments: [
          { label: 'Hydro', value: 73.7, color: POWER.hydro },
          { label: 'Waste burning', value: 14.5, color: POWER.bio },
          { label: 'Solar', value: 7.2, color: POWER.solar },
          { label: 'Heat plant', value: 4.6, color: POWER.other },
        ],
      },
    ],
  },
  {
    title: 'Great companies',
    companies: [
      { name: 'Andbank', initials: 'AB', color: '#1f3f6b', sector: 'Private banking', figure: '€66 bn', figureLabel: 'client business 2025', detail: 'The largest banking group, active well beyond Andorra', note: 'Money managed and lent, not sales. Profit €50.6 million.', confidence: 'official', source: DIARI('260410/andbank-assoleix-volum-record-negoci-s-enfila-als-66-150-milions_193713.html') },
      { name: 'Creand', initials: 'CR', color: '#7a2a4a', sector: 'Banking', figure: '€38.8 bn', figureLabel: 'client business 2025', detail: 'Formerly Crèdit Andorrà, founded in 1949', note: 'Money managed and lent, not sales. Profit €63.2 million.', confidence: 'official', source: DIARI('260408/creand-obte-benefici-63-milions-d-euros-2025_193582.html') },
      { name: 'MoraBanc', initials: 'MB', color: '#c8602a', sector: 'Banking', figure: '€20.1 bn', figureLabel: 'assets managed 2025', detail: 'Family-rooted bank in business since the 1950s', note: 'Money managed for clients, not sales. Profit €62.5 million.', confidence: 'official', source: { name: 'MoraBanc, 2025 results', url: 'https://www.morabanc.ad/en/thinkbank/press-room/morabanc-reaches-62-5-million-eur-profit-10-consecutive-years-growth' } },
      { name: 'Andorra Telecom', initials: 'AT', color: '#2f6b5a', sector: 'Telecommunications', figure: '€84.5 m', figureLabel: 'revenue 2025', detail: 'The state-owned phone and internet operator', note: 'Net profit €29.2 million.', confidence: 'estimate', source: ALTO('andorra-telecom-29-2m-profit-2025-5g-10gpon-260331') },
      { name: 'FEDA', initials: 'FE', color: '#34698c', sector: 'Electricity', figure: '€25.4 m', figureLabel: 'profit 2025', detail: 'The public power company', note: 'Group profit, not sales.', confidence: 'estimate', source: ALTO('andorra-feda-25-4m-profit-2025-equity-growt-260402') },
    ],
    shareTitle: 'Their share of the economy',
    intro: 'Banks, the two public utilities and big retailers lead a country of very small firms. Banks report the money they look after rather than sales, so they cannot be set against GDP.',
    bars: [
      { title: 'Who makes the business economy', confidence: 'estimate', segments: [], note: 'No split of output by firm size is published. In April 2026 only 81 employers had more than 100 workers.' },
    ],
    stats: [
      { label: 'Top 5 firms', value: 'No comparable figure', confidence: 'official', note: 'The banks publish no sales figure, so no honest total can be made.' },
      { label: 'Large firms', value: 'No comparable figure', confidence: 'official', note: 'No figure for their share of output. Employers with over 100 workers numbered 81 of about 19,400 in April 2026.' },
    ],
  },
];
