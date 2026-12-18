import type { Politics, Source } from '../../types';
// Portraits from Wikimedia Commons (the photos used on each English Wikipedia article)
import charlesPortrait from './portraits/charles-iii.jpg';
import burnhamPortrait from './portraits/burnham.jpg';

const PARLIAMENT: Source = {
  name: 'Wikipedia, UK House of Commons composition (as of 11 Dec 2026, citing the House of Commons Library)',
  url: 'https://en.wikipedia.org/wiki/Template:UK_House_of_Commons_composition',
};

export const politics: Politics = {
    system: 'Parliamentary constitutional monarchy',
    systemDefinition:
      'The King is head of state but acts on the advice of ministers. The Prime Minister, who leads the party able to command a majority in the elected House of Commons, runs the government. There is no single written constitution, and Scotland, Wales and Northern Ireland have their own devolved parliaments.',
    headOfState: {
      title: 'King',
      name: 'Charles III',
      since: '8 September 2022',
      portrait: charlesPortrait,
      portraitCredit: 'The White House, public domain, via Wikimedia Commons (King Charles III (July 2023).jpg)',
      bio: 'Eldest son of Queen Elizabeth II, he was Prince of Wales for 64 years before becoming King on her death. He is also head of state of 14 other Commonwealth realms and was crowned in Westminster Abbey on 6 May 2023.',
      wiki: 'https://en.wikipedia.org/wiki/Charles_III',
    },
    headOfGovernment: {
      title: 'Prime Minister',
      name: 'Andy Burnham',
      party: 'Labour (majority government)',
      since: '20 July 2026',
      portrait: burnhamPortrait,
      portraitCredit: "House of Commons, CC BY 3.0, via Wikimedia Commons",
      bio: 'Labour and Co-operative politician from the party’s soft left. He was MP for Leigh from 2001 to 2017 and Mayor of Greater Manchester from 2017 to 2026, and returned to the Commons by winning the Makerfield by-election in June 2026. He became leader unopposed on 17 July 2026 after Keir Starmer resigned.',
      wiki: 'https://en.wikipedia.org/wiki/Andy_Burnham',
    },
    power: {
      holders: [
        {
          name: 'Prime Minister and Cabinet',
          role: 'Runs the government',
          detail: 'The PM is whoever can command the confidence of the Commons, normally the leader of the largest party, and picks the ministers. Burnham’s cabinet, formed in July 2026, is the first with a majority of women. The PM can ask the King to dissolve Parliament, but a general election must be held by 15 August 2029.',
        },
        {
          name: 'House of Commons',
          role: 'Makes the laws, controls money',
          detail: 'The 650 directly elected MPs pass laws and the budget. A government that loses a confidence vote, or its majority on money bills, must resign or call an election. Elections use first-past-the-post, so parties with 25–30% of the vote can win a large majority.',
        },
        {
          name: 'House of Lords',
          role: 'Revises and delays',
          detail: 'An unelected upper house of life peers, bishops and a shrinking group of hereditary peers. It can amend and delay most bills for about a year but cannot block them for good. It stalled the 2025 assisted-dying bill before the Commons voted it down in 2026.',
        },
        {
          name: 'The King',
          role: 'Head of state, ceremonial',
          detail: 'Formally appoints the Prime Minister, opens Parliament and gives Royal Assent to laws, always on ministers’ advice. He holds weekly private audiences with the PM. Reserve powers exist but are used only in a constitutional crisis.',
        },
        {
          name: 'Devolved governments',
          role: 'Run Scotland, Wales and Northern Ireland',
          detail: 'The Scottish Parliament (SNP government, First Minister John Swinney), the Senedd (Plaid Cymru, Rhun ap Iorwerth) and the Northern Ireland Assembly (Sinn Féin’s Michelle O’Neill) control health, education and much else. Westminster keeps defence, foreign affairs, immigration and the main taxes.',
        },
        {
          name: 'Supreme Court',
          role: 'Final court of appeal',
          detail: 'Set up in 2009. It cannot strike down Acts of Parliament, but it can rule that ministers or devolved bodies acted unlawfully; in April 2025 it held that "woman" in the Equality Act means biological sex.',
        },
      ],
      source: { name: 'UK Parliament: How Parliament works', url: 'https://www.parliament.uk/about/how/' },
    },
    parliament: {
      name: 'House of Commons',
      seats: 650,
      lastElection: '4 July 2024',
      nextElection: 'by 15 August 2029',
      source: PARLIAMENT,
      parties: [
        { short: 'Labour', spectrum: -1, name: 'Labour Party (incl. Co-operative)', seats: 405, color: '#c4413a', ideology: 'Centre-left, social democratic', inGovernment: true },
        { short: 'Con', spectrum: 2, name: 'Conservative and Unionist Party', seats: 118, color: '#3a6fb0', ideology: 'Centre-right, conservative' },
        { short: 'LD', spectrum: -0.3, name: 'Liberal Democrats', seats: 71, color: '#e0a030', ideology: 'Liberal, centrist' },
        { short: 'SNP', spectrum: -1.3, name: 'Scottish National Party', seats: 8, color: '#d4a72c', ideology: 'Scottish independence, centre-left' },
        { short: 'Reform', spectrum: 3, name: 'Reform UK', seats: 8, color: '#3fb5c5', ideology: 'Right-wing populist, anti-immigration' },
        { short: 'SF', spectrum: -2, name: 'Sinn Féin (abstentionist)', seats: 7, color: '#2f6b5a', ideology: 'Irish nationalist, left-wing' },
        { short: 'Green', spectrum: -2.3, name: 'Green Party of England and Wales', seats: 5, color: '#5a9a3c', ideology: 'Green, left-wing' },
        { short: 'DUP', spectrum: 2.2, name: 'Democratic Unionist Party', seats: 4, color: '#a3245e', ideology: 'Northern Ireland unionist, social conservative' },
        { short: 'PC', spectrum: -1.5, name: 'Plaid Cymru', seats: 4, color: '#2f8a4a', ideology: 'Welsh nationalist, centre-left' },
        { short: 'Others', spectrum: 0, name: 'Independents, small parties and the Speaker', seats: 20, color: '#8a8a7a', ideology: 'Mixed: SDLP, Alliance, UUP, TUV, Your Party, Restore Britain, independents' },
      ],
    },
    ideas: [
      {
        title: 'A new prime minister mid-term',
        text: 'After Labour lost 1,498 councillors in May 2026, Keir Starmer resigned on 22 June. Andy Burnham won the Makerfield by-election, was elected leader unopposed on 17 July and became PM on 20 July, with John Healey as Chancellor and Ed Miliband as Foreign Secretary.',
      },
      {
        title: 'A fractured party system',
        text: 'In May 2026 Reform UK won about 26–27% of the vote and 1,453 council seats, the Greens 587, while Labour and the Conservatives hovered near 16–20%. In the Commons, Labour still holds 405 of 650 seats from its 2024 landslide, but polls point to a very different next election.',
      },
      {
        title: 'Devolution turns nationalist',
        text: 'Elections on 7 May 2026 gave Plaid Cymru 43 of 96 Senedd seats (Reform second with 34, Labour fell to 9) and the SNP a fifth term with 58 of 129 seats. With Sinn Féin leading Northern Ireland, all three devolved governments are led by parties seeking independence or Irish unity.',
      },
      {
        title: 'Debt and the budget',
        text: 'Public sector net debt reached 93.8% of GDP in March 2026 and borrowing was 4.3%. Healey delivered Burnham’s first budget on 28 October 2026. Fitch kept the UK at AA−, saying it expected no big change to the fiscal rules.',
      },
      {
        title: 'Immigration, from peak to fall',
        text: 'Net migration fell from a peak of 944,000 (year to March 2023) to 171,000 in 2025, and the 2025 white paper set out far stricter rules, including a plan to double the wait for settlement to ten years. Reform UK keeps the issue at the top of the agenda.',
      },
      {
        title: 'Assisted dying: voted down',
        text: 'A bill to allow assisted dying for terminally ill adults in England and Wales passed the Commons in June 2025, stalled in the Lords and, reintroduced, was defeated at second reading in September 2026. The Scottish Parliament rejected its own bill 69–57 in March 2026.',
      },
    ],
    laws: [
      { topic: 'Same-sex marriage', status: 'legal', since: '2014', summary: 'Legal in England and Wales and in Scotland since 2014 and in Northern Ireland since January 2020, after Westminster legislated while the Assembly was suspended.', confidence: 'official' },
      { topic: 'Abortion', status: 'restricted', since: '1967', summary: 'Allowed up to 24 weeks on medical grounds under the Abortion Act 1967 (Great Britain); in Northern Ireland on request in the first 12 weeks since 2020. The Crime and Policing Act 2026 decriminalised a woman ending her own pregnancy in England and Wales.', confidence: 'official' },
      { topic: "Women's rights", status: 'legal', since: '2010', summary: 'The Equality Act 2010 bans sex discrimination and gives a right to equal pay; the Equal Pay Act dates from 1970. Women have voted on equal terms with men since 1928.', confidence: 'official' },
      { topic: 'Gender self-identification', status: 'restricted', since: '2004', summary: 'No self-declaration: changing legal gender needs a Gender Recognition Certificate, a medical diagnosis and a panel decision under the 2004 Act. In April 2025 the Supreme Court ruled that "woman" in the Equality Act means biological sex.', confidence: 'official' },
      { topic: 'Assisted dying', status: 'banned', since: '1961', summary: 'Assisting a suicide is a crime (Suicide Act 1961, up to 14 years in England and Wales). Reform bills failed: the Commons voted one down in September 2026 and the Scottish Parliament in March 2026.', confidence: 'official' },
      { topic: 'Drug possession', status: 'banned', since: '1971', summary: 'Possessing controlled drugs is a crime under the Misuse of Drugs Act 1971; cannabis is Class B. Police can issue a warning for small amounts of cannabis. Doctors may prescribe medical cannabis since 2018.', confidence: 'official' },
      { topic: 'Face coverings', status: 'legal', summary: 'No national ban on the burqa or niqab. Schools, courts, airports and employers may set their own dress rules.', confidence: 'official' },
      { topic: 'Citizenship', status: 'restricted', since: '1983', summary: 'Naturalisation normally needs 5 years’ residence and a further year of settled status; dual nationality is allowed. Birth in the UK confers citizenship only if a parent is a citizen or settled (since 1983). A 2025 white paper proposes doubling the settlement wait to 10 years.', confidence: 'official' },
      { topic: 'Family reunification', status: 'restricted', since: '2024', summary: 'British citizens and settled people can sponsor a partner only above a minimum income (£29,000 since April 2024); refugees’ families can apply under separate rules, which the 2025 white paper tightens.', confidence: 'official' },
      { topic: 'Death penalty', status: 'banned', since: '1998', summary: 'Abolished for murder in 1965 (Northern Ireland 1973) and for all crimes, including treason, by the Crime and Disorder Act 1998.', confidence: 'official' },
    ],
    lawSources: [
      { name: 'Marriage (Same Sex Couples) Act 2013', url: 'https://www.legislation.gov.uk/ukpga/2013/30' },
      { name: 'Abortion Act 1967', url: 'https://www.legislation.gov.uk/ukpga/1967/87' },
      { name: 'Wikipedia: Abortion in the United Kingdom (incl. Crime and Policing Act 2026)', url: 'https://en.wikipedia.org/wiki/Abortion_in_the_United_Kingdom' },
      { name: 'Equality Act 2010', url: 'https://www.legislation.gov.uk/ukpga/2010/15' },
      { name: 'Gender Recognition Act 2004', url: 'https://www.legislation.gov.uk/ukpga/2004/7' },
      { name: 'Wikipedia: For Women Scotland Ltd v The Scottish Ministers [2025] UKSC 16', url: 'https://en.wikipedia.org/wiki/For_Women_Scotland_Ltd_v_The_Scottish_Ministers' },
      { name: 'Suicide Act 1961', url: 'https://www.legislation.gov.uk/ukpga/Eliz2/9-10/60' },
      { name: 'Wikipedia: Terminally Ill Adults (End of Life) Bill', url: 'https://en.wikipedia.org/wiki/Terminally_Ill_Adults_(End_of_Life)_Bill' },
      { name: 'Wikipedia: Assisted Dying for Terminally Ill Adults (Scotland) Bill', url: 'https://en.wikipedia.org/wiki/Assisted_Dying_for_Terminally_Ill_Adults_(Scotland)_Bill' },
      { name: 'Misuse of Drugs Act 1971', url: 'https://www.legislation.gov.uk/ukpga/1971/38' },
      { name: 'Wikipedia: Cannabis in the United Kingdom', url: 'https://en.wikipedia.org/wiki/Cannabis_in_the_United_Kingdom' },
      { name: 'British Nationality Act 1981', url: 'https://www.legislation.gov.uk/ukpga/1981/61' },
      { name: 'Wikipedia: Restoring Control over the Immigration System (2025 white paper)', url: 'https://en.wikipedia.org/wiki/Restoring_Control_over_the_Immigration_System' },
      { name: 'Crime and Disorder Act 1998', url: 'https://www.legislation.gov.uk/ukpga/1998/37' },
      { name: 'Wikipedia: 2026 Labour Party leadership crisis', url: 'https://en.wikipedia.org/wiki/2026_Labour_Party_leadership_crisis' },
      { name: 'Wikipedia: 2026 United Kingdom local elections', url: 'https://en.wikipedia.org/wiki/2026_United_Kingdom_local_elections' },
      { name: 'Wikipedia: 2026 Senedd election', url: 'https://en.wikipedia.org/wiki/2026_Senedd_election' },
      { name: 'Wikipedia: 2026 Scottish Parliament election', url: 'https://en.wikipedia.org/wiki/2026_Scottish_Parliament_election' },
      { name: 'Wikipedia: Burnham ministry', url: 'https://en.wikipedia.org/wiki/Burnham_ministry' },
    ],
  };
