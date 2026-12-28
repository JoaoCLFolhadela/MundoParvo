import type { Politics, Leader } from '../../types';
// Portraits from Wikimedia Commons
import xi from './portraits/xi.jpg';
import lee from './portraits/lee.jpg';

const XI: Omit<Leader, 'title'> = { name: 'Xi Jinping', since: '14 March 2013', portrait: xi, portraitCredit: 'Simon Dawson / No 10 Downing Street, CC BY 4.0', bio: 'Born in Beijing in 1953, he studied chemical engineering at Tsinghua and led Fujian, Zhejiang and Shanghai. He has headed China’s Communist Party since 2012 and been president since 2013.', wiki: 'https://en.wikipedia.org/wiki/Xi_Jinping' };
const LEE: Omit<Leader, 'title'> = { name: 'John Lee Ka-chiu', since: '1 July 2022', portrait: lee, portraitCredit: 'inmediahk, CC BY-SA 2.0', bio: 'Born in 1957, he joined the police in 1977 and rose to deputy commissioner. He was Secretary for Security and then Chief Secretary before becoming Chief Executive in 2022.', wiki: 'https://en.wikipedia.org/wiki/John_Lee_Ka-chiu' };

export const politics: Politics = {
system: 'Special region of China',
systemDefinition: 'Hong Kong is a Special Administrative Region of China, not a state. Under the Basic Law it keeps its own laws, money and border controls, while China handles defence and foreign affairs. The Chief Executive is chosen by an Election Committee and appointed by China’s central government. Of the 90 lawmakers, that committee picks 40, trade and professional groups 30 and district voters 20.',
headOfState: { title: 'President of China', ...XI },
headOfGovernment: { title: 'Chief Executive', party: 'No party', ...LEE },
power: { holders: [
{ name: 'China’s central government', role: 'Sovereign power', detail: 'Appoints the Chief Executive and top officials, handles defence and foreign affairs, and oversees the city through its Hong Kong offices.' },
{ name: 'Chief Executive', role: 'Heads the government', detail: 'Proposes laws and the budget, advised by the appointed Executive Council.' },
{ name: 'National Security Committee', role: 'Security policy', detail: 'Chaired by the Chief Executive, with an adviser named by the central government.' },
{ name: 'Legislative Council', role: 'Passes laws', detail: 'All candidates are vetted to ensure they are “patriots”. Members’ power to propose bills is limited.' },
{ name: 'Courts', role: 'Apply the common law', detail: 'The Court of Final Appeal is the highest court, but China’s top legislature has the final say on the meaning of the Basic Law.' },
], source: { name: 'Basic Law of the Hong Kong SAR', url: 'https://www.basiclaw.gov.hk/en/basiclaw/index.html' } },
parliament: { name: 'Legislative Council', seats: 90, lastElection: 'December 2025', nextElection: 'Due 2029',
source: { name: 'Wikipedia: Legislative Council of Hong Kong, current seats', url: 'https://en.wikipedia.org/wiki/Legislative_Council_of_Hong_Kong' },
parties: [
{ short: 'FTU', spectrum: -1, name: 'Federation of Trade Unions', seats: 7, color: '#c0392b', ideology: 'Pro-Beijing, labour-based' },
{ short: 'FLU', spectrum: -1, name: 'Federation of Labour Unions', seats: 2, color: '#d9704a', ideology: 'Pro-Beijing, labour-based' },
{ short: 'FEW', spectrum: 0, name: 'Federation of Education Workers', seats: 4, color: '#7b5ea7', ideology: 'Pro-Beijing, teachers’ group' },
{ short: 'DAB', spectrum: 0, name: 'Democratic Alliance for the Betterment and Progress of Hong Kong', seats: 20, color: '#1f4e8c', ideology: 'Pro-Beijing, broad and conservative' },
{ short: 'Ind', spectrum: 0, name: 'Independents', seats: 34, color: '#8a8578', ideology: 'No party; in the pro-Beijing camp' },
{ short: 'PP', spectrum: 0, name: 'Professional Power', seats: 1, color: '#2a9d8f', ideology: 'Pro-Beijing, centrist' },
{ short: 'PS', spectrum: 0, name: 'Positive Synergy', seats: 1, color: '#d14d8c', ideology: 'Pro-Beijing' },
{ short: 'KWND', spectrum: 1, name: 'Kowloon West New Dynamic', seats: 3, color: '#3a8f9f', ideology: 'Pro-Beijing, district-based' },
{ short: 'NTAS', spectrum: 1, name: 'New Territories Association of Societies', seats: 1, color: '#4b6b4b', ideology: 'Pro-Beijing, district-based' },
{ short: 'RT', spectrum: 1, name: 'Roundtable', seats: 1, color: '#c98b3a', ideology: 'Pro-Beijing, moderate' },
{ short: 'NPP', spectrum: 1, name: 'New People’s Party', seats: 3, color: '#2e86c1', ideology: 'Pro-Beijing, centre-right' },
{ short: 'BPA', spectrum: 2, name: 'Business and Professionals Alliance', seats: 8, color: '#274b63', ideology: 'Pro-Beijing, business' },
{ short: 'LP', spectrum: 2, name: 'Liberal Party', seats: 4, color: '#f2a93b', ideology: 'Pro-Beijing, business and free market' },
{ short: 'Vacant', spectrum: 0, name: 'Vacant seat', seats: 1, color: '#d8cdb0', ideology: 'Not filled' },
] },
ideas: [
{ title: 'One country, two systems', text: 'The 1984 Sino-British agreement promised Hong Kong its own system for 50 years from 1997.' },
{ title: 'Protests and security law', text: 'Mass protests in 2019 were followed in 2020 by a national security law enacted by China.' },
{ title: 'New election rules', text: 'Since 2021 candidates are vetted, fewer seats are directly elected and the main opposition no longer sits.' },
{ title: 'Article 23', text: 'In 2024 the legislature passed a further local security law, covering offences such as treason and theft of state secrets.' },
{ title: 'Housing', text: 'Very high prices and small flats have long been among the biggest complaints.' },
{ title: 'People and talent', text: 'An ageing population and departures have led the government to court workers from outside.' },
],
laws: [
{ topic: 'Same-sex marriage', status: 'banned', summary: 'Not performed or generally recognised, though courts have granted some spousal benefits. The legislature voted down a partnership registry in 2025.', confidence: 'official' },
{ topic: 'Abortion', status: 'restricted', since: '1981', summary: 'Allowed when two doctors find a risk to the woman’s life or health or a serious fetal handicap, and in some cases of sexual crime or youth.', confidence: 'official' },
{ topic: "Women's rights", status: 'legal', since: '1996', summary: 'The Sex Discrimination Ordinance took effect in 1996, the year the UN women’s convention was extended to Hong Kong.', confidence: 'official' },
{ topic: 'Gender self-identification', status: 'restricted', since: '2024', summary: 'No self-declaration. Changing the sex on an identity card needs certain surgery or set medical conditions; birth certificates cannot be changed.', confidence: 'official' },
{ topic: 'Assisted dying', status: 'banned', summary: 'Euthanasia and assisted suicide are crimes. Patients may refuse treatment that only prolongs dying.', confidence: 'official' },
{ topic: 'Drug possession', status: 'banned', summary: 'Possessing any dangerous drug, cannabis included, is a crime that can bring prison.', confidence: 'official' },
{ topic: 'Face coverings', status: 'restricted', since: '2019', summary: 'Masks are banned at unlawful assemblies and certain public gatherings, with exceptions for religion, work and health. Daily face veils are legal.', confidence: 'official' },
{ topic: 'Citizenship', status: 'restricted', since: '1997', summary: 'Chinese citizens born here are permanent residents. Others usually need seven years; China does not accept dual nationality, though its Hong Kong rules treat foreign passports specially.', confidence: 'official' },
{ topic: 'Family reunification', status: 'restricted', summary: 'Many residents may sponsor spouses and children as dependants. Mainland relatives need a one-way permit, under a daily quota.', confidence: 'official' },
{ topic: 'Death penalty', status: 'banned', since: '1993', summary: 'Abolished in 1993; the last execution was in 1966. Some national security cases may be tried on the mainland under mainland law.', confidence: 'official' },
],
lawSources: [
{ name: 'Basic Law of the Hong Kong SAR', url: 'https://www.basiclaw.gov.hk/en/basiclaw/index.html' },
{ name: 'Wikipedia: LGBT rights in Hong Kong', url: 'https://en.wikipedia.org/wiki/LGBT_rights_in_Hong_Kong' },
{ name: 'Wikipedia: Abortion in Hong Kong', url: 'https://en.wikipedia.org/wiki/Abortion_in_Hong_Kong' },
{ name: 'Wikipedia: Cannabis in Hong Kong', url: 'https://en.wikipedia.org/wiki/Cannabis_in_Hong_Kong' },
{ name: 'Wikipedia: Prohibition on Face Covering Regulation', url: 'https://en.wikipedia.org/wiki/Prohibition_on_Face_Covering_Regulation' },
{ name: 'Wikipedia: Right of abode in Hong Kong', url: 'https://en.wikipedia.org/wiki/Right_of_abode_in_Hong_Kong' },
{ name: 'Wikipedia: Capital punishment in Hong Kong', url: 'https://en.wikipedia.org/wiki/Capital_punishment_in_Hong_Kong' },
],
};
