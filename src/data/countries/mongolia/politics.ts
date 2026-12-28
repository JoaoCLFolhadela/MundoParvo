import type { Politics } from '../../types';
import byambatsogt from './portraits/byambatsogt.jpg';
import uchral from './portraits/uchral.jpg';

export const politics: Politics = {
system: 'Semi-presidential republic',
systemDefinition: 'The people elect a President for one six-year term. A Prime Minister chosen by the one-house parliament, the State Great Khural, runs the government.',
headOfState: { title: 'Acting President', name: 'Sandagiin Byambatsogt', since: '19 November 2026', portrait: byambatsogt, portraitCredit: 'The State Great Khural (parliament) of Mongolia, CC BY 4.0', bio: 'Born in Khovd in 1974, he has sat in parliament since 2008 and became its Speaker in April 2026. He stands in after President Khurelsukh resigned amid corruption allegations, until the election of 25 February 2027.', wiki: 'https://en.wikipedia.org/wiki/Sandagiin_Byambatsogt' },
headOfGovernment: { title: 'Prime Minister', name: 'Nyam-Osoryn Uchral', party: 'Mongolian People’s Party', since: '30 March 2026', portrait: uchral, portraitCredit: 'The Government of Mongolia, CC BY 4.0', bio: 'Born in Ulaanbaatar in 1987, a former hip-hop artist. He was digital development minister, then Speaker of parliament, and has led the Mongolian People’s Party since November 2025.', wiki: 'https://en.wikipedia.org/wiki/Nyam-Osoryn_Uchral' },
power: { holders: [
{ name: 'Prime Minister', role: 'Runs the government', detail: 'Chosen by parliament and picks the cabinet.' },
{ name: 'State Great Khural', role: 'Makes the laws', detail: 'Appoints and removes governments and can override a veto.' },
{ name: 'President', role: 'Head of state', detail: 'Commands the armed forces, can veto laws and has a say in appointing judges.' },
{ name: 'Constitutional Court', role: 'Guards the constitution', detail: 'Nine members, three each proposed by the President, parliament and the Supreme Court.' },
{ name: 'Mongolian People’s Party', role: 'Dominant party', detail: 'Ruled alone under socialism and holds a majority today.' },
], source: { name: 'Constitution of Mongolia (1992)', url: 'https://legalinfo.mn/law/details/367' } },
parliament: { name: 'State Great Khural', seats: 126, lastElection: 'June 2024', nextElection: 'By June 2028',
source: { name: 'Wikipedia: State Great Khural, current seats', url: 'https://en.wikipedia.org/wiki/State_Great_Khural' },
parties: [
{ short: 'MPP', spectrum: -1, name: 'Mongolian People’s Party', seats: 68, color: '#c8102e', ideology: 'Centre-left, heir of the socialist-era ruling party', inGovernment: true },
{ short: 'HUN', spectrum: 0, name: 'HUN Party', seats: 7, color: '#6b3fa0', ideology: 'Centre, reformist', inGovernment: true },
{ short: 'NC', spectrum: 0, name: 'National Coalition', seats: 4, color: '#2a9d8f', ideology: 'Greens and National Democrats', inGovernment: true },
{ short: 'CWGP', spectrum: -1, name: 'Civil Will–Green Party', seats: 5, color: '#3d9b35', ideology: 'Liberal and green' },
{ short: 'DP', spectrum: 1, name: 'Democratic Party', seats: 41, color: '#1f4e8c', ideology: 'Centre-right, born of the 1990 revolution, main opposition' },
{ short: 'Ind', spectrum: 0, name: 'Independent', seats: 1, color: '#8a8a8a', ideology: 'No party' },
] },
ideas: [
{ title: 'A president gone', text: 'President Khurelsukh resigned in November 2026 amid unproven kickback claims. A snap election follows on 25 February 2027.' },
{ title: 'Unstable cabinets', text: 'Uchral is the third Prime Minister in about a year.' },
{ title: 'Who gains from mining', text: 'How to share the wealth of coal and copper, above all from Oyu Tolgoi, is a lasting quarrel.' },
{ title: 'Corruption', text: 'A scandal over coal exports brought crowds into the streets in December 2022.' },
{ title: 'Between two giants', text: 'A third neighbour policy seeks friends beyond Russia and China.' },
{ title: 'Smoke in the capital', text: 'Winter coal stoves give Ulaanbaatar some of the worst air of any capital.' },
],
laws: [
{ topic: 'Same-sex marriage', status: 'banned', since: '1992', summary: 'The constitution defines marriage as between a man and a woman.', confidence: 'official' },
{ topic: 'Abortion', status: 'legal', since: '1989', summary: 'Legal up to 22 weeks, with later stages tied to medical grounds.', confidence: 'estimate' },
{ topic: "Women's rights", status: 'legal', since: '1992', summary: 'The constitution guarantees equality, and a 2011 law promotes gender equality.', confidence: 'official' },
{ topic: 'Gender self-identification', status: 'restricted', since: '2009', summary: 'Legal gender can be changed only after sex reassignment surgery.', confidence: 'official' },
{ topic: 'Assisted dying', status: 'banned', summary: 'Euthanasia and assisted suicide are not permitted.', confidence: 'estimate' },
{ topic: 'Drug possession', status: 'banned', summary: 'Cannabis and other drugs are illegal, for medical use too.', confidence: 'official' },
{ topic: 'Face coverings', status: 'legal', summary: 'No national ban on religious face veils is known.', confidence: 'estimate' },
{ topic: 'Citizenship', status: 'restricted', summary: 'Passed on by Mongolian parents, not by birth on the soil. Dual citizenship is not recognised.', confidence: 'official' },
{ topic: 'Family reunification', status: 'legal', summary: 'Foreign spouses and children of residents can apply for residence.', confidence: 'estimate' },
{ topic: 'Death penalty', status: 'banned', since: '2017', summary: 'Abolished by the new Criminal Code, passed in 2015 and in force since 2017.', confidence: 'official' },
],
lawSources: [
{ name: 'Constitution of Mongolia (1992)', url: 'https://legalinfo.mn/law/details/367' },
{ name: 'Wikipedia: LGBTQ rights in Mongolia', url: 'https://en.wikipedia.org/wiki/LGBTQ_rights_in_Mongolia' },
{ name: 'Wikipedia: Abortion in Mongolia', url: 'https://en.wikipedia.org/wiki/Abortion_in_Mongolia' },
{ name: 'Wikipedia: Cannabis in Mongolia', url: 'https://en.wikipedia.org/wiki/Cannabis_in_Mongolia' },
{ name: 'Amnesty International: Mongolia and the death penalty', url: 'https://www.amnesty.org/en/documents/act50/6646/2017/en/' },
{ name: 'CIA World Factbook: citizenship', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/mg.json' },
],
};
