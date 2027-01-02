import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const FX = 'Converted at 148.7 dinars per euro, the 2025 average.';
const WB_GVA: Source = { name: 'World Bank: value added by sector', url: 'https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=DZ' };
const NONE = 'No comparable figure';

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared['GDP'], note: 'World Bank figure in euros. Oil and gas drive much of it.' },
{ ...shared['GDP per capita'], note: 'GDP divided by population, in euros.' },
{ ...shared['GDP growth'], note: 'Change in output after inflation.' },
{ ...shared['Unemployment'], note: 'International measure, modelled for comparison.' },
{ ...shared['Inflation'], note: 'Consumer prices, annual average.' },
{ ...shared['Exports'], note: 'Goods and services. Italy, France and Spain are the main buyers of goods.' },
{ ...shared['Public debt'], note: 'Almost all of it is owed at home.' },
{ ...shared['Budget balance'], note: 'A large gap, as spending runs well ahead of oil and gas income.' },
{ label: 'Credit rating', value: 'Not rated', year: '2026', note: 'None of the rating agencies gives Algeria a grade.', confidence: 'official', source: { name: 'Wikipedia: List of countries by credit rating', url: 'https://en.wikipedia.org/wiki/List_of_countries_by_credit_rating' } },
{ label: 'Currency', value: 'Algerian dinar', note: `In use since 1964, and managed by the Bank of Algeria. ${FX}`, confidence: 'computed', source: { name: 'World Bank: official exchange rate', url: 'https://data.worldbank.org/indicator/PA.NUS.FCRF?locations=DZ' } },
] },
{ title: 'Spending', stats: [
{ ...shared['Military spending'], note: 'Among the highest shares in the world.' },
{ ...shared['Education spending'], note: 'Public spending. State schooling is free.' },
shared['Health spending'],
] },
{ title: 'Industry & trade', stats: [], bars: [
{ title: 'What it makes', pie: true, year: '2025', confidence: 'computed', source: WB_GVA, note: 'Shares of gross value added, rescaled from World Bank shares of GDP; the manufacturing figure is for 2024. Other industry is mainly oil, gas and building.', segments: [
{ label: 'Farming & fishing', value: 15.3, color: '#6f7a5a' },
{ label: 'Manufacturing', value: 10.0, color: '#8c3b2e' },
{ label: 'Mining, energy & building', value: 26.7, color: '#a8a27a' },
{ label: 'Services', value: 48.0, color: '#d8cdb0' },
] },
{ title: 'What it exports', pie: true, year: '2024', confidence: 'computed', source: { name: 'World Bank: shares of merchandise exports', url: 'https://data.worldbank.org/indicator/TX.VAL.FUEL.ZS.UN?locations=DZ' }, note: 'Goods only; services are left out. Fertilisers count as manufactured goods.', segments: [
{ label: 'Oil, gas & fuels', value: 93.1, color: '#8c3b2e' },
{ label: 'Manufactured goods', value: 5.8, color: '#4f6b7a' },
{ label: 'Food & drink', value: 0.5, color: '#6f7a5a' },
{ label: 'Ores & metals', value: 0.5, color: '#a8a27a' },
{ label: 'Other goods', value: 0.1, color: '#d8cdb0' },
] },
] },
{ title: 'Energy', stats: [
{ ...shared['Power produced'], note: 'Electricity generated.' },
{ ...shared['Power per capita'], note: 'Electricity generated divided by residents.' },
{ ...shared['Renewable electricity'], note: 'Very little so far, despite the Saharan sun.' },
{ ...shared['Energy use per capita'], note: 'All primary energy (power, heating, transport and industry), divided by residents.' },
shared['CO2 per capita'],
{ label: 'Top power source', value: 'Gas, 98.6%', year: '2024', note: 'Nearly all from the country’s own gas fields.', confidence: 'official', source: { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' } },
{ label: 'Nuclear reactors', value: 'None', year: '2026', note: 'No power reactors. Two small research reactors operate.', confidence: 'official', source: { name: 'Wikipedia: Nuclear program of Algeria', url: 'https://en.wikipedia.org/wiki/Nuclear_program_of_Algeria' } },
{ ...shared['Power imports'], note: 'A little goes to neighbouring grids.' },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
] },
{ title: 'Great companies', companies: [
{ name: 'Sonatrach', initials: 'SO', color: '#e07b1f', sector: 'Oil and gas', figure: '€38.7 bn', figureLabel: 'revenue 2025', detail: 'State oil and gas company, the largest firm in the country', note: `Parent company revenue of 5,748 billion dinars. ${FX}`, confidence: 'computed', source: { name: 'Maghreb Emergent: Sonatrach results for 2025', url: 'https://maghrebemergent.news/fr/sonatrach-chiffre-affaires-2025-baisse-12-pourcent/' }, sourceName: 'Maghreb Emergent' },
{ name: 'Naftal', initials: 'NF', color: '#c9a400', sector: 'Fuel distribution', figure: '€3.7 bn', figureLabel: 'revenue, 2024 ranking', detail: 'Sonatrach’s arm that sells fuel across the country', note: 'Revenue of 4.01 billion US dollars in Jeune Afrique’s ranking; the accounting year is not stated. Converted at 1.08 US dollars per euro.', confidence: 'estimate', source: { name: 'TSA: African companies ranked by Jeune Afrique, 2024', url: 'https://www.tsa-algerie.com/entreprises-africaines-sonatrach-toujours-en-tete-air-algerie-loin-derriere/' } },
{ name: 'Sonelgaz', initials: 'SG', color: '#1f5fa8', sector: 'Electricity and gas', figure: '€3.2 bn', figureLabel: 'revenue, 2024 ranking', detail: 'State utility that powers homes and industry', note: 'Revenue of 3.50 billion US dollars in Jeune Afrique’s ranking; the accounting year is not stated. Converted at 1.08 US dollars per euro.', confidence: 'estimate', source: { name: 'TSA: African companies ranked by Jeune Afrique, 2024', url: 'https://www.tsa-algerie.com/entreprises-africaines-sonatrach-toujours-en-tete-air-algerie-loin-derriere/' } },
{ name: 'BNA', initials: 'BNA', color: '#2f7a4d', sector: 'Banking', figure: '€1.47 bn', figureLabel: 'banking income 2024', detail: 'The National Bank of Algeria, state-owned', note: 'Banking income of 213.6 billion dinars. Converted at 145.3 dinars per euro, the 2024 average.', confidence: 'computed', source: { name: 'Maghreb Emergent: BNA results 2024', url: 'https://maghrebemergent.news/fr/bna-un-pnb-record-de-213-milliards-de-dinars-qui-domine-le-secteur-bancaire-en-2024/' } },
{ name: 'Cosider', initials: 'CO', color: '#b23a2e', sector: 'Construction', figure: '€1.28 bn', figureLabel: 'revenue, 2024 ranking', detail: 'State building and public works group', note: 'Revenue of 1.38 billion US dollars in Jeune Afrique’s ranking; the accounting year is not stated. Converted at 1.08 US dollars per euro.', confidence: 'estimate', source: { name: 'TSA: African companies ranked by Jeune Afrique, 2024', url: 'https://www.tsa-algerie.com/entreprises-africaines-sonatrach-toujours-en-tete-air-algerie-loin-derriere/' } },
], shareTitle: 'Their share of the economy', intro: 'Big state companies lead the economy, above all in energy. Few publish accounts that can be compared.', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No comparable official split by firm size was found.', segments: [] },
], stats: [
{ label: 'Top 5 firms', value: '19% of GDP', note: '(€38.7 + 3.7 + 3.2 + 1.5 + 1.3 bn) = €48.4 bn of revenue and bank income, from different years, ÷ GDP of €254 bn.', confidence: 'estimate', source: { name: 'TSA: African companies ranked by Jeune Afrique, 2024', url: 'https://www.tsa-algerie.com/entreprises-africaines-sonatrach-toujours-en-tete-air-algerie-loin-derriere/' } },
{ label: 'Large firms', value: NONE, note: 'No official share of output by firm size on a comparable basis was found.', confidence: 'unavailable' },
] },
];
