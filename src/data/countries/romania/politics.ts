import type { Politics, Source } from '../../types';
// Portraits from Wikimedia Commons (the photos used on each English Wikipedia article)
import danPortrait from './portraits/nicusor-dan.jpg';
import niculescuPortrait from './portraits/niculescu.jpg';

const PARLIAMENT: Source = {
  name: 'Wikipedia: 2024 Romanian parliamentary election (seats won in the Chamber of Deputies, 1 December 2024)',
  url: 'https://en.wikipedia.org/wiki/2024_Romanian_parliamentary_election',
};

export const politics: Politics = {
  system: 'Semi-presidential republic',
  systemDefinition:
    'A directly elected President (five-year term, at most two terms) is head of state, picks the Prime Minister after consulting parties, sits on the Supreme Defence Council and speaks for Romania in the EU. The Prime Minister and cabinet run the government but need the confidence of Parliament, which has two chambers: a Chamber of Deputies (331 seats) and a Senate (136). Presidents can be suspended by Parliament and removed by referendum. The Constitutional Court rules on laws and elections, and in December 2024 it annulled the first round of the presidential election.',
  headOfState: {
    title: 'President',
    name: 'Nicușor Dan',
    since: '26 May 2025',
    portrait: danPortrait,
    portraitCredit: 'U.S. Embassy Romania, public domain, via Wikimedia Commons',
    bio: 'A mathematician and anti-corruption activist, born in Făgăraș in 1969. He founded the Save Bucharest Association, a forerunner of the USR party, and was Mayor of Bucharest from 2020 to 2025. He won the presidency in the 18 May 2025 run-off against the nationalist George Simion, and has named four prime-ministerial nominees since the Bolojan government fell in 2026.',
    wiki: 'https://en.wikipedia.org/wiki/Nicu%C8%99or_Dan',
  },
  headOfGovernment: {
    title: 'Prime Minister',
    name: 'Luca Niculescu',
    party: 'Independent (PSD and technocrat minority cabinet)',
    since: '20 October 2026',
    portrait: niculescuPortrait,
    portraitCredit: 'gov.ro (Romanian Government), reuse with attribution, via Wikimedia Commons',
    bio: 'A career diplomat and former journalist, aged 55, with no party. President Dan chose him on 5 October 2026 after three earlier nominees failed. Parliament backed his minority cabinet of Social Democrats and non-party experts by 280 votes to 58 on 20 October, ending nearly six months without a government. The National Liberals back him to 1 March 2027 and the Hungarian alliance (UDMR) for six months, without joining.',
    wiki: 'https://en.wikipedia.org/wiki/Luca_Niculescu',
  },
  power: {
    holders: [
      {
        name: 'President',
        role: 'Head of state, appoints the Prime Minister',
        detail: 'Elected directly for five years. Sets foreign and defence policy with the government, names the Prime Minister after consulting parties, and can send laws back or to the Constitutional Court. Since 2025 Nicușor Dan has used that role to push technocratic cabinets.',
      },
      {
        name: 'Prime Minister and cabinet',
        role: 'Run the country',
        detail: 'Need a majority vote of confidence in a joint sitting of both chambers. Luca Niculescu’s cabinet is a minority: PSD ministers plus experts, kept alive by PNL and UDMR votes.',
      },
      {
        name: 'Parliament',
        role: 'Makes the laws, controls the government',
        detail: 'Chamber of Deputies (331) and Senate (136), elected together by proportional vote every four years. Motions of no confidence need an absolute majority, and one removed the previous Bolojan cabinet in May 2026.',
      },
      {
        name: 'Constitutional Court',
        role: 'Guards the Constitution and elections',
        detail: 'Nine judges, three each named by the President, the Chamber and the Senate. It annulled the November 2024 presidential first round after allegations of foreign interference and a social-media campaign for the winner, and has the last word on laws and referendums.',
      },
      {
        name: 'Parties and the European Union',
        role: 'Coalition brokers and the budget watchdog',
        detail: 'PSD, PNL, USR, UDMR and the nationalist AUR decide who governs; the EU Commission’s excessive-deficit procedure and recovery-fund money set the limits of what the cabinet can spend.',
      },
    ],
    source: { name: 'Constitution of Romania (English translation)', url: 'https://www.ccr.ro/en/constitution-of-romania/' },
  },
  parliament: {
    name: 'Chamber of Deputies',
    seats: 331,
    lastElection: '1 December 2024',
    nextElection: '2028',
    source: PARLIAMENT,
    parties: [
      { short: 'PSD', spectrum: -1.2, name: 'Social Democratic Party', seats: 86, color: '#e2231a', ideology: 'Social democratic, socially conservative', inGovernment: true },
      { short: 'AUR', spectrum: 3, name: 'Alliance for the Union of Romanians', seats: 63, color: '#f2b705', ideology: 'Far-right, national-conservative' },
      { short: 'PNL', spectrum: 1.3, name: 'National Liberal Party', seats: 49, color: '#f2c200', ideology: 'Liberal-conservative, centre-right' },
      { short: 'USR', spectrum: 0.4, name: 'Save Romania Union', seats: 40, color: '#00a3e0', ideology: 'Liberal, anti-corruption, pro-EU' },
      { short: 'SOS', spectrum: 2.8, name: 'S.O.S. Romania', seats: 28, color: '#6b6b6b', ideology: 'Far-right, nationalist' },
      { short: 'POT', spectrum: 2.5, name: 'Party of Young People', seats: 24, color: '#7a3b8f', ideology: 'Right-wing populist' },
      { short: 'UDMR', spectrum: 0.8, name: 'Democratic Alliance of Hungarians in Romania', seats: 22, color: '#2f8f4e', ideology: 'Hungarian minority, centre-right' },
      { short: 'Minorities', spectrum: 0, name: 'National minority groups', seats: 19, color: '#9a7f6a', ideology: 'One reserved seat per recognised minority' },
    ],
  },
  ideas: [
    {
      title: 'Six months without a government',
      text: 'The Bolojan cabinet fell to a no-confidence motion in May 2026 after PSD and AUR joined forces against its tax rises and pay and pension freezes. Three nominees failed before President Dan named Luca Niculescu, and Parliament approved his minority cabinet on 20 October with 280 votes.',
    },
    {
      title: 'The deficit',
      text: 'The 2025 deficit was 7.8% of GDP, the EU’s largest. The cabinet’s first job is a 2027 budget that cuts it, with the EU’s excessive-deficit procedure and rating agencies watching: S&P and Fitch both have BBB− on negative outlook, one step above junk.',
    },
    {
      title: 'The annulled election',
      text: 'In December 2024 the Constitutional Court cancelled the presidential first round won by Călin Georgescu, citing a TikTok campaign and suspected foreign interference. The vote was rerun in May 2025; AUR leader George Simion lost the run-off to Nicușor Dan.',
    },
    {
      title: 'Far right on the rise',
      text: 'AUR, SOS and POT together took about 115 of 331 seats in 2024. AUR alone is the second-largest group.',
    },
    {
      title: 'Euro, Schengen and Ukraine',
      text: 'Romania joined Schengen in full on 1 January 2025 (land borders included). It has no date for the euro and hosts a large NATO base at Mihail Kogălniceanu, with Black Sea drone and mine threats from the war in Ukraine.',
    },
  ],
  laws: [
    { topic: 'Same-sex marriage', status: 'banned', since: '2011', summary: 'The Civil Code bans same-sex marriage and civil partnerships and does not recognise those concluded abroad. The ECHR (Buhuceanu v Romania, 2023) said the state must offer some legal recognition, and the EU Court of Justice ruled in November 2025 that marriages concluded in another EU state must be recognised; how Romania will apply it in practice is still unsettled.', confidence: 'official' },
    { topic: 'Abortion', status: 'restricted', since: '1989', summary: 'Legal on request up to 14 weeks; later only for risks to the woman’s health or life, or serious fetal malformation. The Ceaușescu-era ban was repealed on 26 December 1989. Access is hard in practice: many public hospitals refuse.', confidence: 'official' },
    { topic: "Women's rights", status: 'legal', since: '1991', summary: 'The Constitution of 1991 guarantees equality before the law. Law 202/2002 sets out equal opportunities, but women hold only a minority of parliamentary seats and the pay gap and domestic violence remain problems.', confidence: 'official' },
    { topic: 'Gender self-identification', status: 'restricted', since: '2021', summary: 'A change of legal gender needs a court decision; there is no clear administrative procedure. In X and Y v Romania (2021) the ECHR found that the country’s requirement of surgery and the lack of procedure violated privacy rights.', confidence: 'official' },
    { topic: 'Assisted dying', status: 'banned', summary: 'Euthanasia and assisted suicide are crimes (Criminal Code, murder at the victim’s request and determining or facilitating suicide). Palliative care is limited.', confidence: 'estimate' },
    { topic: 'Drug possession', status: 'banned', since: '2000', summary: 'Possession of illegal drugs for personal use is a crime under Law 143/2000, punishable by prison or a fine, though courts can waive punishment for first offences. Medical cannabis was legalised in 2023.', confidence: 'estimate' },
    { topic: 'Face coverings', status: 'legal', summary: 'Romania has no national ban on face-covering veils in public; a bill to ban them has been proposed but not passed. Faces may be required to be uncovered for identification.', confidence: 'estimate' },
    { topic: 'Citizenship', status: 'restricted', since: '1991', summary: 'Naturalisation takes 8 years of legal residence (5 for spouses of citizens), a language and Constitution test, and a clean record. Dual nationality is allowed, and people whose ancestors held Romanian citizenship, notably in Moldova and Ukraine, can regain it.', confidence: 'estimate' },
    { topic: 'Family reunification', status: 'restricted', since: '2002', summary: 'Non-EU residents can bring a spouse and minor children once they have a legal-residence permit valid for at least a year, enough income and housing; the process is slow. EU citizens’ families follow the EU free-movement rules.', confidence: 'estimate' },
    { topic: 'Death penalty', status: 'banned', since: '1989', summary: 'Abolished on 7 January 1990, after the revolution; the last executions were of Nicolae and Elena Ceaușescu on 25 December 1989. Article 22 of the 1991 Constitution forbids it.', confidence: 'official' },
  ],
  lawSources: [
    { name: 'Constitution of Romania (English translation, Constitutional Court)', url: 'https://www.ccr.ro/en/constitution-of-romania/' },
    { name: 'ILGA-Europe: Buhuceanu and Ciobotaru v. Romania', url: 'https://www.ilga-europe.org/case-law/buhuceanu-and-ciobotaru-v-romania/' },
    { name: 'ILGA-Europe: Q&A on the 2025 EU Court of Justice ruling on same-sex marriages', url: 'https://www.ilga-europe.org/blog/qa-everything-you-want-to-know-about-the-recent-ruling-on-recognition-of-same-sex-marriages-in-the-eu/' },
    { name: 'Wikipedia: Abortion in Romania', url: 'https://en.wikipedia.org/wiki/Abortion_in_Romania' },
    { name: 'Wikipedia: Romanian nationality law', url: 'https://en.wikipedia.org/wiki/Romanian_nationality_law' },
    { name: 'Wikipedia: Burqa by country', url: 'https://en.wikipedia.org/wiki/Burqa_by_country' },
    { name: 'Jurist: Romania dispatch, vote ends months-long government formation crisis (Oct 2026)', url: 'https://www.jurist.org/news/2026/10/romania-dispatch-parliamentary-vote-ends-months-long-government-formation-crisis/' },
    { name: 'Euronews: Luca Niculescu and cabinet sworn in (21 Oct 2026)', url: 'https://www.euronews.com/2026/10/21/new-romanian-prime-minister-luca-niculescu-and-cabinet-members-sworn-in' },
    { name: 'AGERPRES: S&P affirms Romania at BBB- (Oct 2026)', url: 'https://agerpres.ro/english/2026/10/03/standard-poor-s-affirms-romania-bbb--a-3-ratings-outlook-negative--1599689' },
  ],
};
