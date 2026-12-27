import type { Politics, Leader } from '../../types';
// Portrait from Wikimedia Commons
import ruto from './portraits/ruto.jpg';

const RUTO: Omit<Leader, 'title'> = { name: 'William Ruto', since: '13 September 2022', portrait: ruto, portraitCredit: 'Government of Kenya, Public domain', bio: 'Born in 1966, he was an MP from 1997 and served as agriculture and higher education minister. He was deputy president from 2013 to 2022, then won the presidency with 50.5% of the vote.', wiki: 'https://en.wikipedia.org/wiki/William_Ruto' };

export const politics: Politics = {
system: 'Presidential republic',
systemDefinition: 'The President is elected by the people and is both head of state and head of government. Parliament has two houses, the National Assembly and the Senate. Much local power lies with 47 counties, each with an elected governor.',
headOfState: { title: 'President', ...RUTO },
headOfGovernment: { title: 'President', party: 'United Democratic Alliance', ...RUTO },
power: { holders: [
{ name: 'President', role: 'Heads state and government', detail: 'Commands the armed forces and names the cabinet, which the National Assembly must approve.' },
{ name: 'National Assembly', role: 'Makes laws and budgets', detail: 'Passes taxes and spending, and can impeach the president or deputy.' },
{ name: 'Senate', role: 'Speaks for the counties', detail: 'Handles county laws and money, and tries impeachments.' },
{ name: 'Supreme Court', role: 'Final court', detail: 'Decides presidential election disputes; it annulled the 2017 vote.' },
{ name: 'County governors', role: 'Run the counties', detail: 'Control health, farming and local roads in 47 counties.' },
], source: { name: 'Constitution of Kenya (2010)', url: 'https://en.wikipedia.org/wiki/Constitution_of_Kenya' } },
parliament: { name: 'National Assembly', seats: 349, lastElection: 'August 2022', nextElection: 'August 2027',
source: { name: 'Parliament of Kenya: members by party, 12 August 2026', url: 'https://www.parliament.go.ke/sites/default/files/2026-08/List%20of%20Members%20by%20Parties%2013th%20Parliament%20as%20at%2012082026_1.pdf' },
parties: [
{ short: 'ODM', spectrum: -1, name: 'Orange Democratic Movement', seats: 86, color: '#f28c28', ideology: 'Centre-left, long the party of Raila Odinga; now allied with the president', inGovernment: true },
{ short: 'Wiper', spectrum: -1, name: 'Wiper Democratic Movement', seats: 26, color: '#2a7fb8', ideology: 'Centre-left, led by Kalonzo Musyoka, in opposition' },
{ short: 'DAP-K', spectrum: -1, name: 'Democratic Action Party', seats: 5, color: '#8c6d46', ideology: 'Centre-left, strongest in the west' },
{ short: 'Jubilee', spectrum: 0, name: 'Jubilee Party', seats: 26, color: '#c8102e', ideology: 'Centre, the party of former president Uhuru Kenyatta' },
{ short: 'UDM', spectrum: 0, name: 'United Democratic Movement', seats: 7, color: '#6b8e23', ideology: 'Centre, strongest in the northeast' },
{ short: 'KANU', spectrum: 1, name: 'Kenya African National Union', seats: 6, color: '#7a1f1f', ideology: 'Conservative; ruled alone for decades' },
{ short: 'Ind', spectrum: 0, name: 'Independents', seats: 12, color: '#9a9a9a', ideology: 'No party' },
{ short: 'Others', spectrum: 0, name: 'Small parties', seats: 16, color: '#c9b99a', ideology: 'Many small parties with a few seats each' },
{ short: 'UDA', spectrum: 1, name: 'United Democratic Alliance', seats: 148, color: '#e0b400', ideology: 'Centre-right, the president’s party: small traders and farmers', inGovernment: true },
{ short: 'ANC', spectrum: 1, name: 'Amani National Congress', seats: 7, color: '#3a8f3a', ideology: 'Centre-right ally of the president', inGovernment: true },
{ short: 'Ford-K', spectrum: 0, name: 'FORD–Kenya', seats: 6, color: '#3d9b9b', ideology: 'Centre, ally of the president', inGovernment: true },
{ short: 'PAA', spectrum: 0, name: 'Pamoja African Alliance', seats: 3, color: '#5aa0d8', ideology: 'Coast regional party' },
] },
ideas: [
{ title: 'Cost of living', text: 'Prices and new taxes weigh on households and drive much of the anger at government.' },
{ title: 'Youth protests', text: 'In 2024 young protesters stormed parliament and forced a tax bill to be dropped. Many were killed by police.' },
{ title: 'A new alliance', text: 'After years as rivals, the president’s party and ODM now govern together and plan a joint 2027 campaign.' },
{ title: 'Debt', text: 'Repaying loans leaves little room for new spending.' },
{ title: 'Ethnic politics', text: 'Parties often rest on regional and ethnic support, and alliances shift.' },
{ title: 'Corruption', text: 'Graft scandals recur, and few senior figures are convicted.' },
],
laws: [
{ topic: 'Same-sex marriage', status: 'banned', since: '2010', summary: 'The constitution allows marriage only between a man and a woman. Sex between men is also a crime, a law the High Court upheld in 2019.', confidence: 'official' },
{ topic: 'Abortion', status: 'restricted', since: '2010', summary: 'Banned unless a trained health worker finds an emergency or a risk to the woman’s life or health, or another law allows it.', confidence: 'official' },
{ topic: "Women's rights", status: 'legal', since: '2010', summary: 'The constitution guarantees equality and bans discrimination. Seats are reserved for women, though gaps remain in practice.', confidence: 'official' },
{ topic: 'Gender self-identification', status: 'banned', summary: 'There is no legal way to change the sex on identity papers by declaration.', confidence: 'estimate' },
{ topic: 'Assisted dying', status: 'banned', summary: 'Euthanasia and helping a suicide are crimes.', confidence: 'estimate' },
{ topic: 'Drug possession', status: 'banned', since: '1994', summary: 'Holding illegal drugs, cannabis included, is a crime that can bring prison.', confidence: 'estimate' },
{ topic: 'Face coverings', status: 'legal', summary: 'No national ban on religious face veils.', confidence: 'estimate' },
{ topic: 'Citizenship', status: 'legal', since: '2010', summary: 'Passed on by a Kenyan parent, not by birth on the soil. Dual citizenship is allowed; naturalisation takes about seven years of residence.', confidence: 'official' },
{ topic: 'Family reunification', status: 'legal', since: '2011', summary: 'Partners and children of citizens and permit holders can apply for passes to live in Kenya.', confidence: 'estimate' },
{ topic: 'Death penalty', status: 'restricted', since: '2017', summary: 'Still in law, but no one has been executed since 1987 and the Supreme Court struck down the mandatory death sentence for murder.', confidence: 'official' },
],
lawSources: [
{ name: 'Constitution of Kenya (2010)', url: 'https://en.wikipedia.org/wiki/Constitution_of_Kenya' },
{ name: 'Human Rights Watch: 2019 High Court ruling', url: 'https://www.hrw.org/news/2019/05/24/kenya-court-upholds-archaic-anti-homosexuality-laws-0' },
{ name: 'Wikipedia: Abortion in Kenya', url: 'https://en.wikipedia.org/wiki/Abortion_in_Kenya' },
{ name: 'Wikipedia: LGBTQ rights in Kenya', url: 'https://en.wikipedia.org/wiki/LGBTQ_rights_in_Kenya' },
{ name: 'Wikipedia: Kenyan nationality law', url: 'https://en.wikipedia.org/wiki/Kenyan_nationality_law' },
{ name: 'Wikipedia: Capital punishment in Kenya', url: 'https://en.wikipedia.org/wiki/Capital_punishment_in_Kenya' },
],
};
