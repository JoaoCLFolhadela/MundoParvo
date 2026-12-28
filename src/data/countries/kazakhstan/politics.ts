import type { Politics, Leader } from '../../types';
// Portraits from Wikimedia Commons
import tokayev from './portraits/tokayev.jpg';
import bektenov from './portraits/bektenov.jpg';

const TOKAYEV: Omit<Leader, 'title'> = { name: 'Kassym-Jomart Tokayev', since: '20 March 2019', portrait: tokayev, portraitCredit: 'Masato Kanda, CC BY 4.0', bio: "Born in Almaty in 1953, he trained in Moscow as a diplomat and served in Singapore and China. He was foreign minister, prime minister, Senate chairman and head of the UN office in Geneva before becoming president in 2019.", wiki: 'https://en.wikipedia.org/wiki/Kassym-Jomart_Tokayev' };
const BEKTENOV: Omit<Leader, 'title'> = { name: 'Olzhas Bektenov', since: '6 February 2024', portrait: bektenov, portraitCredit: 'Шахай Шүкірәлі Өмірұлы, CC BY-SA 4.0', bio: "Born in Almaty in 1980, a lawyer who worked in the justice ministry and the anti-corruption agency and led the presidential administration. He became prime minister in 2024 and was reappointed after the 2026 election.", wiki: 'https://en.wikipedia.org/wiki/Oljas_Bektenov' };

export const politics: Politics = {
system: 'Presidential republic',
systemDefinition: 'The President is elected by the people, leads the state and holds the most power. A prime minister runs the government, which needs the approval of parliament.',
headOfState: { title: 'President', ...TOKAYEV },
headOfGovernment: { title: 'Prime Minister', party: 'No party stated', ...BEKTENOV },
power: { holders: [
{"name": "President", "role": "Head of state", "detail": "Sets the course, names key officials and can dissolve the Kurultai in set cases. One term of seven years."},
{"name": "Vice president", "role": "The president’s deputy", "detail": "Restored in 2026; Erlan Karin was appointed in August."},
{"name": "Kurultai", "role": "Makes the laws", "detail": "One house of 145 members, which also approves the government."},
{"name": "Government", "role": "Runs the country day to day", "detail": "Headed by the prime minister."},
{"name": "People’s Council", "role": "Advises", "detail": "126 members who can propose laws and referendums."},
], source: { name: "The Astana Times: the new constitution takes effect", url: "https://astanatimes.com/2026/07/kazakhstans-new-constitution-takes-effect-heres-what-changes/" } },
parliament: { name: 'Kurultai', seats: 145, lastElection: 'August 2026', nextElection: 'By 2031',
source: { name: 'Euronews: the first session of the Kurultai', url: 'https://euronews.com/2026/08/29/kazakhstans-government-steps-down-as-newly-elected-kurultai-holds-first-session' },
parties: [
{"short": "OSDP", "spectrum": -1, "name": "Nationwide Social Democratic Party", "seats": 8, "color": "#d2452f", "ideology": "Social democratic, long seen as the opposition"},
{"short": "Auyl", "spectrum": 0, "name": "Auyl People’s Democratic Patriotic Party", "seats": 10, "color": "#3d8b45", "ideology": "Farmers and the countryside"},
{"short": "Adilet", "spectrum": 0, "name": "Adilet", "seats": 110, "color": "#1f5fa8", "ideology": "Pro-presidential; absorbed the former ruling party Amanat", "inGovernment": true},
{"short": "Respublica", "spectrum": 1, "name": "Respublica", "seats": 9, "color": "#e0902f", "ideology": "Business and enterprise"},
{"short": "Ak Zhol", "spectrum": 1, "name": "Ak Zhol Democratic Party", "seats": 8, "color": "#35a3c9", "ideology": "Entrepreneurs and the national Alash tradition"},
] },
ideas: [
{"title": "A new constitution", "text": "Approved by referendum in March 2026 and in force from July, it created a single-chamber parliament and a vice presidency."},
{"title": "Life after Nazarbayev", "text": "Protests and deadly unrest in January 2022 loosened the first president’s hold, and Tokayev promised reforms."},
{"title": "Between big neighbours", "text": "The country keeps close ties with Russia and China while courting Europe, Turkey and the United States."},
{"title": "Oil and its routes", "text": "Most oil leaves by a pipeline across Russia, so other routes are sought."},
{"title": "Nuclear power", "text": "Voters backed a first nuclear plant in 2024, and Russia’s Rosatom is to build it."},
{"title": "Cost of living", "text": "High inflation presses household budgets."},
],
laws: [
{"topic": "Same-sex marriage", "status": "banned", "summary": "The 2026 constitution defines marriage as a union of a man and a woman.", "confidence": "official", "since": "2026"},
{"topic": "Abortion", "status": "legal", "summary": "On request up to 12 weeks, and later on listed medical and social grounds.", "confidence": "estimate"},
{"topic": "Women's rights", "status": "legal", "summary": "Equality is guaranteed by the constitution, and a 2024 law toughened penalties for domestic violence.", "confidence": "estimate"},
{"topic": "Gender self-identification", "status": "restricted", "summary": "Records can be changed only after medical and psychiatric procedures.", "confidence": "estimate"},
{"topic": "Assisted dying", "status": "banned", "summary": "Euthanasia is not allowed.", "confidence": "estimate"},
{"topic": "Drug possession", "status": "restricted", "summary": "Small amounts for personal use are punished as an offence; larger amounts are a crime.", "confidence": "estimate"},
{"topic": "Face coverings", "status": "restricted", "summary": "Clothing that hides the face is banned in public places, with exceptions for health, weather and work.", "confidence": "estimate", "since": "2025"},
{"topic": "Citizenship", "status": "restricted", "summary": "Passed on by descent; others usually need five years of residence. Dual citizenship is not accepted.", "confidence": "official"},
{"topic": "Family reunification", "status": "restricted", "summary": "Relatives of citizens and residents can apply for permits under set conditions.", "confidence": "estimate"},
{"topic": "Death penalty", "status": "banned", "summary": "Abolished after a long pause in executions.", "confidence": "official", "since": "2021"},
],
lawSources: [
{"name": "The Astana Times: the new constitution takes effect", "url": "https://astanatimes.com/2026/07/kazakhstans-new-constitution-takes-effect-heres-what-changes/"},
{"name": "CIA World Factbook: Kazakhstan", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/central-asia/kz.json"},
{"name": "Wikipedia: Abortion in Kazakhstan", "url": "https://en.wikipedia.org/wiki/Abortion_in_Kazakhstan"},
{"name": "ILGA-Europe: Annual Review 2026, Kazakhstan", "url": "https://www.ilga-europe.org/files/uploads/2026/02/Annual-Review-2026-Kazakhstan.pdf"},
{"name": "The Times of Central Asia: face covering ban", "url": "https://timesca.com/kazakhstan-moves-to-ban-face-coverings-in-public/"},
{"name": "Al Jazeera: death penalty abolished", "url": "https://www.aljazeera.com/news/2021/1/2/kazakhstan-abolishes-death-penalty-after-near-20-year-moratorium"},
],
};
