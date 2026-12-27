import type { StatSection, Source, Company } from '../../types';
import { shared, sharedCharts } from './shared';

const FX = 'Converted at about 3.4 million rials per euro, from the open-market rate of late November 2026. Official rates value the rial far higher.';
const OWID: Source = { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' };

const firm = (name: string, initials: string, color: string, sector: string, detail: string, page: string): Company => ({
  name, initials, color, sector, detail, figure: 'No figure', figureLabel: 'revenue', note: 'No revenue figure that can be fairly converted was found.', confidence: 'official',
  source: { name: `Wikipedia: ${name}`, url: `https://en.wikipedia.org/wiki/${page}` }, sourceName: `Wikipedia: ${name}`,
});

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared['GDP'], note: 'World Bank figure in euros. The rial has several exchange rates, so any figure in foreign money is shaky.' },
{ ...shared['GDP per capita'], note: 'GDP divided by population, in euros.' },
{ ...shared['GDP growth'], note: 'Change in output after inflation. The 2026 war came after this.' },
{ ...shared['Unemployment'], note: 'International measure. Many women are not counted because they do not look for paid work.' },
{ ...shared['Inflation'], note: 'Consumer prices, annual average. Prices rose much faster during 2026.' },
{ ...shared['Exports'], note: 'Goods and services. In 2026 a US naval blockade largely stopped oil exports by sea.' },
{ ...shared['Public debt'], note: 'IMF figure for government debt.' },
shared['Budget balance'],
{ label: 'Credit rating', value: 'No Western rating', note: 'The large Western agencies do not rate Iran. Moody’s withdrew its grade in 2002.', confidence: 'official', source: { name: 'MEED: Moody’s withdraws Iran’s sovereign rating', url: 'https://www.meed.com/moodys-withdraws-irans-sovereign-rating/' } },
{ label: 'Currency', value: 'Rial', note: `People usually count in tomans, each worth ten rials. The rial fell to a record low in November 2026. ${FX}`, confidence: 'official', source: { name: 'Al Jazeera: rial hits 3 million to the dollar', url: 'https://www.aljazeera.com/economy/2026/11/29/irans-currency-hits-new-grim-milestone-of-3-million-rials-to-the-dollar' } },
] },
{ title: 'Spending', stats: [
{ ...shared['Military spending'], note: 'Before the 2026 war. Much spending is hard to see, including oil income passed straight to the forces.' },
{ ...shared['Education spending'], note: 'Public spending.' },
{ ...shared['Health spending'], note: 'Public and private together.' },
] },
{ title: 'Industry & trade', stats: [], bars: [
{ title: 'What it makes', pie: true, year: '2025', confidence: 'computed', source: { name: 'World Bank: value added by sector', url: 'https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=IR' }, note: 'Shares of gross value added, rescaled from World Bank shares of GDP. Other industry is mining, oil and gas, energy and building.', segments: [
{ label: 'Farming & fishing', value: 11.1, color: '#6f7a5a' },
{ label: 'Manufacturing', value: 21.7, color: '#8c3b2e' },
{ label: 'Mining, energy & building', value: 16.4, color: '#a8a27a' },
{ label: 'Services', value: 50.8, color: '#d8cdb0' },
] },
{ title: 'What it exports', pie: true, year: '2023', confidence: 'computed', source: { name: 'World Bank: shares of merchandise exports', url: 'https://data.worldbank.org/indicator/TX.VAL.FUEL.ZS.UN?locations=IR' }, note: 'Goods only; services are left out. From before the 2026 war.', segments: [
{ label: 'Oil, gas & fuels', value: 68.0, color: '#8c3b2e' },
{ label: 'Manufactured goods', value: 21.4, color: '#4f6b7a' },
{ label: 'Food & drink', value: 5.6, color: '#6f7a5a' },
{ label: 'Ores & metals', value: 4.7, color: '#a8a27a' },
{ label: 'Timber & raw farm goods', value: 0.3, color: '#c98b3a' },
] },
] },
{ title: 'Energy', stats: [
{ ...shared['Power produced'], note: 'Electricity generated.' },
{ ...shared['Power per capita'], note: 'Electricity generated divided by residents.' },
{ ...shared['Renewable electricity'], note: 'Mostly hydro.' },
{ ...shared['Energy use per capita'], note: 'All primary energy (power, heating, transport and industry), divided by residents.' },
shared['CO2 per capita'],
{ label: 'Top power source', value: 'Gas, 89.5%', year: '2025', note: 'Oil and hydro come far behind.', confidence: 'official', source: OWID },
{ label: 'Nuclear reactors', value: '1 unit', year: '2026', note: 'Bushehr, on the Persian Gulf, finished with Russian help. Strikes hit near it in the 2026 war. More units are being built.', confidence: 'official', source: { name: 'Wikipedia: Bushehr Nuclear Power Plant', url: 'https://en.wikipedia.org/wiki/Bushehr_Nuclear_Power_Plant' } },
{ ...shared['Power imports'], note: 'Iran both buys and sells power with its neighbours.' },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
] },
{ title: 'Great companies', companies: [
firm('National Iranian Oil Company', 'NI', '#3b3b3b', 'Oil and gas', 'State company that owns and pumps the country’s oil', 'National_Iranian_Oil_Company'),
firm('Persian Gulf Petrochemical Industries', 'PG', '#1f4e8c', 'Petrochemicals', 'Large holding company of chemical plants', 'Persian_Gulf_Petrochemical_Industries'),
firm('Mobarakeh Steel Company', 'MS', '#8c3b2e', 'Steel', 'Large steelworks near Isfahan', 'Mobarakeh_Steel_Company'),
firm('Iran Khodro', 'IK', '#1f7a4d', 'Cars', 'The largest carmaker, based near Tehran', 'Iran_Khodro'),
firm('SAIPA', 'SP', '#c9741f', 'Cars', 'The second big carmaker', 'SAIPA'),
], shareTitle: 'Their share of the economy', intro: 'Well-known big firms, in no ranked order. Foundations and firms tied to the Revolutionary Guards also hold much of the economy and publish little.', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No comparable official split by firm size was found.', segments: [] },
], stats: [
{ label: 'Top 5 firms', value: 'No comparable figure', note: 'Comparable revenue figures were not found, and the many exchange rates would distort them.', confidence: 'official' },
{ label: 'Large firms', value: 'No comparable figure', note: 'No official share of output by firm size on a comparable basis was found.', confidence: 'official' },
] },
];
