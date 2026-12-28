import type { Politics, Leader } from '../../types';
// Portrait from Wikimedia Commons
import noboa from './portraits/noboa.jpg';

const NOBOA: Omit<Leader, 'title'> = { name: 'Daniel Noboa', since: '23 November 2023', portrait: noboa, portraitCredit: 'Juan Montenegro/Presidencia de la República, CC0', bio: 'Born in 1987 into a family of banana exporters, he worked in the family business and sat in the National Assembly. He won a snap election in 2023 and a full term in 2025.', wiki: 'https://en.wikipedia.org/wiki/Daniel_Noboa' };

export const politics: Politics = {
system: 'Presidential republic',
systemDefinition: 'The President is elected by the people for four years and is both head of state and head of government. A single chamber, the National Assembly, makes the laws.',
headOfState: { title: 'President', ...NOBOA },
headOfGovernment: { title: 'President', party: 'National Democratic Action', ...NOBOA },
power: { holders: [
{ name: 'President', role: 'Heads state and government', detail: 'Appoints ministers, can veto bills and can dissolve the Assembly once, which also ends the President’s own term early.' },
{ name: 'National Assembly', role: 'Makes the laws', detail: 'One chamber of 151 members. It can impeach ministers and the President.' },
{ name: 'Constitutional Court', role: 'Guards the constitution', detail: 'Nine judges whose rulings have changed the law on marriage, abortion and more.' },
{ name: 'Armed forces and police', role: 'Fight the gangs', detail: 'Since 2024 the government has declared an internal armed conflict against criminal groups.' },
{ name: 'CONAIE', role: 'Indigenous confederation', detail: 'Its national strikes have forced governments to back down.' },
], source: { name: 'Constitution of Ecuador (2008)', url: 'http://pdba.georgetown.edu/Constitutions/Ecuador/english08.html' } },
parliament: { name: 'National Assembly', seats: 151, lastElection: 'February 2025', nextElection: 'Due in 2029',
source: { name: 'Wikipedia: National Assembly (Ecuador), current blocs', url: 'https://en.wikipedia.org/wiki/National_Assembly_(Ecuador)' },
parties: [
{ short: 'UP', spectrum: -3, name: 'Popular Unity', seats: 1, color: '#8b0000', ideology: 'Far left' },
{ short: 'RC', spectrum: -2, name: 'Citizen Revolution', seats: 65, color: '#1f8fd6', ideology: 'Left: the movement of former President Rafael Correa, main opposition' },
{ short: 'MUPP', spectrum: -1, name: 'Pachakutik', seats: 9, color: '#4a9d4a', ideology: 'Left: Indigenous and environmental' },
{ short: 'Local', spectrum: 0, name: 'Provincial movements', seats: 2, color: '#e0d39a', ideology: 'Regional groups' },
{ short: 'Ind', spectrum: 0, name: 'Independents', seats: 2, color: '#999999', ideology: 'No bloc' },
{ short: 'RETO', spectrum: 0, name: 'RETO Movement', seats: 1, color: '#e86e25', ideology: 'Centre' },
{ short: 'ADN', spectrum: 1, name: 'National Democratic Action', seats: 66, color: '#6b3fa0', ideology: 'Centre-right: the President’s party, tough on crime, friendly to business', inGovernment: true },
{ short: 'PSP', spectrum: 1, name: 'Patriotic Society Party', seats: 1, color: '#b23a2e', ideology: 'Nationalist populist' },
{ short: 'PSC', spectrum: 2, name: 'Social Christian Party', seats: 4, color: '#d9b23d', ideology: 'Right: conservative, strong on the coast' },
] },
ideas: [
{ title: 'Gang violence', text: 'Drug trafficking through the ports turned a calm country into one of the most violent in the region.' },
{ title: 'Correa’s shadow', text: 'Politics splits between supporters and opponents of Rafael Correa, president from 2007 to 2017.' },
{ title: 'Voters say no', text: 'In November 2025 voters rejected all four government proposals, including foreign military bases and a new constitution.' },
{ title: 'Local power', text: 'In the local elections of November 2026 the Correa-aligned alliance won more mayoralties than the President’s party.' },
{ title: 'Oil and nature', text: 'Oil and mining pay the bills but clash with the rights of nature and of Indigenous communities.' },
{ title: 'Keeping the lights on', text: 'Drought in 2024 emptied reservoirs and brought long power cuts.' },
],
laws: [
{ topic: 'Same-sex marriage', status: 'legal', since: '2019', summary: 'Legal after a Constitutional Court ruling. Same-sex couples may not adopt.', confidence: 'official' },
{ topic: 'Abortion', status: 'restricted', since: '2021', summary: 'Allowed after rape, or to protect the woman’s life or health. A crime otherwise.', confidence: 'official' },
{ topic: "Women's rights", status: 'legal', since: '2008', summary: 'The constitution guarantees equality. Femicide has been a crime of its own since 2014.', confidence: 'official' },
{ topic: 'Gender self-identification', status: 'legal', since: '2016', summary: 'Adults may record their gender identity on the identity card. In 2026 the Constitutional Court extended recognition to adolescents.', confidence: 'official' },
{ topic: 'Assisted dying', status: 'legal', since: '2024', summary: 'The Constitutional Court allowed euthanasia for people with serious, incurable suffering.', confidence: 'official' },
{ topic: 'Drug possession', status: 'restricted', summary: 'The constitution treats addiction as a health matter, but the official table of tolerated personal amounts was scrapped in 2023.', confidence: 'official' },
{ topic: 'Face coverings', status: 'legal', summary: 'No national ban on religious face veils.', confidence: 'estimate' },
{ topic: 'Citizenship', status: 'legal', summary: 'Anyone born in Ecuador is a citizen, as are children of Ecuadorians born abroad. Naturalisation usually takes three years of residence.', confidence: 'official' },
{ topic: 'Family reunification', status: 'legal', since: '2017', summary: 'The human mobility law lets residents’ close relatives apply for residence.', confidence: 'official' },
{ topic: 'Death penalty', status: 'banned', since: '1906', summary: 'Abolished long ago and forbidden by the constitution.', confidence: 'official' },
],
lawSources: [
{ name: 'Constitution of Ecuador (2008)', url: 'http://pdba.georgetown.edu/Constitutions/Ecuador/english08.html' },
{ name: 'Wikipedia: LGBTQ rights in Ecuador', url: 'https://en.wikipedia.org/wiki/LGBTQ_rights_in_Ecuador' },
{ name: 'Human Rights Watch: gender recognition ruling, 2026', url: 'https://www.hrw.org/news/2026/03/12/ecuador-court-affirms-adolescents-right-to-gender-recognition' },
{ name: 'Human Rights Watch: adoption law, 2026', url: 'https://www.hrw.org/news/2026/08/27/ecuador-new-adoption-law-entrenches-bias' },
{ name: 'Wikipedia: Abortion in Ecuador', url: 'https://en.wikipedia.org/wiki/Abortion_in_Ecuador' },
],
};
