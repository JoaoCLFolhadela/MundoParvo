import type { Politics } from '../../types';
// Portraits from Wikimedia Commons
import naruhito from './portraits/naruhito.jpg';
import takaichi from './portraits/takaichi.jpg';

export const politics: Politics = { system: 'Parliamentary constitutional monarchy', systemDefinition: 'Under the 1947 Constitution the Emperor is the symbol of the state and has no powers of government. The Diet makes the laws; it picks the Prime Minister, whose cabinet governs. The House of Representatives has the last word over the upper House of Councillors on the choice of Prime Minister, the budget and treaties.', headOfState: { title: 'Emperor', name: 'Naruhito', since: '1 May 2019', portrait: naruhito, portraitCredit: 'Presidencia de Guatemala, Public domain, via Wikimedia Commons', bio: 'Born in Tokyo in 1960, he studied history at Gakushuin University and also studied at Oxford. He took the throne after his father Akihito abdicated, opening the Reiwa era, and is counted as the 126th monarch. He has a long interest in water issues.', wiki: 'https://en.wikipedia.org/wiki/Naruhito' }, headOfGovernment: { title: 'Prime Minister', name: 'Sanae Takaichi', party: 'Liberal Democratic Party', since: '21 October 2025', portrait: takaichi, portraitCredit: 'Ministry of Foreign Affairs of Japan / Japanese Embassy in South Africa, CC BY 4.0, via Wikimedia Commons', bio: 'Born in 1961 and raised in Nara Prefecture, she worked as an author and broadcaster before entering the lower house in 1993. A protégée of Shinzo Abe, she became the first woman to lead the LDP and the first woman Prime Minister of Japan. She won a landslide at the snap election of February 2026.', wiki: 'https://en.wikipedia.org/wiki/Sanae_Takaichi' }, power: { holders: [
{ name: 'Prime Minister and Cabinet', role: 'Runs the government', detail: 'Sets policy, drafts most laws and can dissolve the lower house. The Cabinet Office around the Prime Minister has gained weight since the 2000s.' },
{ name: 'Liberal Democratic Party', role: 'Governing party for most of the time since 1955', detail: 'Its internal leadership contests and policy councils often decide more than floor debates. It governs with the Japan Innovation Party.' },
{ name: 'National Diet', role: 'Passes the laws', detail: 'Two houses. The ruling parties hold a large majority in the lower house but not in the upper house.' },
{ name: 'Ministry bureaucracy', role: 'Drafts and administers', detail: 'Career officials, above all at the Finance and economy ministries, have long had a strong hand in policy.' },
{ name: 'Supreme Court', role: 'Judges constitutionality', detail: 'Fifteen justices appointed by the Cabinet. It strikes down laws rarely.' },
{ name: 'Emperor', role: 'Symbol of the state', detail: 'Performs ceremonies on the advice of the Cabinet and has no political power.' },
], source: { name: 'Constitution of Japan (Prime Minister’s Office, English)', url: 'https://japan.kantei.go.jp/constitution_and_government_of_japan/constitution_e.html' } }, parliament: { name: 'House of Representatives', seats: 465, lastElection: '8 February 2026', nextElection: 'By February 2030', source: { name: 'House of Representatives: strength of in-house groups, 24 September 2026', url: 'https://www.shugiin.go.jp/internet/itdb_english.nsf/html/statics/english/strength.htm' }, parties: [
{ short: 'LDP', spectrum: 1.5, name: 'Liberal Democratic Party', seats: 315, color: '#3c8d5a', ideology: 'Conservative, pro-US alliance', inGovernment: true },
{ short: 'CRA', spectrum: -0.5, name: 'Centrist Reform Alliance', seats: 47, color: '#2a62a8', ideology: 'Centrist, formed in 2026 by the Constitutional Democrats and Komeito members' },
{ short: 'Ishin', spectrum: 2, name: 'Japan Innovation Party', seats: 36, color: '#8fbf3f', ideology: 'Reformist, right-leaning, based in Osaka', inGovernment: true },
{ short: 'DPFP', spectrum: 0.5, name: 'Democratic Party For the People', seats: 28, color: '#e3a82a', ideology: 'Centre-right, focused on take-home pay' },
{ short: 'Sanseito', spectrum: 2.8, name: 'Sanseito', seats: 15, color: '#d9702a', ideology: 'Nationalist, anti-immigration' },
{ short: 'Mirai', spectrum: 0, name: 'Team Mirai', seats: 11, color: '#2f9c95', ideology: 'Technology-focused new party' },
{ short: 'JCP', spectrum: -2.5, name: 'Japanese Communist Party', seats: 4, color: '#c4413a', ideology: 'Socialist, pacifist' },
{ short: 'Others', spectrum: 0, name: 'Independents and vacant seat', seats: 9, color: '#9a7f6a', ideology: 'Members outside the listed groups, and one vacancy' },
] }, ideas: [
{ title: 'Takaichi’s mandate', text: 'The LDP won 316 of 465 seats in February 2026, more than any party since 1945, on its own a two-thirds majority. It still lacks a majority in the upper house.' },
{ title: 'Cost of living', text: 'In December 2026 the Diet cut the sales tax on food from 8% to 1% for two years. The upper house majority overrode its own committee to pass it. The Bank of Japan has been raising rates.' },
{ title: 'Security and China', text: 'Japan is building up its defences and revised its security documents in 2026. Relations with China worsened after Takaichi’s remarks on Taiwan in November 2025.' },
{ title: 'Ageing and foreigners', text: 'The population is shrinking and old, and firms rely more on foreign workers. Immigration has become a heated election issue.' },
{ title: 'Imperial succession', text: 'In July 2026 the Imperial House Law was revised: distant male-line relatives may be adopted into the family and princesses may keep their status after marrying. Women still cannot take the throne.' },
{ title: 'The pacifist constitution', text: 'Article 9 renounces war. The LDP wants to write the Self-Defense Forces into the constitution, which has never been amended since 1947 and needs a referendum to change.' },
], laws: [
{ topic: 'Same-sex marriage', status: 'banned', since: '1947', summary: 'Not permitted by the Civil Code. Many cities and prefectures issue partnership certificates without full legal force. Most high courts have found the ban unconstitutional; the Supreme Court Grand Bench hears the cases in March 2027.', confidence: 'official' },
{ topic: 'Abortion', status: 'restricted', since: '1948', summary: 'Allowed up to 22 weeks under the Maternal Protection Act on health or economic grounds, or after rape. A married woman generally needs her husband’s consent. Abortion pills were approved in 2023.', confidence: 'official' },
{ topic: 'Women\'s rights', status: 'restricted', since: '1947', summary: 'The Constitution guarantees equality, but married couples must share one surname, in practice usually the husband’s. Women held about 15% of lower house seats in 2026.', confidence: 'official' },
{ topic: 'Gender self-identification', status: 'restricted', since: '2004', summary: 'Legal gender can be changed only through a family court, with a diagnosis and other conditions. The Supreme Court struck down the sterilisation requirement in 2023.', confidence: 'official' },
{ topic: 'Assisted dying', status: 'banned', since: '1907', summary: 'Euthanasia and helping suicide are crimes. Courts have set narrow tests under which treatment may be withdrawn.', confidence: 'official' },
{ topic: 'Drug possession', status: 'banned', since: '1948', summary: 'Possession is a crime with prison terms; cannabis use was also made a crime in December 2024. Enforcement is strict, including for foreigners.', confidence: 'official' },
{ topic: 'Face coverings', status: 'legal', since: '1947', summary: 'There is no law against face veils, and mask wearing is common.', confidence: 'official' },
{ topic: 'Citizenship', status: 'restricted', since: '1950', summary: 'By descent from a Japanese parent, not by birth on the soil. The law asks for 5 years’ residence to naturalise and giving up other nationalities; in 2026 officials began applying a stricter screening, expecting about 10 years.', confidence: 'estimate' },
{ topic: 'Family reunification', status: 'restricted', since: '1990', summary: 'Many work visa holders may bring a spouse and children, but trainees and entry-level “specified skilled” workers may not.', confidence: 'official' },
{ topic: 'Death penalty', status: 'legal', since: '1907', summary: 'Carried out by hanging. The most recent execution was on 21 August 2026, and 99 people were on death row in November 2026. Surveys show large public support.', confidence: 'official' },
], lawSources: [
{ name: 'Constitution of Japan (English)', url: 'https://japan.kantei.go.jp/constitution_and_government_of_japan/constitution_e.html' },
{ name: 'Wikipedia: LGBTQ rights in Japan', url: 'https://en.wikipedia.org/wiki/LGBTQ_rights_in_Japan' },
{ name: 'Wikipedia: Abortion in Japan', url: 'https://en.wikipedia.org/wiki/Abortion_in_Japan' },
{ name: 'Wikipedia: Capital punishment in Japan', url: 'https://en.wikipedia.org/wiki/Capital_punishment_in_Japan' },
{ name: 'Wikipedia: Japanese nationality law', url: 'https://en.wikipedia.org/wiki/Japanese_nationality_law' },
{ name: 'Wikipedia: Cannabis in Japan', url: 'https://en.wikipedia.org/wiki/Cannabis_in_Japan' },
{ name: 'Nippon.com: Supreme Court ruling on same-sex marriage', url: 'https://www.nippon.com/en/articles/-/58669' },
{ name: 'PBS / AP: Japan enshrines male-only succession (July 2026)', url: 'https://pbs.org/newshour/world/japan-enshrines-in-law-male-only-succession-for-its-shrinking-imperial-family' },
{ name: 'Langley Esquire: Japanese politics update, 20 December 2026', url: 'https://langleyesquire.com/en/japanese-politics-updates-20261220/' },
{ name: 'Wikipedia: 2026 Japanese general election', url: 'https://en.wikipedia.org/wiki/2026_Japanese_general_election' },
] };
