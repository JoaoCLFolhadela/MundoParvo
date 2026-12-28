import type { Politics, Leader } from '../../types';
// Portraits from Wikimedia Commons
import sihamoni from './portraits/sihamoni.jpg';
import hunmanet from './portraits/hunmanet.jpg';

const KING: Leader = { title: 'King', name: 'Norodom Sihamoni', since: '14 October 2004', portrait: sihamoni, portraitCredit: 'United States Embassy, Phnom Penh, Cambodia photographs by Un Yarat, Public domain', bio: 'Born in Phnom Penh in 1953, a son of Norodom Sihanouk, he studied dance and music in Czechoslovakia and later represented Cambodia at UNESCO. The Royal Council of the Throne chose him after his father stepped down.', wiki: 'https://en.wikipedia.org/wiki/Norodom_Sihamoni' };
const PM: Leader & { party: string } = { title: 'Prime Minister', name: 'Hun Manet', party: 'Cambodian People’s Party', since: '22 August 2023', portrait: hunmanet, portraitCredit: 'Cabinet Public Relations Office of the Cabinet Secretariat, CC BY 4.0', bio: 'Born in 1977, the eldest son in politics of Hun Sen, he trained at the US Military Academy at West Point and commanded the army before succeeding his father.', wiki: 'https://en.wikipedia.org/wiki/Hun_Manet' };

export const politics: Politics = {
system: 'Constitutional monarchy',
systemDefinition: 'The King is head of state with mainly ceremonial duties. The Prime Minister leads the government and needs the support of the National Assembly. There is also an indirectly chosen Senate. In practice one party has held power for decades.',
headOfState: KING,
headOfGovernment: PM,
power: { holders: [
{ name: 'Prime Minister', role: 'Runs the government', detail: 'Hun Manet leads the cabinet and the administration.' },
{ name: 'President of the Senate', role: 'Former prime minister', detail: 'Hun Sen, in power from 1985 to 2023, remains very influential and leads the ruling party.' },
{ name: 'Cambodian People’s Party', role: 'Ruling party', detail: 'Controls the parliament, local councils and much of public life.' },
{ name: 'Army and police', role: 'Security', detail: 'Their senior commanders are closely tied to the ruling party.' },
{ name: 'King', role: 'Head of state', detail: 'Signs laws and appoints the government, with little political power.' },
], source: { name: 'Constitution of Cambodia (1993)', url: 'https://www.constituteproject.org/constitution/Cambodia_2008' } },
parliament: { name: 'National Assembly', seats: 125, lastElection: 'July 2023', nextElection: 'Due July 2028',
source: { name: 'Wikipedia: 2023 Cambodian general election', url: 'https://en.wikipedia.org/wiki/2023_Cambodian_general_election' },
parties: [
{ short: 'CPP', spectrum: 1, name: 'Cambodian People’s Party', seats: 120, color: '#1f4e9c', ideology: 'Ruling party since the 1980s, once communist, now nationalist and business-friendly', inGovernment: true },
{ short: 'FUNCINPEC', spectrum: 1, name: 'FUNCINPEC', seats: 5, color: '#d9a21b', ideology: 'Royalist, close to the government' },
{ short: 'CP', spectrum: 0, name: 'Candlelight Party', seats: 0, color: '#d9622b', ideology: 'Main opposition, barred from the 2023 election' },
{ short: 'NPP', spectrum: 0, name: 'Nation Power Party', seats: 0, color: '#2a9d8f', ideology: 'Opposition party founded after the 2023 election' },
] },
ideas: [
{ title: 'A family handover', text: 'Hun Sen passed the premiership to his son Hun Manet in 2023 and now leads the Senate.' },
{ title: 'A shrunken opposition', text: 'The main opposition parties have been dissolved or barred, and critics face prosecution.' },
{ title: 'The Thai border', text: 'Fighting broke out twice in 2025 before a ceasefire in December. The sea boundary is also in dispute.' },
{ title: 'Scam compounds', text: 'Online fraud centres drew sanctions and arrests, including that of the tycoon Chen Zhi in 2026.' },
{ title: 'Citizenship', text: 'A 2025 constitutional change lets the state strip citizenship, which rights groups fear will be used against critics.' },
{ title: 'Trade', text: 'Factory jobs depend on exports, so foreign tariffs weigh heavily.' },
],
laws: [
{ topic: 'Same-sex marriage', status: 'banned', since: '1993', summary: 'The constitution describes marriage as between one husband and one wife. Same-sex relations themselves are legal.', confidence: 'official' },
{ topic: 'Abortion', status: 'legal', since: '1997', summary: 'Allowed on request in the first twelve weeks, and later for health, rape or serious illness of the foetus.', confidence: 'official' },
{ topic: "Women's rights", status: 'legal', since: '1993', summary: 'The constitution guarantees equality, and a 2005 law targets domestic violence. Gaps remain in pay, schooling and office.', confidence: 'official' },
{ topic: 'Gender self-identification', status: 'banned', summary: 'No law allows a person to change the sex recorded on identity papers.', confidence: 'estimate' },
{ topic: 'Assisted dying', status: 'banned', summary: 'Neither euthanasia nor assisted suicide is permitted.', confidence: 'estimate' },
{ topic: 'Drug possession', status: 'banned', summary: 'Possessing drugs is an offence, and users are often held in compulsory treatment centres.', confidence: 'estimate' },
{ topic: 'Face coverings', status: 'legal', summary: 'No national ban on religious face veils.', confidence: 'estimate' },
{ topic: 'Citizenship', status: 'restricted', since: '2025', summary: 'Passed on by a Cambodian parent, with dual nationality allowed. Since 2025 it can be taken away for acts judged to harm the nation.', confidence: 'official' },
{ topic: 'Family reunification', status: 'restricted', summary: 'Foreign relatives need visas; a foreign spouse may apply to naturalise after several years of marriage.', confidence: 'estimate' },
{ topic: 'Death penalty', status: 'banned', since: '1989', summary: 'Abolished in 1989 and ruled out by the constitution of 1993.', confidence: 'official' },
],
lawSources: [
{ name: 'Constitution of Cambodia (1993)', url: 'https://www.constituteproject.org/constitution/Cambodia_2008' },
{ name: 'Wikipedia: Abortion in Cambodia', url: 'https://en.wikipedia.org/wiki/Abortion_in_Cambodia' },
{ name: 'Wikipedia: Cambodian nationality law', url: 'https://en.wikipedia.org/wiki/Cambodian_nationality_law' },
{ name: 'Wikipedia: Capital punishment in Cambodia', url: 'https://en.wikipedia.org/wiki/Capital_punishment_in_Cambodia' },
{ name: 'Human Rights Watch: citizenship law', url: 'https://www.hrw.org/news/2025/09/01/cambodia-revised-law-endangers-citizenship' },
],
};
