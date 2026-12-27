import type { StatSection } from '../../types';
import { shared, sharedCharts } from './shared';

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared["GDP"], note: "The economy shrank by most of its size between 2013 and 2020, and has grown slowly since." },
{ ...shared["GDP per capita"], note: "GDP divided by population, in euros. Official data are patchy, so treat it with care." },
{ ...shared["GDP growth"], note: "Change in output after inflation." },
{ ...shared["Unemployment"], note: "International modelled measure. Much work is informal." },
{ ...shared["Inflation"], note: "Consumer prices, annual average. Far below the hyperinflation of the late 2010s." },
{ ...shared["Exports"], note: "Goods and services. Oil makes up most of it." },
{ label: "Public debt", value: "No comparable figure", note: "No current official figure is published. Much of the debt has been in default since 2017.", confidence: 'official', },
shared['Budget balance'],
{ label: "Credit rating", value: "C", year: "2026", note: "Moody’s lowest grade, on certain government bonds, held while the default is unresolved. A restructuring was announced in 2026.", confidence: 'official', source: { name: "Bloomberg Línea: Moody’s rating of Venezuelan bonds", url: "https://www.bloomberglinea.com/mercados/bonos-de-venezuela-mantienen-la-calificacion-mas-baja-de-moodys-ante-default-sin-resolver/" }, },
{ label: "Currency", value: "Bolívar", note: "Redenominated in 2008, 2018 and 2021, dropping fourteen zeros in all. US dollars are widely used in daily life.", confidence: 'official', source: { name: "Wikipedia: Venezuelan bol%C3%ADvar", url: "https://en.wikipedia.org/wiki/Venezuelan_bol%C3%ADvar" }, },
] },
{ title: 'Spending', stats: [
{ ...shared["Military spending"], note: "The latest comparable figure is from 2017." },
{ ...shared["Education spending"], note: "Public spending." },
{ ...shared["Health spending"], note: "Public and private together." },
] },
{ title: 'Industry & trade', stats: [], bars: [
{ title: 'What it makes', pie: true, confidence: 'official', note: 'No recent official split of output by sector is available on a comparable basis.', segments: [] },
{ title: 'What it exports', pie: true, year: '2013', confidence: 'computed', source: { name: "World Bank: shares of merchandise exports", url: "https://data.worldbank.org/indicator/TX.VAL.FUEL.ZS.UN?locations=VE" }, note: 'Goods only. 2013 is the latest year reported; oil still dominates.', segments: [
{ label: 'Oil, gas & fuels', value: 97.7, color: '#8c3b2e' },
{ label: 'Manufactured goods', value: 1.8, color: '#4f6b7a' },
{ label: 'Ores & metals', value: 0.4, color: '#a8a27a' },
{ label: 'Other goods', value: 0.1, color: '#d8cdb0' },
] },
] },
{ title: 'Energy', stats: [
{ ...shared["Power produced"], note: "Electricity generated. The grid has suffered large blackouts, notably in 2019." },
{ ...shared["Power per capita"], note: "Electricity generated divided by residents." },
{ ...shared["Renewable electricity"], note: "Nearly all from hydroelectric dams." },
{ ...shared["Energy use per capita"], note: "All primary energy (power, heating, transport and industry), divided by residents." },
shared['CO2 per capita'],
{ label: "Top power source", value: "Hydro, 91.1%", year: "2024", note: "Much of it comes from the Guri dam on the Caroní River. Gas is next with 4.5%.", confidence: 'official', source: { name: "Our World in Data energy dataset (Ember, Energy Institute)", url: "https://github.com/owid/energy-data" }, },
{ label: "Nuclear reactors", value: "None", year: "2026", note: "Venezuela has no nuclear power plants.", confidence: 'official', source: { name: "Wikipedia: Nuclear power by country", url: "https://en.wikipedia.org/wiki/Nuclear_power_by_country" }, },
{ ...shared["Power imports"], note: "Practically none." },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
] },
{ title: 'Great companies', companies: [
{ name: "PDVSA", initials: "PV", color: "#b23a2e", sector: "Oil and gas", figure: "€16.2 bn", figureLabel: "oil sales abroad 2024", detail: "State oil company and the main earner of foreign money", note: "Sales abroad of 17.5 billion US dollars, as reported from company data; not total revenue. Converted at 1.08 US dollars per euro, the 2024 average. Since January 2026 the United States has had a large say over oil sales.", confidence: 'estimate', source: { name: "Bloomberg Law: PDVSA oil sales abroad in 2024 (Reuters)", url: "https://news.bloomberglaw.com/bankruptcy-law/pdvsa-oil-sales-abroad-reached-17-5b-in-2024-reuters" }, sourceName: "Reuters, via Bloomberg Law" },
{ name: "Empresas Polar", initials: "EP", color: "#c9a400", sector: "Food and drink", figure: "1941", figureLabel: "founded", detail: "Family-owned maker of maize flour, beer and many foods", note: "It is privately held and does not publish its revenue.", confidence: 'official', source: { name: "Wikipedia: Empresas Polar", url: "https://en.wikipedia.org/wiki/Empresas_Polar" }, sourceName: "Wikipedia: Empresas Polar" },
{ name: "Banco de Venezuela", initials: "BV", color: "#8b1e2d", sector: "Banking", figure: "1890", figureLabel: "founded", detail: "Large state-owned bank", note: "No comparable revenue figure is published.", confidence: 'official', source: { name: "Wikipedia: Banco de Venezuela", url: "https://en.wikipedia.org/wiki/Banco_de_Venezuela" }, sourceName: "Wikipedia: Banco de Venezuela" },
{ name: "CANTV", initials: "CA", color: "#1f4e8c", sector: "Telephone and internet", figure: "1930", figureLabel: "founded", detail: "State-owned telephone company", note: "No comparable revenue figure is published.", confidence: 'official', source: { name: "Wikipedia: CANTV", url: "https://en.wikipedia.org/wiki/CANTV" }, sourceName: "Wikipedia: CANTV" },
{ name: "Sidor", initials: "SI", color: "#4a5560", sector: "Steel", figure: "1962", figureLabel: "plant opened", detail: "State steelworks on the Orinoco", note: "No comparable revenue figure is published.", confidence: 'official', source: { name: "Wikipedia: Sidor", url: "https://en.wikipedia.org/wiki/Sidor" }, sourceName: "Wikipedia: Sidor" },
], shareTitle: 'Their share of the economy', intro: 'Few large firms publish accounts, so these are well-known companies rather than a ranking by revenue.', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No comparable official split by firm size was found.', segments: [] },
], stats: [
{ label: "Top 5 firms", value: "No comparable figure", note: "Most large firms, public and private, do not publish their revenue.", confidence: 'official', },
{ label: "Large firms", value: "No comparable figure", note: "No official share of output by firm size on a comparable basis was found.", confidence: 'official', },
] },
];
