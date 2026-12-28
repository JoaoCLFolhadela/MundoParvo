import type { Politics, Leader } from '../../types';
// Portrait from Wikimedia Commons
import filsaime from './portraits/filsaime.jpg';

const PM: Omit<Leader, 'title'> = { name: 'Alix Didier Fils-Aimé', since: '11 November 2024', portrait: filsaime, portraitCredit: 'U.S. Department of State, Public domain', bio: 'Born in 1971, he is a businessman who headed the Port-au-Prince chamber of commerce. He became Prime Minister in November 2024, and has led the executive alone since the Transitional Presidential Council’s mandate ended on 7 February 2026.', wiki: 'https://en.wikipedia.org/wiki/Alix_Didier_Fils-Aim%C3%A9' };

export const politics: Politics = {
system: 'Semi-presidential republic, under transition',
systemDefinition: 'The constitution provides for an elected president, a prime minister and a two-house parliament. None has been elected since 2016–17: there is no president and no sitting parliament, and the Prime Minister and cabinet govern.',
headOfState: { title: 'Prime Minister (no president)', ...PM },
headOfGovernment: { title: 'Prime Minister', party: 'No party', ...PM },
power: { holders: [
{ name: 'Prime Minister', role: 'Leads the executive', detail: 'Governs with the cabinet by decree while no parliament sits.' },
{ name: 'Armed gangs', role: 'Control territory', detail: 'Hold much of Port-au-Prince and nearby areas, including key roads.' },
{ name: 'Police and army', role: 'Fight the gangs', detail: 'Backed by an international force and foreign contractors.' },
{ name: 'United States', role: 'Key outside backer', detail: 'Supported the Prime Minister when the council tried to remove him in early 2026.' },
{ name: 'Electoral council', role: 'Organises the vote', detail: 'Elections have been postponed repeatedly.' },
] },
compassRuler: { short: 'Fils-Aimé', name: 'Interim Prime Minister Fils-Aimé', ideology: 'Unelected interim rule, business-minded and focused on security', color: '#6b4f2a' },
parliament: { name: 'No parliament: the appointed cabinet', seats: 19, lastElection: 'Last parliamentary vote 2015–17', nextElection: 'Postponed; first presidential round set for July 2027', source: { name: 'The Haitian Times: the 18 ministers of March 2026', url: 'https://haitiantimes.com/2026/03/04/haiti-pm-fils-aime-new-transition-team/' }, parties: [
{ short: 'PM', spectrum: 0, name: 'Prime Minister', seats: 1, color: '#6b4f2a', ideology: 'Appointed. These groups are posts, not parties.', inGovernment: true },
{ short: 'State', spectrum: 0, name: 'Justice, interior, defence and foreign ministers', seats: 4, color: '#8c3b2e', ideology: 'Appointed ministers.', inGovernment: true },
{ short: 'Economy', spectrum: 0, name: 'Economic ministers', seats: 7, color: '#4f6b7a', ideology: 'Finance, planning, trade, farming, works, tourism and environment.', inGovernment: true },
{ short: 'Social', spectrum: 0, name: 'Social ministers', seats: 7, color: '#6f7a5a', ideology: 'Schools, health, welfare, youth, women, culture and Haitians abroad.', inGovernment: true },
] },
ideas: [
{ title: 'Gang violence', text: 'Armed groups have driven well over a million people from their homes.' },
{ title: 'Elections', text: 'The vote planned for August 2026 was put off, leaving the country without elected national leaders.' },
{ title: 'Foreign help', text: 'International forces are deployed against the gangs, a sensitive matter given past interventions.' },
{ title: 'Hunger', text: 'Millions of people lack enough food.' },
{ title: 'Migration', text: 'Deportations from the Dominican Republic and changes to protection in the United States affect many families.' },
{ title: 'The debt to France', text: 'Calls grow for France to repay what Haiti paid after 1825.' },
],
laws: [
{ topic: 'Same-sex marriage', status: 'banned', summary: 'Marriage is for a man and a woman. Same-sex relations themselves are not a crime.', confidence: 'official' },
{ topic: 'Abortion', status: 'banned', summary: 'A crime under the old penal code. A new code decreed in 2020 would allow early abortion, but its start has been put off.', confidence: 'estimate' },
{ topic: "Women's rights", status: 'restricted', since: '2012', summary: 'The amended constitution sets a 30% quota for women in public life, rarely met. Violence against women is widespread.', confidence: 'official' },
{ topic: 'Gender self-identification', status: 'banned', summary: 'There is no way to change the sex recorded on official documents.', confidence: 'estimate' },
{ topic: 'Assisted dying', status: 'banned', summary: 'Ending another person’s life is a crime, with no exception for the sick.', confidence: 'estimate' },
{ topic: 'Drug possession', status: 'banned', since: '2001', summary: 'Holding drugs, cannabis included, is a crime.', confidence: 'estimate' },
{ topic: 'Face coverings', status: 'legal', summary: 'No national ban on face veils.', confidence: 'estimate' },
{ topic: 'Citizenship', status: 'restricted', summary: 'Passed on by a Haitian parent. Birth on Haitian soil alone does not give it. Naturalisation needs five years of residence.', confidence: 'official' },
{ topic: 'Family reunification', status: 'restricted', summary: 'Foreign relatives need their own residence permits.', confidence: 'estimate' },
{ topic: 'Death penalty', status: 'banned', since: '1987', summary: 'Abolished by the 1987 constitution.', confidence: 'official' },
],
lawSources: [
{ name: 'CIA World Factbook: Haiti', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/ha.json' },
{ name: 'Wikipedia: LGBTQ rights in Haiti', url: 'https://en.wikipedia.org/wiki/LGBTQ_rights_in_Haiti' },
{ name: 'Wikipedia: Haitian nationality law', url: 'https://en.wikipedia.org/wiki/Haitian_nationality_law' },
],
};
