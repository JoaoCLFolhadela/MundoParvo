import type { Politics, Leader } from '../../types';
// Portrait from Wikimedia Commons
import hichilema from './portraits/hichilema.jpg';

const HH: Omit<Leader, 'title'> = { name: 'Hakainde Hichilema', since: '24 August 2021', portrait: hichilema, portraitCredit: 'Cabinet Public Relations Office of the Cabinet Secretariat, CC BY 4.0', bio: 'Born in 1962, he is a businessman and farmer who has led the United Party for National Development since 2006. He won the presidency in 2021 after several earlier tries and was sworn in for a second term on 1 September 2026.', wiki: 'https://en.wikipedia.org/wiki/Hakainde_Hichilema' };

export const politics: Politics = {
system: 'Presidential republic',
systemDefinition: 'The President is elected by the people and is both head of state and head of government. A candidate needs more than half the votes. The one-house National Assembly makes the laws.',
headOfState: { title: 'President', ...HH },
headOfGovernment: { title: 'President', party: 'United Party for National Development', ...HH },
power: { holders: [
{ name: 'President', role: 'Heads state and government', detail: 'Names the ministers, commands the forces and may serve two five-year terms.' },
{ name: 'Vice President', role: 'Deputy', detail: 'Mutale Nalumango was elected with the President on one ticket and sits in the Assembly.' },
{ name: 'National Assembly', role: 'Makes the laws', detail: 'Since 2026 it mixes constituency members, members from party shares and appointed members.' },
{ name: 'Constitutional Court', role: 'Guards the constitution', detail: 'Hears disputes over the constitution and over presidential elections.' },
{ name: 'Traditional chiefs', role: 'Local authority', detail: 'Chiefs keep a strong say over customary land and village life.' },
], source: { name: 'Constitution of Zambia', url: 'https://www.parliament.gov.zm/sites/default/files/documents/amendment_act/Constitution%20of%20Zambia%20%20%28Amendment%29%2C%202016-Act%20No.%202_0.pdf' } },
parliament: { name: 'National Assembly', seats: 278, lastElection: 'August 2026', nextElection: 'August 2031',
source: { name: 'Wikipedia: 2026 Zambian general election', url: 'https://en.wikipedia.org/wiki/2026_Zambian_general_election' },
parties: [
{ short: 'NRPUP', spectrum: -1, name: 'National Reconciliation Party for Unity and Prosperity', seats: 67, color: '#2f7d4a', ideology: 'Main opposition, led by Brian Mundubile' },
{ short: 'CF', spectrum: 0, name: 'Citizens First', seats: 2, color: '#e07b24', ideology: 'Opposition party of Harry Kalaba' },
{ short: 'ZMP', spectrum: 0, name: 'Zambia Must Prosper', seats: 1, color: '#6b3fa0', ideology: 'Small opposition party' },
{ short: 'RP', spectrum: 0, name: 'Resolute Party', seats: 5, color: '#4f6b7a', ideology: 'Small party' },
{ short: 'Ind', spectrum: 0, name: 'Independents', seats: 20, color: '#9a9a9a', ideology: 'No party' },
{ short: 'App', spectrum: 0, name: 'Appointed members', seats: 14, color: '#c9b99a', ideology: 'Members who sit without being elected' },
{ short: 'UPND', spectrum: 1, name: 'United Party for National Development', seats: 169, color: '#c8102e', ideology: 'Liberal, business-friendly; the governing party', inGovernment: true },
] },
ideas: [
{ title: 'A second term', text: 'Hichilema won again in August 2026 with about three fifths of the vote.' },
{ title: 'A disputed election', text: 'Opponents rejected the result, and observers said the contest was not level.' },
{ title: 'Debt recovery', text: 'After the 2020 default, the government has been renegotiating loans and seeking growth.' },
{ title: 'Copper', text: 'The government wants far more copper to be mined, drawing new foreign investment.' },
{ title: 'Drought and power', text: 'A severe drought in 2024 hit harvests and emptied Lake Kariba, cutting electricity.' },
{ title: 'Cost of living', text: 'Food and fuel prices weigh heavily on poor households.' },
],
laws: [
{ topic: 'Same-sex marriage', status: 'banned', summary: 'Not recognised, and sex between people of the same sex is a crime with long prison terms.', confidence: 'official' },
{ topic: 'Abortion', status: 'restricted', since: '1972', summary: 'Allowed for risks to the health of the woman or her children, or serious defects, with doctors’ approval. Wider than in most of Africa, but hard to get.', confidence: 'official' },
{ topic: "Women's rights", status: 'legal', since: '2015', summary: 'A 2015 law on gender equity bans discrimination. Custom still holds many women back.', confidence: 'official' },
{ topic: 'Gender self-identification', status: 'banned', summary: 'There is no way to change the sex recorded on official papers to match gender identity.', confidence: 'estimate' },
{ topic: 'Assisted dying', status: 'banned', summary: 'Euthanasia and helping a suicide are crimes.', confidence: 'estimate' },
{ topic: 'Drug possession', status: 'banned', summary: 'Possessing cannabis and other narcotics for private use is a crime.', confidence: 'estimate' },
{ topic: 'Face coverings', status: 'legal', summary: 'No national ban on religious face veils.', confidence: 'estimate' },
{ topic: 'Citizenship', status: 'restricted', since: '2016', summary: 'Passed on by a citizen parent, not by birth on the soil alone. Dual citizenship is allowed. Others usually need ten years of residence.', confidence: 'official' },
{ topic: 'Family reunification', status: 'legal', summary: 'Partners and children of permit holders may apply to join them.', confidence: 'estimate' },
{ topic: 'Death penalty', status: 'banned', since: '2022', summary: 'Abolished for ordinary crimes in December 2022 and in military law in 2023.', confidence: 'official' },
],
lawSources: [
{ name: 'Wikipedia: LGBTQ rights in Zambia', url: 'https://en.wikipedia.org/wiki/LGBTQ_rights_in_Zambia' },
{ name: 'Wikipedia: Abortion in Zambia', url: 'https://en.wikipedia.org/wiki/Abortion_in_Zambia' },
{ name: 'Wikipedia: Capital punishment in Zambia', url: 'https://en.wikipedia.org/wiki/Capital_punishment_in_Zambia' },
{ name: 'Human Rights Watch: World Report 2026, Zambia', url: 'https://www.hrw.org/world-report/2026/country-chapters/zambia' },
{ name: 'CIA World Factbook: Zambia', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/za.json' },
],
};
