import type { Politics, Source } from '../../types';
// Portraits from Wikimedia Commons
import frederikPortrait from './portraits/frederik-x.jpg';
import frederiksenPortrait from './portraits/frederiksen.jpg';

const PARLIAMENT: Source = {
  name: 'Wikipedia: 2026 Danish general election (seats in the Folketing, 24 March 2026)',
  url: 'https://en.wikipedia.org/wiki/2026_Danish_general_election',
};

export const politics: Politics = {
  system: 'Parliamentary constitutional monarchy',
  systemDefinition:
    'A hereditary king or queen is head of state with ceremonial powers; the Prime Minister and cabinet answer to the elected one-chamber Folketing (179 seats, of which 4 are for Greenland and the Faroe Islands). No party has had a majority in over a century, so Denmark is run by coalitions or minority governments that bargain for support case by case. The Kingdom also includes self-governing Greenland and the Faroe Islands.',
  headOfState: {
    title: 'King of Denmark',
    name: 'Frederik X',
    since: '14 January 2024',
    portrait: frederikPortrait,
    portraitCredit: 'Finnish Government, CC BY 2.0, via Wikimedia Commons',
    bio: 'Born in 1968, he became king when his mother Margrethe II abdicated on 14 January 2024, the first Danish abdication in nearly 900 years. He served in the navy, army and air force, studied at Aarhus and Harvard, and married the Australian Mary Donaldson in 2004. Their eldest child, Prince Christian, is heir apparent.',
    wiki: 'https://en.wikipedia.org/wiki/Frederik_X',
  },
  headOfGovernment: {
    title: 'Prime Minister',
    name: 'Mette Frederiksen',
    party: 'Social Democrats (centre-left coalition)',
    since: '27 June 2019',
    portrait: frederiksenPortrait,
    portraitCredit: 'Christian Ursilva, CC BY-SA 4.0, via Wikimedia Commons',
    bio: 'Social Democrat leader since 2015 and, at 41, the youngest Prime Minister in Danish history when she took office. After the 24 March 2026 election cost her party seats, 69 days of record-long talks produced her third cabinet on 3 June 2026, a centre-left minority government with the Green Left, the Moderates and the Social Liberals. She gained support for standing up to President Trump’s demands over Greenland.',
    wiki: 'https://en.wikipedia.org/wiki/Mette_Frederiksen',
  },
  power: {
    holders: [
      {
        name: 'Prime Minister and cabinet',
        role: 'Run the country',
        detail: 'Appointed by the monarch after a round of talks led by a formateur chosen by the parties. A cabinet need only avoid a majority against it, so minority governments are normal. The 2026 cabinet has 21 ministers, 11 of them women.',
      },
      {
        name: 'The Folketing',
        role: 'Makes the laws, controls the government',
        detail: 'One chamber of 179 members elected for up to four years by proportional vote with a 2% threshold; 175 seats are in Denmark proper, plus two each for Greenland and the Faroe Islands. A bill can be put to a referendum if a third of members demand it.',
      },
      {
        name: 'Support parties',
        role: 'Decide whether a minority cabinet survives',
        detail: 'The 2026 government holds 82 of 179 seats and relies on the Red–Green Alliance and the Alternative, plus the Faroese and Greenlandic members, to pass its budgets.',
      },
      {
        name: 'The King',
        role: 'Head of state, a symbol',
        detail: 'Signs laws, opens the Folketing and appoints governments on the advice of the parties. He holds no real executive power and the monarchy is hereditary since the 1953 Act of Succession.',
      },
      {
        name: 'Supreme Court',
        role: 'Judges the highest cases and reviews laws',
        detail: 'A court president and 18 judges, appointed by the monarch on the Justice Minister’s recommendation through an independent council. The court can overturn laws that breach the Constitution, though it rarely does.',
      },
    ],
    source: { name: 'The Constitutional Act of Denmark (English translation, Folketing)', url: 'https://www.thedanishparliament.dk/en/democracy/the-constitutional-act-of-denmark' },
  },
  parliament: {
    name: 'Folketing',
    seats: 179,
    lastElection: '24 March 2026',
    nextElection: 'By 2030',
    source: PARLIAMENT,
    parties: [
      { short: 'A', spectrum: -1.3, name: 'Social Democrats', seats: 38, color: '#c4413a', ideology: 'Social democratic, centre-left', inGovernment: true },
      { short: 'F', spectrum: -2, name: 'Green Left (SF)', seats: 20, color: '#d6197c', ideology: 'Green, democratic socialist', inGovernment: true },
      { short: 'V', spectrum: 1.4, name: 'Venstre', seats: 18, color: '#1d5fa8', ideology: 'Liberal, centre-right' },
      { short: 'I', spectrum: 2, name: 'Liberal Alliance', seats: 16, color: '#f0a41f', ideology: 'Classical liberal, libertarian' },
      { short: 'O', spectrum: 2.8, name: 'Danish People’s Party', seats: 16, color: '#233a6a', ideology: 'National-conservative, anti-immigration' },
      { short: 'M', spectrum: 0.2, name: 'Moderates', seats: 14, color: '#8a64b0', ideology: 'Centrist, liberal', inGovernment: true },
      { short: 'C', spectrum: 1.7, name: 'Conservative People’s Party', seats: 13, color: '#2f6b5a', ideology: 'Conservative' },
      { short: 'Ø', spectrum: -3, name: 'Red–Green Alliance', seats: 11, color: '#9c1218', ideology: 'Eco-socialist, far-left' },
      { short: 'B', spectrum: -0.6, name: 'Social Liberals', seats: 10, color: '#6aa84f', ideology: 'Social-liberal, centre', inGovernment: true },
      { short: 'Æ', spectrum: 2.5, name: 'Denmark Democrats', seats: 10, color: '#4a6a9c', ideology: 'Right-wing populist, anti-immigration' },
      { short: 'Å', spectrum: -2.4, name: 'The Alternative', seats: 5, color: '#3f8f46', ideology: 'Green, progressive' },
      { short: 'H', spectrum: 3, name: 'Citizens’ Party', seats: 4, color: '#6b6b5a', ideology: 'Right-wing populist, libertarian' },
    ],
  },
  ideas: [
    {
      title: 'A record 69 days to form a government',
      text: 'The 24 March 2026 election left neither bloc with a majority, and the Moderates held the balance. After a failed attempt by Venstre leader Troels Lund Poulsen, Frederiksen formed a four-party centre-left minority cabinet on 3 June 2026, after the longest talks in Danish history.',
    },
    {
      title: 'Greenland and the United States',
      text: 'President Trump’s demands to take over Greenland, and a 2026 crisis over them, put Denmark’s foreign policy at the centre of the campaign. Frederiksen’s refusal to bargain gave her party a boost, but it still lost seats, its lowest vote share (21.9%) since 1903.',
    },
    {
      title: 'Defence and security',
      text: 'Denmark has raised defence spending sharply since Russia’s 2022 invasion of Ukraine, ended its opt-out from EU defence cooperation by referendum in 2022, and has been buying long-range air-defence and naval systems.',
    },
    {
      title: 'Animal welfare and farming',
      text: 'After a campaign dubbed the “pig election”, the new government agreed to end routine tail docking and extreme breeding of pigs, cut the nitrate limit in drinking water, and dissolve the farming ministry, splitting its work among five others.',
    },
    {
      title: 'Strict migration policy',
      text: 'Denmark has some of Europe’s tightest immigration rules, including the 24-year rule for spouse reunification, a ban on face coverings, and a push for “zero asylum seekers”. The Danish People’s Party and Denmark Democrats want to go further after their 2026 gains.',
    },
  ],
  laws: [
    { topic: 'Same-sex marriage', status: 'legal', since: '2012', summary: 'Denmark created the world’s first registered partnerships for same-sex couples in 1989 and opened full marriage, including church weddings, on 15 June 2012.', confidence: 'official' },
    { topic: 'Abortion', status: 'legal', since: '2025', summary: 'Allowed on request up to the end of the 18th week of pregnancy (raised from 12 weeks on 1 June 2025); later only in exceptional cases. Parental consent is needed only under age 15.', confidence: 'official' },
    { topic: "Women's rights", status: 'legal', since: '1915', summary: 'Women won the vote in 1915 under the revised Constitution. Equal pay and equal treatment are guaranteed by law, and a Gender Equality Act has been in force since 2000.', confidence: 'official' },
    { topic: 'Gender self-identification', status: 'legal', since: '2014', summary: 'Since 1 September 2014 adults can change their legal gender by a declaration followed by a six-month reflection period; no diagnosis, hormones or surgery are required.', confidence: 'official' },
    { topic: 'Assisted dying', status: 'banned', summary: 'Euthanasia and assisted suicide are illegal. Patients may refuse or stop treatment (passive euthanasia is allowed under the Patients’ Rights Act) and receive palliative care. Parliament has several times rejected proposals to legalise assisted dying.', confidence: 'estimate' },
    { topic: 'Drug possession', status: 'banned', summary: 'Possession of cannabis and other drugs for personal use is a crime punished by fines, which police can issue on the spot. Copenhagen’s Christiania district is a tolerated cannabis market but not legal. Medical cannabis is available through a pilot scheme.', confidence: 'estimate' },
    { topic: 'Face coverings', status: 'banned', since: '2018', summary: 'Since 1 August 2018 covering the face in public places is banned, which effectively covers the burqa and niqab; the fine is DKK 1,000 and DKK 10,000 for repeat offences.', confidence: 'estimate' },
    { topic: 'Citizenship', status: 'restricted', since: '2015', summary: 'Naturalisation needs 9 years of continuous residence (the last 2 with permanent residence), passing the Danish language and citizenship tests, and a clean record; Parliament passes every naturalisation list by law. Dual nationality has been allowed since 1 September 2015.', confidence: 'official' },
    { topic: 'Family reunification', status: 'restricted', since: '2002', summary: 'Both spouses must be at least 24 (the 24-year rule), have a stronger attachment to Denmark than elsewhere, hold 20 m² of housing per person, post a bank guarantee, and not have received welfare in the previous year. Reunification is allowed only after two years of residence for some groups.', confidence: 'official' },
    { topic: 'Death penalty', status: 'banned', since: '1978', summary: 'Abolished for ordinary crimes in 1930 and for all crimes in 1978; the last execution was in 1950 after the wartime treason trials.', confidence: 'official' },
  ],
  lawSources: [
    { name: 'Wikipedia: 2026 Danish general election', url: 'https://en.wikipedia.org/wiki/2026_Danish_general_election' },
    { name: 'Wikipedia: Frederiksen III Cabinet', url: 'https://en.wikipedia.org/wiki/Frederiksen_III_Cabinet' },
    { name: 'Wikipedia: LGBT rights in Denmark', url: 'https://en.wikipedia.org/wiki/LGBT_rights_in_Denmark' },
    { name: 'Wikipedia: Abortion in Denmark', url: 'https://en.wikipedia.org/wiki/Abortion_in_Denmark' },
    { name: 'Wikipedia: Euthanasia law', url: 'https://en.wikipedia.org/wiki/Euthanasia_law' },
    { name: 'Wikipedia: Islam in Denmark', url: 'https://en.wikipedia.org/wiki/Islam_in_Denmark' },
    { name: 'Wikipedia: Capital punishment in Denmark', url: 'https://en.wikipedia.org/wiki/Capital_punishment_in_Denmark' },
    { name: 'Wikipedia: Cannabis in Denmark', url: 'https://en.wikipedia.org/wiki/Cannabis_in_Denmark' },
    { name: 'Wikipedia: Danish nationality law', url: 'https://en.wikipedia.org/wiki/Danish_nationality_law' },
    { name: 'Wikipedia: Immigration to Denmark', url: 'https://en.wikipedia.org/wiki/Immigration_to_Denmark' },
    { name: 'CIA World Factbook (final edition, Jan 2026): Denmark', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/da.json' },
  ],
};
