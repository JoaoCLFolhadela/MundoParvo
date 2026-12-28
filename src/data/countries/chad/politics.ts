import type { Politics } from '../../types';
// Portraits from Wikimedia Commons
import deby from './portraits/deby.jpg';
import halina from './portraits/halina.jpg';

export const politics: Politics = {
system: 'Presidential republic',
systemDefinition: 'The President is elected by the people for seven years, with no limit on terms, and holds most power. A Prime Minister chosen by the President leads the government. Parliament has a National Assembly and a Senate.',
headOfState: { title: 'President', name: 'Mahamat Idriss Déby Itno', since: '20 April 2021', portrait: deby, portraitCredit: 'United States Department of State Africa U.S.-Africa Leaders, Public domain', bio: 'Born in 1984, he was an army general when his father, President Idriss Déby, was killed in 2021, and took power at the head of a military council. He was elected president in May 2024 and was made a marshal later that year.', wiki: 'https://en.wikipedia.org/wiki/Mahamat_D%C3%A9by' },
headOfGovernment: { title: 'Prime Minister', party: 'Independent', name: 'Allamaye Halina', since: '23 May 2024', portrait: halina, portraitCredit: 'Mahmoud Sabir97, CC BY-SA 4.0', bio: 'Born in 1967 in the south-west, he is a diplomat who ran presidential protocol for many years and was ambassador to China. He was named prime minister after the 2024 election.', wiki: 'https://en.wikipedia.org/wiki/Allamaye_Halina' },
power: { holders: [
{ name: 'President', role: 'Head of state and army', detail: 'Names the prime minister, senior officers and part of the Senate.' },
{ name: 'Army', role: 'Backbone of the state', detail: 'Officers close to the ruling family hold key commands.' },
{ name: 'Patriotic Salvation Movement', role: 'Ruling party', detail: 'In power since 1990, with a large majority in both houses.' },
{ name: 'Prime Minister', role: 'Runs the government', detail: 'Carries out the President’s programme.' },
{ name: 'Parliament', role: 'Passes laws', detail: 'A National Assembly and, since 2025, a Senate.' },
], source: { name: 'CIA World Factbook: Chad', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/cd.json' } },
parliament: { name: 'National Assembly', seats: 188, lastElection: 'December 2024', nextElection: 'Not yet set',
source: { name: 'Wikipedia: 2024 Chadian parliamentary election', url: 'https://en.wikipedia.org/wiki/2024_Chadian_parliamentary_election' },
parties: [
{ short: 'MPS', spectrum: 0, name: 'Patriotic Salvation Movement', seats: 124, color: '#1f6f4a', ideology: 'The ruling party of the Déby family', inGovernment: true },
{ short: 'RNDT', spectrum: 0, name: 'Rally of Chadian Nationalists, Le Réveil', seats: 11, color: '#c9a400', ideology: 'Party of former prime minister Pahimi Padacké' },
{ short: 'RDP', spectrum: 0, name: 'Rally for Democracy and Progress', seats: 8, color: '#2a6fb0', ideology: 'Long-standing party' },
{ short: 'UNDR', spectrum: 0, name: 'National Union for Democracy and Renewal', seats: 7, color: '#d9822b', ideology: 'Party founded by Saleh Kebzabo' },
{ short: 'PPCS', spectrum: 0, name: 'Peace and Social Cohesion Party', seats: 3, color: '#2a9d8f', ideology: 'Small party' },
{ short: 'PLD', spectrum: 0, name: 'Party for Liberty and Development', seats: 2, color: '#8b5a9f', ideology: 'Small party' },
{ short: 'URD', spectrum: 0, name: 'Union for Renewal and Democracy', seats: 2, color: '#a84432', ideology: 'Small party' },
{ short: 'MPTR', spectrum: 0, name: 'Movement of Chadian Patriots for the Republic', seats: 2, color: '#5a7d2a', ideology: 'Small party' },
{ short: 'Others', spectrum: 0, name: 'Small parties', seats: 29, color: '#9a9a9a', ideology: 'Parties with one seat each' },
] },
ideas: [
{ title: 'A family in power', text: 'The Débys have ruled since 1990. The main opposition party boycotted the 2024 parliamentary vote.' },
{ title: 'No term limits', text: 'In October 2025 parliament lengthened presidential terms to seven years and removed the limit.' },
{ title: 'Opposition leaders', text: 'Former prime minister Succès Masra, jailed in 2025, was pardoned in August 2026 along with eight other opponents.' },
{ title: 'War next door', text: 'Sudan’s war has sent hundreds of thousands of refugees and drone strikes across the eastern border.' },
{ title: 'Boko Haram', text: 'Militants around Lake Chad keep attacking; an assault in December 2026 killed dozens of soldiers.' },
{ title: 'New alignments', text: 'French troops left in early 2025, and in 2026 the government announced it would quit the International Criminal Court.' },
],
laws: [
{ topic: 'Same-sex marriage', status: 'banned', summary: 'Not recognised. Sex between people of the same sex has been a crime since 2017.', confidence: 'official' },
{ topic: 'Abortion', status: 'restricted', since: '2017', summary: 'Allowed after rape or incest, or when the health or life of the woman or the foetus is in danger.', confidence: 'official' },
{ topic: "Women's rights", status: 'restricted', summary: 'The constitution grants equality, but custom limits it. Polygamy is legal, and child marriage and genital cutting persist despite bans.', confidence: 'official' },
{ topic: 'Gender self-identification', status: 'banned', summary: 'There is no legal way to change the sex on official records.', confidence: 'estimate' },
{ topic: 'Assisted dying', status: 'banned', summary: 'Euthanasia and assisted suicide are not permitted.', confidence: 'estimate' },
{ topic: 'Drug possession', status: 'banned', summary: 'Holding cannabis or other drugs is a crime.', confidence: 'estimate' },
{ topic: 'Face coverings', status: 'banned', since: '2015', summary: 'The full face veil was banned after suicide bombings.', confidence: 'official' },
{ topic: 'Citizenship', status: 'restricted', summary: 'Passed mainly by parents. Naturalisation usually needs fifteen years of residence.', confidence: 'official' },
{ topic: 'Family reunification', status: 'restricted', summary: 'No clear general right; residence for relatives is decided case by case.', confidence: 'estimate' },
{ topic: 'Death penalty', status: 'banned', since: '2020', summary: 'Abolished for all crimes, including terrorism.', confidence: 'official' },
],
lawSources: [
{ name: 'Penal Code of Chad (2017)', url: 'https://www.droit-afrique.com/uploads/Tchad-Code-penal-2017.pdf' },
{ name: 'Wikipedia: LGBTQ rights in Chad', url: 'https://en.wikipedia.org/wiki/LGBTQ_rights_in_Chad' },
{ name: 'Wikipedia: Abortion in Chad', url: 'https://en.wikipedia.org/wiki/Abortion_in_Chad' },
{ name: 'Wikipedia: Women in Chad', url: 'https://en.wikipedia.org/wiki/Women_in_Chad' },
{ name: 'Wikipedia: Chadian nationality law', url: 'https://en.wikipedia.org/wiki/Chadian_nationality_law' },
{ name: 'Wikipedia: Capital punishment in Chad', url: 'https://en.wikipedia.org/wiki/Capital_punishment_in_Chad' },
],
};
