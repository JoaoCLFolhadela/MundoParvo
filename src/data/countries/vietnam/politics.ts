import type { Politics } from '../../types';
// Portraits from Wikimedia Commons
import tolam from './portraits/tolam.jpg';
import hung from './portraits/leminhhung.jpg';

export const politics: Politics = {
system: 'One-party socialist republic',
systemDefinition: 'Only the Communist Party may govern, and the constitution names it the leading force of the state. The National Assembly is elected by the people and in turn chooses the President and Prime Minister.',
headOfState: { title: 'President', name: 'To Lam', since: '7 April 2026', portrait: tolam, portraitCredit: 'Minh Hoang / European Communities, 2024 / EC - Audiovisual S, CC BY 4.0', bio: 'Born in Hung Yen in 1957, he spent his career in the police and was Minister of Public Security from 2016 to 2024. He has led the Communist Party since 2024 and became President again in April 2026.', wiki: 'https://en.wikipedia.org/wiki/T%C3%B4_L%C3%A2m' },
headOfGovernment: { title: 'Prime Minister', party: 'Communist Party', name: 'Le Minh Hung', since: '7 April 2026', portrait: hung, portraitCredit: 'Naikaku Sōri Daijin Kantei, CC BY 4.0', bio: 'Born in Ha Tinh in 1970, he made his career at the central bank and was its governor from 2016 to 2020. He then held senior Party posts before becoming Prime Minister.', wiki: 'https://en.wikipedia.org/wiki/L%C3%AA_Minh_H%C6%B0ng' },
power: { holders: [
{ name: 'General Secretary', role: 'Leads the Party', detail: 'The most powerful post. To Lam holds it together with the presidency.' },
{ name: 'Politburo', role: 'Makes the key decisions', detail: 'A small group of top Party leaders, chosen by the Central Committee.' },
{ name: 'Prime Minister', role: 'Runs the government', detail: 'Manages the ministries and the economy.' },
{ name: 'National Assembly', role: 'Makes the laws', detail: 'It approves budgets and appointments, following the Party’s line.' },
{ name: 'Public Security Ministry', role: 'Police and security', detail: 'Its influence has grown as former officers have risen to top posts.' },
], source: { name: 'Constitution of Vietnam (2013)', url: 'https://www.constituteproject.org/constitution/Socialist_Republic_of_Vietnam_2013' } },
compassRuler: { short: 'CPV', name: 'Communist Party of Vietnam', ideology: 'Marxism-Leninism with a market economy under state guidance', color: '#c4413a' },
parliament: { name: 'National Assembly', seats: 500, lastElection: 'March 2026', nextElection: 'Due 2031',
source: { name: 'VietNamNet: non-party members of the new National Assembly', url: 'https://vietnamnet.vn/en/18-non-party-candidates-elected-to-new-national-assembly-2499561.html' },
parties: [
{ short: 'Chair', spectrum: -2, name: 'Chair of the Assembly', seats: 1, color: '#7a1f1a', ideology: 'Communist Party. There is only one party: these groups are roles, not rival blocs.', inGovernment: true },
{ short: 'Vice-chairs', spectrum: -2, name: 'Vice-chairs of the Assembly', seats: 6, color: '#e3a82a', ideology: 'Communist Party leaders of the Assembly.', inGovernment: true },
{ short: 'CPV', spectrum: -2, name: 'Other Communist Party members', seats: 475, color: '#c4413a', ideology: 'Ruling party: Marxism-Leninism with a market economy under state guidance', inGovernment: true },
{ short: 'Non-party', spectrum: 0, name: 'Deputies outside the Party', seats: 18, color: '#4f6b7a', ideology: 'Not Party members, but vetted before they can stand' },
] },
ideas: [
{ title: 'Double-digit growth', text: 'The Party aims for growth of at least 10% a year to make Vietnam a high-income country by 2045.' },
{ title: 'Power at the top', text: 'To Lam holds both the Party leadership and the presidency, a break with the habit of sharing top posts.' },
{ title: 'A leaner state', text: 'In 2025 provinces were merged, a level of local government dropped and ministries cut.' },
{ title: 'Bamboo diplomacy', text: 'Friendly ties with China, the United States and Russia alike, without formal alliances.' },
{ title: 'South China Sea', text: 'Islands and waters are disputed, above all with China.' },
{ title: 'Limits on speech', text: 'Critics of the Party risk prison, and the press is state controlled.' },
],
laws: [
{ topic: 'Same-sex marriage', status: 'banned', summary: 'Not recognised. Ceremonies are no longer fined, but give no legal rights.', confidence: 'official' },
{ topic: 'Abortion', status: 'legal', since: '1989', summary: 'Available on request up to 22 weeks. Choosing by the sex of the foetus is banned.', confidence: 'estimate' },
{ topic: "Women's rights", status: 'legal', since: '2006', summary: 'The constitution and the 2006 Gender Equality Law guarantee equal rights, and a 2022 law targets domestic violence.', confidence: 'official' },
{ topic: 'Gender self-identification', status: 'restricted', since: '2015', summary: 'The Civil Code allows a change of legal sex after transition, but the law needed to carry it out has not been passed.', confidence: 'official' },
{ topic: 'Assisted dying', status: 'banned', summary: 'Euthanasia is not allowed and helping someone die is a crime.', confidence: 'estimate' },
{ topic: 'Drug possession', status: 'banned', summary: 'Holding small amounts is punished, larger ones carry prison. Repeated drug use is a crime again since 2025.', confidence: 'official' },
{ topic: 'Face coverings', status: 'legal', summary: 'No national ban on face veils. Masks against sun and dust are everywhere.', confidence: 'estimate' },
{ topic: 'Citizenship', status: 'restricted', summary: 'Passed on by a Vietnamese parent, not by birth on the soil. Naturalisation usually takes five years; dual citizenship is limited.', confidence: 'official' },
{ topic: 'Family reunification', status: 'restricted', summary: 'Partners and children of foreigners with work or investment permits, or of citizens, can get visas and residence cards.', confidence: 'estimate' },
{ topic: 'Death penalty', status: 'legal', summary: 'In use for ten offences. A code passed in November 2026 cuts them to four from March 2027.', confidence: 'official' },
],
lawSources: [
{ name: 'Constitution of Vietnam (2013)', url: 'https://www.constituteproject.org/constitution/Socialist_Republic_of_Vietnam_2013' },
{ name: 'Wikipedia: LGBTQ rights in Vietnam', url: 'https://en.wikipedia.org/wiki/LGBTQ_rights_in_Vietnam' },
{ name: 'Wikipedia: Abortion in Vietnam', url: 'https://en.wikipedia.org/wiki/Abortion_in_Vietnam' },
{ name: 'Law on Gender Equality (2006)', url: 'https://english.luatvietnam.vn/law-no-73-2006-qh11-dated-december-12-2006-of-the-national-assembly-on-gender-equality-29203-doc1.html' },
{ name: 'International IDEA: Vietnam, November 2026', url: 'https://www.idea.int/democracytracker/report/vietnam/november-2026' },
{ name: 'CIA World Factbook: Vietnam', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/vm.json' },
],
};
