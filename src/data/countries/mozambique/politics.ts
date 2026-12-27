import type { Politics } from '../../types';
// Portraits from Wikimedia Commons
import chapo from './portraits/chapo.jpg';
import levy from './portraits/levy.jpg';

export const politics: Politics = { system: 'Presidential republic', systemDefinition: 'The President is elected by the people for five years, heads the state and leads the government, and appoints the Prime Minister. Laws are made by a single chamber, the Assembly of the Republic.', headOfState: { title: 'President', name: 'Daniel Chapo', since: '15 January 2025', portrait: chapo, portraitCredit: 'Lula Oficial, CC BY-SA 4.0', bio: 'Born in 1977 in Sofala province, he was a radio and television presenter, a registrar and law lecturer, a district administrator and governor of Inhambane. Frelimo chose him as its candidate in 2024.', wiki: 'https://en.wikipedia.org/wiki/Daniel_Chapo' }, headOfGovernment: { title: 'Prime Minister', name: 'Maria Benvinda Levy', party: 'Frelimo', since: 'January 2025', portrait: levy, portraitCredit: 'CREDIT_levy', bio: 'Born in Maxixe in 1969, she is a lawyer and former judge who directed the legal training centre. She was Minister of Justice from 2008 to 2015 and later advised President Nyusi.', wiki: 'https://en.wikipedia.org/wiki/Maria_Benvinda_Levy' }, power: { holders: [
{ name: 'President', role: 'Heads state and government', detail: 'Commands the armed forces and appoints ministers, senior judges and provincial representatives.' },
{ name: 'Frelimo', role: 'The ruling party', detail: 'In power since independence in 1975; its leadership shapes the state.' },
{ name: 'Assembly of the Republic', role: 'Makes the laws', detail: 'Passes laws and the budget. Frelimo holds a clear majority.' },
{ name: 'Constitutional Council', role: 'Judges elections and laws', detail: 'Has the final word on election results.' },
{ name: 'Prime Minister', role: 'Coordinates the government', detail: 'Helps the President run the Council of Ministers.' },
], source: { name: 'Constitution of Mozambique (2004)', url: 'https://www.constituteproject.org/constitution/Mozambique_2007.html' } }, parliament: { name: 'Assembly of the Republic', seats: 250, lastElection: 'October 2024', nextElection: 'Expected in 2029', source: { name: 'Wikipedia: 2024 Mozambican general election', url: 'https://en.wikipedia.org/wiki/2024_Mozambican_general_election' }, parties: [
{ short: 'Frelimo', spectrum: -1, name: 'Liberation Front of Mozambique (FRELIMO)', seats: 171, color: '#c8102e', ideology: 'Centre-left: the former liberation movement', inGovernment: true },
{ short: 'Podemos', spectrum: -1, name: 'Optimist Party for the Development of Mozambique', seats: 43, color: '#e0a81e', ideology: 'Centre-left and populist, main opposition' },
{ short: 'MDM', spectrum: 1, name: 'Democratic Movement of Mozambique', seats: 8, color: '#e87722', ideology: 'Centre-right' },
{ short: 'Renamo', spectrum: 2, name: 'Mozambican National Resistance (RENAMO)', seats: 28, color: '#1f5fa8', ideology: 'Conservative: the former rebel movement' },
] }, ideas: [
{ title: 'A disputed election', text: 'The 2024 results set off months of protests led by the challenger Venâncio Mondlane, with many deaths.' },
{ title: 'National dialogue', text: 'In 2025 the government and parties agreed to talks on changing the constitution and the way elections are run.' },
{ title: 'War in the north', text: 'An armed Islamist insurgency in Cabo Delgado since 2017 has driven large numbers from their homes.' },
{ title: 'Gas riches', text: 'Huge offshore gas fields promise revenue, but violence has delayed the biggest projects.' },
{ title: 'Debt', text: 'Low credit ratings and scarce foreign currency squeeze the state and businesses.' },
{ title: 'Cyclones and drought', text: 'Repeated storms, floods and dry years set back homes and harvests.' },
], laws: [
{ topic: 'Same-sex marriage', status: 'banned', summary: 'Not recognised, and there are no civil unions. Same-sex relations themselves have been legal since 2015.', confidence: 'official' },
{ topic: 'Abortion', status: 'legal', since: '2014', summary: 'On request in the first 12 weeks, and later after rape or incest, for health reasons or for serious defects.', confidence: 'official' },
{ topic: 'Women\'s rights', status: 'legal', since: '2004', summary: 'The constitution makes men and women equal before the law. In daily life child marriage and unequal schooling remain common.', confidence: 'official' },
{ topic: 'Gender self-identification', status: 'banned', summary: 'There is no way to change legal gender.', confidence: 'estimate' },
{ topic: 'Assisted dying', status: 'banned', summary: 'No law allows euthanasia or assisted suicide.', confidence: 'estimate' },
{ topic: 'Drug possession', status: 'banned', since: '1997', summary: 'Possessing illegal drugs, cannabis included, is an offence.', confidence: 'estimate' },
{ topic: 'Face coverings', status: 'legal', summary: 'No national ban on religious face veils.', confidence: 'estimate' },
{ topic: 'Citizenship', status: 'legal', since: '2004', summary: 'By birth or descent under set conditions. Naturalisation usually takes five years of residence, and dual nationality is mostly allowed.', confidence: 'official' },
{ topic: 'Family reunification', status: 'restricted', summary: 'No separate family route was found; a husband or wife of a citizen may apply for nationality after five years of marriage.', confidence: 'estimate' },
{ topic: 'Death penalty', status: 'banned', since: '1990', summary: 'The constitution says there is no death penalty.', confidence: 'official' },
], lawSources: [
{ name: 'Constitution of Mozambique (2004)', url: 'https://www.constituteproject.org/constitution/Mozambique_2007.html' },
{ name: 'Wikipedia: Abortion in Mozambique', url: 'https://en.wikipedia.org/wiki/Abortion_in_Mozambique' },
{ name: 'Wikipedia: LGBTQ rights in Mozambique', url: 'https://en.wikipedia.org/wiki/LGBTQ_rights_in_Mozambique' },
{ name: 'Wikipedia: Mozambican nationality law', url: 'https://en.wikipedia.org/wiki/Mozambican_nationality_law' },
] };
