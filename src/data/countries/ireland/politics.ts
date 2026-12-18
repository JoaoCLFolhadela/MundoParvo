import type { Politics, Source } from '../../types';
// Portraits from Wikimedia Commons (photos used on each English Wikipedia article)
import connollyPortrait from './portraits/connolly.jpg';
import martinPortrait from './portraits/martin.jpg';

const PARLIAMENT: Source = {
  name: 'Wikipedia: 34th Dáil (composition after the May 2026 by-elections)',
  url: 'https://en.wikipedia.org/wiki/34th_D%C3%A1il',
};

export const politics: Politics = {
  system: 'Parliamentary republic',
  systemDefinition:
    'The Taoiseach (prime minister) leads a government that must keep the confidence of the Dáil, the lower house. The President is head of state, elected by the people for seven years, with mostly ceremonial powers. Voting uses proportional representation with a single transferable vote.',
  headOfState: {
    title: 'President',
    name: 'Catherine Connolly',
    since: '11 November 2025',
    portrait: connollyPortrait,
    portraitCredit: 'Office of the President of Ireland, public domain, via Wikimedia Commons',
    bio: 'Independent left-wing politician and former barrister from Galway, elected on 24 October 2025 with the largest vote share in a contested Irish presidential election. She sat as a TD for Galway West from 2016 and was Leas-Cheann Comhairle (deputy speaker) from 2020 to 2024. Her term runs seven years, to 2032.',
    wiki: 'https://en.wikipedia.org/wiki/Catherine_Connolly',
  },
  headOfGovernment: {
    title: 'Taoiseach',
    name: 'Micheál Martin',
    party: 'Fianna Fáil (FF–FG coalition with independents)',
    since: '23 January 2025',
    portrait: martinPortrait,
    portraitCredit: 'Houses of the Oireachtas, CC BY 2.0, via Wikimedia Commons',
    bio: 'Leader of Fianna Fáil since 2011. He was Taoiseach from 2020 to 2022, Tánaiste from 2022 to 2024 and returned as Taoiseach after the November 2024 election, leading a coalition with Fine Gael and independents. Under the coalition deal, Fine Gael leader Simon Harris is due to take over in November 2027.',
    wiki: 'https://en.wikipedia.org/wiki/Miche%C3%A1l_Martin',
  },
  power: {
    holders: [
      {
        name: 'Taoiseach and Cabinet',
        role: 'Runs the country',
        detail: 'The Taoiseach is nominated by the Dáil and appointed by the President, then picks the ministers. The government holds most of the real power and controls the Dáil’s agenda, as long as its majority holds.',
      },
      {
        name: 'Dáil Éireann',
        role: 'Makes the laws, makes and breaks governments',
        detail: 'The directly elected house of 174 TDs, chosen by single transferable vote in multi-seat constituencies. Passes laws and the budget. No single party has won a majority in decades, so coalitions are normal.',
      },
      {
        name: 'Seanad Éireann',
        role: 'Revises laws',
        detail: 'The 60-member Senate: 43 chosen from vocational panels, 6 by university graduates and 11 appointed by the Taoiseach. It can delay but not block laws passed by the Dáil.',
      },
      {
        name: 'President',
        role: 'Head of state, a guardian',
        detail: 'Elected directly for seven years (two terms at most). Signs laws, appoints the Taoiseach and can refer a bill to the Supreme Court to test its constitutionality, but otherwise acts on government advice.',
      },
      {
        name: 'Supreme Court & the people',
        role: 'Guard the constitution',
        detail: 'The 1937 Constitution can only be changed by a referendum, so voters decide on issues like marriage (2015) and abortion (2018). The courts strike down laws that conflict with it.',
      },
    ],
    source: { name: 'Constitution of Ireland (English)', url: 'https://www.irishstatutebook.ie/eli/cons/en/html' },
  },
  parliament: {
    name: 'Dáil Éireann',
    seats: 174,
    lastElection: '29 November 2024',
    nextElection: 'by 2029',
    source: PARLIAMENT,
    parties: [
      { short: 'FF', spectrum: 0.8, name: 'Fianna Fáil', seats: 48, color: '#5aa867', ideology: 'Centre to centre-right, populist and Christian-democratic roots', inGovernment: true },
      { short: 'SF', spectrum: -1.8, name: 'Sinn Féin', seats: 39, color: '#326760', ideology: 'Left-wing, Irish republican', },
      { short: 'FG', spectrum: 1.3, name: 'Fine Gael', seats: 38, color: '#5b8fd6', ideology: 'Centre-right, Christian-democratic', inGovernment: true },
      { short: 'SD', spectrum: -1.5, name: 'Social Democrats', seats: 12, color: '#752f8b', ideology: 'Centre-left, social democratic' },
      { short: 'Lab', spectrum: -1.2, name: 'Labour Party', seats: 11, color: '#c4413a', ideology: 'Centre-left, social democratic' },
      { short: 'II', spectrum: 2.2, name: 'Independent Ireland', seats: 4, color: '#2c6e7e', ideology: 'Right-wing, rural populist' },
      { short: 'PBP', spectrum: -2.8, name: 'People Before Profit–Solidarity', seats: 3, color: '#a3245e', ideology: 'Far-left, socialist' },
      { short: 'Aontú', spectrum: 1.8, name: 'Aontú', seats: 2, color: '#6b8e23', ideology: 'Right-leaning, conservative, anti-abortion' },
      { short: 'Grn', spectrum: -1.0, name: 'Green Party', seats: 1, color: '#3d8f3c', ideology: 'Green, progressive' },
      { short: '100%', spectrum: 0.5, name: '100% Redress', seats: 1, color: '#d4a72c', ideology: 'Single issue: mica redress' },
      { short: 'Ind.', spectrum: 0.2, name: 'Independents (incl. the speaker)', seats: 15, color: '#8a8a7a', ideology: 'Non-party; four sit in the government coalition' },
    ],
  },
  ideas: [
    {
      title: 'Coalition of rivals, thin majority',
      text: 'Fianna Fáil and Fine Gael, the two old civil-war parties, govern together with independents. Michael Healy-Rae left the government in April 2026, cutting the independents in it to four. They hold about 90 of 174 seats, so a few defections matter.',
    },
    {
      title: 'A left-wing President',
      text: 'Catherine Connolly, backed by Sinn Féin, Labour, the Social Democrats, the Greens and People Before Profit, won the October 2025 presidency with over 63% of the vote, far ahead of Fine Gael’s Heather Humphreys. Her election was a vote of frustration with the coalition and its handling of housing.',
    },
    {
      title: 'Housing and the cost of living',
      text: 'Rents and house prices are the top political issue; the government aims for 300,000 new homes by 2030. Budget 2027, delivered in October 2026, brought modest handouts and a row over public-sector pay.',
    },
    {
      title: 'EU presidency and neutrality',
      text: 'Ireland holds the rotating Presidency of the Council of the EU from July to December 2026. At home, plans to drop the "triple lock" that ties sending troops abroad to a UN mandate keep the debate over military neutrality alive.',
    },
    {
      title: 'Hostage to a few tax payers',
      text: 'Corporation tax is a huge and volatile source of revenue, with a handful of US multinationals paying a large part. A budget surplus and a sovereign wealth fund are meant to cushion Ireland against US tariffs and tax changes.',
    },
  ],
  laws: [
    { topic: 'Same-sex marriage', status: 'legal', since: '2015', summary: 'Approved by 62% in a referendum on 22 May 2015, the first country to legalise it by popular vote. Marriage Act 2015 in force since November 2015, with equal adoption rights since 2017.', confidence: 'official' },
    { topic: 'Abortion', status: 'restricted', since: '2018', summary: 'The Eighth Amendment was repealed by 66% in 2018. Legal on request up to 12 weeks, with a 3-day waiting period; later only for risk to life or health or fatal foetal anomaly. Services began in January 2019.', confidence: 'official' },
    { topic: "Women's rights", status: 'legal', since: '1974', summary: 'Equal pay since the 1974 Act and equality law since 1998. The Constitution still mentions a woman’s "life within the home"; a 2024 referendum to change it was defeated.', confidence: 'official' },
    { topic: 'Gender self-identification', status: 'legal', since: '2015', summary: 'The Gender Recognition Act 2015 lets adults change their legal gender by self-declaration, with no medical test. 16–17-year-olds need parental consent and a court order.', confidence: 'official' },
    { topic: 'Assisted dying', status: 'banned', since: '1993', summary: 'Suicide was decriminalised in 1993 but helping someone die remains a crime (up to 14 years in prison). An Oireachtas committee in 2024 recommended legalising it; no law has passed.', confidence: 'official' },
    { topic: 'Drug possession', status: 'banned', since: '1977', summary: 'Possession of drugs, cannabis included, is an offence under the Misuse of Drugs Act 1977. Adults caught with small amounts for personal use can receive a caution or health referral instead of a prosecution; the law itself is unchanged.', confidence: 'estimate' },
    { topic: 'Face coverings', status: 'legal', summary: 'No national ban on veils or other face coverings. Rules apply case by case, such as ID checks and some workplaces and schools.', confidence: 'estimate' },
    { topic: 'Citizenship', status: 'restricted', since: '2005', summary: 'Naturalisation after 5 years of residence in the previous 9 (the Factbook lists 4 of 8); dual citizenship allowed. Since a 2004 referendum, birth in Ireland alone does not confer citizenship unless a parent has been legally resident for 3 of the previous 4 years.', confidence: 'estimate' },
    { topic: 'Family reunification', status: 'restricted', since: '2016', summary: 'Irish citizens and many permit holders may sponsor close family, subject to income thresholds and rules by permit type. Refugees can apply for their family within 12 months.', confidence: 'estimate' },
    { topic: 'Death penalty', status: 'banned', since: '1964', summary: 'Ended for ordinary crimes in 1964 (last execution 1954) and banned in the Constitution by a 2001 amendment, so it cannot return without a referendum.', confidence: 'official' },
  ],
  lawSources: [
    { name: 'Constitution of Ireland (English)', url: 'https://www.irishstatutebook.ie/eli/cons/en/html' },
    { name: 'Marriage Act 2015', url: 'https://www.irishstatutebook.ie/eli/2015/act/35/enacted/en/html' },
    { name: 'Health (Regulation of Termination of Pregnancy) Act 2018', url: 'https://www.irishstatutebook.ie/eli/2018/act/31/enacted/en/html' },
    { name: 'Gender Recognition Act 2015', url: 'https://www.irishstatutebook.ie/eli/2015/act/25/enacted/en/html' },
    { name: 'Criminal Law (Suicide) Act 1993', url: 'https://www.irishstatutebook.ie/eli/1993/act/11/enacted/en/html' },
    { name: 'Misuse of Drugs Act 1977', url: 'https://www.irishstatutebook.ie/eli/1977/act/12/enacted/en/html' },
    { name: 'Irish Nationality and Citizenship Act 1956', url: 'https://www.irishstatutebook.ie/eli/1956/act/26/enacted/en/html' },
    { name: 'Citizens Information: abortion in Ireland', url: 'https://www.citizensinformation.ie/en/health/sexual-and-reproductive-health/abortion/' },
    { name: 'CIA World Factbook, Ireland (citizenship)', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/ei.json' },
    { name: 'Wikipedia: 34th Dáil', url: 'https://en.wikipedia.org/wiki/34th_D%C3%A1il' },
  ],
};
