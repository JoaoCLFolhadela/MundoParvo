import type { Politics, Leader } from '../../types';
// Portrait from Wikimedia Commons
import asfura from './portraits/asfura.jpg';

const ASFURA: Omit<Leader, 'title'> = { name: 'Nasry Asfura', since: '27 January 2026', portrait: asfura, portraitCredit: 'DHSgov, Public domain', bio: 'Born in 1958, he is a construction businessman of the National Party and was mayor of Tegucigalpa from 2014 to 2022. He narrowly won the November 2025 election.', wiki: 'https://en.wikipedia.org/wiki/Nasry_Asfura' };

export const politics: Politics = {
system: 'Presidential republic',
systemDefinition: 'The President is elected by the people for four years, by the most votes in a single round, and is both head of state and head of government. A one-house National Congress makes the laws.',
headOfState: { title: 'President', ...ASFURA },
headOfGovernment: { title: 'President', party: 'National Party', ...ASFURA },
power: { holders: [
{ name: 'President', role: 'Heads state and government', detail: 'Names the ministers and commands the armed forces.' },
{ name: 'National Congress', role: 'Makes the laws', detail: 'It also picks the Supreme Court, the attorney general and other top officials.' },
{ name: 'Supreme Court', role: 'Highest court', detail: 'Fifteen judges, chosen by Congress for seven years.' },
{ name: 'Armed Forces', role: 'Guard order and elections', detail: 'They handle ballot material and have long had political weight.' },
{ name: 'Business families', role: 'Economic weight', detail: 'A few groups own much of banking, industry and the media.' },
], source: { name: 'Constitution of Honduras (1982)', url: 'https://www.tsc.gob.hn/biblioteca/index.php/constituciones' } },
parliament: { name: 'National Congress', seats: 128, lastElection: 'November 2025', nextElection: 'November 2029',
source: { name: 'Wikipedia: 2025 Honduran general election', url: 'https://en.wikipedia.org/wiki/2025_Honduran_general_election' },
parties: [
{ short: 'LIBRE', spectrum: -2, name: 'Liberty and Refoundation', seats: 35, color: '#c8102e', ideology: 'Left: the party of former president Xiomara Castro' },
{ short: 'PINU', spectrum: -1, name: 'Innovation and Unity Party', seats: 2, color: '#e8871e', ideology: 'Centre-left, social democratic' },
{ short: 'PL', spectrum: 0, name: 'Liberal Party', seats: 41, color: '#d9342b', ideology: 'Centre to centre-right, one of the two old parties' },
{ short: 'DC', spectrum: 1, name: 'Christian Democratic Party', seats: 1, color: '#2e8b57', ideology: 'Christian democracy' },
{ short: 'PN', spectrum: 2, name: 'National Party', seats: 49, color: '#1f4e9c', ideology: 'Conservative, the President’s party', inGovernment: true },
] },
ideas: [
{ title: 'A close and disputed vote', text: 'The 2025 presidential race was decided by less than one point, amid long delays and fraud claims.' },
{ title: 'No majority', text: 'The National Party is the largest in Congress but needs allies to pass laws.' },
{ title: 'Gangs and violence', text: 'Extortion by street gangs weighs on shops, buses and families.' },
{ title: 'Migration and money from abroad', text: 'Many work in the United States, and what they send home is about a quarter of the economy.' },
{ title: 'Corruption', text: 'Former president Juan Orlando Hernández was convicted of drug trafficking in the United States in 2024 and pardoned in 2025.' },
{ title: 'Public power company', text: 'The debts and losses of the state electricity firm strain the budget.' },
],
laws: [
{ topic: 'Same-sex marriage', status: 'banned', since: '2005', summary: 'The constitution forbids same-sex marriage and civil unions.', confidence: 'official' },
{ topic: 'Abortion', status: 'banned', since: '2021', summary: 'Banned in all cases, and the ban was strengthened in the constitution in 2021.', confidence: 'official' },
{ topic: "Women's rights", status: 'legal', since: '1982', summary: 'The constitution guarantees equality and a law targets domestic violence. The ban on the morning-after pill was lifted in 2023.', confidence: 'official' },
{ topic: 'Gender self-identification', status: 'banned', summary: 'There is no legal way to change the recorded sex, although an Inter-American Court ruling of 2021 called for one.', confidence: 'estimate' },
{ topic: 'Assisted dying', status: 'banned', summary: 'Euthanasia and helping a suicide are crimes.', confidence: 'estimate' },
{ topic: 'Drug possession', status: 'banned', summary: 'Possessing drugs is an offence; small amounts for own use may lead to treatment orders.', confidence: 'estimate' },
{ topic: 'Face coverings', status: 'legal', summary: 'No national ban on religious face veils.', confidence: 'estimate' },
{ topic: 'Citizenship', status: 'legal', summary: 'Given by birth in the country or to children of Hondurans. Naturalisation takes one to three years of residence, depending on origin.', confidence: 'official' },
{ topic: 'Family reunification', status: 'legal', summary: 'Partners and close relatives of citizens and residents can apply for residence.', confidence: 'estimate' },
{ topic: 'Death penalty', status: 'banned', since: '1956', summary: 'Abolished; the constitution forbids it.', confidence: 'official' },
],
lawSources: [
{ name: 'Constitution of Honduras (1982)', url: 'https://www.tsc.gob.hn/biblioteca/index.php/constituciones' },
{ name: 'Center for Reproductive Rights: Honduras abortion ban', url: 'https://reproductiverights.org/honduras-bans-abortion-amending-its-constitution/' },
{ name: 'CIA World Factbook: Honduras', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/ho.json' },
],
};
