import type { Politics, Leader } from '../../types';
// Portraits from Wikimedia Commons
import sisi from './portraits/sisi.jpg';
import madbouly from './portraits/madbouly.jpg';

const SISI: Omit<Leader, 'title'> = { name: 'Abdel Fattah el-Sisi', since: '8 June 2014', portrait: sisi, portraitCredit: 'Ministry of Communications and Information Technology in Egy, CC BY 4.0', bio: 'Born in Cairo in 1954, he was an army officer and became defence minister in 2012. He led the removal of President Mohamed Morsi in 2013, was elected in 2014 and won again in 2018 and 2023.', wiki: 'https://en.wikipedia.org/wiki/Abdel_Fattah_el-Sisi' };

export const politics: Politics = {
system: 'Presidential republic',
systemDefinition: 'The President is elected by the people, heads the state and the armed forces, and appoints the Prime Minister, who runs the cabinet. Parliament has two houses, the House of Representatives and the Senate. In practice power is highly concentrated in the presidency.',
headOfState: { title: 'President', ...SISI },
headOfGovernment: { title: 'Prime Minister', party: 'Independent', name: 'Mostafa Madbouly', since: '14 June 2018', portrait: madbouly, portraitCredit: 'Office of the Prime Minister of Egypt, Public domain', bio: 'An urban planner born in 1966, he was minister of housing from 2014 before becoming prime minister in 2018. He kept the post in the cabinet reshuffle of February 2026.', wiki: 'https://en.wikipedia.org/wiki/Mostafa_Madbouly' },
power: { holders: [
{ name: 'President', role: 'Holds the main power', detail: 'Commands the armed forces, appoints the cabinet and top judges, and part of both houses of parliament.' },
{ name: 'Armed forces', role: 'A state within the state', detail: 'The army has supplied most presidents since 1952 and runs a wide web of businesses.' },
{ name: 'Prime Minister and cabinet', role: 'Run daily government', detail: 'They answer to the President and, on paper, to parliament.' },
{ name: 'Parliament', role: 'Passes the laws', detail: 'Parties loyal to the government hold a large majority, so it rarely blocks the cabinet.' },
{ name: 'Al-Azhar', role: 'Leading religious voice', detail: 'The ancient mosque and university, whose Grand Imam carries great weight on family and faith.' },
], source: { name: 'Constitution of Egypt (2014, amended 2019)', url: 'https://www.constituteproject.org/constitution/Egypt_2019' } },
parliament: { name: 'House of Representatives', seats: 596, lastElection: 'November 2025', nextElection: '2030',
source: { name: 'Wikipedia: 2025 Egyptian parliamentary election', url: 'https://en.wikipedia.org/wiki/2025_Egyptian_parliamentary_election' },
parties: [
{ short: 'Tagammu', spectrum: -2, name: 'National Progressive Unionist Rally Party', seats: 5, color: '#b23a2e', ideology: 'Left: socialist' },
{ short: 'ESDP', spectrum: -1, name: 'Egyptian Social Democratic Party', seats: 12, color: '#e86e25', ideology: 'Centre-left, in opposition' },
{ short: 'Justice', spectrum: 0, name: 'Justice Party', seats: 11, color: '#2eacb2', ideology: 'Centre, in opposition' },
{ short: 'Ind.', spectrum: 0, name: 'Independents', seats: 109, color: '#9a9a9a', ideology: 'Elected or appointed without a party' },
{ short: 'RDP', spectrum: 0, name: 'Reform and Development Party', seats: 11, color: '#3d9b35', ideology: 'Liberal centre, in opposition' },
{ short: 'Conservative', spectrum: 1, name: 'Conservative Party', seats: 1, color: '#6b3fa0', ideology: 'Liberal conservative, in opposition' },
{ short: 'Wafd', spectrum: 1, name: 'New Wafd Party', seats: 12, color: '#3a8f3a', ideology: 'Old liberal nationalist party', inGovernment: true },
{ short: 'NFP', spectrum: 1, name: 'Nation’s Future Party', seats: 231, color: '#1f4e8c', ideology: 'Backs the President; the largest party', inGovernment: true },
{ short: 'HDP', spectrum: 1, name: 'Homeland Defenders Party', seats: 91, color: '#5aa0d8', ideology: 'Nationalist, backs the President', inGovernment: true },
{ short: 'NF', spectrum: 1, name: 'National Front Party', seats: 70, color: '#c9a400', ideology: 'Backs the President; founded in 2024 and 2025', inGovernment: true },
{ short: 'RPP', spectrum: 1, name: 'Republican People’s Party', seats: 28, color: '#8b0000', ideology: 'Backs the government; business-friendly', inGovernment: true },
{ short: 'Congress', spectrum: 1, name: 'Egyptian Congress Party', seats: 4, color: '#254aa5', ideology: 'Nationalist, backs the government', inGovernment: true },
{ short: 'Freedom', spectrum: 1, name: 'Egyptian Freedom Party', seats: 2, color: '#d14d8c', ideology: 'Backs the government', inGovernment: true },
{ short: 'Geel', spectrum: 1, name: 'Eradet Geel Party', seats: 2, color: '#6cbf4b', ideology: 'Backs the government', inGovernment: true },
{ short: 'Waai', spectrum: 1, name: 'Consciousness Party', seats: 1, color: '#86b8ae', ideology: 'Backs the government', inGovernment: true },
{ short: 'Nour', spectrum: 3, name: 'Al-Nour Party', seats: 6, color: '#2f6b5a', ideology: 'Salafi Islamist', inGovernment: true },
] },
ideas: [
{ title: 'Stability first', text: 'The government presents itself as the guard against the turmoil that followed 2011.' },
{ title: 'Cost of living', text: 'Devaluations and high prices weigh on most households, while IMF-backed reforms cut subsidies.' },
{ title: 'Debt and big projects', text: 'A new capital, roads and bridges were built quickly, much of it with borrowed money.' },
{ title: 'Nile water', text: 'Egypt fears that Ethiopia’s great dam upstream threatens its share of the river.' },
{ title: 'War next door', text: 'Conflict in Gaza and Sudan shapes security, trade and the arrival of refugees.' },
{ title: 'Limits on dissent', text: 'Rights groups report many political prisoners and tight control of media and protest.' },
],
laws: [
{ topic: 'Same-sex marriage', status: 'banned', summary: 'Not recognised. Same-sex relations are not named in law, but people are prosecuted under “debauchery” and morality laws.', confidence: 'official' },
{ topic: 'Abortion', status: 'restricted', summary: 'A crime under the penal code. Doctors may act only to save the woman’s life or health in grave cases.', confidence: 'estimate' },
{ topic: "Women's rights", status: 'restricted', since: '2014', summary: 'The constitution promises equality, but family and inheritance law treat women differently. Female genital cutting is banned, with harsher penalties since 2021.', confidence: 'official' },
{ topic: 'Gender self-identification', status: 'banned', summary: 'No change of legal sex on a person’s own word; surgery and records need approval from a medical committee.', confidence: 'estimate' },
{ topic: 'Assisted dying', status: 'banned', summary: 'Euthanasia and assisted suicide are not allowed.', confidence: 'estimate' },
{ topic: 'Drug possession', status: 'banned', since: '1960', summary: 'Possessing drugs, cannabis included, is a crime that can bring prison.', confidence: 'official' },
{ topic: 'Face coverings', status: 'restricted', since: '2023', summary: 'Face veils are banned for pupils in schools. Adults may wear them in public, though some universities and workplaces limit them.', confidence: 'estimate' },
{ topic: 'Citizenship', status: 'restricted', since: '2004', summary: 'Passed on by an Egyptian mother or father, not by birth on Egyptian soil. Naturalisation is rare and usually needs ten years of residence.', confidence: 'official' },
{ topic: 'Family reunification', status: 'restricted', summary: 'No broad right for foreigners to bring family; residence for relatives is at the authorities’ discretion.', confidence: 'estimate' },
{ topic: 'Death penalty', status: 'legal', summary: 'In use. Egypt is among the countries that carry out the most executions.', confidence: 'official' },
],
lawSources: [
{ name: 'Constitution of Egypt (2014, amended 2019)', url: 'https://www.constituteproject.org/constitution/Egypt_2019' },
{ name: 'Human Rights Watch: World Report 2026, Egypt', url: 'https://www.hrw.org/world-report/2026/country-chapters/egypt' },
{ name: 'Wikipedia: LGBTQ rights in Egypt', url: 'https://en.wikipedia.org/wiki/LGBTQ_rights_in_Egypt' },
{ name: 'Wikipedia: Abortion in Egypt', url: 'https://en.wikipedia.org/wiki/Abortion_in_Egypt' },
{ name: 'Wikipedia: Egyptian nationality law', url: 'https://en.wikipedia.org/wiki/Egyptian_nationality_law' },
{ name: 'Wikipedia: Capital punishment in Egypt', url: 'https://en.wikipedia.org/wiki/Capital_punishment_in_Egypt' },
],
};
