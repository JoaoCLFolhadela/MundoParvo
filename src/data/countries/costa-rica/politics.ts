import type { Politics, Leader } from '../../types';
// Portrait from Wikimedia Commons
import fernandez from './portraits/fernandez.jpg';

const FERNANDEZ: Omit<Leader, 'title'> = { name: 'Laura Fernández', since: '8 May 2026', portrait: fernandez, portraitCredit: 'DHSgov, Public domain', bio: 'Born in 1986 in Puntarenas province, she is a political scientist who served as planning minister and minister of the presidency under Rodrigo Chaves. She won the February 2026 election for the Sovereign People’s Party.', wiki: 'https://en.wikipedia.org/wiki/Laura_Fern%C3%A1ndez' };

export const politics: Politics = {
system: 'Presidential republic',
systemDefinition: 'The President is elected by the people and is both head of state and head of government. A single chamber, the Legislative Assembly, makes the laws.',
headOfState: { title: 'President', ...FERNANDEZ },
headOfGovernment: { title: 'President', party: 'Sovereign People’s Party', ...FERNANDEZ },
power: { holders: [
{ name: 'President', role: 'Heads state and government', detail: 'Elected for four years and barred from running again straight away.' },
{ name: 'Legislative Assembly', role: 'Makes the laws', detail: 'Its 57 members cannot be re-elected to the next term. Some major votes need two thirds.' },
{ name: 'Supreme Court', role: 'Guards the constitution', detail: 'Its Constitutional Chamber can strike down laws and hears citizens’ rights appeals.' },
{ name: 'Supreme Electoral Tribunal', role: 'Runs elections', detail: 'Independent of the other branches and in charge of the civil registry too.' },
{ name: 'Comptroller General', role: 'Watches public money', detail: 'Answers to the Assembly and can block public contracts and budgets.' },
], source: { name: 'Constitution of Costa Rica (1949)', url: 'https://en.wikipedia.org/wiki/Constitution_of_Costa_Rica' } },
parliament: { name: 'Legislative Assembly', seats: 57, lastElection: 'February 2026', nextElection: 'February 2030',
source: { name: 'El Observador: official declaration of deputies', url: 'https://observador.cr/tse-emite-declaratoria-oficial-para-diputados-esta-sera-la-asamblea-legislativa-2026-2030/' },
parties: [
{ short: 'FA', spectrum: -2, name: 'Broad Front', seats: 7, color: '#e9b400', ideology: 'Left: social rights and environment' },
{ short: 'CAC', spectrum: -1, name: 'Citizen Agenda Coalition', seats: 1, color: '#2a9d8f', ideology: 'Centre-left, civic' },
{ short: 'PLN', spectrum: 0, name: 'National Liberation Party', seats: 17, color: '#1f7a4d', ideology: 'Centre, social-democratic roots' },
{ short: 'PUSC', spectrum: 1, name: 'Social Christian Unity Party', seats: 1, color: '#254aa5', ideology: 'Centre-right, Christian democratic' },
{ short: 'PPSO', spectrum: 2, name: 'Sovereign People’s Party', seats: 31, color: '#12a0b8', ideology: 'Right: continuity with former President Chaves', inGovernment: true },
] },
ideas: [
{ title: 'A clear majority', text: 'The governing party holds 31 of 57 seats, a rare outright majority.' },
{ title: 'Chaves stays on', text: 'The former president returned to the cabinet in charge of both the presidency and finance ministries.' },
{ title: 'Crime', text: 'Drug trafficking and a high murder rate top voters’ worries.' },
{ title: 'Courts and watchdogs', text: 'The government has clashed with the courts, prosecutors and the comptroller.' },
{ title: 'Public debt', text: 'A spending rule limits budgets after years of rising debt.' },
{ title: 'Social security', text: 'Waiting lists and the finances of the social security fund are pressing issues.' },
],
laws: [
{ topic: 'Same-sex marriage', status: 'legal', since: '2020', summary: 'Legal since May 2020, following a 2018 ruling of the Constitutional Chamber.', confidence: 'official' },
{ topic: 'Abortion', status: 'restricted', since: '2025', summary: 'Allowed only where the pregnancy endangers the woman’s life, after a 2025 decree narrowed the health ground.', confidence: 'official' },
{ topic: "Women's rights", status: 'legal', since: '1949', summary: 'The constitution guarantees equality before the law, and laws target violence against women.', confidence: 'official' },
{ topic: 'Gender self-identification', status: 'legal', since: '2018', summary: 'Adults may change their registered name to match their identity without surgery, and ID cards no longer show sex.', confidence: 'estimate' },
{ topic: 'Assisted dying', status: 'banned', summary: 'Euthanasia and assisted suicide are not legal. A bill for terminally ill patients was presented in 2026.', confidence: 'official' },
{ topic: 'Drug possession', status: 'restricted', summary: 'Using drugs is not a crime in itself, but sale, supply and growing for trade are, and police seize what they find.', confidence: 'estimate' },
{ topic: 'Face coverings', status: 'legal', summary: 'No national ban on religious face veils.', confidence: 'estimate' },
{ topic: 'Citizenship', status: 'legal', summary: 'Children of Costa Ricans are citizens, and those born there to foreigners can be registered. Naturalisation takes five to seven years of residence.', confidence: 'estimate' },
{ topic: 'Family reunification', status: 'legal', since: '2010', summary: 'The Migration Law lets partners and close relatives of citizens and residents apply to join them.', confidence: 'estimate' },
{ topic: 'Death penalty', status: 'banned', since: '1882', summary: 'Abolished in the nineteenth century; the constitution says human life is inviolable.', confidence: 'official' },
],
lawSources: [
{ name: 'Al Jazeera: Laura Fernández sworn in', url: 'https://www.aljazeera.com/news/2026/5/8/laura-fernandez-sworn-in-as-costa-ricas-new-president' },
{ name: 'WLRN: abortion limited to life-threatening cases', url: 'https://www.wlrn.org/americas/2025-10-16/costa-ricas-president-limits-abortion-to-life-threatening-cases' },
{ name: 'Wikipedia: LGBTQ rights in Costa Rica', url: 'https://en.wikipedia.org/wiki/LGBTQ_rights_in_Costa_Rica' },
{ name: 'Wikipedia: Costa Rican nationality law', url: 'https://en.wikipedia.org/wiki/Costa_Rican_nationality_law' },
],
};
