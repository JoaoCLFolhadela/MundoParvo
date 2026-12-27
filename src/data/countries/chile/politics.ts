import type { Politics, Leader } from '../../types';
// Portrait from Wikimedia Commons
import kast from './portraits/kast.jpg';

const KAST: Omit<Leader, 'title'> = { name: 'José Antonio Kast', since: '11 March 2026', portrait: kast, portraitCredit: 'Unknown author Unknown author, CC BY 3.0 cl', bio: 'Born in 1966, a lawyer who sat in the Chamber of Deputies from 2002 to 2018. He founded the Republican Party and won the December 2025 runoff on his third run for president.', wiki: 'https://en.wikipedia.org/wiki/Jos%C3%A9_Antonio_Kast' };

export const politics: Politics = {
system: 'Presidential republic',
systemDefinition: 'The President is elected by the people for four years, cannot run for an immediate second term, and is both head of state and head of government. Congress has two houses, the Chamber of Deputies and the Senate.',
headOfState: { title: 'President', ...KAST },
headOfGovernment: { title: 'President', party: 'Republican Party', ...KAST },
power: { holders: [
{ name: 'President', role: 'Heads state and government', detail: 'Appoints ministers and alone may propose many spending bills.' },
{ name: 'National Congress', role: 'Makes the laws', detail: 'No camp has a safe majority, so the government must bargain. It sits in Valparaíso.' },
{ name: 'Constitutional Court', role: 'Guards the constitution', detail: 'Can strike down bills and laws.' },
{ name: 'Central Bank', role: 'Sets interest rates', detail: 'Independent of the government.' },
{ name: 'Comptroller General', role: 'Audits the state', detail: 'Checks that government acts and spending are lawful.' },
], source: { name: 'Political Constitution of Chile', url: 'https://www.bcn.cl/leychile/navegar?idNorma=242302' } },
parliament: { name: 'Chamber of Deputies', seats: 155, lastElection: 'November 2025', nextElection: 'November 2029',
source: { name: 'La Tendencia: seats by party, 2026–2030', url: 'https://latendencia.cl/congreso-de-chile-2026-cuantos-diputados-y-senadores-tiene-cada-partido/' },
parties: [
{ short: 'PC', spectrum: -3, name: 'Communist Party', seats: 11, color: '#8b0000', ideology: 'Left: communist' },
{ short: 'FA', spectrum: -2, name: 'Broad Front', seats: 17, color: '#cc3355', ideology: 'Left: the party of former president Boric' },
{ short: 'AH', spectrum: -2, name: 'Humanist Action', seats: 1, color: '#e86e25', ideology: 'Left, humanist' },
{ short: 'PS', spectrum: -1, name: 'Socialist Party', seats: 11, color: '#cc0000', ideology: 'Centre-left' },
{ short: 'PPD', spectrum: -1, name: 'Party for Democracy', seats: 9, color: '#f28c28', ideology: 'Centre-left' },
{ short: 'PR', spectrum: -1, name: 'Radical Party', seats: 2, color: '#a0522d', ideology: 'Centre-left' },
{ short: 'FRVS', spectrum: -1, name: 'Green Regionalist Social Federation', seats: 2, color: '#3d9b35', ideology: 'Greens and regions' },
{ short: 'PL', spectrum: 0, name: 'Liberal Party', seats: 3, color: '#f2c14e', ideology: 'Centre: liberal' },
{ short: 'DC', spectrum: 0, name: 'Christian Democratic Party', seats: 8, color: '#2a6fb0', ideology: 'Centre, Christian democrat' },
{ short: 'Ind', spectrum: 0, name: 'Independent', seats: 1, color: '#999999', ideology: 'Elected outside any pact' },
{ short: 'PDG', spectrum: 0, name: 'Party of the People', seats: 14, color: '#2eacb2', ideology: 'Populist, outside both camps' },
{ short: 'Dem', spectrum: 1, name: 'Democrats', seats: 1, color: '#6cbf4b', ideology: 'Centre to centre-right' },
{ short: 'Evópoli', spectrum: 1, name: 'Political Evolution', seats: 2, color: '#00a3d9', ideology: 'Liberal centre-right', inGovernment: true },
{ short: 'RN', spectrum: 1, name: 'National Renewal', seats: 13, color: '#254aa5', ideology: 'Centre-right', inGovernment: true },
{ short: 'UDI', spectrum: 2, name: 'Independent Democratic Union', seats: 18, color: '#1c2e6e', ideology: 'Right: conservative', inGovernment: true },
{ short: 'PSC', spectrum: 2, name: 'Social Christian Party', seats: 3, color: '#4b6b4b', ideology: 'Conservative, close to evangelicals', inGovernment: true },
{ short: 'Rep', spectrum: 2, name: 'Republican Party', seats: 31, color: '#0b3d6b', ideology: 'Right: national conservative', inGovernment: true },
{ short: 'PNL', spectrum: 3, name: 'National Libertarian Party', seats: 8, color: '#d9b23d', ideology: 'Hard right, free-market' },
] },
ideas: [
{ title: 'A turn to the right', text: 'Kast won the 2025 runoff with 58% against Jeannette Jara of the Communist Party.' },
{ title: 'Crime and safety', text: 'Organised crime and public safety top the list of worries.' },
{ title: 'Migration', text: 'Congress passed faster expulsion rules in October 2026, after years of rapid arrivals.' },
{ title: 'The constitution', text: 'Voters rejected two proposed new constitutions, in 2022 and 2023, so the 1980 text remains.' },
{ title: 'Public finances', text: 'The government wants to curb spending and speed up growth.' },
{ title: 'The Mapuche south', text: 'Land disputes and violence in Araucanía remain unsettled.' },
],
laws: [
{ topic: 'Same-sex marriage', status: 'legal', since: '2022', summary: 'Marriage and adoption have been open to same-sex couples since March 2022.', confidence: 'official' },
{ topic: 'Abortion', status: 'restricted', since: '2017', summary: 'Legal only if the woman’s life is at risk, the foetus cannot survive, or after rape. A bill to allow it up to 14 weeks has not become law.', confidence: 'official' },
{ topic: "Women's rights", status: 'legal', since: '2024', summary: 'The constitution guarantees equality before the law, and a 2024 law sets out wide protection against violence towards women.', confidence: 'official' },
{ topic: 'Gender self-identification', status: 'legal', since: '2019', summary: 'Adults may change name and sex on records without surgery. Those aged 14 to 17 need a family court.', confidence: 'official' },
{ topic: 'Assisted dying', status: 'banned', summary: 'Euthanasia is not legal. A bill passed by the Chamber has stalled in the Senate.', confidence: 'official' },
{ topic: 'Drug possession', status: 'restricted', since: '2005', summary: 'Private use is not a crime, but use or possession in public is an offence, and selling is a crime.', confidence: 'official' },
{ topic: 'Face coverings', status: 'legal', summary: 'No ban on religious face veils. A bill against hiding faces to commit crimes passed the Chamber in 2026.', confidence: 'estimate' },
{ topic: 'Citizenship', status: 'legal', summary: 'Anyone born in Chile is a citizen, with narrow exceptions for children of passing foreigners and foreign officials. Naturalisation usually takes five years of residence.', confidence: 'official' },
{ topic: 'Family reunification', status: 'legal', since: '2022', summary: 'The migration law lets residents apply for partners and close relatives.', confidence: 'official' },
{ topic: 'Death penalty', status: 'banned', since: '2001', summary: 'Abolished for ordinary crimes; military law still allows it in wartime.', confidence: 'official' },
],
lawSources: [
{ name: 'Library of Congress of Chile: Ley Chile', url: 'https://www.bcn.cl/leychile/' },
{ name: 'Wikipedia: Same-sex marriage in Chile', url: 'https://en.wikipedia.org/wiki/Same-sex_marriage_in_Chile' },
{ name: 'Wikipedia: Abortion in Chile', url: 'https://en.wikipedia.org/wiki/Abortion_in_Chile' },
{ name: 'Wikipedia: Cannabis in Chile', url: 'https://en.wikipedia.org/wiki/Cannabis_in_Chile' },
{ name: 'Wikipedia: Chilean nationality law', url: 'https://en.wikipedia.org/wiki/Chilean_nationality_law' },
{ name: 'BioBioChile: euthanasia bill', url: 'https://www.biobiochile.cl/noticias/nacional/chile/2026/01/09/ley-de-eutanasia-en-punto-muerto-en-el-senado-pese-a-urgencia-inmediata-del-gobierno.shtml' },
],
};
