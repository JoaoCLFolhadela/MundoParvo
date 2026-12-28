import type { Politics, Leader } from '../../types';
// Portrait from Wikimedia Commons
import abinader from './portraits/abinader.jpg';

const ABINADER: Omit<Leader, 'title'> = { name: 'Luis Abinader', since: '16 August 2020', portrait: abinader, portraitCredit: 'Dra. Etty Chaer, CC BY-SA 4.0', bio: 'Born in 1967, he is an economist who managed his family’s business group before politics. He ran for president in 2016, won in 2020 and was re-elected in 2024, and has chaired his party since September 2026.', wiki: 'https://en.wikipedia.org/wiki/Luis_Abinader' };
const CH = { name: 'Wikipedia: Chamber of Deputies of the Dominican Republic', url: 'https://en.wikipedia.org/wiki/Chamber_of_Deputies_of_the_Dominican_Republic' };

export const politics: Politics = {
system: 'Presidential republic',
systemDefinition: 'The President is elected by the people and is both head of state and head of government. Congress has two houses, the Chamber of Deputies and the Senate.',
headOfState: { title: 'President', ...ABINADER },
headOfGovernment: { title: 'President', party: 'Modern Revolutionary Party', ...ABINADER },
power: { holders: [
{ name: 'President', role: 'Heads state and government', detail: 'Names ministers and commands the armed forces. Limited to two terms.' },
{ name: 'Vice President', role: 'Deputy', detail: 'Raquel Peña, in office since 2020.' },
{ name: 'National Congress', role: 'Makes the laws', detail: 'The governing party holds large majorities in both houses.' },
{ name: 'Constitutional Court', role: 'Guards the constitution', detail: 'Thirteen judges whose rulings bind all authorities.' },
{ name: 'Central Electoral Board', role: 'Runs elections', detail: 'Also keeps the civil registry.' },
], source: { name: 'CIA World Factbook: Dominican Republic', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/dr.json' } },
parliament: { name: 'Chamber of Deputies', seats: 190, lastElection: 'May 2024', nextElection: 'May 2028',
source: CH,
parties: [
{ short: 'PRM', spectrum: 0, name: 'Modern Revolutionary Party', seats: 140, color: '#1f6fd1', ideology: 'Centre: reform and business-friendly', inGovernment: true },
{ short: 'DxC', spectrum: 0, name: 'Dominicans for Change', seats: 2, color: '#e07b24', ideology: 'Centre, allied with the government', inGovernment: true },
{ short: 'ALPAIS', spectrum: 0, name: 'Country Alliance', seats: 1, color: '#7a9a3a', ideology: 'Centre, allied with the government', inGovernment: true },
{ short: 'PCR', spectrum: 0, name: 'Civic Renovation Party', seats: 1, color: '#4aa3a2', ideology: 'Centre, allied with the government', inGovernment: true },
{ short: 'PLR', spectrum: 1, name: 'Liberal Reformist Party', seats: 1, color: '#c94f4f', ideology: 'Centre-right, allied with the government', inGovernment: true },
{ short: 'PRSC', spectrum: 1, name: 'Social Christian Reformist Party', seats: 1, color: '#b0302a', ideology: 'Centre-right, Christian democratic', inGovernment: true },
{ short: 'FP', spectrum: -1, name: 'People’s Force', seats: 28, color: '#1f8a4c', ideology: 'Centre-left: the party of former President Leonel Fernández' },
{ short: 'PLD', spectrum: 0, name: 'Dominican Liberation Party', seats: 13, color: '#6b3fa0', ideology: 'Centre: governed from 2004 to 2020' },
{ short: 'PRD', spectrum: -1, name: 'Dominican Revolutionary Party', seats: 1, color: '#d9d2c0', ideology: 'Centre-left, historic party' },
{ short: 'PQDC', spectrum: 2, name: 'Quisqueyano Christian Democratic Party', seats: 1, color: '#8a6d3b', ideology: 'Christian conservative' },
{ short: 'Ind', spectrum: 0, name: 'Independent', seats: 1, color: '#9a9a9a', ideology: 'No party' },
] },
ideas: [
{ title: 'The Haitian border', text: 'Turmoil in Haiti has brought a border wall and mass deportations, criticised by rights groups.' },
{ title: 'Crime and safety', text: 'Police reform and violent crime stay high among voters’ concerns.' },
{ title: 'Corruption', text: 'Abinader campaigned against graft, and former officials have been prosecuted.' },
{ title: 'Electricity', text: 'Blackouts and losses at the state power distributors are a long-running problem.' },
{ title: 'Cost of living', text: 'Food prices and low informal pay weigh on many households.' },
{ title: 'Looking to 2028', text: 'The President cannot run again, so his party must choose a successor.' },
],
laws: [
{ topic: 'Same-sex marriage', status: 'banned', since: '2010', summary: 'The constitution defines marriage as between a man and a woman.', confidence: 'official' },
{ topic: 'Abortion', status: 'banned', since: '2026', summary: 'Banned in all cases under the new penal code, as under the old one. A challenge has been brought before the Constitutional Court.', confidence: 'official' },
{ topic: "Women's rights", status: 'legal', since: '2010', summary: 'The constitution guarantees equality. Child marriage was banned in 2021.', confidence: 'official' },
{ topic: 'Gender self-identification', status: 'banned', summary: 'There is no legal way to change the sex recorded on documents by self-declaration.', confidence: 'estimate' },
{ topic: 'Assisted dying', status: 'banned', summary: 'Euthanasia and assisted suicide are not permitted.', confidence: 'estimate' },
{ topic: 'Drug possession', status: 'banned', since: '1988', summary: 'Possession of illegal drugs, cannabis included, is a crime.', confidence: 'official' },
{ topic: 'Face coverings', status: 'legal', summary: 'No national ban on religious face veils was found.', confidence: 'estimate' },
{ topic: 'Citizenship', status: 'restricted', since: '2010', summary: 'Passed on by a Dominican parent. Children born to foreigners without legal residence do not get it. Naturalisation takes about two years of residence.', confidence: 'official' },
{ topic: 'Family reunification', status: 'legal', since: '2004', summary: 'The migration law lets legal residents’ close relatives apply to join them.', confidence: 'estimate' },
{ topic: 'Death penalty', status: 'banned', since: '1966', summary: 'The constitution forbids it.', confidence: 'official' },
],
lawSources: [
{ name: 'Constitution of the Dominican Republic', url: 'https://www.constituteproject.org/constitution/Dominican_Republic_2015' },
{ name: 'Catholic World Report: new penal code', url: 'https://www.catholicworldreport.com/2025/08/22/new-pro-life-penal-code-comes-into-effect-in-the-dominican-republic-in-2026/' },
{ name: 'CIA World Factbook: Dominican Republic', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/dr.json' },
],
};
