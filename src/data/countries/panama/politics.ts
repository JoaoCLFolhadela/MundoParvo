import type { Politics, Leader } from '../../types';
// Portrait from Wikimedia Commons
import mulino from './portraits/mulino.jpg';

const MULINO: Omit<Leader, 'title'> = { name: 'José Raúl Mulino', since: '1 July 2024', portrait: mulino, portraitCredit: 'Lula Oficial, CC BY-SA 2.0', bio: 'Born in David in 1959, a lawyer who served as foreign minister and as minister of public security. He took over as candidate when former president Ricardo Martinelli was barred, and won in May 2024 with 34% of the vote.', wiki: 'https://en.wikipedia.org/wiki/Jos%C3%A9_Ra%C3%BAl_Mulino' };

export const politics: Politics = { system: 'Presidential republic', systemDefinition: 'The President is elected by the people for five years and is both head of state and head of government. A one-house National Assembly makes the laws. A President may not serve two terms in a row.', headOfState: { title: 'President', ...MULINO }, headOfGovernment: { title: 'President', party: 'Realizing Goals', ...MULINO }, power: { holders: [
{ name: 'President', role: 'Heads state and government', detail: 'Appoints the cabinet and can veto bills. One round of voting elects the winner.' },
{ name: 'National Assembly', role: 'Makes the laws', detail: 'No party has a majority, so votes rest on alliances.' },
{ name: 'Supreme Court', role: 'Guards the constitution', detail: 'Nine judges who also try members of the Assembly.' },
{ name: 'Panama Canal Authority', role: 'Runs the canal', detail: 'An autonomous public body with its own budget and board.' },
{ name: 'Electoral Tribunal', role: 'Runs elections', detail: 'Also keeps the civil registry and identity cards.' },
{ name: 'Comptroller General', role: 'Audits public money', detail: 'Can hold up public contracts and payments.' },
], source: { name: 'Constitution of Panama (1972)', url: 'https://www.constituteproject.org/constitution/Panama_2004' } }, parliament: { name: 'National Assembly', seats: 71, lastElection: 'May 2024', nextElection: 'May 2029', source: { name: 'CIA World Factbook: Panama', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/pm.json' }, parties: [
{ short: 'PRD', spectrum: -1, name: 'Democratic Revolutionary Party', seats: 13, color: '#1f4e8c', ideology: 'Centre-left, the party of the Torrijos era' },
{ short: 'Ind', spectrum: 0, name: 'Independents', seats: 20, color: '#e86e25', ideology: 'Elected without a party, many in the reformist Vamos group' },
{ short: 'Other', spectrum: 0, name: 'Smaller parties', seats: 8, color: '#9a9a9a', ideology: 'Several small parties, among them Another Way Movement' },
{ short: 'PAN', spectrum: 1, name: 'Panameñista Party', seats: 8, color: '#6b3fa0', ideology: 'Centre-right, nationalist tradition' },
{ short: 'RM', spectrum: 1, name: 'Realizing Goals', seats: 14, color: '#2a9d8f', ideology: 'Right of centre, the President’s party', inGovernment: true },
{ short: 'CD', spectrum: 2, name: 'Democratic Change', seats: 8, color: '#8b2bb0', ideology: 'Right, pro-business; has backed the government in key votes' },
] }, ideas: [
{ title: 'The canal and the great powers', text: 'In 2025 the United States said it wanted more control over the canal and objected to Chinese influence. Panama insists the canal is its own.' },
{ title: 'Water', text: 'A dry 2023 forced the canal to limit ships. A new reservoir on the Indio River is meant to help, and villagers there object.' },
{ title: 'The copper mine', text: 'Protests and a court ruling shut the Cobre Panamá mine in 2023. What to do with it is still argued over.' },
{ title: 'Pensions', text: 'A 2025 reform of social security brought strikes and months of protest.' },
{ title: 'Corruption', text: 'Scandals over bribes and public money keep trust in politicians low.' },
{ title: 'Migration', text: 'Hundreds of thousands crossed the Darién jungle heading north, until the flow fell sharply in 2025.' },
], laws: [
{ topic: 'Same-sex marriage', status: 'banned', since: '2023', summary: 'Marriage is only between a man and a woman. The Supreme Court upheld this in a ruling published in 2023.', confidence: 'official' },
{ topic: 'Abortion', status: 'restricted', summary: 'A crime except after rape or when the health of the woman or the foetus is at serious risk, under strict conditions.', confidence: 'official' },
{ topic: 'Women\'s rights', status: 'legal', summary: 'The constitution forbids privileges or discrimination by sex, and a 2013 law punishes femicide and violence against women.', confidence: 'official' },
{ topic: 'Gender self-identification', status: 'restricted', summary: 'The sex on the civil register can be changed only after sex reassignment surgery.', confidence: 'estimate' },
{ topic: 'Assisted dying', status: 'banned', summary: 'Euthanasia and helping a suicide are crimes.', confidence: 'estimate' },
{ topic: 'Drug possession', status: 'banned', summary: 'Possession is a crime, with lighter penalties for small amounts for own use. Medical cannabis was allowed by a 2021 law.', confidence: 'estimate' },
{ topic: 'Face coverings', status: 'legal', summary: 'No national ban on religious face veils.', confidence: 'estimate' },
{ topic: 'Citizenship', status: 'legal', summary: 'Anyone born in Panama is a citizen. Naturalisation usually needs five years of residence, three with a Panamanian spouse or child.', confidence: 'official' },
{ topic: 'Family reunification', status: 'legal', since: '2008', summary: 'Residents may apply for permits for partners and dependent relatives.', confidence: 'estimate' },
{ topic: 'Death penalty', status: 'banned', summary: 'The constitution forbids the death penalty.', confidence: 'official' },
], lawSources: [
{ name: 'Constitution of Panama', url: 'https://www.constituteproject.org/constitution/Panama_2004' },
{ name: 'Wikipedia: LGBTQ rights in Panama', url: 'https://en.wikipedia.org/wiki/LGBTQ_rights_in_Panama' },
{ name: 'Wikipedia: Abortion in Panama', url: 'https://en.wikipedia.org/wiki/Abortion_in_Panama' },
{ name: 'La Prensa: reactions to the marriage ruling', url: 'https://www.prensa.com/judiciales/matrimonio-igualitario-reacciones-a-la-decision-de-la-corte-suprema-de-justicia/' },
] };
