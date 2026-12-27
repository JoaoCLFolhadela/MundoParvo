import type { Politics } from '../../types';
import neves from './portraits/neves.jpg';
import carvalho from './portraits/carvalho.jpg';

export const politics: Politics = {
system: 'Semi-presidential republic',
systemDefinition: 'The people elect a President, who is head of state. The government is led by a Prime Minister, who needs the support of the National Assembly.',
headOfState: { title: 'President', name: 'José Maria Neves', since: '9 November 2021', portrait: neves, portraitCredit: 'Ricardo Stuckert of Palácio do Planalto (Palace of Planalto,, CC BY 2.0', bio: 'Born on Santiago in 1960, he led the government as Prime Minister from 2001 to 2016. He became president in 2021 and won a second term in November 2026.', wiki: 'https://en.wikipedia.org/wiki/Jos%C3%A9_Maria_Neves' },
headOfGovernment: { title: 'Prime Minister', party: 'PAICV', name: 'Francisco Carvalho', since: '19 June 2026', portrait: carvalho, portraitCredit: 'Nha Terra Nha Cretcheu, CC BY 3.0', bio: 'Born on Fogo in 1970, he was mayor of Praia from 2020 and became leader of the PAICV in 2025. He took office after winning the 2026 election, and also holds the finance portfolio.', wiki: 'https://en.wikipedia.org/wiki/Francisco_Carvalho' },
power: { holders: [
{ name: 'Prime Minister', role: 'Runs the government', detail: 'Sets policy and leads the ministers.' },
{ name: 'President', role: 'Head of state', detail: 'Elected by the people; can veto laws and dissolve the Assembly in a serious crisis.' },
{ name: 'National Assembly', role: 'Makes the laws', detail: 'One chamber, which the government answers to.' },
{ name: 'Courts', role: 'Judge and check', detail: 'The Constitutional Court can strike down laws.' },
{ name: 'Municipal councils', role: 'Run local affairs', detail: 'Mayors are prominent figures, especially in Praia.' },
], source: { name: 'Constitution of Cape Verde', url: 'https://www.constituteproject.org/constitution/Cape_Verde_1992.html' } },
parliament: { name: 'National Assembly', seats: 72, lastElection: 'May 2026', nextElection: 'Due 2031',
source: { name: 'Wikipedia: 2026 Cape Verdean parliamentary election', url: 'https://en.wikipedia.org/wiki/2026_Cape_Verdean_parliamentary_election' },
parties: [
{ short: 'PAICV', spectrum: -1, name: 'African Party for the Independence of Cape Verde', seats: 37, color: '#d9a514', ideology: 'Centre-left: the party of independence', inGovernment: true },
{ short: 'UCID', spectrum: 0, name: 'Independent and Democratic Cape Verdean Union', seats: 2, color: '#2a9d8f', ideology: 'Christian democrat, strongest on São Vicente' },
{ short: 'MpD', spectrum: 1, name: 'Movement for Democracy', seats: 33, color: '#2e8b3e', ideology: 'Centre-right, liberal; main opposition' },
{ short: 'PTS', spectrum: -1, name: 'Party of Work and Solidarity', seats: 0, color: '#c0392b', ideology: 'Small party, won no seat' },
{ short: 'PP', spectrum: 0, name: 'People’s Party', seats: 0, color: '#6b3fa0', ideology: 'Small party, won no seat' },
] },
ideas: [
{ title: 'A change of government', text: 'In 2026 the PAICV won a majority of one seat and ended ten years of rule by the MpD.' },
{ title: 'Links between islands', text: 'Flights and ferries that are costly or unreliable are a constant complaint.' },
{ title: 'Jobs for the young', text: 'Many young people cannot find work and look abroad.' },
{ title: 'Water and power', text: 'Scarce rain and costly imported fuel push the country towards desalting seawater and using more wind and sun.' },
{ title: 'Debt and tourism', text: 'Growth leans on visitors, while public debt leaves little room for shocks.' },
],
laws: [
{ topic: 'Same-sex marriage', status: 'banned', summary: 'Same-sex couples cannot marry or form a civil union, though same-sex relations have been legal since 2004.', confidence: 'official' },
{ topic: 'Abortion', status: 'legal', since: '1986', summary: 'Legal on request in the first 12 weeks, and later if the pregnancy endangers health or the foetus is impaired.', confidence: 'official' },
{ topic: "Women's rights", status: 'legal', since: '1992', summary: 'The constitution gives spouses equal rights, requires equal pay for equal work and tells the state to remove discrimination against women.', confidence: 'official' },
{ topic: 'Gender self-identification', status: 'banned', summary: 'There is no way to change legal gender.', confidence: 'official' },
{ topic: 'Assisted dying', status: 'banned', summary: 'No law allows euthanasia or assisted suicide.', confidence: 'estimate' },
{ topic: 'Drug possession', status: 'banned', since: '1993', summary: 'Possessing drugs, cannabis included, is against the law, and users as well as dealers can be punished.', confidence: 'estimate' },
{ topic: 'Face coverings', status: 'legal', summary: 'No national ban on religious face veils.', confidence: 'estimate' },
{ topic: 'Citizenship', status: 'legal', since: '1990', summary: 'Passed on by descent, and dual citizenship is allowed. Naturalisation usually takes five years of residence.', confidence: 'official' },
{ topic: 'Family reunification', status: 'legal', since: '2014', summary: 'The law on foreigners lets legal residents apply to bring close family.', confidence: 'estimate' },
{ topic: 'Death penalty', status: 'banned', since: '1992', summary: 'The constitution forbids it in every case.', confidence: 'official' },
],
lawSources: [
{ name: 'Constitution of Cape Verde', url: 'https://www.constituteproject.org/constitution/Cape_Verde_1992.html' },
{ name: 'Wikipedia: LGBTQ rights in Cape Verde', url: 'https://en.wikipedia.org/wiki/LGBTQ_rights_in_Cape_Verde' },
{ name: 'Wikipedia: Abortion in Cape Verde', url: 'https://en.wikipedia.org/wiki/Abortion_in_Cape_Verde' },
{ name: 'Wikipedia: Cape Verdean nationality law', url: 'https://en.wikipedia.org/wiki/Cape_Verdean_nationality_law' },
{ name: 'TripBase: drug laws in Cape Verde', url: 'https://www.tripbase.com/drug-laws/cape-verde/' },
],
};
