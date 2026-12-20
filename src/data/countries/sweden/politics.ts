import type { Politics, Source } from '../../types';
// Portraits from Wikimedia Commons (the photos used on each English Wikipedia article)
import kingPortrait from './portraits/carl-xvi-gustaf.jpg';
import kristerssonPortrait from './portraits/kristersson.jpg';

const PARLIAMENT: Source = {
  name: 'Riksdag: The new Riksdag after the elections (seats, 13 September 2026)',
  url: 'https://www.riksdagen.se/en/news/articles/2026/sep/19/the-new-riksdag-after-the-elections_cmsad780a37-f1ae-4d47-a4a7-b6ea2a69a21een/',
};

export const politics: Politics = {
  system: 'Parliamentary constitutional monarchy',
  systemDefinition:
    'A hereditary king is head of state but, since the 1974 Instrument of Government, has only ceremonial duties; the Prime Minister and cabinet answer to the elected Riksdag, which can dismiss them in a no-confidence vote. Sweden is a unitary state with strong local power: 21 regions run health care and 290 municipalities run schools, care for the old and much else. Minority governments are common.',
  headOfState: {
    title: 'King of Sweden',
    name: 'Carl XVI Gustaf',
    since: '15 September 1973',
    portrait: kingPortrait,
    portraitCredit: 'Lula Oficial, CC BY-SA 4.0, via Wikimedia Commons',
    bio: 'Born in 1946, he became king at 27 after the death of his grandfather Gustaf VI Adolf. He married Silvia Sommerlath in 1976; their eldest child, Crown Princess Victoria, is heir apparent. Since the constitution of 1974 he has no political power and opens the Riksdag each year, receives foreign ambassadors and presides over the Nobel festivities.',
    wiki: 'https://en.wikipedia.org/wiki/Carl_XVI_Gustaf',
  },
  headOfGovernment: {
    title: 'Prime Minister',
    name: 'Ulf Kristersson',
    party: 'Moderate Party (with Centre, Christian Democrats and Liberals)',
    since: '18 October 2022 (re-elected 30 November 2026)',
    portrait: kristerssonPortrait,
    portraitCredit: 'Lowe Lilliehorn, CC BY 4.0, via Wikimedia Commons',
    bio: 'Leader of the Moderate Party since 2017 and Prime Minister since October 2022. After the September 2026 election the centre-left bloc won more seats but could not form a government; on 30 November 2026 the Riksdag re-elected him with 127 votes for, 158 against and 63 abstentions, heading a four-party minority government. Under him Sweden joined NATO in 2024.',
    wiki: 'https://en.wikipedia.org/wiki/Ulf_Kristersson',
  },
  power: {
    holders: [
      {
        name: 'Prime Minister and cabinet',
        role: 'Run the country',
        detail: 'The Speaker proposes a Prime Minister and the Riksdag votes; a candidate is chosen unless a majority (175 of 349) votes against. Ministers decide collectively, and government agencies are legally independent of individual ministers.',
      },
      {
        name: 'The Riksdag',
        role: 'Makes the laws, controls the government',
        detail: 'A single chamber of 349 seats, elected every four years by proportional vote with a 4% threshold. It holds the budget and can topple ministers through a no-confidence vote.',
      },
      {
        name: 'The Speaker',
        role: 'Chooses who may govern',
        detail: 'After each election the Speaker consults the party leaders and nominates a Prime Minister, a role that was key in 2026 when talks stalled for almost three months.',
      },
      {
        name: 'Regions and municipalities',
        role: 'Much of the welfare state is run locally',
        detail: 'Municipalities run schools and elderly care and regions run health care; both levy their own income tax and are elected on the same day as the Riksdag.',
      },
      {
        name: 'The King',
        role: 'Head of state, ceremony only',
        detail: 'Represents Sweden abroad and at state occasions but takes no part in government formation; the Speaker leads it.',
      },
    ],
    source: { name: 'Riksdag: The Instrument of Government', url: 'https://www.riksdagen.se/en/how-the-riksdag-works/democracy/the-constitution/' },
  },
  parliament: {
    name: 'Riksdag',
    seats: 349,
    lastElection: '13 September 2026',
    nextElection: '2030',
    source: PARLIAMENT,
    parties: [
      { short: 'S', spectrum: -1.2, name: 'Social Democratic Party', seats: 99, color: '#e8112d', ideology: 'Social democratic' },
      { short: 'M', spectrum: 1.5, name: 'Moderate Party', seats: 70, color: '#52bdec', ideology: 'Liberal-conservative', inGovernment: true },
      { short: 'SD', spectrum: 2.6, name: 'Sweden Democrats', seats: 62, color: '#d4b800', ideology: 'Right-wing populist, nationalist' },
      { short: 'V', spectrum: -2.7, name: 'Left Party', seats: 30, color: '#af0000', ideology: 'Democratic socialist' },
      { short: 'C', spectrum: 0.2, name: 'Centre Party', seats: 25, color: '#009933', ideology: 'Centrist, agrarian liberal', inGovernment: true },
      { short: 'KD', spectrum: 1.2, name: 'Christian Democrats', seats: 22, color: '#005ea1', ideology: 'Christian-democratic, conservative', inGovernment: true },
      { short: 'MP', spectrum: -1.9, name: 'Green Party', seats: 22, color: '#83cf39', ideology: 'Green' },
      { short: 'L', spectrum: 0.8, name: 'Liberal Party', seats: 19, color: '#006ab3', ideology: 'Social liberal', inGovernment: true },
    ],
  },
  ideas: [
    {
      title: 'A new minority government without the Sweden Democrats',
      text: 'The September 2026 election split the Riksdag into 176 seats for the centre-left (S, V, C, MP) and 173 for the right (M, SD, KD, L). When the Centre Party joined Ulf Kristersson on 29 November, his Moderates, Centre, Christian Democrats and Liberals formed a minority government of 136 seats. It needs the Sweden Democrats, who backed the previous government, or others to pass laws.',
    },
    {
      title: 'Closing the door on citizenship',
      text: 'Since 6 June 2026 adults need eight years of residence instead of five, must prove knowledge of Swedish and Swedish society, and need income of three income base amounts a year. Refugees need seven years.',
    },
    {
      title: 'Tougher family immigration',
      text: 'From 1 October 2026 the income requirement for family reunification rises, temporary permit holders must have lived in Sweden for two years before relatives can join, and young adults can extend permits only in narrow cases.',
    },
    {
      title: 'NATO member',
      text: 'Sweden ended two centuries of non-alignment and joined NATO on 7 March 2024, after Finland, and has since raised defence spending and sent troops to the alliance’s eastern flank.',
    },
    {
      title: 'Gang violence and crime',
      text: 'Shootings and bombings between criminal networks pushed crime to the top of the 2022 and 2026 campaigns; governments have raised sentences, widened police powers and expanded stop-and-search zones.',
    },
  ],
  laws: [
    { topic: 'Same-sex marriage', status: 'legal', since: '2009', summary: 'Gender-neutral marriage has been legal since 1 May 2009. Registered partnership began in 1995 and adoption by same-sex couples was allowed in 2003.', confidence: 'official' },
    { topic: 'Abortion', status: 'legal', since: '1975', summary: 'On request until the end of week 18, with no counselling required. After that the National Board of Health and Welfare must give permission, and only for special reasons until the foetus is viable (around week 22).', confidence: 'official' },
    { topic: "Women's rights", status: 'legal', since: '1921', summary: 'Women won the vote in 1919–1921 and equality is a stated goal of the Instrument of Government. Parental leave of 480 days is shared between parents, and the Discrimination Act bans sex discrimination at work.', confidence: 'official' },
    { topic: 'Gender self-identification', status: 'legal', since: '2025', summary: 'Since 1 July 2025 adults change their legal gender by applying to the Legal, Financial and Administrative Services Agency, with no surgery or psychiatric diagnosis. Minors need their guardians’ consent and a medical certificate. Sweden was the first country to allow legal gender change, in 1972.', confidence: 'official' },
    { topic: 'Assisted dying', status: 'banned', since: '1970s', summary: 'Euthanasia and assisted suicide are illegal for doctors. Patients may refuse or stop treatment and receive palliative sedation, a form of passive euthanasia that is lawful.', confidence: 'estimate' },
    { topic: 'Drug possession', status: 'banned', since: '1988', summary: 'Possession and use of illegal drugs, cannabis included, are crimes, punishable by fines or up to six months in prison. Use has been punishable since 1988 and Sweden pursues a strict "vision zero" drug policy.', confidence: 'official' },
    { topic: 'Face coverings', status: 'legal', summary: 'There is no national ban on the burqa or niqab. Schools and workplaces can set dress rules and the police can order covered faces removed at some demonstrations.', confidence: 'estimate' },
    { topic: 'Citizenship', status: 'restricted', since: '2026', summary: 'From 6 June 2026: eight years of residence for adults (7 for refugees, partners of citizens and under-21s, 2 for Nordic citizens), tests in Swedish and Swedish society for ages 16 to 66, and income of at least three income base amounts a year. Dual nationality has been allowed since 2001.', confidence: 'official' },
    { topic: 'Family reunification', status: 'restricted', since: '2026', summary: 'From 1 October 2026 the maintenance (income) requirement is higher, applies on extension, and a resident on a temporary permit must have lived in Sweden two years before relatives can join. Refugees whose relationship began before arrival are exempt in many cases.', confidence: 'official' },
    { topic: 'Death penalty', status: 'banned', since: '1973', summary: 'The last execution was in 1910. Abolished for peacetime crimes in 1921 and for wartime crimes in 1973; since 2010 the Instrument of Government forbids it outright.', confidence: 'official' },
  ],
  lawSources: [
    { name: 'Riksdag: The Instrument of Government', url: 'https://www.riksdagen.se/en/how-the-riksdag-works/democracy/the-constitution/' },
    { name: 'Euronews: Swedish lawmakers elect Ulf Kristersson to second term (30 Nov 2026)', url: 'https://www.euronews.com/2026/11/30/swedish-lawmakers-elect-ulf-kristersson-to-second-term-as-prime-minister' },
    { name: 'Swedish Migration Agency: New rules for Swedish citizenship from 6 June 2026', url: 'https://www.migrationsverket.se/en/news/2026-05-06-new-rules-for-swedish-citizenship-from-6-june-2026.html' },
    { name: 'Swedish Migration Agency: New rules for immigration due to family ties from 1 October 2026', url: 'https://www.migrationsverket.se/nyheter/news-archive/2026-09-10-new-rules-for-immigration-due-to-family-ties-from-1-october.html' },
    { name: 'Wikipedia: LGBT rights in Sweden', url: 'https://en.wikipedia.org/wiki/LGBT_rights_in_Sweden' },
    { name: 'Wikipedia: Abortion in Sweden', url: 'https://en.wikipedia.org/wiki/Abortion_in_Sweden' },
    { name: 'Wikipedia: Euthanasia in Sweden', url: 'https://en.wikipedia.org/wiki/Euthanasia' },
    { name: 'Wikipedia: Drug policy of Sweden', url: 'https://en.wikipedia.org/wiki/Drug_policy_of_Sweden' },
    { name: 'Wikipedia: Capital punishment in Sweden', url: 'https://en.wikipedia.org/wiki/Capital_punishment_in_Sweden' },
    { name: 'Swedish National Debt Office: Sweden’s credit ratings', url: 'https://www.riksgalden.se/en/our-operations/central-government-borrowing/sweden-as-an-issuer/rating/' },
  ],
};
