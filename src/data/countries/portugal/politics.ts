import type { Politics, Source } from '../../types';
// Portraits from Wikimedia Commons (thumbnails of the photos used on each English Wikipedia article)
import seguroPortrait from './portraits/seguro.jpg';
import montenegroPortrait from './portraits/montenegro.jpg';

const PARLIAMENT: Source = {
  name: 'Wikipedia: Assembly of the Republic (seats as of December 2026)',
  url: 'https://en.wikipedia.org/wiki/Assembly_of_the_Republic_(Portugal)',
};

export const politics: Politics = {
    system: 'Semi-presidential republic',
    systemDefinition:
      'A republic with both a directly elected President and a Prime Minister who answers to parliament. They share executive power; how much the President holds varies by country. In Portugal the government leads and the President arbitrates.',
    headOfState: {
      title: 'President',
      name: 'António José Seguro',
      since: '9 March 2026',
      portrait: seguroPortrait,
      portraitCredit: 'Ricardo Stuckert / Presidency of Brazil, CC BY-SA 4.0, via Wikimedia Commons',
      bio: 'Socialist Party (PS) politician who won the 2026 presidential election. He led the PS as secretary-general from 2011 to 2014, when he was also leader of the opposition.',
      wiki: 'https://en.wikipedia.org/wiki/Ant%C3%B3nio_Jos%C3%A9_Seguro',
    },
    headOfGovernment: {
      title: 'Prime Minister',
      name: 'Luís Montenegro',
      party: 'PSD (Democratic Alliance)',
      since: 'April 2024',
      portrait: montenegroPortrait,
      portraitCredit: 'Frédéric Sierakowski / European Union, reuse with attribution, via Wikimedia Commons',
      bio: 'Lawyer and politician who has led the Social Democratic Party (PSD) since 2022. He heads the 25th Constitutional Government.',
      wiki: 'https://en.wikipedia.org/wiki/Lu%C3%ADs_Montenegro',
    },
    power: {
      holders: [
        {
          name: 'Prime Minister',
          role: 'Runs the country',
          detail: 'Leads the government: sets policy, writes the budget and picks the ministers. Holds office only while parliament tolerates it, so a minority government lives deal by deal.',
        },
        {
          name: 'Parliament',
          role: 'Makes the laws, can topple the government',
          detail: 'Passes laws and the budget. A censure motion backed by an absolute majority (116 of 230) brings the government down, and rejecting its budget usually does too.',
        },
        {
          name: 'President',
          role: 'Referee with a few strong weapons',
          detail: 'Directly elected for five years and no executive role, but appoints the Prime Minister, can veto laws (parliament can override), send laws to the Constitutional Court and dissolve parliament, the "atomic bomb", which ends governments.',
        },
        {
          name: 'Constitutional Court',
          role: 'Guards the constitution',
          detail: 'Strikes down laws that break the constitution, often on a request from the President before a law takes effect.',
        },
      ],
      source: { name: 'Constitution of Portugal', url: 'https://www.parlamento.pt/Legislacao/Paginas/ConstituicaoRepublicaPortuguesa.aspx' },
    },
    parliament: {
      name: 'Assembleia da República',
      seats: 230,
      lastElection: '18 May 2025',
      nextElection: '2029',
      source: PARLIAMENT,
      parties: [
        { short: 'AD', spectrum: 1.5, name: 'Democratic Alliance (PSD/CDS)', seats: 91, color: '#d98a3d', ideology: 'Centre-right, liberal-conservative', inGovernment: true },
        { short: 'CH', spectrum: 3, name: 'Chega', seats: 59, color: '#2f3a6b', ideology: 'Right-wing populist, nationalist' },
        { short: 'PS', spectrum: -1, name: 'Socialist Party', seats: 58, color: '#c2557a', ideology: 'Centre-left, social democratic' },
        { short: 'IL', spectrum: 1.8, name: 'Liberal Initiative', seats: 9, color: '#3f8fb5', ideology: 'Classical liberal' },
        { short: 'L', spectrum: -1.5, name: 'Livre', seats: 6, color: '#7da64a', ideology: 'Green left, pro-European' },
        { short: 'CDU', spectrum: -3, name: 'CDU (PCP/PEV)', seats: 3, color: '#a8322d', ideology: 'Communist, eco-socialist' },
        { short: 'BE', spectrum: -2.5, name: 'Left Bloc', seats: 1, color: '#6e1f33', ideology: 'Democratic socialist' },
        { short: 'PAN', spectrum: -0.8, name: 'People–Animals–Nature', seats: 1, color: '#2f8a7a', ideology: 'Animal rights, environmentalist' },
        { short: 'JPP', spectrum: 0, name: 'Together for the People', seats: 1, color: '#5f7fa8', ideology: 'Regionalist (Madeira)' },
        { short: 'Ind.', spectrum: 2.8, name: 'Independent (Bruno Nunes, left Chega in December 2026)', seats: 1, color: '#8a8a7a', ideology: 'Non-attached MP' },
      ],
    },
    ideas: [
      {
        title: 'Centre-right minority rule',
        text: 'The Democratic Alliance governs without a majority (91 of 230 seats) and passes laws case by case with either Chega or the Socialists. The 2026 and 2027 budgets passed thanks to Socialist abstention.',
      },
      {
        title: 'Rise of the populist right',
        text: 'Chega became the second-largest party in 2025, ending the long PS–PSD two-party system. Its leader also reached the 2026 presidential runoff, which he lost to Seguro.',
      },
      {
        title: 'PSD leads local power',
        text: 'In the October 2025 local elections the PSD and its allies won 136 of 308 councils, including Lisbon and Porto. The PS won 128 and Chega 3.',
      },
      {
        title: 'Housing and immigration',
        text: 'High housing costs and fast immigration growth dominate debate. Stricter immigration (2025) and nationality (2026) laws were passed.',
      },
      {
        title: 'Firmly European and Atlantic',
        text: 'Founding NATO member (1949), EU member since 1986 and in the euro since 1999. Wide pro-European agreement among the main parties.',
      },
    ],
    laws: [
      { topic: 'Same-sex marriage', status: 'legal', since: '2010', summary: 'Legal since 2010; joint adoption allowed since 2016.', confidence: 'official' },
      { topic: 'Abortion', status: 'legal', since: '2007', summary: 'On request up to 10 weeks; later only on specific grounds. Bills to extend the limit were rejected in January 2025.', confidence: 'official' },
      { topic: "Women's rights", status: 'legal', since: '1976', summary: 'Full legal equality in the 1976 Constitution. Parity law: at least 40% of each sex on candidate lists.', confidence: 'official' },
      { topic: 'Gender self-identification', status: 'legal', since: '2018', summary: 'Legal gender change by self-declaration from age 18; at 16–17 with parental consent and a psychological report.', confidence: 'official' },
      { topic: 'Assisted dying', status: 'restricted', since: '2023', summary: 'Law passed in 2023 but not in effect: the Constitutional Court struck down six provisions in April 2025 and the government has not issued the implementing rules.', confidence: 'official' },
      { topic: 'Drug possession', status: 'restricted', since: '2001', summary: 'Possession for personal use is decriminalised (an administrative offence, not a crime).', confidence: 'official' },
      { topic: 'Face coverings', status: 'banned', since: '2026', summary: 'Full-face coverings banned in public spaces, with fines of €150–3,000 and exemptions for health, work, weather and places of worship (enacted August 2026).', confidence: 'official' },
      { topic: 'Citizenship', status: 'restricted', since: '2026', summary: 'Naturalisation now requires 7 years of legal residence for EU and Portuguese-speaking (CPLP) citizens and 10 years for others, up from 5 (Organic Law 1/2026, in force 19 May 2026).', confidence: 'official' },
      { topic: 'Family reunification', status: 'restricted', since: '2025', summary: 'October 2025 reform ended the job-seeker visa route for most and generally requires 2 years of residence before family reunification.', confidence: 'official' },
      { topic: 'Death penalty', status: 'banned', since: '1867', summary: 'Abolished for civil crimes in 1867, among the first countries to do so.', confidence: 'official' },
    ],
    lawSources: [
      { name: 'Euronews: face-covering law (Aug 2026)', url: 'https://www.euronews.com/2026/08/20/portugal-enacts-burqa-law-banning-face-coverings-in-public-space' },
      { name: 'Government: nationality law (Apr 2026)', url: 'https://portugal.gov.pt/en/gc25/communication/news/parliament-approves-new-law-on-nationality-that-portugal-needs' },
      { name: 'The Portugal News: nationality law promulgated (May 2026)', url: 'https://www.theportugalnews.com/news/2026-05-04/portugal-nationality-law-promulgated-by-the-president-of-the-republic/1016704' },
      { name: 'Sovereign Group: nationality law in force (Organic Law 1/2026)', url: 'https://www.sovereigngroup.com/news/portugal-nationality-law-update/' },
      { name: 'The Portugal News: foreigners law promulgated (Oct 2025)', url: 'https://www.theportugalnews.com/news/2025-10-16/president-promulgates-foreigners-law/903135' },
      { name: 'Renascença: euthanasia regulation on hold (May 2026)', url: 'https://rr.pt/noticia/politica/2026/05/01/governo-mantem-falta-de-seguranca-juridica-para-avancar-com-regulamentacao-da-eutanasia/469089/' },
      { name: 'Observador: Constitutional Court ruling on euthanasia (Apr 2025)', url: 'https://observador.pt/2025/04/22/tc-declara-inconstitucionais-algumas-normas-do-diploma/' },
      { name: 'DN: abortion extension bills rejected (Jan 2025)', url: 'https://www.dn.pt/política/esquerda-unida-direita-dividida-nas-alterações-à-lei-do-aborto-todos-os-projetos-chumbados' },
      { name: 'The Portugal News: Seguro takes office (9 Mar 2026)', url: 'https://www.theportugalnews.com/news/2026-03-09/antonio-jose-seguro-takes-office-as-president-of-the-republic/986903' },
      { name: 'ECO News: local election results (Oct 2025)', url: 'https://econews.pt/2025/10/13/social-democrats-win-local-elections-and-take-control-of-the-countrys-five-largest-councils/' },
      { name: 'Forbes Portugal: 2027 budget final vote (Nov 2026)', url: 'https://www.forbespt.com/?p=200153' },
      { name: 'NPR: presidential election (Feb 2026)', url: 'https://www.npr.org/2026/02/09/g-s1-109279/socialist-candidate-wins-over-populist-portugal' },
    ],
  };
