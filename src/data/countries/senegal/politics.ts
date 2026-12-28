import type { Politics } from '../../types';
import faye from './portraits/faye.jpg';
import lo from './portraits/lo.jpg';

export const politics: Politics = {
system: 'Presidential republic',
systemDefinition: 'The President is elected by the people for five years, at most twice in a row, and leads the state. The President names a Prime Minister to run the government. A single National Assembly makes the laws.',
headOfState: { title: 'President', name: 'Bassirou Diomaye Faye', since: '2 April 2024', portrait: faye, portraitCredit: 'The White House (Official White House Photo by Molly Riley);, Public domain', bio: 'Born in 1980 in Ndiaganiao, he was a tax official and general secretary of the Pastef party. He won the 2024 presidential election in the first round, days after leaving prison.', wiki: 'https://en.wikipedia.org/wiki/Bassirou_Diomaye_Faye' },
headOfGovernment: { title: 'Prime Minister', name: 'Ahmadou Al Aminou Lo', party: 'Independent', since: '25 May 2026', portrait: lo, portraitCredit: 'DAKARACTU TV HD, CC BY 3.0', bio: 'Born in 1966 in Louga, he is an economist who spent much of his career at the West African central bank. He replaced Ousmane Sonko as Prime Minister in May 2026.', wiki: 'https://en.wikipedia.org/wiki/Ahmadou_Al_Aminou_Lo' },
power: { holders: [
{ name: 'President', role: 'Leads the state', detail: 'Names the Prime Minister, commands the army and can dissolve the Assembly under set conditions.' },
{ name: 'Prime Minister', role: 'Runs the government', detail: 'Coordinates the ministers and answers to the President and the Assembly.' },
{ name: 'National Assembly', role: 'Makes the laws', detail: 'Pastef holds a large majority and can bring down the government.' },
{ name: 'Constitutional Council', role: 'Guards the constitution', detail: 'Rules on laws and elections.' },
{ name: 'Religious leaders', role: 'Carry great moral weight', detail: 'The heads of the Sufi brotherhoods are listened to by politicians and voters.' },
], source: { name: 'Constitution of Senegal (2001)', url: 'https://www.constituteproject.org/constitution/Senegal_2016' } },
parliament: { name: 'National Assembly', seats: 165, lastElection: 'November 2024', nextElection: '2029',
source: { name: 'Wikipedia: National Assembly (Senegal)', url: 'https://en.wikipedia.org/wiki/National_Assembly_(Senegal)' },
parties: [
{ short: 'Pastef', spectrum: -1, name: 'Pastef', seats: 130, color: '#9c1f2e', ideology: 'Left-leaning nationalism and reform, led by Ousmane Sonko' },
{ short: 'Jàmm', spectrum: 0, name: 'Jàmm ak Njariñ', seats: 7, color: '#c98b3a', ideology: 'Coalition of New Responsibility and the Socialist Party' },
{ short: 'SSK', spectrum: 0, name: 'Sàmm Sa Kàddu', seats: 3, color: '#2a9d8f', ideology: 'Opposition coalition' },
{ short: 'AN', spectrum: 0, name: 'Andu Nawlé', seats: 2, color: '#4361cf', ideology: 'Small electoral list' },
{ short: 'Farlu', spectrum: 0, name: 'Farlu', seats: 1, color: '#0d71af', ideology: 'Small electoral list' },
{ short: 'JLM', spectrum: 0, name: 'Jël Linu Moom', seats: 1, color: '#54a74d', ideology: 'Small electoral list' },
{ short: 'KN', spectrum: 0, name: 'Kiraay ak Natangue', seats: 1, color: '#238849', ideology: 'Small electoral list' },
{ short: 'SK', spectrum: 0, name: 'Sénégaal Kese', seats: 1, color: '#233a80', ideology: 'Small electoral list' },
{ short: 'Sopi', spectrum: 0, name: 'Sopi Senegal', seats: 1, color: '#938b05', ideology: 'Small electoral list' },
{ short: 'ACK', spectrum: 0, name: 'And Ci Koolutè', seats: 1, color: '#7d4b2a', ideology: 'Small electoral list' },
{ short: 'ABS', spectrum: 0, name: 'And Beesal Sénégal', seats: 1, color: '#f4a900', ideology: 'Small electoral list' },
{ short: 'Takku', spectrum: 1, name: 'Takku Wallu Sénégal', seats: 16, color: '#254aa5', ideology: 'Coalition of the former ruling camp' },
] },
ideas: [
{ title: 'A split at the top', text: 'President Faye dismissed Ousmane Sonko in May 2026. Sonko was elected Speaker days later, so the Assembly majority and the government are now at odds.' },
{ title: 'Hidden debt', text: 'Audits from 2024 showed debts far larger than reported, which froze IMF lending and led to rating cuts.' },
{ title: 'Jobs for the young', text: 'A very young population needs work, and many still risk the sea crossing to Europe.' },
{ title: 'Oil and gas', text: 'New offshore fields raise hopes of income and arguments over the contracts.' },
{ title: 'Sovereignty', text: 'Pastef won on promises to rework ties with France, and French troops have since left.' },
{ title: 'Casamance', text: 'A long separatist conflict in the south has cooled but is not fully closed.' },
],
laws: [
{ topic: 'Same-sex marriage', status: 'banned', since: '2026', summary: 'The National Assembly voted in June 2026 to bar it in the constitution. Same-sex relations are a crime, with penalties raised in March 2026.', confidence: 'official' },
{ topic: 'Abortion', status: 'restricted', summary: 'A crime, except where doctors certify that the woman’s life is at risk.', confidence: 'official' },
{ topic: "Women's rights", status: 'restricted', summary: 'The constitution guarantees equality and a 2010 law requires parity on election lists, but family law still makes the husband head of the household.', confidence: 'estimate' },
{ topic: 'Gender self-identification', status: 'banned', since: '2026', summary: 'Not recognised. A 2026 law also punishes promoting or funding transsexuality.', confidence: 'official' },
{ topic: 'Assisted dying', status: 'banned', summary: 'Euthanasia and assisted suicide are not permitted.', confidence: 'estimate' },
{ topic: 'Drug possession', status: 'banned', summary: 'Possessing and using drugs, cannabis included, is a crime.', confidence: 'estimate' },
{ topic: 'Face coverings', status: 'legal', summary: 'No national ban on religious face veils.', confidence: 'estimate' },
{ topic: 'Citizenship', status: 'restricted', summary: 'Passes mainly from a Senegalese parent. Naturalisation usually takes five years of residence.', confidence: 'official' },
{ topic: 'Family reunification', status: 'legal', summary: 'Close relatives of foreign residents can apply to join them.', confidence: 'estimate' },
{ topic: 'Death penalty', status: 'banned', since: '2004', summary: 'Abolished in 2004. The last execution was in 1967.', confidence: 'official' },
],
lawSources: [
{ name: 'Wikipedia: LGBTQ rights in Senegal', url: 'https://en.wikipedia.org/wiki/LGBTQ_rights_in_Senegal' },
{ name: 'Wikipedia: Abortion in Senegal', url: 'https://en.wikipedia.org/wiki/Abortion_in_Senegal' },
{ name: 'Wikipedia: Capital punishment in Senegal', url: 'https://en.wikipedia.org/wiki/Capital_punishment_in_Senegal' },
{ name: 'CIA World Factbook: Senegal', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/sg.json' },
],
};
