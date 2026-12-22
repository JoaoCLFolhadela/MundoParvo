import type { Politics, Source } from '../../types';
// Portraits from Wikimedia Commons (the photos used on the English Wikipedia articles)
import jansaPortrait from './portraits/jansa.jpg';
import pircMusarPortrait from './portraits/pirc-musar.jpg';

const PARLIAMENT: Source = {
  name: 'Wikipedia: 2026 Slovenian parliamentary election (State Electoral Commission results)',
  url: 'https://en.wikipedia.org/wiki/2026_Slovenian_parliamentary_election',
};

export const politics: Politics = {
  system: 'Parliamentary republic',
  systemDefinition:
    'A republic where voters elect the 90-member National Assembly, which chooses the prime minister, who runs the government. The President is elected directly for five years, is mostly ceremonial and commands the army, but can nominate the prime minister and the heads of some bodies.',
  headOfState: {
    title: 'President of the Republic',
    name: 'Nataša Pirc Musar',
    since: '22 December 2022',
    portrait: pircMusarPortrait,
    portraitCredit: 'Daniel Novakovič, public domain',
    bio: 'Lawyer and former journalist, and Slovenia’s first woman president. She was Information Commissioner from 2014 to 2019 and won the November 2022 runoff against Anže Logar with about 54% of the vote. Her term ends in December 2027.',
    wiki: 'https://en.wikipedia.org/wiki/Nata%C5%A1a_Pirc_Musar',
  },
  headOfGovernment: {
    title: 'Prime Minister',
    name: 'Janez Janša',
    since: 'June 2026',
    party: 'SDS (Slovenian Democratic Party)',
    portrait: jansaPortrait,
    portraitCredit: 'Vlada Republike Slovenije, public domain',
    bio: 'Leader of the right-wing Slovenian Democratic Party since 1993 and a former defence minister during the 1991 independence war. He was prime minister in 2004–2008, 2012–2013 and 2020–2022. After the March 2026 election the National Assembly chose him again on 22 May 2026, by 51 votes to 36, for his fourth term; his cabinet was confirmed in early June.',
    wiki: 'https://en.wikipedia.org/wiki/Janez_Jan%C5%A1a',
  },
  power: {
    holders: [
      {
        name: 'Government',
        role: 'Runs the state',
        detail: 'The prime minister and about 20 ministers, chosen by the National Assembly on the prime minister’s proposal. They need the assembly’s confidence, and it can only remove a prime minister by electing a successor (constructive no-confidence).',
      },
      {
        name: 'National Assembly',
        role: 'Makes laws and elects the government',
        detail: '90 seats: 88 filled by proportional representation in eight districts (4% threshold) and one each reserved for the Italian and Hungarian minorities. It is the main chamber; the National Council can only delay laws.',
      },
      {
        name: 'President',
        role: 'Head of state and commander of the army',
        detail: 'Elected directly for five years and at most twice in a row. Proposes the prime minister to the assembly after consultations and can call early elections in limited cases, but does not run the government.',
      },
      {
        name: 'Constitutional Court',
        role: 'Strikes down unconstitutional laws',
        detail: 'Nine judges elected by the assembly for nine years. Its rulings can force changes: it opened marriage to same-sex couples in 2022.',
      },
      {
        name: 'Voters',
        role: 'Referendums',
        detail: '40,000 signatures can force a referendum on a law passed by parliament. In November 2025 voters rejected the assisted dying law this way.',
      },
      {
        name: 'National Council',
        role: 'Advisory upper house',
        detail: '40 members who represent local, employer, worker and professional interests. It can propose laws and ask the assembly to reconsider them but cannot block them.',
      },
    ],
    source: { name: 'Constitution of the Republic of Slovenia', url: 'https://www.us-rs.si/en/about-the-court/legal-basis/constitution/' },
  },
  parliament: {
    name: 'National Assembly (Državni zbor)',
    seats: 90,
    lastElection: '22 March 2026',
    nextElection: 'March 2030',
    source: PARLIAMENT,
    parties: [
      { short: 'GS', spectrum: -0.8, name: 'Freedom Movement', seats: 29, color: '#00a3a1', ideology: 'Liberal, social-liberal; Robert Golob’s party' },
      { short: 'SDS', spectrum: 2.5, name: 'Slovenian Democratic Party', seats: 28, color: '#1f4e9c', ideology: 'National-conservative, right-wing populist', inGovernment: true },
      { short: 'SvA', spectrum: 1.6, name: 'Together in Action (NSi, SLS, Focus)', seats: 9, color: '#8e5ba6', ideology: 'Christian-democratic and liberal-conservative alliance', inGovernment: true },
      { short: 'SD', spectrum: -2, name: 'Social Democrats', seats: 6, color: '#d6334a', ideology: 'Social democratic, centre-left' },
      { short: 'Demokrati', spectrum: 1, name: 'Democrats of Anže Logar', seats: 6, color: '#e8a21e', ideology: 'Centre-right, liberal-conservative', inGovernment: true },
      { short: 'Levica', spectrum: -3, name: 'The Left – Vesna', seats: 5, color: '#8e1f2f', ideology: 'Democratic socialist, green left' },
      { short: 'Resni.ca', spectrum: 2.2, name: 'Resni.ca (Truth)', seats: 5, color: '#555555', ideology: 'Anti-establishment populist, vaccine-sceptic' },
      { short: 'Minorities', spectrum: 0, name: 'Italian and Hungarian minorities', seats: 2, color: '#9a7f6a', ideology: 'One reserved seat each' },
    ],
  },
  ideas: [
    {
      title: 'Liberal versus conservative camps',
      text: 'Politics splits between Janša’s right-wing SDS and its allies, and a liberal-left camp around the Freedom Movement. The March 2026 election was a near tie of 29 against 28 seats, and neither bloc had a majority.',
    },
    {
      title: 'Independence and national identity',
      text: 'Slovenia left Yugoslavia in 1991 after a ten-day war, and the story of independence still shapes the parties. Statehood Day is 25 June.',
    },
    {
      title: 'Europe and the euro',
      text: 'It joined the EU and NATO in 2004, the euro in 2007 and Schengen in 2007. It holds one of the most pro-EU public opinions in the region.',
    },
    {
      title: 'State firms and public services',
      text: 'The state still holds large stakes in banks, energy and telecoms; privatisation and pensions are constant fights.',
    },
    {
      title: 'Media freedom and public broadcasting',
      text: 'The fate of RTV Slovenija and the state news agency STA has been a flashpoint under both Janša and Golob governments.',
    },
    {
      title: 'Border dispute with Croatia',
      text: 'The Bay of Piran and the land border remain disputed; Croatia rejected the 2017 arbitration ruling that favoured Slovenia.',
    },
  ],
  laws: [
    { topic: 'Same-sex marriage', status: 'legal', since: '2022', summary: 'The Constitutional Court ruled the male-female definition of marriage unconstitutional on 8 July 2022, opening marriage and joint adoption to same-sex couples; parliament later adjusted the law.', confidence: 'official' },
    { topic: 'Abortion', status: 'legal', since: '1977', summary: 'On request up to 10 weeks; later with approval of a commission when health or foetal reasons apply. The constitution guarantees the freedom to decide on childbearing.', confidence: 'official' },
    { topic: "Women's rights", status: 'legal', since: '1945', summary: 'Women won the vote in 1945 in Yugoslavia, of which Slovenia was part. Equal treatment is in the constitution and the Equal Opportunities for Women and Men Act of 2002; the pay gap and quotas are still debated.', confidence: 'official' },
    { topic: 'Gender self-identification', status: 'restricted', since: '2005', summary: 'Adults change legal sex at the civil registry with a psychiatrist’s statement; surgery is not required, although rules and practice have varied between registrars.', confidence: 'estimate' },
    { topic: 'Assisted dying', status: 'banned', since: '2025', summary: 'Parliament passed a law for terminally ill adults in July 2025, but voters rejected it in a referendum on 23 November 2025 (53.4% no on 41% turnout), so euthanasia and assisted suicide remain crimes.', confidence: 'official' },
    { topic: 'Drug possession', status: 'restricted', since: '2000', summary: 'Possession of small amounts for personal use is a misdemeanour with a fine, not a crime; dealing is a criminal offence. Medical cannabis is allowed under prescription.', confidence: 'estimate' },
    { topic: 'Face coverings', status: 'legal', summary: 'There is no national ban on covering the face in public; masks may be limited at assemblies, schools and for ID checks.', confidence: 'estimate' },
    { topic: 'Citizenship', status: 'restricted', since: '1991', summary: 'Ordinary naturalisation needs 10 years of residence (five of them continuous before applying), Slovenian-language and civics tests and, as a rule, giving up the old citizenship. Birth in the country gives no citizenship; descent does.', confidence: 'estimate' },
    { topic: 'Family reunification', status: 'restricted', since: '2011', summary: 'Spouses and minor children of residents may join them, with proof of housing and income and after a waiting period for some permits. The rules follow the EU Directive.', confidence: 'estimate' },
    { topic: 'Death penalty', status: 'banned', since: '1989', summary: 'Abolished in 1989 under Yugoslav-era Slovenia, and banned by the 1991 constitution.', confidence: 'official' },
  ],
  lawSources: [
    { name: 'Government of Slovenia: Prime Minister Janez Janša', url: 'https://www.gov.si/en/state-authorities/prime-minister/janez-jansa/' },
    { name: 'Wikipedia: 2025 Slovenian assisted dying referendum', url: 'https://en.wikipedia.org/wiki/2025_Slovenian_assisted_dying_referendum' },
    { name: 'Equaldex: Right to change legal gender in Slovenia', url: 'https://www.equaldex.com/log/5794' },
    { name: 'Wikipedia: LGBT rights in Slovenia', url: 'https://en.wikipedia.org/wiki/LGBT_rights_in_Slovenia' },
    { name: 'Wikipedia: Abortion in Slovenia', url: 'https://en.wikipedia.org/wiki/Abortion_in_Slovenia' },
    { name: 'Wikipedia: Women’s suffrage in Slovenia', url: 'https://en.wikipedia.org/wiki/Women%27s_suffrage_in_Yugoslavia' },
    { name: 'Wikipedia: Drug policy of Slovenia', url: 'https://en.wikipedia.org/wiki/Drug_policy_of_Slovenia' },
    { name: 'Wikipedia: Slovenian nationality law', url: 'https://en.wikipedia.org/wiki/Slovenian_nationality_law' },
    { name: 'Wikipedia: Capital punishment in Slovenia', url: 'https://en.wikipedia.org/wiki/Capital_punishment_in_Slovenia' },
  ],
};
