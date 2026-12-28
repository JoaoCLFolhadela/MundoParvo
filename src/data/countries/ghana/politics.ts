import type { Politics, Leader } from '../../types';
// Portrait from Wikimedia Commons
import mahama from './portraits/mahama.jpg';

const MAHAMA: Omit<Leader, 'title'> = { name: 'John Dramani Mahama', since: '7 January 2025', portrait: mahama, portraitCredit: 'Republic of Korea, CC BY-SA 4.0', bio: 'Born in 1958, he was a member of parliament, minister and vice president. He became president in 2012 on the death of John Atta Mills, lost in 2016, and won the office back in December 2024.', wiki: 'https://en.wikipedia.org/wiki/John_Mahama' };

export const politics: Politics = {
system: 'Presidential republic',
systemDefinition: 'The President is elected by the people for four years, at most twice, and is both head of state and head of government. A single-house Parliament makes the laws.',
headOfState: { title: 'President', ...MAHAMA },
headOfGovernment: { title: 'President', party: 'National Democratic Congress', ...MAHAMA },
power: { holders: [
{ name: 'President', role: 'Heads state and government', detail: 'Commands the armed forces and appoints ministers, judges and many officials.' },
{ name: 'Parliament', role: 'Makes the laws', detail: 'Passes the budget and approves ministers. Many ministers also sit as members.' },
{ name: 'Supreme Court', role: 'Guards the constitution', detail: 'Can strike down laws and hears disputes over presidential elections.' },
{ name: 'Council of State', role: 'Advises the president', detail: 'A small body of prominent citizens.' },
{ name: 'Chiefs', role: 'Lead by custom', detail: 'Traditional rulers, such as the Asantehene, hold wide sway over land and local disputes.' },
], source: { name: 'CIA World Factbook: Ghana', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/gh.json' } },
parliament: { name: 'Parliament', seats: 276, lastElection: 'December 2024', nextElection: 'December 2028',
source: { name: 'Wikipedia: Parliament of Ghana', url: 'https://en.wikipedia.org/wiki/Parliament_of_Ghana' },
parties: [
{ short: 'NDC', spectrum: -1, name: 'National Democratic Congress', seats: 185, color: '#2e8b57', ideology: 'Centre-left: social democratic', inGovernment: true },
{ short: 'CPP', spectrum: -2, name: 'Convention People’s Party', seats: 0, color: '#c8102e', ideology: 'Left: the party founded by Nkrumah' },
{ short: 'Ind.', spectrum: 0, name: 'Independents', seats: 4, color: '#9e9e9e', ideology: 'No party' },
{ short: 'NPP', spectrum: 1, name: 'New Patriotic Party', seats: 87, color: '#132f7a', ideology: 'Centre-right: liberal conservative, main opposition' },
] },
ideas: [
{ title: 'Two big parties', text: 'Power has passed peacefully between the NDC and the NPP several times since 1992.' },
{ title: 'Recovery from default', text: 'After the 2022 debt crisis the government has had to restructure debt and watch spending under an IMF programme.' },
{ title: 'Illegal gold mining', text: 'Small unlicensed mines, known as galamsey, poison rivers and farmland and are a fierce political issue.' },
{ title: 'Cocoa', text: 'The price paid to cocoa farmers is set by the state and is closely watched.' },
{ title: 'Jobs for the young', text: 'With a very young population, finding work is a central worry.' },
{ title: 'Rights and aid', text: 'A bill against LGBT people passed Parliament again in December 2026, with foreign lenders and donors watching.' },
],
laws: [
{ topic: 'Same-sex marriage', status: 'banned', summary: 'Not recognised, and sex between men is a crime. In December 2026 Parliament passed a much harsher bill, which awaited the president’s signature.', confidence: 'official' },
{ topic: 'Abortion', status: 'restricted', since: '1985', summary: 'A crime except after rape or incest, for a serious risk to the woman’s life or health, or for serious fetal harm.', confidence: 'official' },
{ topic: "Women's rights", status: 'legal', since: '1992', summary: 'The constitution guarantees equality. A 2024 law sets targets for women in public office.', confidence: 'official' },
{ topic: 'Gender self-identification', status: 'banned', summary: 'There is no legal way to change the sex shown on records on the basis of identity.', confidence: 'estimate' },
{ topic: 'Assisted dying', status: 'banned', summary: 'Euthanasia and helping a suicide are crimes.', confidence: 'estimate' },
{ topic: 'Drug possession', status: 'banned', since: '2020', summary: 'Possession for own use is an offence, but the 2020 law replaced prison with fines.', confidence: 'estimate' },
{ topic: 'Face coverings', status: 'legal', summary: 'No national ban on religious face veils.', confidence: 'estimate' },
{ topic: 'Citizenship', status: 'restricted', since: '1992', summary: 'Passed on by a Ghanaian parent or grandparent, not by birth on the soil alone. Dual citizenship is allowed.', confidence: 'official' },
{ topic: 'Family reunification', status: 'legal', summary: 'Partners and children of lawful foreign residents may apply for residence permits.', confidence: 'estimate' },
{ topic: 'Death penalty', status: 'restricted', since: '2023', summary: 'Abolished for ordinary crimes in 2023; the constitution still allows it for high treason. No one has been executed since 1993.', confidence: 'official' },
],
lawSources: [
{ name: 'Daily Graphic: the 2026 bill sent to the president', url: 'https://www.graphic.com.gh/news/politics/anti-lgbtq-bill-passed-again-heads-to-president-mahama-for-assent.html' },
{ name: 'Wikipedia: Abortion in Ghana', url: 'https://en.wikipedia.org/wiki/Abortion_in_Ghana' },
{ name: 'Wikipedia: Capital punishment in Ghana', url: 'https://en.wikipedia.org/wiki/Capital_punishment_in_Ghana' },
{ name: 'Wikipedia: Ghanaian nationality law', url: 'https://en.wikipedia.org/wiki/Ghanaian_nationality_law' },
{ name: 'Wikipedia: Cannabis in Ghana', url: 'https://en.wikipedia.org/wiki/Cannabis_in_Ghana' },
],
};
