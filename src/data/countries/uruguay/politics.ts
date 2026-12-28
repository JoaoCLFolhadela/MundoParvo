import type { Politics, Leader } from '../../types';
// Portrait from Wikimedia Commons
import orsi from './portraits/orsi.jpg';

const ORSI: Omit<Leader, 'title'> = { name: 'Yamandú Orsi', since: '1 March 2025', portrait: orsi, portraitCredit: 'Lula Oficial, CC BY-SA 4.0', bio: 'Born in rural Canelones in 1967, he taught history before governing the department of Canelones. The Broad Front candidate won the runoff of November 2024.', wiki: 'https://en.wikipedia.org/wiki/Yamand%C3%BA_Orsi' };

export const politics: Politics = {
system: 'Presidential republic',
systemDefinition: 'The President is elected by the people for five years, cannot serve two terms in a row, and is both head of state and head of government. The General Assembly has two houses, the Chamber of Representatives and the Senate.',
headOfState: { title: 'President', ...ORSI },
headOfGovernment: { title: 'President', party: 'Broad Front', ...ORSI },
power: { holders: [
{ name: 'President', role: 'Heads state and government', detail: 'Names the ministers and can veto bills.' },
{ name: 'General Assembly', role: 'Makes the laws', detail: 'A Chamber of 99 and a Senate of 30, plus the vice president, who presides.' },
{ name: 'Supreme Court of Justice', role: 'Heads the courts', detail: 'Five justices who rule on whether laws are constitutional.' },
{ name: 'Electoral Court', role: 'Runs elections', detail: 'An independent body that organises and judges every vote.' },
{ name: 'Voters', role: 'Decide by referendum', detail: 'Popular votes can repeal laws or amend the constitution, and are often used.' },
], source: { name: 'Constitution of Uruguay (1967)', url: 'https://www.impo.com.uy/bases/constitucion/1967-1967' } },
parliament: { name: 'Chamber of Representatives', seats: 99, lastElection: 'October 2024', nextElection: 'October 2029',
source: { name: 'Wikipedia: Chamber of Representatives of Uruguay', url: 'https://en.wikipedia.org/wiki/Chamber_of_Representatives_of_Uruguay' },
parties: [
{ short: 'FA', spectrum: -1, name: 'Broad Front', seats: 48, color: '#1c6fb5', ideology: 'Centre-left to left: a broad alliance', inGovernment: true },
{ short: 'PI', spectrum: 0, name: 'Independent Party', seats: 1, color: '#7a4fa0', ideology: 'Centre' },
{ short: 'IS', spectrum: 0, name: 'Sovereign Identity', seats: 2, color: '#6b6b6b', ideology: 'Anti-establishment and nationalist' },
{ short: 'PN', spectrum: 1, name: 'National Party', seats: 29, color: '#4fb0e0', ideology: 'Centre-right, strong in the countryside' },
{ short: 'PC', spectrum: 1, name: 'Colorado Party', seats: 17, color: '#d52b1e', ideology: 'Liberal, centre to centre-right' },
{ short: 'CA', spectrum: 2, name: 'Open Cabildo', seats: 2, color: '#d9b23d', ideology: 'Right, national conservative' },
] },
ideas: [
{ title: 'A split legislature', text: 'The Broad Front holds the Senate but is two seats short of half the lower house.' },
{ title: 'Public security', text: 'Drug gangs and homicides are among voters’ main worries.' },
{ title: 'Child poverty', text: 'Children are far more likely to be poor than the old.' },
{ title: 'A shrinking population', text: 'Deaths now outnumber births, which strains pensions and draws talk of more immigration.' },
{ title: 'Growth', text: 'Slow growth and high costs press the government to attract investment.' },
{ title: 'Trade', text: 'Uruguay pushes for freer trade both inside and beyond the Mercosur bloc.' },
],
laws: [
{ topic: 'Same-sex marriage', status: 'legal', since: '2013', summary: 'Legal since August 2013. Civil unions date from 2008.', confidence: 'official' },
{ topic: 'Abortion', status: 'legal', since: '2012', summary: 'Legal on request in the first twelve weeks, after a five-day reflection period.', confidence: 'official' },
{ topic: "Women's rights", status: 'legal', since: '2017', summary: 'Women voted nationally from 1938. A 2017 law targets gender-based violence.', confidence: 'official' },
{ topic: 'Gender self-identification', status: 'legal', since: '2018', summary: 'The law for trans people allows a change of name and sex on records without surgery or a court case.', confidence: 'official' },
{ topic: 'Assisted dying', status: 'legal', since: '2025', summary: 'A 2025 law allows euthanasia for adults with an incurable or terminal condition who ask for it. Its rules took effect in 2026.', confidence: 'official' },
{ topic: 'Drug possession', status: 'legal', since: '2013', summary: 'Possessing a small amount for own use is not a crime. Cannabis is grown and sold under state control.', confidence: 'official' },
{ topic: 'Face coverings', status: 'legal', summary: 'No national ban on religious face veils.', confidence: 'estimate' },
{ topic: 'Citizenship', status: 'legal', summary: 'Anyone born in Uruguay is a citizen. Foreigners can become legal citizens after three years if they have a family there, five if not.', confidence: 'official' },
{ topic: 'Family reunification', status: 'legal', since: '2008', summary: 'The migration law gives residents a right to be joined by close family.', confidence: 'official' },
{ topic: 'Death penalty', status: 'banned', since: '1907', summary: 'Abolished in 1907 and banned by the constitution.', confidence: 'official' },
],
lawSources: [
{ name: 'Constitution of Uruguay (1967)', url: 'https://www.impo.com.uy/bases/constitucion/1967-1967' },
{ name: 'Wikipedia: LGBTQ rights in Uruguay', url: 'https://en.wikipedia.org/wiki/LGBTQ_rights_in_Uruguay' },
{ name: 'Wikipedia: Abortion in Uruguay', url: 'https://en.wikipedia.org/wiki/Abortion_in_Uruguay' },
{ name: 'Wikipedia: Cannabis in Uruguay', url: 'https://en.wikipedia.org/wiki/Cannabis_in_Uruguay' },
{ name: 'IMPO: Law 20.431 on a dignified death', url: 'https://www.impo.com.uy/bases/leyes/20431-2025' },
],
};
