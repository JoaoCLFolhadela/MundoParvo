import type { StatSection } from '../../types';
import { shared, sharedCharts } from './shared';

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared['GDP'], note: 'World Bank figure in euros.' },
{ ...shared['GDP per capita'], note: 'GDP divided by population, in euros.' },
{ ...shared['GDP growth'], note: 'Change in output after inflation.' },
{ ...shared['Unemployment'], note: 'International measure. Much work is informal.' },
{ ...shared['Inflation'], note: 'Consumer prices, annual average. No later yearly figure is in the World Bank series.' },
{ ...shared['Exports'], note: 'Goods and services. Gold, tobacco and minerals lead.' },
{ ...shared['Public debt'], note: 'Old arrears keep the country cut off from much new lending.' },
shared['Budget balance'],
{ label: 'Credit rating', value: 'Not rated', year: '2026', note: 'The three large rating agencies publish no grade for the government.', confidence: 'estimate', source: { name: 'Wikipedia: List of countries by credit rating', url: 'https://en.wikipedia.org/wiki/List_of_countries_by_credit_rating' } },
{ label: 'Currency', value: 'Zimbabwe Gold (ZiG)', year: '2024', note: 'Launched in April 2024 and backed by gold and foreign reserves. The US dollar is also widely used.', confidence: 'official', source: { name: 'Wikipedia: Zimbabwe Gold', url: 'https://en.wikipedia.org/wiki/Zimbabwe_Gold' } },
] },
{ title: 'Spending', stats: [
{ ...shared['Military spending'], note: 'Spending on the armed forces.' },
{ ...shared['Education spending'], note: 'Public spending on schools and universities.' },
{ ...shared['Health spending'], note: 'Public and private together.' },
] },
{ title: 'Industry & trade', stats: [], bars: [
{ title: 'What it makes', pie: true, year: '2025', confidence: 'computed', source: { name: 'World Bank: value added by sector', url: 'https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=ZW' }, note: 'Shares of gross value added, rescaled from World Bank shares of GDP. Other industry is mining, energy and building.', segments: [
{ label: 'Farming & fishing', value: 11.8, color: '#6f7a5a' },
{ label: 'Manufacturing', value: 17.8, color: '#8c3b2e' },
{ label: 'Mining, energy & building', value: 22.7, color: '#a8a27a' },
{ label: 'Services', value: 47.7, color: '#d8cdb0' },
] },
{ title: 'What it exports', pie: true, year: '2025', confidence: 'computed', source: { name: 'World Bank: shares of merchandise exports', url: 'https://data.worldbank.org/indicator/TX.VAL.FOOD.ZS.UN?locations=ZW' }, note: 'Goods only; services are left out. Other goods is largely gold. Food includes sugar; tobacco counts here too.', segments: [
{ label: 'Ores & metals', value: 25.7, color: '#a8a27a' },
{ label: 'Food, drink & tobacco', value: 16.7, color: '#6f7a5a' },
{ label: 'Manufactured goods', value: 6.7, color: '#4f6b7a' },
{ label: 'Oil, gas & fuels', value: 2.4, color: '#8c3b2e' },
{ label: 'Timber & raw farm goods', value: 0.6, color: '#c98b3a' },
{ label: 'Other goods', value: 47.9, color: '#d8cdb0' },
] },
] },
{ title: 'Energy', stats: [
{ ...shared['Power produced'], note: 'Electricity generated.' },
{ ...shared['Power per capita'], note: 'Electricity generated divided by residents.' },
{ ...shared['Renewable electricity'], note: 'Almost all from the Kariba dam, so droughts bring power cuts.' },
{ ...shared['Energy use per capita'], note: 'All primary energy (power, heating, transport and industry), divided by residents.' },
shared['CO2 per capita'],
{ label: 'Top power source', value: 'Hydro, 55.6%', year: '2024', note: 'Coal, mostly burnt at Hwange, comes next.', confidence: 'official', source: { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' } },
{ label: 'Nuclear reactors', value: 'None', year: '2026', note: 'No nuclear power station operates or is being built.', confidence: 'official', source: { name: 'World Nuclear Association: nuclear power in the world', url: 'https://world-nuclear.org/information-library/current-and-future-generation/nuclear-power-in-the-world-today' } },
{ ...shared['Power imports'], note: 'Bought from neighbouring countries through the southern African grid.' },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
] },
{ title: 'Great companies', companies: [
{ name: 'Delta Corporation', initials: 'DC', color: '#a5611c', sector: 'Beer and soft drinks', figure: '€0.9 bn', figureLabel: 'revenue, year to March 2026', detail: 'The country’s largest brewer and bottler', note: 'Reported as having passed 1 billion US dollars. Converted at 1.13 US dollars per euro.', confidence: 'estimate', source: { name: 'NewsDay: Delta revenue crosses US$1 billion', url: 'https://www.newsday.co.zw/business/article/200055346/delta-revenue-crosses-us1-billion-mark-as-profits-and-volumes-surge' }, sourceName: 'NewsDay' },
{ name: 'Innscor Africa', initials: 'IA', color: '#2f6b5a', sector: 'Food and manufacturing', figure: '€0.9 bn', figureLabel: 'revenue, year to June 2025', detail: 'Bread, meat, flour and household goods', note: 'Reported as having passed 1 billion US dollars. Converted at 1.13 US dollars per euro.', confidence: 'estimate', source: { name: 'Financial Gazette: Innscor breaks US$1 billion revenue mark', url: 'https://fingaz.co.zw/2025/09/28/innscor-breaks-us1-billion-revenue-mark/amp/' }, sourceName: 'Financial Gazette' },
{ name: 'Econet Wireless Zimbabwe', initials: 'EW', color: '#254aa5', sector: 'Telecoms', figure: '€740 m', figureLabel: 'revenue, year to February 2026', detail: 'The largest mobile network, with the EcoCash money service', note: 'Revenue 22.2 billion ZiG, converted at about 30 ZiG per euro.', confidence: 'estimate', source: { name: 'TechAfrica News: Econet revenue rises to ZWG 22.2 billion', url: 'https://techafricanews.com/2026/06/19/econet-wireless-zimbabwe-posts-profit-turnaround-revenue-rises-to-zwg-22-2-billion/' }, sourceName: 'TechAfrica News' },
], shareTitle: 'Their share of the economy', intro: 'A few of the largest listed firms. Mining houses and state companies are not all covered.', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No comparable official split by firm size was found.', segments: [] },
], stats: [
{ label: 'Top 5 firms', value: 'No comparable figure', note: 'Yearly revenues for the five largest firms could not all be confirmed.', confidence: 'unavailable' },
{ label: 'Large firms', value: 'No comparable figure', note: 'No official share of output by firm size on a comparable basis was found.', confidence: 'unavailable' },
] },
];
