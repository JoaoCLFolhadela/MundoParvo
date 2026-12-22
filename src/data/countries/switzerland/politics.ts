import type { Politics, Source } from '../../types';
// Portrait from Wikimedia Commons (the photo used on the English Wikipedia article)
import parmelinPortrait from './portraits/parmelin.jpg';

const PARLIAMENT: Source = {
  name: 'Swiss Parliament, National Council',
  url: 'https://www.parlament.ch/en/organe/national-council',
};

const parmelin = {
  since: '1 January 2026',
  portrait: parmelinPortrait,
  portraitCredit: 'Schweizerische Bundeskanzlei, via Wikimedia Commons (File:Guy Parmelin (2026) (cropped).jpg)',
  bio: 'Farmer, winemaker and Swiss People’s Party (SVP) politician from Vaud. Federal Councillor since 2016 and head of the economy department; he was also President in 2021. The Federal Assembly elected Ignazio Cassis (FDP) as President for 2027 on 9 December 2026.',
  wiki: 'https://en.wikipedia.org/wiki/Guy_Parmelin',
};

export const politics: Politics = {
  system: 'Federal directorial republic, direct democracy',
  systemDefinition:
    'A federation of 26 cantons governed by a seven-member Federal Council that shares power equally and chooses a President from among its own members for one year. The President chairs meetings and represents the country but has no extra powers. Voters can overturn laws and change the constitution by referendum.',
  headOfState: {
    title: 'President of the Confederation',
    name: 'Guy Parmelin',
    ...parmelin,
  },
  headOfGovernment: {
    title: 'President of the Federal Council',
    name: 'Guy Parmelin',
    party: 'SVP (Swiss People’s Party)',
    ...parmelin,
  },
  power: {
    holders: [
      {
        name: 'Federal Council',
        role: 'Collective government and head of state',
        detail: 'Seven equal ministers from the four biggest parties (SVP 2, SP 2, FDP 2, Centre 1), elected by parliament for four years and not removable by it. They decide together; the yearly President is only first among equals.',
      },
      {
        name: 'Federal Assembly',
        role: 'Makes laws, elects the government and judges',
        detail: 'Two chambers: the 200-seat National Council and the 46-seat Council of States (two per canton, one per half-canton). Both must agree. It elects the Federal Council and the federal judges.',
      },
      {
        name: 'Voters',
        role: 'The final say',
        detail: 'Four times a year citizens vote on referendums and initiatives. 50,000 signatures force a vote on a new law; 100,000 can put a constitutional change to the ballot. Constitutional changes also need a majority of cantons.',
      },
      {
        name: 'Cantons',
        role: 'Run most of daily life',
        detail: 'Each of the 26 cantons has its own constitution, parliament, police, schools, hospitals and taxes. The Confederation only has the powers the constitution gives it.',
      },
      {
        name: 'Federal Supreme Court',
        role: 'Applies the law, cannot strike down federal laws',
        detail: 'Sits in Lausanne. It checks cantonal laws against the constitution but must apply federal laws even if it thinks them unconstitutional.',
      },
    ],
    source: { name: 'Swiss Federal Constitution', url: 'https://www.fedlex.admin.ch/eli/cc/1999/404/en' },
  },
  parliament: {
    name: 'National Council (Federal Assembly)',
    seats: 200,
    lastElection: '22 October 2023',
    nextElection: '24 October 2027',
    source: PARLIAMENT,
    parties: [
      { short: 'SVP', spectrum: 2.5, name: 'Swiss People’s Party', seats: 62, color: '#3f7d3a', ideology: 'National-conservative, right-wing populist', inGovernment: true },
      { short: 'SP', spectrum: -2, name: 'Social Democratic Party', seats: 41, color: '#d6334a', ideology: 'Social democratic, centre-left', inGovernment: true },
      { short: 'Mitte', spectrum: 0.4, name: 'The Centre', seats: 29, color: '#e08a1e', ideology: 'Christian-democratic, centrist', inGovernment: true },
      { short: 'FDP', spectrum: 1.5, name: 'FDP.The Liberals', seats: 28, color: '#1c5fa8', ideology: 'Classical liberal, centre-right', inGovernment: true },
      { short: 'Greens', spectrum: -2.7, name: 'Green Party', seats: 23, color: '#6aa84f', ideology: 'Green, left', },
      { short: 'GLP', spectrum: -0.1, name: 'Green Liberal Party', seats: 10, color: '#a5c735', ideology: 'Liberal, environmentalist' },
      { short: 'EVP', spectrum: 0.2, name: 'Evangelical People’s Party', seats: 2, color: '#e8c63b', ideology: 'Protestant, social-conservative' },
      { short: 'EDU', spectrum: 3, name: 'Federal Democratic Union', seats: 2, color: '#7a3a8a', ideology: 'Christian-fundamentalist, right' },
      { short: 'MCG', spectrum: 2.2, name: 'Geneva Citizens’ Movement', seats: 2, color: '#2a9fa5', ideology: 'Regional populist (Geneva)' },
      { short: 'Lega', spectrum: 2.4, name: 'Ticino League', seats: 1, color: '#2e4a86', ideology: 'Regional populist (Ticino)' },
    ],
  },
  ideas: [
    {
      title: 'Direct democracy',
      text: 'Citizens vote several times a year on laws and constitutional changes. A law can be put to the vote with 50,000 signatures in 100 days; a constitutional initiative needs 100,000 in 18 months.',
    },
    {
      title: 'Concordance',
      text: 'The four biggest parties share the seven government seats (the "magic formula" of 2-2-2-1 since 2003). There is no governing coalition and no opposition party; the cabinet is not removable by a no-confidence vote.',
    },
    {
      title: 'Neutrality',
      text: 'Armed neutrality since 1815, kept out of the UN until 2002 and out of the EU. The country still joined EU sanctions on Russia and debates how far neutrality goes.',
    },
    {
      title: 'Federalism and small government',
      text: 'Cantons and municipalities hold most powers and tax. A constitutional "debt brake" keeps federal spending in line with revenue.',
    },
    {
      title: 'Bilateral path with the EU',
      text: 'Switzerland is outside the EU and the EEA but ties itself to the single market by a web of bilateral treaties. A new package was negotiated in 2024; parliament and, probably, voters will decide on it.',
    },
    {
      title: 'Immigration and population',
      text: 'With 27% foreign residents, migration and housing are the main fights between the SVP (the largest party since 1999) and the left and business.',
    },
  ],
  laws: [
    { topic: 'Same-sex marriage', status: 'legal', since: '2022', summary: 'Marriage opened to same-sex couples on 1 July 2022 after a 64.1% yes vote in September 2021; joint adoption and access to sperm donation for female couples are included.', confidence: 'official' },
    { topic: 'Abortion', status: 'legal', since: '2002', summary: 'On request in the first 12 weeks after the last period (a 72.2% vote in 2002); later only on medical grounds.', confidence: 'official' },
    { topic: "Women's rights", status: 'legal', since: '1981', summary: 'Women got the federal vote only in 1971 (Appenzell Innerrhoden resisted until a court forced it in 1990). Equal rights are in the constitution since 1981; the Gender Equality Act is from 1996.', confidence: 'official' },
    { topic: 'Gender self-identification', status: 'legal', since: '2022', summary: 'Since 1 January 2022 adults change legal sex and first name by declaring it at the civil registry office, with no medical step. Minors need parental consent.', confidence: 'official' },
    { topic: 'Assisted dying', status: 'restricted', since: '1942', summary: 'Assisting a suicide is legal when the helper has no selfish motive (Criminal Code, Art. 115); active euthanasia is a crime. Groups such as Dignitas and Exit operate, and foreigners may come for it.', confidence: 'official' },
    { topic: 'Drug possession', status: 'restricted', since: '2013', summary: 'Use and possession remain offences, but adults who carry up to 10 g of cannabis for personal use pay a CHF 100 fine without trial. Heroin-assisted treatment is run by the state; pilot trials of regulated cannabis sales began in 2023.', confidence: 'official' },
    { topic: 'Face coverings', status: 'banned', since: '2021', summary: 'A popular initiative (51.2% yes, March 2021) put a ban on covering the face in public places in the constitution, with exemptions for health, safety, weather and customs. Ticino and St Gallen had it earlier. The federal law took effect on 1 January 2025, with fines of up to CHF 1,000.', confidence: 'official' },
    { topic: 'Citizenship', status: 'restricted', since: '2018', summary: 'Ordinary naturalisation takes 10 years of residence and a C permit (years at 8–18 count double). The cantons and municipality also vote on each application. Birth in Switzerland gives no citizenship (descent applies).', confidence: 'official' },
    { topic: 'Family reunification', status: 'restricted', since: '2008', summary: 'Spouses and children under 18 of Swiss citizens and C-permit holders can join them, normally within five years; for other permits it is only granted at discretion and under conditions on housing and income.', confidence: 'official' },
    { topic: 'Death penalty', status: 'banned', since: '1942', summary: 'Abolished for civil crimes in 1942 and for military law in 1992; the 1999 constitution bans it outright.', confidence: 'official' },
  ],
  lawSources: [
    { name: 'Federal Office of Justice: ban on covering the face', url: 'https://www.bj.admin.ch/bj/en/home/gesellschaft/archiv/verhuellungsverbot.html' },
    { name: 'Federal Council: members and presidency 2026 and 2027', url: 'https://www.admin.ch/en/members-federal-council' },
    { name: 'FDFA: Presidency 2027 (Cassis elected 9 Dec 2026)', url: 'https://www.eda.admin.ch/en/presidency-2027' },
    { name: 'Wikipedia: LGBT rights in Switzerland', url: 'https://en.wikipedia.org/wiki/LGBT_rights_in_Switzerland' },
    { name: 'Wikipedia: Abortion in Switzerland', url: 'https://en.wikipedia.org/wiki/Abortion_in_Switzerland' },
    { name: 'Wikipedia: Women’s suffrage in Switzerland', url: 'https://en.wikipedia.org/wiki/Women%27s_suffrage_in_Switzerland' },
    { name: 'Wikipedia: Euthanasia in Switzerland', url: 'https://en.wikipedia.org/wiki/Euthanasia_in_Switzerland' },
    { name: 'Wikipedia: Cannabis in Switzerland', url: 'https://en.wikipedia.org/wiki/Cannabis_in_Switzerland' },
    { name: 'Wikipedia: 2021 Swiss face-covering ban referendum', url: 'https://en.wikipedia.org/wiki/2021_Swiss_referendums' },
    { name: 'Wikipedia: Swiss nationality law', url: 'https://en.wikipedia.org/wiki/Swiss_nationality_law' },
    { name: 'Wikipedia: Capital punishment in Switzerland', url: 'https://en.wikipedia.org/wiki/Capital_punishment_in_Switzerland' },
  ],
};
