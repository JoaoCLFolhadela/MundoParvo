import type { Politics, Leader } from '../../types';
// Portraits from Wikimedia Commons
import fujimori from './portraits/fujimori.jpg';
import galarreta from './portraits/galarreta.jpg';

const FUJIMORI: Omit<Leader, 'title'> = { name: 'Keiko Fujimori', since: '28 July 2026', portrait: fujimori, portraitCredit: 'Isaac Castillo/Presidencia de la República, Public domain', bio: 'Born in 1975, daughter of President Alberto Fujimori, she leads the conservative party Popular Force. After three narrow defeats she won the June 2026 runoff by fewer than 50,000 votes.', wiki: 'https://en.wikipedia.org/wiki/Keiko_Fujimori' };
const GALARRETA: Omit<Leader, 'title'> = { name: 'Luis Galarreta', since: '28 July 2026', portrait: galarreta, portraitCredit: '總統府, CC BY 2.0', bio: 'Born in Lima in 1971, he was a congressman for many years and led Congress in 2017 and 2018. He is also first vice president.', wiki: 'https://en.wikipedia.org/wiki/Luis_Galarreta' };

export const politics: Politics = {
system: 'Presidential republic',
systemDefinition: 'The President is elected by the people for five years and heads both state and government, with a Prime Minister who leads the cabinet. Since 2026 Congress has two houses, the Chamber of Deputies and the Senate.',
headOfState: { title: 'President', ...FUJIMORI },
headOfGovernment: { title: 'Prime Minister', party: 'Popular Force', ...GALARRETA },
power: { holders: [
{ name: 'President', role: 'Heads state and government', detail: 'Appoints ministers, commands the armed forces and may not run for a second term in a row.' },
{ name: 'Congress', role: 'Makes the laws', detail: 'Its power to remove presidents shaped the last decade. The new Senate has 60 members.' },
{ name: 'Prime Minister', role: 'Leads the cabinet', detail: 'The cabinet must win a vote of confidence.' },
{ name: 'Constitutional Court', role: 'Guards the constitution', detail: 'Seven judges chosen by Congress.' },
{ name: 'Central Reserve Bank', role: 'Keeps prices steady', detail: 'Independent, and widely respected.' },
], source: { name: 'Constitution of Peru (1993)', url: 'https://www.constituteproject.org/constitution/Peru_2021' } },
parliament: { name: 'Chamber of Deputies', seats: 130, lastElection: 'April 2026', nextElection: 'Due 2031',
source: { name: 'Andina: the new Chamber of Deputies', url: 'https://andina.pe/agencia/noticia-elecciones-2026-asi-quedo-conformada-camara-diputados-1080496.aspx' },
parties: [
{ short: 'JP', spectrum: -2, name: 'Together for Peru', seats: 32, color: '#c0392b', ideology: 'Left, main opposition' },
{ short: 'AN', spectrum: -1, name: 'Now Nation', seats: 10, color: '#8e3b6b', ideology: 'Centre-left' },
{ short: 'PBG', spectrum: 0, name: 'Good Government Party', seats: 18, color: '#d9a62e', ideology: 'Centre' },
{ short: 'Obras', spectrum: 0, name: 'Civic Party Works', seats: 14, color: '#3d9b35', ideology: 'Centre, pragmatic' },
{ short: 'FP', spectrum: 2, name: 'Popular Force', seats: 41, color: '#f37021', ideology: 'Right: the party of Fujimori', inGovernment: true },
{ short: 'RP', spectrum: 3, name: 'Popular Renewal', seats: 15, color: '#2a6fb0', ideology: 'Hard right, religious conservative' },
] },
ideas: [
{ title: 'A divided country', text: 'The 2026 runoff was decided by a sliver, with coast and highlands voting very differently.' },
{ title: 'Crime', text: 'Extortion and killings are among voters’ main worries.' },
{ title: 'Unstable presidencies', text: 'A string of presidents fell or were removed in the decade before 2026.' },
{ title: 'Mining', text: 'Copper brings wealth, but conflicts with local communities and illegal mining persist.' },
{ title: 'Informal work', text: 'Most people work outside the formal economy, without contracts or pensions.' },
{ title: 'Fujimorism', text: 'The legacy of Alberto Fujimori still splits opinion.' },
],
laws: [
{ topic: 'Same-sex marriage', status: 'banned', summary: 'Marriage is between a man and a woman, and there are no civil unions. Some couples married abroad have won recognition in court.', confidence: 'official' },
{ topic: 'Abortion', status: 'restricted', since: '1924', summary: 'A crime except to save the woman’s life or prevent serious, lasting harm to her health.', confidence: 'official' },
{ topic: "Women's rights", status: 'legal', since: '1993', summary: 'The constitution guarantees equality before the law, and a 2015 law targets violence against women.', confidence: 'official' },
{ topic: 'Gender self-identification', status: 'restricted', since: '2016', summary: 'Name and sex on records can be changed only through a court.', confidence: 'estimate' },
{ topic: 'Assisted dying', status: 'banned', summary: 'Mercy killing and helping suicide are crimes. Courts made an exception for Ana Estrada, who died in 2024.', confidence: 'official' },
{ topic: 'Drug possession', status: 'restricted', summary: 'Holding small set amounts of some drugs for own use is not punished; selling is a crime.', confidence: 'estimate' },
{ topic: 'Face coverings', status: 'legal', summary: 'No national ban on religious face veils.', confidence: 'estimate' },
{ topic: 'Citizenship', status: 'legal', summary: 'Anyone born in Peru is a citizen. Naturalisation usually takes two years of residence.', confidence: 'official' },
{ topic: 'Family reunification', status: 'legal', since: '2017', summary: 'The migration law lets residents bring close family.', confidence: 'estimate' },
{ topic: 'Death penalty', status: 'banned', since: '1979', summary: 'Abolished for ordinary crimes. The constitution still allows it for treason in war and terrorism. The last execution was in 1979.', confidence: 'official' },
],
lawSources: [
{ name: 'Constitution of Peru (1993)', url: 'https://www.constituteproject.org/constitution/Peru_2021' },
{ name: 'Wikipedia: Same-sex marriage in Peru', url: 'https://en.wikipedia.org/wiki/Same-sex_marriage_in_Peru' },
{ name: 'Wikipedia: Abortion in Peru', url: 'https://en.wikipedia.org/wiki/Abortion_in_Peru' },
{ name: 'Wikipedia: LGBTQ rights in Peru', url: 'https://en.wikipedia.org/wiki/LGBTQ_rights_in_Peru' },
{ name: 'Wikipedia: Capital punishment in Peru', url: 'https://en.wikipedia.org/wiki/Capital_punishment_in_Peru' },
{ name: 'Wikipedia: Peruvian nationality law', url: 'https://en.wikipedia.org/wiki/Peruvian_nationality_law' },
],
};
