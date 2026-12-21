import type { Politics, Source } from '../../types';
// Portraits from Wikimedia Commons (credits below)
import rinkevicsPortrait from './portraits/rinkevics.jpg';
import kulbergsPortrait from './portraits/kulbergs.jpg';

const PARLIAMENT: Source = {
  name: 'OSW: Latvian parliamentary election, historic victory for the United List (seats in the Saeima, 3 October 2026)',
  url: 'https://www.osw.waw.pl/en/publikacje/analyses/2026-10-06/latvian-parliamentary-election-historic-victory-united-list',
};

export const politics: Politics = {
  system: 'Parliamentary republic',
  systemDefinition:
    'The President is head of state, elected by the Saeima (not by voters) for four years, with limited powers: he proposes the Prime Minister, can return laws to parliament and can call a referendum to dissolve it. The Prime Minister and cabinet answer to the 100-seat Saeima, elected every four years by proportional vote with a 5% threshold.',
  headOfState: {
    title: 'President',
    name: 'Edgars Rinkēvičs',
    since: '8 July 2023',
    portrait: rinkevicsPortrait,
    portraitCredit: 'Stenbocki maja, CC BY 4.0, via Wikimedia Commons',
    bio: 'Born in 1973 in Jūrmala, he was Latvia’s Foreign Minister from 2011 to 2023 and the longest-serving in the EU. The Saeima elected him president in May 2023; he is the first openly gay head of state in the EU. He is a strong supporter of Ukraine and of NATO, and his four-year term ends in 2027.',
    wiki: 'https://en.wikipedia.org/wiki/Edgars_Rink%C4%93vi%C4%8Ds',
  },
  headOfGovernment: {
    title: 'Prime Minister',
    name: 'Andris Kulbergs',
    party: 'Independent (United List)',
    since: '28 May 2026',
    portrait: kulbergsPortrait,
    portraitCredit: 'Gints Ivuškāns, CC BY 4.0, via Wikimedia Commons',
    bio: 'Born in Riga in 1979, a businessman from the car-dealer and telecom sectors who led the car dealers’ association from 2006 and entered the Saeima in 2022 on the United List. He became Prime Minister on 28 May 2026 after Evika Siliņa’s coalition collapsed, won the October 2026 election with 41 of 100 seats, and formed a second cabinet with the National Alliance that parliament approved on 17 November 2026.',
    wiki: 'https://en.wikipedia.org/wiki/Andris_Kulbergs',
  },
  power: {
    holders: [
      {
        name: 'Prime Minister and cabinet',
        role: 'Run the country',
        detail: 'The President asks a politician to form a government, and the Saeima must approve it by majority vote. Coalitions of three to five parties are normal; Kulbergs’s second cabinet rests on just 51 of 100 seats, with tacit help from part of Latvia First.',
      },
      {
        name: 'The Saeima',
        role: 'Makes the laws, controls the government',
        detail: 'The 100-seat parliament, elected for four years from five regions with a 5% threshold. It elects the President and can remove a government by a vote of no confidence. Turnout in 2026 was a record low 51.5%.',
      },
      {
        name: 'The President',
        role: 'Head of state, a check on parliament',
        detail: 'Chosen by the Saeima for four years (at most two terms). Can return a law for reconsideration, as Rinkēvičs did with the Istanbul Convention withdrawal in 2025, and can propose dissolving the Saeima in a referendum.',
      },
      {
        name: 'Constitutional Court',
        role: 'Guards the Constitution',
        detail: 'Can annul laws and regulations that breach the Satversme (the 1922 Constitution) or human rights. Citizens can petition it directly.',
      },
      {
        name: 'Voters',
        role: 'Direct democracy at the edges',
        detail: 'Citizens can initiate laws and force referendums by collecting signatures; a referendum on a dissolved Saeima has to pass with a turnout threshold. Recognised non-citizens (about 9% of residents) cannot vote in national elections.',
      },
    ],
    source: { name: 'Constitution of Latvia (Satversme), English translation', url: 'https://likumi.lv/ta/en/en/id/57980' },
  },
  parliament: {
    name: 'Saeima',
    seats: 100,
    lastElection: '3 October 2026',
    nextElection: '2030',
    source: PARLIAMENT,
    parties: [
      { short: 'AS', spectrum: 1.2, name: 'United List', seats: 41, color: '#7a2e3a', ideology: 'Centre-right, regionalist, pro-business', inGovernment: true },
      { short: 'LPV', spectrum: 2.2, name: 'Latvia First', seats: 17, color: '#2f5f8a', ideology: 'Right-wing populist' },
      { short: 'SV/AJ', spectrum: 2.0, name: 'Sovereign Power / Young Latvians Alliance', seats: 15, color: '#c98b3a', ideology: 'Populist, sovereigntist' },
      { short: 'NA', spectrum: 2.7, name: 'National Alliance', seats: 10, color: '#8c3b2e', ideology: 'National-conservative', inGovernment: true },
      { short: 'P', spectrum: -1.8, name: 'Progressives', seats: 10, color: '#6aa84f', ideology: 'Social-liberal, green' },
      { short: 'JV', spectrum: 0.6, name: 'New Unity', seats: 7, color: '#d9b23d', ideology: 'Centrist, Christian-democratic heritage' },
    ],
  },
  ideas: [
    {
      title: 'A new prime minister wins big',
      text: 'Andris Kulbergs took office on 28 May 2026 after Evika Siliņa’s coalition collapsed in a row over a stray drone and was confirmed by 66 votes. In the 3 October election his United List won 41 of 100 seats, a result analysts called historic, and parliament approved his second cabinet on 17 November.',
    },
    {
      title: 'A one-seat majority',
      text: 'The coalition is the United List (41) plus the National Alliance (10): 51 seats. About seven of Latvia First’s 17 MPs have promised tacit support, but a few defections could bring the government down.',
    },
    {
      title: 'Defence first, deficit next',
      text: 'Defence spending is 4.73% of GDP and is due to pass 5% in 2027, while the deficit may exceed 3% of GDP. The government plans a public-administration reform and budget cuts, and to scrap the Ministry of Climate and Energy.',
    },
    {
      title: 'Istanbul Convention on hold',
      text: 'In October 2025 the Saeima voted to quit the convention against violence against women; President Rinkēvičs returned the law and it was shelved until the next parliament. The new Saeima, with a strong populist and nationalist presence, may revive it.',
    },
    {
      title: 'Presidential vote in 2027',
      text: 'Rinkēvičs’s first term ends in July 2027. The Saeima picks the President by secret ballot, so the coalition’s one-seat margin and the populist opposition will shape who wins.',
    },
    {
      title: 'Tighter migration and language rules',
      text: 'In June 2026 the Saeima backed stricter immigration rules, including limits on residence permits for Russian and Belarusian citizens, and raised penalties for breaking official-language requirements.',
    },
  ],
  laws: [
    { topic: 'Same-sex marriage', status: 'restricted', since: '2024', summary: 'Marriage is defined as a union of a man and a woman by Article 110 of the Constitution (2006). Registered partnerships, open to same-sex and different-sex couples, have existed since 1 July 2024 with most of marriage’s rights, but not adoption or inheritance rights.', confidence: 'official' },
    { topic: 'Abortion', status: 'restricted', summary: 'Allowed on request up to 12 weeks of pregnancy; later only for medical reasons or after rape, with limits that vary by case (up to 22 weeks in most grounds). Requires a doctor and, for minors, parental involvement.', confidence: 'estimate' },
    { topic: "Women's rights", status: 'legal', since: '1919', summary: 'Women have had the vote since the first elections of 1919, and the Constitution guarantees equal rights. Latvia has had female presidents and prime ministers; the pay gap and domestic violence remain problems.', confidence: 'official' },
    { topic: 'Gender self-identification', status: 'restricted', summary: 'No self-declaration. Changing legal gender needs a medical certificate that the person has had gender-affirming treatment, and the law does not define the procedure clearly, so courts have decided cases.', confidence: 'estimate' },
    { topic: 'Assisted dying', status: 'banned', summary: 'Euthanasia and assisted suicide are not legal. Doctors may withhold or stop treatment at a patient’s refusal, and palliative care is the only option.', confidence: 'estimate' },
    { topic: 'Drug possession', status: 'restricted', summary: 'Small amounts for personal use (for cannabis, up to 1 gram) are an administrative offence, with a fine of up to €280 or a warning; repeat offences within a year, or larger amounts, are criminal and can carry prison.', confidence: 'estimate' },
    { topic: 'Face coverings', status: 'legal', summary: 'No national ban. A 2017 government bill to ban face-covering clothing in public stalled in the Saeima; calls to revive it in July 2026 did not become law.', confidence: 'official' },
    { topic: 'Citizenship', status: 'restricted', summary: 'Naturalisation needs five years of permanent residence, a Latvian language exam, a history and constitution test and an oath. Dual citizenship is allowed only for people from the EU, NATO or similar states and some exiles. Children of recognised non-citizens born in Latvia since 2020 get citizenship automatically.', confidence: 'estimate' },
    { topic: 'Family reunification', status: 'restricted', summary: 'Citizens and residents can bring spouses and minor children, but the sponsor must prove income and housing, and a new immigration law passed in 2026 tightens security checks and language requirements.', confidence: 'estimate' },
    { topic: 'Death penalty', status: 'banned', since: '2012', summary: 'The last execution was in 1996. Latvia abolished the death penalty in peacetime in 1999 and for all crimes in 2012, when it ratified Protocol 13 to the European Convention on Human Rights.', confidence: 'official' },
  ],
  lawSources: [
    { name: 'Constitution of Latvia (Satversme), English translation', url: 'https://likumi.lv/ta/en/en/id/57980' },
    { name: 'Wikipedia: LGBTQ rights in Latvia', url: 'https://en.wikipedia.org/wiki/LGBTQ_rights_in_Latvia' },
    { name: 'Wikipedia: Cannabis in Latvia', url: 'https://en.wikipedia.org/wiki/Cannabis_in_Latvia' },
    { name: 'Saeima: votes in favour of withdrawal from the Istanbul Convention (Oct 2025)', url: 'https://www.saeima.lv/en/news/saeima-news/35170-saeima-votes-in-favour-of-latvia-s-withdrawal-from-the-istanbul-convention' },
    { name: 'Saeima: draft law on withdrawal returned to committee for reconsideration', url: 'https://m.saeima.lv/en/news/saeima-news/35190-draft-law-on-latvia-s-withdrawal-from-the-istanbul-convention-returned-to-the-foreign-affairs-committee-for-reconsideration' },
    { name: 'Jauns.lv: face-covering ban not in force (8 Jul 2026)', url: 'https://jauns.lv/raksts/zinas/717850-riga-pamanita-sieviete-seju-aizsedzosa-terpa-vai-latvija-to-drikst-aizliegt' },
    { name: 'Saeima: stricter immigration regulation (2026)', url: 'https://www.saeima.lv/en/news/saeima-news/35970-saeima-supports-stricter-immigration-regulation' },
    { name: 'OSW: Latvia, new government, same prime minister (20 Nov 2026)', url: 'https://www.osw.waw.pl/en/publikacje/analyses/2026-11-20/latvia-new-government-same-prime-minister-kulbergss-second-cabinet' },
    { name: 'Kase.gov.lv: S&P, Moody’s and Fitch rating notices', url: 'https://www.kase.gov.lv/en/news/sp-global-affirmed-latvias-credit-rating-stable-0' },
  ],
};
