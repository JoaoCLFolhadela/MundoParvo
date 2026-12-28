import type { Politics, Leader } from '../../types';
// Portraits from Wikimedia Commons
import kavelashvili from './portraits/kavelashvili.jpg';
import kobakhidze from './portraits/kobakhidze.jpg';

const PRESIDENT: Leader = { title: 'President', name: 'Mikheil Kavelashvili', since: '29 December 2024', portrait: kavelashvili, portraitCredit: 'Giorgi Abdaladze, CC BY 4.0', bio: 'Born in 1971, he was a footballer who played for Dinamo Tbilisi, Manchester City and Swiss clubs, then a Georgian Dream MP. An electoral college chose him; the opposition disputes the vote.', wiki: 'https://en.wikipedia.org/wiki/Mikheil_Kavelashvili' };
const PRIME: Leader & { party: string } = { title: 'Prime Minister', party: 'Georgian Dream', name: 'Irakli Kobakhidze', since: '8 February 2024', portrait: kobakhidze, portraitCredit: 'Jennifer Jacquemart / European Union, CC BY 4.0', bio: 'Born in Tbilisi in 1978, he taught law and worked for aid groups and the UN. He chaired Parliament from 2016 to 2019 and led Georgian Dream before becoming head of government.', wiki: 'https://en.wikipedia.org/wiki/Irakli_Kobakhidze' };

export const politics: Politics = {
system: 'Parliamentary republic',
systemDefinition: 'Parliament, elected by the people, chooses the government, led by the Prime Minister. The President is head of state with mainly formal powers and, since 2024, is picked by an electoral college.',
headOfState: PRESIDENT,
headOfGovernment: PRIME,
power: { holders: [
{ name: 'Prime Minister', role: 'Runs the government', detail: 'The most powerful office under the constitution.' },
{ name: 'Parliament', role: 'Makes the laws', detail: 'One chamber of 150 members, controlled by Georgian Dream.' },
{ name: 'President', role: 'Head of state', detail: 'Mostly ceremonial, with a limited veto.' },
{ name: 'Bidzina Ivanishvili', role: 'Georgian Dream’s founder', detail: 'A billionaire and former prime minister, widely seen as the ruling party’s decisive figure.' },
{ name: 'Orthodox Church', role: 'Moral authority', detail: 'Highly trusted, with a special agreement with the state.' },
], source: { name: 'Constitution of Georgia', url: 'https://matsne.gov.ge/en/document/view/30346' } },
parliament: { name: 'Parliament', seats: 150, lastElection: 'October 2024', nextElection: 'Due 2028',
source: { name: 'Wikipedia: Parliament of Georgia, current seats', url: 'https://en.wikipedia.org/wiki/Parliament_of_Georgia' },
parties: [
{ short: 'ES', spectrum: -1, name: 'European Socialists', seats: 3, color: '#c0475b', ideology: 'A group that left Georgian Dream’s ranks' },
{ short: 'FG', spectrum: -1, name: 'For Georgia', seats: 12, color: '#6a4c93', ideology: 'Centre-left opposition, led by a former prime minister' },
{ short: 'GD', spectrum: 1, name: 'Georgian Dream', seats: 78, color: '#1f5fa8', ideology: 'Ruling party, now socially conservative', inGovernment: true },
{ short: 'PP', spectrum: 2, name: 'People’s Power', seats: 8, color: '#8c3b2e', ideology: 'Nationalist, anti-Western offshoot of Georgian Dream' },
{ short: 'Vacant', spectrum: 0, name: 'Vacant seats', seats: 49, color: '#d8cdb0', ideology: 'Given up by opposition parties that rejected the 2024 result' },
] },
ideas: [
{ title: 'The 2024 election', text: 'Georgian Dream was declared the winner with about 54%. The opposition and the then president rejected the result, and observers reported serious problems; the government says the vote was fair.' },
{ title: 'Europe', text: 'Joining the EU is written into the constitution, but in November 2024 the government put accession talks on hold, setting off long protests.' },
{ title: 'Civil society', text: 'Laws on foreign funding and on protest have been criticised by Western governments; ministers call them needed for sovereignty.' },
{ title: 'Occupied regions', text: 'Abkhazia and South Ossetia are outside government control, with Russian forces present. Russia and a few states recognise them; most of the world treats them as part of Georgia.' },
{ title: 'Russia', text: 'There have been no diplomatic relations since the 2008 war, while trade and travel have grown.' },
{ title: 'Cost of living', text: 'Fast growth has not reached everyone, and many people work abroad.' },
],
laws: [
{ topic: 'Same-sex marriage', status: 'banned', since: '2018', summary: 'The constitution defines marriage as a union of a woman and a man.', confidence: 'official' },
{ topic: 'Abortion', status: 'legal', since: '2000', summary: 'On request up to 12 weeks; later only on medical and certain other grounds.', confidence: 'official' },
{ topic: "Women's rights", status: 'legal', summary: 'Equality is guaranteed, with laws on domestic violence (2006) and gender equality (2010). Election gender quotas were dropped in 2024.', confidence: 'official' },
{ topic: 'Gender self-identification', status: 'banned', since: '2024', summary: 'The law on family values bars changing the gender on documents and bans gender-changing treatment.', confidence: 'official' },
{ topic: 'Assisted dying', status: 'banned', summary: 'Euthanasia and assisted suicide are crimes.', confidence: 'estimate' },
{ topic: 'Drug possession', status: 'restricted', since: '2018', summary: 'A court ruling ended punishment for using cannabis, but selling and growing it are crimes, and penalties for other drugs are harsh.', confidence: 'estimate' },
{ topic: 'Face coverings', status: 'legal', summary: 'No national ban on religious face veils.', confidence: 'estimate' },
{ topic: 'Citizenship', status: 'legal', summary: 'Citizenship passes from parents. Naturalisation usually needs ten years of residence and a test of language and history.', confidence: 'official' },
{ topic: 'Family reunification', status: 'legal', summary: 'Close relatives of citizens and residents may apply for a residence permit; rules were tightened in 2025 and 2026.', confidence: 'estimate' },
{ topic: 'Death penalty', status: 'banned', since: '1997', summary: 'Abolished in 1997 and banned by the constitution.', confidence: 'official' },
],
lawSources: [
{ name: 'Constitution of Georgia', url: 'https://matsne.gov.ge/en/document/view/30346' },
{ name: 'Wikipedia: Abortion in Georgia', url: 'https://en.wikipedia.org/wiki/Abortion_in_Georgia_(country)' },
{ name: 'Wikipedia: LGBTQ rights in Georgia', url: 'https://en.wikipedia.org/wiki/LGBT_rights_in_Georgia_(country)' },
{ name: 'Wikipedia: Cannabis in Georgia', url: 'https://en.wikipedia.org/wiki/Cannabis_in_Georgia_(country)' },
{ name: 'Wikipedia: Georgian nationality law', url: 'https://en.wikipedia.org/wiki/Georgian_nationality_law' },
{ name: 'Law on the legal status of aliens', url: 'https://matsne.gov.ge/en/document/view/2278806' },
],
};
