import type { Politics, Leader } from '../../types';
// Portrait from Wikimedia Commons
import ramaphosa from './portraits/ramaphosa.jpg';

const RAMAPHOSA: Omit<Leader, 'title'> = { name: 'Cyril Ramaphosa', since: '15 February 2018', portrait: ramaphosa, portraitCredit: 'Cesar Itiberê/PR, CC BY 2.0', bio: 'Born in Soweto in 1952, he led the mineworkers’ union, helped negotiate the end of apartheid and then went into business. He became president in 2018 and was re-elected by the National Assembly in June 2024.', wiki: 'https://en.wikipedia.org/wiki/Cyril_Ramaphosa' };

export const politics: Politics = { system: 'Parliamentary republic', systemDefinition: 'Parliament’s lower house, the National Assembly, elects the President, who is both head of state and head of government and can be removed by it. The National Council of Provinces represents the nine provinces, each with its own premier and legislature.', headOfState: { title: 'President', ...RAMAPHOSA }, headOfGovernment: { title: 'President', party: 'African National Congress', ...RAMAPHOSA }, power: { holders: [
{ name: 'President', role: 'Heads state and government', detail: 'Appoints the cabinet and leads a coalition, the Government of National Unity.' },
{ name: 'Parliament', role: 'Makes the laws', detail: 'Since 2024 no party has had a majority in the National Assembly.' },
{ name: 'Constitutional Court', role: 'Guards the constitution', detail: 'Can strike down laws and has ruled against presidents.' },
{ name: 'Provinces', role: 'Run schools and health', detail: 'Nine elected governments; the Western Cape is led by the Democratic Alliance.' },
{ name: 'Reserve Bank', role: 'Sets interest rates', detail: 'Its independence is protected by the constitution.' },
], source: { name: 'Constitution of the Republic of South Africa (1996)', url: 'https://www.gov.za/documents/constitution-republic-south-africa-1996' } }, parliament: { name: 'National Assembly', seats: 400, lastElection: 'May 2024', nextElection: 'By 2029', source: { name: 'Wikipedia: National Assembly (South Africa)', url: 'https://en.wikipedia.org/wiki/National_Assembly_(South_Africa)' }, parties: [
{ short: 'EFF', spectrum: -3, name: 'Economic Freedom Fighters', seats: 39, color: '#c8102e', ideology: 'Far left: nationalisation and land seizure' },
{ short: 'MK', spectrum: -2, name: 'uMkhonto weSizwe', seats: 58, color: '#2e7d32', ideology: 'Populist and nationalist, led by former president Jacob Zuma' },
{ short: 'ANC', spectrum: -1, name: 'African National Congress', seats: 159, color: '#e3a400', ideology: 'Centre-left, the former liberation movement', inGovernment: true },
{ short: 'PAC', spectrum: -2, name: 'Pan Africanist Congress of Azania', seats: 1, color: '#4f6b2a', ideology: 'Africanist left', inGovernment: true },
{ short: 'UDM', spectrum: -1, name: 'United Democratic Movement', seats: 3, color: '#d98c00', ideology: 'Centre-left', inGovernment: true },
{ short: 'Jamah', spectrum: -1, name: 'Al Jama-ah', seats: 2, color: '#1f7a4d', ideology: 'Muslim-interest party', inGovernment: true },
{ short: 'GOOD', spectrum: -1, name: 'Good', seats: 1, color: '#f36900', ideology: 'Centre-left', inGovernment: true },
{ short: 'RISE', spectrum: 0, name: 'Rise Mzansi', seats: 2, color: '#7a3fa0', ideology: 'Centre, reformist', inGovernment: true },
{ short: 'UAT', spectrum: 0, name: 'United Africans Transformation', seats: 1, color: '#8a7f70', ideology: 'Small new party' },
{ short: 'ATM', spectrum: 0, name: 'African Transformation Movement', seats: 2, color: '#3a6ea5', ideology: 'Nationalist, church roots' },
{ short: 'BOSA', spectrum: 0, name: 'Build One South Africa', seats: 2, color: '#e86e25', ideology: 'Centre, reformist' },
{ short: 'NCC', spectrum: 0, name: 'National Coloured Congress', seats: 2, color: '#8c564b', ideology: 'Coloured community interests' },
{ short: 'PA', spectrum: 1, name: 'Patriotic Alliance', seats: 9, color: '#3d3d3d', ideology: 'Populist, socially conservative', inGovernment: true },
{ short: 'DA', spectrum: 1, name: 'Democratic Alliance', seats: 87, color: '#005ba6', ideology: 'Centre-right, liberal and pro-market', inGovernment: true },
{ short: 'IFP', spectrum: 1, name: 'Inkatha Freedom Party', seats: 17, color: '#b71c1c', ideology: 'Conservative, strongest in KwaZulu-Natal', inGovernment: true },
{ short: 'ActionSA', spectrum: 1, name: 'ActionSA', seats: 6, color: '#4caf50', ideology: 'Centre-right, law and order' },
{ short: 'ACDP', spectrum: 2, name: 'African Christian Democratic Party', seats: 3, color: '#2b7bb9', ideology: 'Christian conservative' },
{ short: 'VF+', spectrum: 2, name: 'Freedom Front Plus', seats: 6, color: '#e07b00', ideology: 'Right: Afrikaner and minority rights', inGovernment: true },
] }, ideas: [
{ title: 'Coalition strain', text: 'The Democratic Alliance is weighing whether to stay in the national coalition after the ANC shut it out of big city governments in late 2026.' },
{ title: 'A falling ANC', text: 'The ANC won about 31% of the vote in the November 2026 local elections, its lowest share since 1994.' },
{ title: 'Jobs', text: 'Around a third of the labour force is out of work, and far more among the young.' },
{ title: 'Failing services', text: 'Broken water supplies and weak city finances anger voters.' },
{ title: 'Crime and graft', text: 'Very high violent crime and years of state corruption dominate debate.' },
{ title: 'Migration', text: 'Anti-immigrant protests and violence flared again in 2026.' },
], laws: [
{ topic: 'Same-sex marriage', status: 'legal', since: '2006', summary: 'Legal under the Civil Union Act after a Constitutional Court ruling. South Africa was the first African country to allow it.', confidence: 'official' },
{ topic: 'Abortion', status: 'legal', since: '1997', summary: 'On request up to 12 weeks, and on broad grounds up to 20 weeks, under the Choice on Termination of Pregnancy Act.', confidence: 'official' },
{ topic: 'Women\'s rights', status: 'legal', since: '1997', summary: 'The constitution guarantees equality. Violence against women remains very high.', confidence: 'official' },
{ topic: 'Gender self-identification', status: 'restricted', since: '2004', summary: 'The sex on records can be changed under a 2003 law, but it requires medical or similar evidence, not self-declaration.', confidence: 'official' },
{ topic: 'Assisted dying', status: 'banned', summary: 'Euthanasia and assisted suicide are crimes. Patients may refuse treatment.', confidence: 'official' },
{ topic: 'Drug possession', status: 'restricted', since: '2018', summary: 'Adults may grow and use cannabis in private, after a 2018 court ruling and a 2024 law. Selling it, and possessing other drugs, remain crimes.', confidence: 'official' },
{ topic: 'Face coverings', status: 'legal', summary: 'No national ban on religious face veils.', confidence: 'estimate' },
{ topic: 'Citizenship', status: 'restricted', summary: 'Birth on the soil is not enough: a parent must usually be a citizen or permanent resident. Naturalisation requires years of permanent residence.', confidence: 'official' },
{ topic: 'Family reunification', status: 'legal', summary: 'Spouses, partners and close relatives of citizens and permanent residents can apply to join them.', confidence: 'official' },
{ topic: 'Death penalty', status: 'banned', since: '1995', summary: 'The Constitutional Court struck it down.', confidence: 'official' },
], lawSources: [
{ name: 'Constitution of the Republic of South Africa (1996)', url: 'https://www.gov.za/documents/constitution-republic-south-africa-1996' },
{ name: 'Wikipedia: Same-sex marriage in South Africa', url: 'https://en.wikipedia.org/wiki/Same-sex_marriage_in_South_Africa' },
{ name: 'Wikipedia: Abortion in South Africa', url: 'https://en.wikipedia.org/wiki/Abortion_in_South_Africa' },
{ name: 'Wikipedia: LGBTQ rights in South Africa', url: 'https://en.wikipedia.org/wiki/LGBTQ_rights_in_South_Africa' },
{ name: 'Wikipedia: Cannabis in South Africa', url: 'https://en.wikipedia.org/wiki/Cannabis_in_South_Africa' },
{ name: 'Wikipedia: South African nationality law', url: 'https://en.wikipedia.org/wiki/South_African_nationality_law' },
{ name: 'Wikipedia: Capital punishment in South Africa', url: 'https://en.wikipedia.org/wiki/Capital_punishment_in_South_Africa' },
] };
