import type { Politics } from '../../types';
// Portraits from Wikimedia Commons
import ortega from './portraits/ortega.jpg';
import murillo from './portraits/murillo.jpg';

export const politics: Politics = {
system: 'Presidential republic with two co-presidents',
systemDefinition: 'Since 2025 the constitution gives the country two co-presidents, who together are head of state and head of government and direct the other branches of the state. Power is concentrated in their hands, and many governments and rights bodies describe the system as authoritarian.',
headOfState: { title: 'Co-President', name: 'Daniel Ortega', since: '10 January 2007', portrait: ortega, portraitCredit: 'State Duma of the Russian Federation, CC BY 4.0', bio: 'Born in 1945, a former Sandinista guerrilla. He led the country from 1979 to 1990 and returned in 2007. The 2021 election, with rival candidates jailed, was widely rejected abroad. In December 2026 exiled media reported him gravely ill.', wiki: 'https://en.wikipedia.org/wiki/Daniel_Ortega' },
headOfGovernment: { title: 'Co-President', party: 'Sandinista National Liberation Front', name: 'Rosario Murillo', since: '18 February 2025', portrait: murillo, portraitCredit: 'Politicsfilesss, CC0', bio: 'Born in Managua in 1951, a poet and Sandinista activist married to Daniel Ortega. She was vice president from 2017 and became co-president in 2025.', wiki: 'https://en.wikipedia.org/wiki/Rosario_Murillo' },
power: { holders: [
{ name: 'Co-presidents', role: 'Head state and government', detail: 'Ortega and Murillo command the army and police and direct the other branches.' },
{ name: 'Sandinista Front', role: 'Ruling party', detail: 'Runs local government and much of public life.' },
{ name: 'National Assembly', role: 'Passes laws', detail: 'The ruling party holds a large majority.' },
{ name: 'Army and police', role: 'Keep order', detail: 'Placed under the presidency; volunteer police were added in 2025.' },
{ name: 'Courts and electoral council', role: 'Judge and count votes', detail: 'Widely seen as loyal to the government.' },
], source: { name: 'Wikipedia: Constitution of Nicaragua', url: 'https://en.wikipedia.org/wiki/Constitution_of_Nicaragua' } },
parliament: { name: 'National Assembly', seats: 90, lastElection: 'November 2021', nextElection: 'None scheduled',
source: { name: 'Wikipedia: National Assembly (Nicaragua)', url: 'https://en.wikipedia.org/wiki/National_Assembly_(Nicaragua)' },
parties: [
{ short: 'FSLN', spectrum: -2, name: 'Sandinista National Liberation Front', seats: 76, color: '#b5121b', ideology: 'Left in origin: the ruling party', inGovernment: true },
{ short: 'PLI', spectrum: 0, name: 'Independent Liberal Party', seats: 2, color: '#d9539a', ideology: 'Liberal' },
{ short: 'APRE', spectrum: 0, name: 'Alliance for the Republic', seats: 1, color: '#3e5df9', ideology: 'Centre' },
{ short: 'PLC', spectrum: 1, name: 'Constitutionalist Liberal Party', seats: 9, color: '#d62d20', ideology: 'Centre-right liberal; rarely opposes the government' },
{ short: 'ALN', spectrum: 1, name: 'Nicaraguan Liberal Alliance', seats: 2, color: '#e79ac4', ideology: 'Centre-right liberal' },
] },
ideas: [
{ title: 'No more elections', text: 'In July 2026 Ortega said there would be no more elections. In September the Assembly gave first approval to a reform shutting opponents out.' },
{ title: 'Exile and nationality', text: 'Hundreds of opponents have been expelled or stripped of nationality since 2023.' },
{ title: 'The 2018 protests', text: 'A crackdown on protests left hundreds dead and still shapes politics.' },
{ title: 'Succession', text: 'Ortega’s health and the couple’s purges of old allies raise the question of who comes next.' },
{ title: 'Money from abroad', text: 'The economy leans heavily on money sent home by emigrants.' },
{ title: 'Ties abroad', text: 'The government is close to Russia and China and faces United States sanctions.' },
],
laws: [
{ topic: 'Same-sex marriage', status: 'banned', since: '2015', summary: 'The Family Code limits marriage and civil unions to a man and a woman. Same-sex relations have been legal since 2008.', confidence: 'official' },
{ topic: 'Abortion', status: 'banned', since: '2006', summary: 'Banned in all cases, including to save the woman’s life.', confidence: 'official' },
{ topic: "Women's rights", status: 'legal', since: '1987', summary: 'The constitution guarantees equality, and a 2012 law targets violence against women; enforcement is weak.', confidence: 'estimate' },
{ topic: 'Gender self-identification', status: 'banned', summary: 'There is no way to change legal sex on records.', confidence: 'official' },
{ topic: 'Assisted dying', status: 'banned', summary: 'Euthanasia and assisted suicide are not allowed.', confidence: 'estimate' },
{ topic: 'Drug possession', status: 'banned', summary: 'Holding illegal drugs, cannabis included, is punishable.', confidence: 'estimate' },
{ topic: 'Face coverings', status: 'legal', summary: 'No national ban on religious face veils.', confidence: 'estimate' },
{ topic: 'Citizenship', status: 'restricted', since: '2026', summary: 'Those born in the country are citizens. Naturalisation usually takes four years of residence. Taking another nationality now ends the Nicaraguan one, with few exceptions.', confidence: 'official' },
{ topic: 'Family reunification', status: 'legal', summary: 'Close relatives of citizens and residents can apply for residence.', confidence: 'estimate' },
{ topic: 'Death penalty', status: 'banned', since: '1979', summary: 'Abolished, and ruled out by the constitution.', confidence: 'official' },
],
lawSources: [
{ name: 'Wikipedia: LGBTQ rights in Nicaragua', url: 'https://en.wikipedia.org/wiki/LGBTQ_rights_in_Nicaragua' },
{ name: 'Wikipedia: Abortion in Nicaragua', url: 'https://en.wikipedia.org/wiki/Abortion_in_Nicaragua' },
{ name: 'Wikipedia: Nicaraguan nationality law', url: 'https://en.wikipedia.org/wiki/Nicaraguan_nationality_law' },
{ name: 'ConstitutionNet: Nicaragua ends dual citizenship', url: 'https://constitutionnet.org/news/nicaragua-amends-constitution-ending-right-dual-citizenship' },
],
};
