import type { Politics, Leader } from '../../types';
import mutharika from './portraits/mutharika.jpg';

const PETER: Omit<Leader, 'title'> = { name: 'Peter Mutharika', since: '4 October 2025', portrait: mutharika, portraitCredit: 'DFID - UK Department for International Development, CC BY 2.0', bio: 'Born in 1940, he is a law professor who taught for decades in the United States. He was president from 2014 to 2020, lost the rerun election of 2020 and won back the office in September 2025. His brother Bingu was president before him.', wiki: 'https://en.wikipedia.org/wiki/Peter_Mutharika' };

export const politics: Politics = {
system: 'Presidential republic',
systemDefinition: 'The President is elected by the people and is both head of state and head of government. A single house, the National Assembly, makes the laws.',
headOfState: { title: 'President', ...PETER },
headOfGovernment: { title: 'President', party: 'Democratic Progressive Party', ...PETER },
power: { holders: [
{ name: 'President', role: 'Heads state and government', detail: 'Elected for five years, appoints the cabinet and commands the army.' },
{ name: 'Vice President', role: 'Deputy and successor', detail: 'Jane Ansah, a former judge, elected on the same ticket.' },
{ name: 'National Assembly', role: 'Makes the laws', detail: 'No party has a majority, so the government needs independents and allies.' },
{ name: 'Courts', role: 'Guard the constitution', detail: 'In 2020 the judges annulled a presidential election.' },
{ name: 'Traditional chiefs', role: 'Local authority', detail: 'They settle disputes, allocate customary land and carry weight at elections.' },
], source: { name: 'Constitution of Malawi', url: 'https://www.constituteproject.org/constitution/Malawi_2017' } },
parliament: { name: 'National Assembly', seats: 229, lastElection: 'September 2025', nextElection: 'September 2030',
source: { name: 'Wikipedia: 2025 Malawian general election, with the March 2026 by-elections from the Electoral Commission', url: 'https://en.wikipedia.org/wiki/2025_Malawian_general_election' },
parties: [
{ short: 'UTM', spectrum: 0, name: 'United Transformation Movement', seats: 9, color: '#1daf8a', ideology: 'Centre, reform-minded' },
{ short: 'MCP', spectrum: 0, name: 'Malawi Congress Party', seats: 53, color: '#c8102e', ideology: 'The old ruling party of Banda, now in opposition' },
{ short: 'PP', spectrum: 0, name: 'People’s Party', seats: 3, color: '#ff7f00', ideology: 'Joyce Banda’s party' },
{ short: 'AFORD', spectrum: 0, name: 'Alliance for Democracy', seats: 3, color: '#25a9d0', ideology: 'Strongest in the north', inGovernment: true },
{ short: 'DPP', spectrum: 0, name: 'Democratic Progressive Party', seats: 79, color: '#1e70c8', ideology: 'Mutharika’s party', inGovernment: true },
{ short: 'UDF', spectrum: 1, name: 'United Democratic Front', seats: 4, color: '#d9b23d', ideology: 'Centre-right, founded by Muluzi' },
{ short: 'PDP', spectrum: 0, name: 'People’s Development Party', seats: 1, color: '#262f72', ideology: 'Small party' },
{ short: 'FP', spectrum: 0, name: 'Freedom Party', seats: 1, color: '#9caa24', ideology: 'Small party' },
{ short: 'NDP', spectrum: 0, name: 'National Democratic Party', seats: 1, color: '#6b3fa0', ideology: 'Small party' },
{ short: 'Ind', spectrum: 0, name: 'Independents', seats: 73, color: '#999999', ideology: 'No party; many back the government' },
{ short: 'Vacant', spectrum: 0, name: 'Vacant seats', seats: 2, color: '#dddddd', ideology: 'Awaiting by-elections' },
] },
ideas: [
{ title: 'Cost of living', text: 'Very high inflation and dear maize dominated the 2025 election.' },
{ title: 'Fuel and foreign money', text: 'Shortages of foreign currency bring queues for fuel and imported goods.' },
{ title: 'Food security', text: 'Droughts, floods and costly fertiliser leave many households short of maize.' },
{ title: 'Debt', text: 'High public debt limits what any government can spend.' },
{ title: 'Corruption', text: 'Scandals such as the 2013 Cashgate affair still shadow politics.' },
{ title: 'A swinging pendulum', text: 'Voters turned out the governing side in both 2020 and 2025.' },
],
laws: [
{ topic: 'Same-sex marriage', status: 'banned', summary: 'Marriage is between a man and a woman, and same-sex acts are crimes. The Constitutional Court upheld the ban in 2024.', confidence: 'official' },
{ topic: 'Abortion', status: 'restricted', since: '1930', summary: 'A crime except to save the woman’s life.', confidence: 'official' },
{ topic: "Women's rights", status: 'legal', since: '2013', summary: 'The constitution and the 2013 Gender Equality Act bar discrimination, and the marriage age is 18. Practice often falls short.', confidence: 'official' },
{ topic: 'Gender self-identification', status: 'banned', summary: 'There is no way to change legal sex.', confidence: 'estimate' },
{ topic: 'Assisted dying', status: 'banned', summary: 'Helping someone die is a crime.', confidence: 'estimate' },
{ topic: 'Drug possession', status: 'banned', since: '2020', summary: 'Recreational drugs are illegal. A 2020 law allows licensed growing of cannabis for medicine and industry only.', confidence: 'official' },
{ topic: 'Face coverings', status: 'legal', summary: 'No national ban on religious face veils.', confidence: 'estimate' },
{ topic: 'Citizenship', status: 'restricted', since: '2019', summary: 'Passes through a Malawian parent. Dual nationality has been allowed since 2019.', confidence: 'official' },
{ topic: 'Family reunification', status: 'restricted', summary: 'Partners and children of citizens and permit holders may apply for residence, at the authorities’ discretion.', confidence: 'estimate' },
{ topic: 'Death penalty', status: 'restricted', since: '1992', summary: 'Still in law for murder and treason, but no one has been executed since 1992.', confidence: 'official' },
],
lawSources: [
{ name: 'Amnesty International: ban on same-sex conduct upheld', url: 'https://www.amnesty.org/en/latest/news/2024/06/malawi-decision-to-uphold-ban-on-consensual-same-sex-conduct-is-a-bitter-setback-for-human-rights/' },
{ name: 'Wikipedia: Abortion in Malawi', url: 'https://en.wikipedia.org/wiki/Abortion_in_Malawi' },
{ name: 'Wikipedia: Capital punishment in Malawi', url: 'https://en.wikipedia.org/wiki/Capital_punishment_in_Malawi' },
{ name: 'Wikipedia: Cannabis in Malawi', url: 'https://en.wikipedia.org/wiki/Cannabis_in_Malawi' },
{ name: 'Wikipedia: Malawian nationality law', url: 'https://en.wikipedia.org/wiki/Malawian_nationality_law' },
],
};
