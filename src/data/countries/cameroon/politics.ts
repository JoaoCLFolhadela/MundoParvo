import type { Politics, Leader } from '../../types';
// Portraits from Wikimedia Commons
import biya from './portraits/biya.jpg';
import ngute from './portraits/ngute.jpg';

const BIYA: Omit<Leader, 'title'> = { name: 'Paul Biya', since: '6 November 1982', portrait: biya, portraitCredit: 'United States Department of State Africa U.S.-Africa Leaders, Public domain', bio: 'Born in 1933, he was prime minister from 1975 and became president in 1982. He won an eighth term in a disputed vote in October 2025, after which dozens died in protests.', wiki: 'https://en.wikipedia.org/wiki/Paul_Biya' };

export const politics: Politics = {
system: 'Presidential republic',
systemDefinition: 'The President is elected by the people, leads the state and appoints the Prime Minister and ministers. Parliament has two houses, the National Assembly and the Senate.',
headOfState: { title: 'President', ...BIYA },
headOfGovernment: { title: 'Prime Minister', party: 'CPDM', name: 'Joseph Dion Ngute', since: '4 January 2019', portrait: ngute, portraitCredit: 'Foreign Commonwealth and Development Office, CC BY 2.0', bio: 'Born in 1954 in the English-speaking southwest, he is a law professor who served as a junior foreign minister for two decades before heading the government.', wiki: 'https://en.wikipedia.org/wiki/Joseph_Ngute' },
power: { holders: [
{ name: 'President', role: 'Holds most power', detail: 'Names the government, judges and governors, and commands the army.' },
{ name: 'Vice President', role: 'Post brought back in 2026', detail: 'Appointed by the President and next in line. No one had been named by late 2026.' },
{ name: 'Prime Minister', role: 'Runs daily government', detail: 'Carries out the President’s policy.' },
{ name: 'Senate President', role: 'Leads the upper house', detail: 'Steps in for the President while there is no Vice President.' },
{ name: 'Constitutional Council', role: 'Judges elections', detail: 'Rules on candidates and declares results.' },
], source: { name: 'Al Jazeera: As President Paul Biya returns to Cameroon', url: 'https://www.aljazeera.com/news/2026/10/23/as-president-paul-biya-returns-to-cameroon-can-he-still-rule' } },
parliament: { name: 'National Assembly', seats: 180, lastElection: 'February 2020', nextElection: 'February 2027',
source: { name: 'Wikipedia: 2026 Cameroonian parliamentary election', url: 'https://en.wikipedia.org/wiki/2026_Cameroonian_parliamentary_election' },
parties: [
{ short: 'SDF', spectrum: -1, name: 'Social Democratic Front', seats: 6, color: '#2e8b57', ideology: 'Centre-left, rooted in the English-speaking west' },
{ short: 'MDR', spectrum: 0, name: 'Movement for the Defence of the Republic', seats: 2, color: '#8a6d3b', ideology: 'Regional party of the far north' },
{ short: 'UMS', spectrum: 0, name: 'Union of Socialist Movements', seats: 2, color: '#c0506a', ideology: 'Small party based in the west' },
{ short: 'UDC', spectrum: 0, name: 'Cameroon Democratic Union', seats: 4, color: '#d9b23d', ideology: 'Centrist, strong in Foumban' },
{ short: 'PCRN', spectrum: 0, name: 'Cameroon Party for National Reconciliation', seats: 5, color: '#3a6ea5', ideology: 'Reform and reconciliation' },
{ short: 'UNDP', spectrum: 1, name: 'National Union for Democracy and Progress', seats: 7, color: '#c98b3a', ideology: 'Centre-right, strong in the north' },
{ short: 'FSNC', spectrum: 1, name: 'Cameroon National Salvation Front', seats: 3, color: '#8c3b2e', ideology: 'Party of Issa Tchiroma, who challenged Biya in 2025' },
{ short: 'CPDM', spectrum: 1, name: 'Cameroon People’s Democratic Movement', seats: 149, color: '#1f5c3a', ideology: 'President Biya’s party, in power since its founding', inGovernment: true },
] },
ideas: [
{ title: 'Succession', text: 'The President is in his nineties and often abroad, and who follows him is the great open question.' },
{ title: 'A disputed vote', text: 'Issa Tchiroma rejected the 2025 result, and the protests that followed were put down with deadly force.' },
{ title: 'English-speaking regions', text: 'Since 2017 separatists and the army have been fighting in the northwest and southwest.' },
{ title: 'Boko Haram', text: 'Armed Islamists still raid villages in the far north.' },
{ title: 'Delayed elections', text: 'Parliamentary and local elections have been put off to February 2027.' },
{ title: 'Corruption', text: 'Graft and poor public services are everyday complaints.' },
],
laws: [
{ topic: 'Same-sex marriage', status: 'banned', summary: 'Not allowed. Sexual relations between people of the same sex are a crime.', confidence: 'official' },
{ topic: 'Abortion', status: 'restricted', summary: 'Allowed only to save the woman’s life, to prevent grave harm to her health, or after rape.', confidence: 'official' },
{ topic: "Women's rights", status: 'restricted', summary: 'The constitution promises equality, but family law and custom still favour husbands, for instance on property and work.', confidence: 'estimate' },
{ topic: 'Gender self-identification', status: 'banned', summary: 'There is no way to change legal sex by declaration.', confidence: 'official' },
{ topic: 'Assisted dying', status: 'banned', summary: 'Euthanasia and assisted suicide are crimes.', confidence: 'estimate' },
{ topic: 'Drug possession', status: 'banned', summary: 'Holding illegal drugs, cannabis included, is a crime that can bring prison.', confidence: 'estimate' },
{ topic: 'Face coverings', status: 'restricted', since: '2015', summary: 'Full face veils have been banned in the Far North and some other regions since attacks in 2015.', confidence: 'estimate' },
{ topic: 'Citizenship', status: 'restricted', summary: 'Passed on mainly by a Cameroonian parent. Naturalisation needs five years of residence, and adults may not hold dual nationality.', confidence: 'official' },
{ topic: 'Family reunification', status: 'restricted', summary: 'No clear general right; relatives of foreigners need their own visas and permits.', confidence: 'estimate' },
{ topic: 'Death penalty', status: 'restricted', since: '1997', summary: 'Still in law, but there has been no execution since 1997.', confidence: 'official' },
],
lawSources: [
{ name: 'Wikipedia: LGBT rights in Cameroon', url: 'https://en.wikipedia.org/wiki/LGBT_rights_in_Cameroon' },
{ name: 'Wikipedia: Abortion in Cameroon', url: 'https://en.wikipedia.org/wiki/Abortion_in_Cameroon' },
{ name: 'Wikipedia: Capital punishment in Cameroon', url: 'https://en.wikipedia.org/wiki/Capital_punishment_in_Cameroon' },
{ name: 'CIA World Factbook: Cameroon', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/cm.json' },
],
};
