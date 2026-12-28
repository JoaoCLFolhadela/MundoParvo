import type { Politics, Leader } from '../../types';
// Portrait from Wikimedia Commons
import wadagni from './portraits/wadagni.jpg';

const WADAGNI: Omit<Leader, 'title'> = { name: 'Romuald Wadagni', since: '24 May 2026', portrait: wadagni, portraitCredit: 'Aurore Martignoni / European Union, 2026 / EC - Audiovisual , CC BY 4.0', bio: 'Born in Lokossa in 1976, he studied finance in Grenoble and became a partner at the accounting firm Deloitte. He was finance minister from 2016 to 2026 and won the April 2026 presidential election with about 94% of the vote.', wiki: 'https://en.wikipedia.org/wiki/Romuald_Wadagni' };

export const politics: Politics = {
system: 'Presidential republic',
systemDefinition: 'The President is elected by the people with a Vice President and is both head of state and head of government; there is no prime minister. A reform of 2025 set the term at seven years and added a Senate beside the National Assembly.',
headOfState: { title: 'President', ...WADAGNI },
headOfGovernment: { title: 'President', party: 'Independent', ...WADAGNI },
power: { holders: [
{ name: 'President', role: 'Heads state and government', detail: 'Appoints the ministers and commands the armed forces.' },
{ name: 'National Assembly', role: 'Makes the laws', detail: '109 members, with seats reserved for women. Since 2026 only the two parties of the presidential camp sit in it.' },
{ name: 'Senate', role: 'Reviews laws', detail: 'New in 2026, with 25 appointed and automatic members. Former President Patrice Talon leads it.' },
{ name: 'Constitutional Court', role: 'Guards the constitution', detail: 'Seven members who also rule on election disputes.' },
{ name: 'Vice President', role: 'Stands in for the President', detail: 'Mariam Chabi Talata, elected on the same ticket.' },
], source: { name: 'ConstitutionNet: 2025 constitutional amendment', url: 'https://constitutionnet.org/news/benins-parliament-approves-constitutional-amendment-extending-terms-and-creating-senate' } },
parliament: { name: 'National Assembly', seats: 109, lastElection: 'January 2026', nextElection: 'Due 2033',
source: { name: 'Wikipedia: 2026 Beninese parliamentary election', url: 'https://en.wikipedia.org/wiki/2026_Beninese_parliamentary_election' },
parties: [
{ short: 'FCBE', spectrum: 0, name: 'Cowry Forces for an Emerging Benin', seats: 0, color: '#3a8f3a', ideology: 'Centrist opposition; won no seats' },
{ short: 'LD', spectrum: 0, name: 'The Democrats', seats: 0, color: '#c0392b', ideology: 'Main opposition, linked to ex-President Boni Yayi; fell short of the threshold' },
{ short: 'UP-R', spectrum: 0, name: 'Progressive Union for Renewal', seats: 60, color: '#e0a800', ideology: 'Presidential camp', inGovernment: true },
{ short: 'BR', spectrum: 1, name: 'Republican Bloc', seats: 49, color: '#254aa5', ideology: 'Presidential camp', inGovernment: true },
{ short: 'MOELE', spectrum: 1, name: 'Movement of Committed Elites', seats: 0, color: '#0d2a8a', ideology: 'Allied to the presidential camp; won no seats' },
] },
ideas: [
{ title: 'One camp in parliament', text: 'Two allied parties hold every seat in the Assembly elected in January 2026.' },
{ title: 'Narrow choice', text: 'The main opposition could not field a presidential candidate in 2026.' },
{ title: 'Failed coup', text: 'In December 2025 soldiers announced a takeover on television; loyal forces put it down the same day.' },
{ title: 'Northern security', text: 'Armed groups from the Sahel have attacked soldiers and villages near the northern parks.' },
{ title: 'Growth and poverty', text: 'Fast growth and new industry have yet to reach many households.' },
{ title: 'Heritage and tourism', text: 'The state is investing in royal history, Vodun culture and memory of the slave trade to draw visitors.' },
],
laws: [
{ topic: 'Same-sex marriage', status: 'banned', summary: 'Marriage is between a man and a woman. Same-sex relations between adults are not a crime.', confidence: 'official' },
{ topic: 'Abortion', status: 'legal', since: '2021', summary: 'Parliament widened access in 2021: early abortion is allowed when a pregnancy would cause serious hardship.', confidence: 'official' },
{ topic: "Women's rights", status: 'legal', since: '2004', summary: 'The constitution guarantees equality. The 2004 family code ended legal polygamy, female genital cutting is banned, and a 2011 law targets violence against women.', confidence: 'official' },
{ topic: 'Gender self-identification', status: 'banned', summary: 'There is no legal way to change the sex recorded on documents on request.', confidence: 'estimate' },
{ topic: 'Assisted dying', status: 'banned', summary: 'Euthanasia and assisted suicide are not permitted.', confidence: 'estimate' },
{ topic: 'Drug possession', status: 'banned', summary: 'Possessing drugs, cannabis included, is a criminal offence.', confidence: 'estimate' },
{ topic: 'Face coverings', status: 'legal', summary: 'No national ban on religious face veils.', confidence: 'estimate' },
{ topic: 'Citizenship', status: 'restricted', summary: 'Passed mainly by descent; naturalisation takes ten years of residence. Dual citizenship is allowed, and a 2024 law opens citizenship to descendants of people taken in the slave trade.', confidence: 'official' },
{ topic: 'Family reunification', status: 'legal', summary: 'Residents’ families may join them, and citizens of West African bloc states move freely.', confidence: 'estimate' },
{ topic: 'Death penalty', status: 'banned', since: '2012', summary: 'Benin joined the international treaty against it in 2012. The last execution was in 1987.', confidence: 'official' },
],
lawSources: [
{ name: 'CIA World Factbook: Benin', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/bn.json' },
{ name: 'Al Jazeera: Benin votes to legalise abortion', url: 'https://www.aljazeera.com/news/2021/10/21/benins-parliament-votes-to-legalise-abortion' },
{ name: 'Wikipedia: LGBTQ rights in Benin', url: 'https://en.wikipedia.org/wiki/LGBTQ_rights_in_Benin' },
],
};
