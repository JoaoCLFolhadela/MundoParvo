import type { Politics } from '../../types';
import sheinbaum from './portraits/sheinbaum.jpg';

export const politics: Politics = { system: 'Federal presidential republic', systemDefinition: 'The President is both head of state and head of government, elected directly for one six-year term with no re-election. Congress has two houses, and the 31 states and Mexico City have their own governments.', headOfState: { title: 'President', name: 'Claudia Sheinbaum', since: '1 October 2024', portrait: sheinbaum, portraitCredit: 'Eneas, CC BY 4.0', bio: 'Born in Mexico City in 1962, she is a scientist who headed the city’s government before winning the 2024 election. She is the first woman to be President of Mexico.', wiki: 'https://en.wikipedia.org/wiki/Claudia_Sheinbaum' }, headOfGovernment: { title: 'President', party: 'Morena', name: 'Claudia Sheinbaum', since: '1 October 2024', portrait: sheinbaum, portraitCredit: 'Eneas, CC BY 4.0', bio: 'Born in Mexico City in 1962, she is a scientist who headed the city’s government before winning the 2024 election. She is the first woman to be President of Mexico.', wiki: 'https://en.wikipedia.org/wiki/Claudia_Sheinbaum' }, power: { holders: [
{ name: 'President', role: 'Runs the government', detail: 'Appoints the cabinet, commands the armed forces and leads the ruling movement.' },
{ name: 'Congress', role: 'Makes laws', detail: 'Morena and its allies can change the constitution when they vote together.' },
{ name: 'State governors', role: 'Run the states', detail: 'Control state police, budgets and much local politics.' },
{ name: 'Supreme Court', role: 'Guards the constitution', detail: 'Judges have been elected by popular vote since the 2025 judicial reform.' },
{ name: 'Armed forces', role: 'Security and public works', detail: 'Command the National Guard and run ports, airports and rail projects.' },
{ name: 'Bank of Mexico', role: 'Sets interest rates', detail: 'Independent central bank.' }
], source: { name: 'Political Constitution of the United Mexican States', url: 'https://www.diputados.gob.mx/LeyesBiblio/pdf/CPEUM.pdf' } }, parliament: { name: 'Chamber of Deputies', seats: 500, lastElection: '2 June 2024', nextElection: '6 June 2027', source: { name: 'Wikipedia: Chamber of Deputies (Mexico), current seats, December 2026', url: 'https://en.wikipedia.org/wiki/Chamber_of_Deputies_(Mexico)' }, parties: [
{ short: 'Morena', spectrum: -2, name: 'Morena', seats: 254, color: '#a5272d', ideology: 'Left: social programmes, a strong state in energy, Mexican sovereignty', inGovernment: true },
{ short: 'PAN', spectrum: 2, name: 'National Action Party', seats: 69, color: '#1f4e9c', ideology: 'Centre-right to right: markets, private business, conservative values' },
{ short: 'PVEM', spectrum: 0, name: 'Ecologist Green Party', seats: 62, color: '#4a9b35', ideology: 'Green in name, pragmatic in practice; allied to Morena', inGovernment: true },
{ short: 'PT', spectrum: -3, name: 'Labor Party', seats: 49, color: '#e0472f', ideology: 'Left-wing ally of Morena', inGovernment: true },
{ short: 'PRI', spectrum: 0, name: 'Institutional Revolutionary Party', seats: 36, color: '#2f7a4f', ideology: 'Centre; governed for most of the 20th century' },
{ short: 'MC', spectrum: -1, name: 'Citizens’ Movement', seats: 29, color: '#f08c1f', ideology: 'Centre-left, urban and reformist' },
{ short: 'Ind', spectrum: 0, name: 'Independent', seats: 1, color: '#9a7f6a', ideology: 'No party' }
] }, ideas: [
{ title: 'The Fourth Transformation', text: 'The ruling movement’s name for its project of social programmes, a stronger state and less inequality.' },
{ title: 'The United States', text: 'Tariffs, migration, drugs and the review of the North American trade pact dominate foreign policy.' },
{ title: 'Security', text: 'Cartel violence remains the leading public worry.' },
{ title: 'Elected judges', text: 'Voters began electing judges in 2025; the second round was moved to 2028.' },
{ title: 'A shorter working week', text: 'A 2026 reform cuts the maximum week from 48 to 40 hours in steps from 2027 to 2030.' },
{ title: 'Public finances', text: 'Supporting Pemex while cutting the deficit is a central problem.' }
], laws: [
{ topic: 'Same-sex marriage', status: 'legal', since: '2022', summary: 'Available in every state since the end of 2022.', confidence: 'official' },
{ topic: 'Abortion', status: 'restricted', since: '2007', summary: 'Legal on request in the first 12 weeks in Mexico City and most states. The Supreme Court struck down the federal ban in 2023, but some state codes still penalise it.', confidence: 'official' },
{ topic: 'Women\'s rights', status: 'legal', since: '1974', summary: 'The constitution guarantees equality, and parity between men and women in public office has been required since 2019.', confidence: 'official' },
{ topic: 'Gender self-identification', status: 'restricted', since: '2014', summary: 'Most states and Mexico City let adults change their legal gender through the civil registry; some do not yet.', confidence: 'official' },
{ topic: 'Assisted dying', status: 'banned', summary: 'Euthanasia and assisted suicide are illegal. Many states allow patients to refuse treatment through advance directives.', confidence: 'official' },
{ topic: 'Drug possession', status: 'restricted', since: '2009', summary: 'Very small amounts for personal use are not prosecuted. The Supreme Court voided the ban on personal cannabis use in 2021, but Congress has not passed a market law.', confidence: 'official' },
{ topic: 'Face coverings', status: 'legal', summary: 'No national law bans face veils or other coverings.', confidence: 'official' },
{ topic: 'Citizenship', status: 'legal', summary: 'Anyone born in Mexico is a citizen. Naturalisation usually needs 5 years of residence, or 2 for Latin Americans, Spaniards, Portuguese and spouses of Mexicans.', confidence: 'official' },
{ topic: 'Family reunification', status: 'restricted', summary: 'Residents may bring partners, children and parents if they meet income and document rules.', confidence: 'official' },
{ topic: 'Death penalty', status: 'banned', since: '2005', summary: 'Abolished entirely in 2005. The last execution was in 1961.', confidence: 'official' }
], lawSources: [
{ name: 'Wikipedia: Abortion in Mexico', url: 'https://en.wikipedia.org/wiki/Abortion_in_Mexico' },
{ name: 'Wikipedia: LGBTQ rights in Mexico', url: 'https://en.wikipedia.org/wiki/LGBTQ_rights_in_Mexico' },
{ name: 'Wikipedia: Euthanasia in Mexico', url: 'https://en.wikipedia.org/wiki/Euthanasia_in_Mexico' },
{ name: 'Wikipedia: Capital punishment in Mexico', url: 'https://en.wikipedia.org/wiki/Capital_punishment_in_Mexico' },
{ name: 'Wikipedia: Mexican nationality law', url: 'https://en.wikipedia.org/wiki/Mexican_nationality_law' }
] };
