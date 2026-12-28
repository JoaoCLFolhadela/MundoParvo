import type { Politics } from '../../types';
// Portraits from Wikimedia Commons
import samia from './portraits/samia.jpg';
import mwigulu from './portraits/mwigulu.jpg';

export const politics: Politics = {
system: 'Presidential republic',
systemDefinition: 'The President is elected by the people and heads both the state and the government. A Prime Minister, approved by the National Assembly, leads government business. Zanzibar has its own president and legislature for home affairs.',
headOfState: { title: 'President', name: 'Samia Suluhu Hassan', since: '19 March 2021', portrait: samia, portraitCredit: 'Kremlin.ru, CC BY 4.0', bio: 'Born in Zanzibar in 1960, she was a minister there and then vice president from 2015. She became the first woman president when John Magufuli died in 2021, and was declared the winner of the 2025 election.', wiki: 'https://en.wikipedia.org/wiki/Samia_Suluhu_Hassan' },
headOfGovernment: { title: 'Prime Minister', party: 'CCM', name: 'Mwigulu Nchemba', since: '13 November 2025', portrait: mwigulu, portraitCredit: 'Hassan Silayo, CC BY-SA 4.0', bio: 'Born in 1975 in Singida Region, he is an economist who worked at the Bank of Tanzania. An MP since 2010, he was finance minister from 2021 until he became prime minister.', wiki: 'https://en.wikipedia.org/wiki/Mwigulu_Nchemba' },
power: { holders: [
{ name: 'President', role: 'Heads state and government', detail: 'Appoints ministers, judges and regional commissioners, and commands the armed forces.' },
{ name: 'Chama Cha Mapinduzi', role: 'The ruling party', detail: 'In power since independence, under this name since 1977. The President chairs it.' },
{ name: 'National Assembly', role: 'Makes the laws', detail: 'Known as the Bunge; the ruling party holds nearly every seat.' },
{ name: 'Vice President', role: 'Deputy to the President', detail: 'Deogratius Ndejembi took office in September 2026 after Emmanuel Nchimbi resigned.' },
{ name: 'Zanzibar government', role: 'Runs the islands’ home affairs', detail: 'Has its own president, ministers and House of Representatives.' },
], source: { name: 'Constitution of the United Republic of Tanzania (1977)', url: 'https://www.constituteproject.org/constitution/Tanzania_1995' } },
parliament: { name: 'National Assembly', seats: 403, lastElection: 'October 2025', nextElection: 'Due 2030',
source: { name: 'Wikipedia: National Assembly (Tanzania), current seats', url: 'https://en.wikipedia.org/wiki/National_Assembly_(Tanzania)' },
parties: [
{ short: 'ACT', spectrum: -2, name: 'Alliance for Change and Transparency', seats: 2, color: '#6b3fa0', ideology: 'Left-leaning opposition, strongest in Zanzibar' },
{ short: 'CCM', spectrum: -1, name: 'Chama Cha Mapinduzi', seats: 398, color: '#1f7a3a', ideology: 'Broad ruling party with socialist roots', inGovernment: true },
{ short: 'CHAUMMA', spectrum: 0, name: 'Chama cha Ukombozi wa Umma', seats: 2, color: '#c0392b', ideology: 'Small opposition party' },
{ short: 'AG', spectrum: 0, name: 'Attorney General (sits by office)', seats: 1, color: '#8a8a8a', ideology: 'Not a party seat' },
] },
ideas: [
{ title: 'The 2025 election', text: 'The President was declared winner with 98%. The main opposition party, Chadema, did not take part, having been disqualified, and foreign observers faulted the vote.' },
{ title: 'Unrest and its toll', text: 'Protests around election day were met with force. Counts of the dead differ widely between officials, the opposition and rights groups.' },
{ title: 'Opposition on trial', text: 'In November 2026 the High Court cleared Chadema leader Tundu Lissu of treason but jailed him for four years for incitement.' },
{ title: 'The Union', text: 'How much say Zanzibar should have in the union is a long-running question.' },
{ title: 'Jobs for the young', text: 'A very young population needs far more paid work than the economy now offers.' },
{ title: 'Ujamaa’s legacy', text: 'Nyerere’s socialism and stress on national unity still shape public talk.' },
],
laws: [
{ topic: 'Same-sex marriage', status: 'banned', summary: 'Not recognised. Sex between men is a crime carrying up to life in prison, and Zanzibar also punishes sex between women.', confidence: 'official' },
{ topic: 'Abortion', status: 'restricted', summary: 'A crime except to save the woman’s life.', confidence: 'official' },
{ topic: "Women's rights", status: 'restricted', summary: 'The constitution promises equality, but custom and religious law still affect marriage and inheritance, and child marriage persists.', confidence: 'official' },
{ topic: 'Gender self-identification', status: 'banned', summary: 'There is no way to change legal sex to match gender identity.', confidence: 'estimate' },
{ topic: 'Assisted dying', status: 'banned', summary: 'Euthanasia and assisted suicide are crimes.', confidence: 'estimate' },
{ topic: 'Drug possession', status: 'banned', summary: 'Possessing drugs, cannabis included, is a crime punished with fines or prison.', confidence: 'official' },
{ topic: 'Face coverings', status: 'legal', summary: 'No national ban on face veils.', confidence: 'estimate' },
{ topic: 'Citizenship', status: 'restricted', summary: 'Mainly passed on by parents. Adults may not hold two citizenships, and naturalisation needs long residence.', confidence: 'official' },
{ topic: 'Family reunification', status: 'restricted', summary: 'Foreigners with residence permits may apply for passes for dependants.', confidence: 'estimate' },
{ topic: 'Death penalty', status: 'restricted', since: '1995', summary: 'Still in law and courts hand down death sentences, but there have been no executions since the mid-1990s.', confidence: 'estimate' },
],
lawSources: [
{ name: 'Wikipedia: LGBTQ rights in Tanzania', url: 'https://en.wikipedia.org/wiki/LGBT_rights_in_Tanzania' },
{ name: 'Wikipedia: Abortion in Tanzania', url: 'https://en.wikipedia.org/wiki/Abortion_in_Tanzania' },
{ name: 'Wikipedia: Cannabis in Tanzania', url: 'https://en.wikipedia.org/wiki/Cannabis_in_Tanzania' },
{ name: 'Wikipedia: Tanzanian nationality law', url: 'https://en.wikipedia.org/wiki/Tanzanian_nationality_law' },
{ name: 'CIA World Factbook: Tanzania', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/tz.json' },
],
};
