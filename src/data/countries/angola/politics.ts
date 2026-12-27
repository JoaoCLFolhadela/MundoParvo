import type { Politics, Leader } from '../../types';
// Portrait from Wikimedia Commons
import lourenco from './portraits/lourenco.jpg';

const LOURENCO: Omit<Leader, 'title'> = { name: 'João Lourenço', since: '26 September 2017', portrait: lourenco, portraitCredit: 'Lula Oficial, CC BY-SA 2.0', bio: 'Born in 1954, he is a former army general who was secretary-general of the MPLA and then defence minister. He succeeded José Eduardo dos Santos and was returned in 2022. His second and last term ends in 2027.', wiki: 'https://en.wikipedia.org/wiki/Jo%C3%A3o_Louren%C3%A7o' };

export const politics: Politics = {
system: 'Presidential republic',
systemDefinition: 'The President leads both state and government. There is no separate vote for the post: the person heading the winning party’s list in the parliamentary election becomes President.',
headOfState: { title: 'President', ...LOURENCO },
headOfGovernment: { title: 'President', party: 'MPLA', ...LOURENCO },
power: { holders: [
{ name: 'President', role: 'Heads state and government', detail: 'Appoints ministers, provincial governors and senior judges, and commands the armed forces.' },
{ name: 'MPLA', role: 'The ruling party', detail: 'In power since independence in 1975. João Lourenço was re-elected its leader in December 2026.' },
{ name: 'National Assembly', role: 'Makes the laws', detail: 'A single chamber of 220 members, where the ruling party holds a majority.' },
{ name: 'Armed forces and security', role: 'Guard the state', detail: 'Many senior politicians, including the President, rose through the military.' },
{ name: 'Constitutional Court', role: 'Guards the constitution', detail: 'Also rules on parties and election disputes.' },
], source: { name: 'Constitution of Angola (2010)', url: 'https://www.constituteproject.org/constitution/Angola_2010' } },
parliament: { name: 'National Assembly', seats: 220, lastElection: 'August 2022', nextElection: 'Due by August 2027',
source: { name: 'Wikipedia: 2022 Angolan general election', url: 'https://en.wikipedia.org/wiki/2022_Angolan_general_election' },
parties: [
{ short: 'MPLA', spectrum: -1, name: 'People’s Movement for the Liberation of Angola', seats: 124, color: '#c8102e', ideology: 'Centre-left, once Marxist-Leninist', inGovernment: true },
{ short: 'UNITA', spectrum: 1, name: 'National Union for the Total Independence of Angola', seats: 90, color: '#2f7d32', ideology: 'Centre-right, the main opposition' },
{ short: 'PRS', spectrum: 0, name: 'Social Renewal Party', seats: 2, color: '#e9b400', ideology: 'Federalist, strongest in the north-east' },
{ short: 'FNLA', spectrum: 1, name: 'National Liberation Front of Angola', seats: 2, color: '#1f4e8c', ideology: 'Nationalist, one of the old liberation movements' },
{ short: 'PHA', spectrum: 0, name: 'Humanist Party of Angola', seats: 2, color: '#6b3fa0', ideology: 'Humanist, founded shortly before the 2022 vote' },
] },
ideas: [
{ title: 'Who comes next', text: 'In December 2026 the MPLA chose Interior Minister Manuel Homem as its candidate for President in 2027.' },
{ title: 'Beyond oil', text: 'Falling output and swinging prices push the government to grow farming and industry.' },
{ title: 'Cost of living', text: 'High inflation and cuts to fuel subsidies have led to anger and protests.' },
{ title: 'The Lobito Corridor', text: 'A rebuilt railway to the mines of Congo and Zambia has drawn American and European money.' },
{ title: 'Corruption', text: 'The government has pursued figures of the dos Santos era; critics call the drive selective.' },
{ title: 'Jobs for the young', text: 'With one of the youngest populations on Earth, work for school leavers is a pressing issue.' },
],
laws: [
{ topic: 'Same-sex marriage', status: 'banned', summary: 'The constitution and Family Code define marriage as between a man and a woman. Same-sex relations themselves were decriminalised in the penal code that took effect in 2021.', confidence: 'official' },
{ topic: 'Abortion', status: 'restricted', since: '2021', summary: 'A crime except to save the woman’s life or health, after rape, or for serious foetal problems.', confidence: 'official' },
{ topic: "Women's rights", status: 'legal', since: '2010', summary: 'The constitution guarantees equality, and a 2011 law targets domestic violence. In practice gaps in schooling, work and property remain wide.', confidence: 'official' },
{ topic: 'Gender self-identification', status: 'banned', summary: 'There is no way to change legal gender by declaration.', confidence: 'estimate' },
{ topic: 'Assisted dying', status: 'banned', summary: 'Euthanasia and helping suicide are crimes.', confidence: 'estimate' },
{ topic: 'Drug possession', status: 'banned', summary: 'Cannabis and other drugs are illegal.', confidence: 'estimate' },
{ topic: 'Face coverings', status: 'legal', summary: 'No national ban on religious face veils was found.', confidence: 'estimate' },
{ topic: 'Citizenship', status: 'restricted', summary: 'Passed on mainly by an Angolan parent. Adults may apply to naturalise after long residence, generally ten years.', confidence: 'official' },
{ topic: 'Family reunification', status: 'legal', summary: 'Foreigners with residence permits may apply to bring close family.', confidence: 'estimate' },
{ topic: 'Death penalty', status: 'banned', since: '1992', summary: 'Abolished by the constitution; the last executions were in 1977.', confidence: 'official' },
],
lawSources: [
{ name: 'Constitution of Angola (2010)', url: 'https://www.constituteproject.org/constitution/Angola_2010' },
{ name: 'Wikipedia: LGBTQ rights in Angola', url: 'https://en.wikipedia.org/wiki/LGBTQ_rights_in_Angola' },
{ name: 'Wikipedia: Abortion in Angola', url: 'https://en.wikipedia.org/wiki/Abortion_in_Angola' },
{ name: 'Wikipedia: Capital punishment in Angola', url: 'https://en.wikipedia.org/wiki/Capital_punishment_in_Angola' },
{ name: 'Wikipedia: Cannabis in Angola', url: 'https://en.wikipedia.org/wiki/Cannabis_in_Angola' },
{ name: 'Wikipedia: Angolan nationality law', url: 'https://en.wikipedia.org/wiki/Angolan_nationality_law' },
],
};
