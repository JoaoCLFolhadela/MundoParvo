import type { Politics, Source } from '../../types';
// Portraits from Wikimedia Commons (see portraitCredit)
import pellegriniPortrait from './portraits/pellegrini.jpg';
import ficoPortrait from './portraits/fico.jpg';

const PARLIAMENT: Source = {
  name: 'Wikipedia: 2023 Slovak parliamentary election (seats in the National Council, 30 September 2023)',
  url: 'https://en.wikipedia.org/wiki/2023_Slovak_parliamentary_election',
};

export const politics: Politics = {
  system: 'Unitary parliamentary republic',
  systemDefinition:
    'The President is head of state, directly elected for five years, and mostly ceremonial but with real checks: he or she can return laws to parliament, appoints the Prime Minister and, with a government crisis, can refuse ministers. The Prime Minister and cabinet answer to the 150-seat National Council, elected by proportional vote in one nationwide district with a 5% threshold (7% for two-party alliances).',
  headOfState: {
    title: 'President',
    name: 'Peter Pellegrini',
    since: '15 June 2024',
    portrait: pellegriniPortrait,
    portraitCredit: 'Xavier Lejeune, CC BY 4.0, via Wikimedia Commons',
    bio: 'Born in 1975 in Banská Bystrica, he was a Smer MP and Speaker of the National Council before serving as Prime Minister from 2018 to 2020. He founded the Hlas-SD party in 2020 and led it until he won the presidency in April 2024, beating Ivan Korčok in the runoff. Though allied with Fico, he has blocked some ministers, dismissing the environment minister in September 2026.',
    wiki: 'https://en.wikipedia.org/wiki/Peter_Pellegrini',
  },
  headOfGovernment: {
    title: 'Prime Minister',
    name: 'Robert Fico',
    party: 'Smer-SD (coalition with Hlas-SD and SNS)',
    since: '25 October 2023',
    portrait: ficoPortrait,
    portraitCredit: 'European Commission, Audiovisual Service, CC BY 4.0, via Wikimedia Commons',
    bio: 'A lawyer born in Topoľčany in 1964, he leads Smer-SD and has been Prime Minister in 2006–2010, 2012–2018 and again since 2023 (his fourth cabinet). He was shot and seriously wounded in Handlová in May 2024. His government has rewritten criminal law, replaced the public broadcaster and kept ties with Russia.',
    wiki: 'https://en.wikipedia.org/wiki/Robert_Fico',
  },
  power: {
    holders: [
      {
        name: 'Prime Minister and cabinet',
        role: 'Run the country',
        detail: 'The President appoints the Prime Minister, usually the leader of the strongest party, and the cabinet needs the confidence of the National Council. Fico’s fourth government is a coalition of Smer-SD, Hlas-SD and SNS formed in October 2023.',
      },
      {
        name: 'National Council',
        role: 'Makes the laws, controls the government',
        detail: 'A single chamber of 150 members elected every four years. It passes laws by simple majority, but constitutional changes need 90 votes, which is why the 2025 amendment needed votes from outside the coalition parties.',
      },
      {
        name: 'President',
        role: 'Head of state with a veto',
        detail: 'Directly elected, signs laws, appoints ministers and judges of the Constitutional Court and can return a law to parliament (parliament can override with 76 votes). Pellegrini has used this to refuse or dismiss ministers from the junior coalition party SNS.',
      },
      {
        name: 'Constitutional Court',
        role: 'Guards the Constitution',
        detail: 'Thirteen judges, appointed by the President from candidates chosen by parliament, who can strike down laws that breach the Constitution.',
      },
      {
        name: 'The EU and the courts',
        role: 'External checks',
        detail: 'Slovakia is bound by EU law and the European Court of Justice, which the 2025 constitutional amendment seeks to limit on cultural and ethical matters.',
      },
    ],
    source: { name: 'Constitution of the Slovak Republic (English translation, National Council)', url: 'https://www.nrsr.sk/web/Static/en-US/NRSR/Doc/constitution.pdf' },
  },
  parliament: {
    name: 'National Council (Národná rada)',
    seats: 150,
    lastElection: '30 September 2023',
    nextElection: 'By autumn 2027',
    source: PARLIAMENT,
    parties: [
      { short: 'Smer-SD', spectrum: -1, name: 'Direction – Social Democracy', seats: 42, color: '#c4413a', ideology: 'Left-wing nationalist, populist', inGovernment: true },
      { short: 'PS', spectrum: 1, name: 'Progressive Slovakia', seats: 32, color: '#2a9fd6', ideology: 'Liberal, pro-European' },
      { short: 'Hlas-SD', spectrum: -0.8, name: 'Voice – Social Democracy', seats: 27, color: '#8c2f39', ideology: 'Social democratic, conservative on social issues', inGovernment: true },
      { short: 'OĽaNO', spectrum: 1.5, name: 'Ordinary People and Independent Personalities', seats: 16, color: '#6f8f3a', ideology: 'Populist, conservative' },
      { short: 'KDH', spectrum: 1.8, name: 'Christian Democratic Movement', seats: 12, color: '#1f4e8c', ideology: 'Christian-democratic, conservative' },
      { short: 'SaS', spectrum: 2.2, name: 'Freedom and Solidarity', seats: 11, color: '#9dbf3a', ideology: 'Classical liberal, libertarian' },
      { short: 'SNS', spectrum: 2.6, name: 'Slovak National Party', seats: 10, color: '#20325b', ideology: 'Nationalist, right-wing', inGovernment: true },
    ],
  },
  ideas: [
    {
      title: 'Fico’s fourth government',
      text: 'Smer-SD, Hlas-SD and SNS won 79 of 150 seats in 2023 and governed together; defections from SNS and Hlas groups since then have made the working majority thin. In September 2026 President Pellegrini dismissed SNS environment minister Tomáš Taraba after SNS lawmakers backed an opposition no-confidence motion, and in October he refused to appoint another SNS nominee.',
    },
    {
      title: 'National identity above EU law',
      text: 'In September 2025 parliament passed a constitutional amendment by exactly 90 votes. It recognises only two sexes, limits adoption to married couples and says national law has priority over EU law in cultural and ethical matters. Critics say it clashes with EU rules.',
    },
    {
      title: 'Budget consolidation',
      text: 'To cut the 5.4% deficit of 2024, the government raised VAT in 2025 and adopted three consolidation packages worth about 4% of GDP over three years. S&P cut the rating one notch in April 2026 over weak growth and generous social transfers, including a 13th pension payment.',
    },
    {
      title: 'Russia, Ukraine and the EU',
      text: 'Slovakia has stopped sending state military aid to Ukraine, kept buying Russian oil and gas, and Fico has clashed with Brussels over sanctions and the Druzhba and gas transit routes, while staying in the EU, NATO and the euro.',
    },
    {
      title: 'Criminal law and media overhaul',
      text: 'Since 2024 the government has cut penalties for some financial crimes, abolished the special anti-corruption prosecutor and replaced public broadcaster RTVS with a new body, STVR, drawing protests and warnings from the EU.',
    },
  ],
  laws: [
    { topic: 'Same-sex marriage', status: 'banned', since: '2014', summary: 'The Constitution has defined marriage as a union between one man and one woman since a 2014 amendment. There are no registered partnerships, and a 2025 amendment limits adoption to married couples.', confidence: 'official' },
    { topic: 'Abortion', status: 'restricted', since: '1986', summary: 'Allowed on request up to 12 weeks, after counselling and a short mandatory reflection period. Later abortions are allowed only for medical reasons or serious foetal defects.', confidence: 'estimate' },
    { topic: "Women's rights", status: 'legal', since: '1992', summary: 'The Constitution guarantees equality of men and women. Slovakia has not ratified the Istanbul Convention on violence against women: parliament rejected it in 2020.', confidence: 'estimate' },
    { topic: 'Gender self-identification', status: 'banned', since: '2025', summary: 'The 2025 constitutional amendment declares two sexes, male and female, fixed at birth, and allows legal change only for serious reasons set by law. Before that, a change of recorded sex needed medical confirmation.', confidence: 'official' },
    { topic: 'Assisted dying', status: 'banned', summary: 'Euthanasia and assisted suicide are illegal. Doctors can refuse or withdraw futile treatment, but actively ending life is a crime.', confidence: 'estimate' },
    { topic: 'Drug possession', status: 'restricted', since: '2022', summary: 'Possession is a crime, but a 2022 amendment eased cannabis penalties: up to 1 year in prison for an amount of up to three doses and 2 years for up to ten. Courts may order treatment instead of prison. Medical cannabis is legal.', confidence: 'official' },
    { topic: 'Face coverings', status: 'legal', summary: 'There is no national ban on veils or face coverings in public. Some employers and schools set their own rules, and masks may be restricted at demonstrations.', confidence: 'estimate' },
    { topic: 'Citizenship', status: 'restricted', since: '2022', summary: 'Naturalisation needs 8 years of continuous permanent residence, Slovak language and a clean record; spouses of citizens need 5. Dual citizenship is mostly barred: acquiring another citizenship voluntarily means losing the Slovak one, except for those who lived 5 years in the foreign country since 2022.', confidence: 'official' },
    { topic: 'Family reunification', status: 'restricted', summary: 'Follows EU rules for non-EU residents: a spouse and minor children can join a legal resident who has stable income, housing and health insurance.', confidence: 'estimate' },
    { topic: 'Death penalty', status: 'banned', since: '1990', summary: 'Abolished in Czechoslovakia in 1990; the Slovak Constitution of 1992, as amended in 1999, forbids capital punishment.', confidence: 'official' },
  ],
  lawSources: [
    { name: 'Constitution of the Slovak Republic (English translation)', url: 'https://www.nrsr.sk/web/Static/en-US/NRSR/Doc/constitution.pdf' },
    { name: 'Al Jazeera: Slovak constitutional change promotes anti-LGBTQ ‘national identity’ (26 Sep 2025)', url: 'https://www.aljazeera.com/news/2025/9/26/slovak-constitutional-change-promotes-anti-lgbtq-national-identity' },
    { name: 'Wikipedia: Slovak nationality law', url: 'https://en.wikipedia.org/wiki/Slovak_nationality_law' },
    { name: 'The Slovak Spectator: milder punishments for marijuana come into effect (May 2022)', url: 'https://spectator.sme.sk/politics-and-society/c/milder-punishments-for-marijuana-come-in-effect' },
    { name: 'Wikipedia: Abortion in Slovakia', url: 'https://en.wikipedia.org/wiki/Abortion_in_Slovakia' },
    { name: 'Wikipedia: Euthanasia in Slovakia (legal status)', url: 'https://en.wikipedia.org/wiki/Euthanasia_laws_by_country' },
    { name: 'Rio Times: Slovakia politics explained, who holds power (28 Oct 2026)', url: 'https://www.riotimesonline.com/slovakia-politics-explained-who-holds-power-2026/' },
    { name: 'TASR: S&P lowers Slovakia’s rating to A (25 Apr 2026)', url: 'https://www.tasr.sk/tasr-clanok/TASR:2026042500000210' },
  ],
};
