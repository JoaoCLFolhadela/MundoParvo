import type { Politics, Source } from '../../types';
// Portraits from Wikimedia Commons
import haraldPortrait from './portraits/harald.jpg';
import storePortrait from './portraits/store.jpg';

const PARLIAMENT: Source = {
  name: 'Wikipedia: 2025 Norwegian parliamentary election (seats in the Storting, 8 September 2025)',
  url: 'https://en.wikipedia.org/wiki/2025_Norwegian_parliamentary_election',
};

export const politics: Politics = {
  system: 'Parliamentary constitutional monarchy',
  systemDefinition:
    'A hereditary king is head of state with mostly ceremonial powers; the Prime Minister and the cabinet (the Council of State) answer to the unicameral Storting, whose 169 members are elected by proportional vote every four years. Parliament cannot be dissolved early, and governments are often minorities that rely on support from other parties. Norway is in the European Economic Area and Schengen but not in the EU, which voters rejected in 1972 and 1994.',
  headOfState: {
    title: 'King of Norway',
    name: 'Harald V',
    since: '17 January 1991',
    portrait: haraldPortrait,
    portraitCredit: 'Harry Johansen / Sámediggi Sametinget, CC BY 2.0, via Wikimedia Commons',
    bio: 'Born in 1937 at Skaugum, he became king when his father Olav V died in 1991. He is the first Norwegian-born king since the 14th century. Before the throne he won Olympic sailing medals and competed in the Olympics three times. In 1968 he married Sonja Haraldsen, a commoner, after nine years of waiting for his father’s consent. Their son Crown Prince Haakon is heir apparent.',
    wiki: 'https://en.wikipedia.org/wiki/Harald_V_of_Norway',
  },
  headOfGovernment: {
    title: 'Prime Minister',
    name: 'Jonas Gahr Støre',
    party: 'Labour Party (Ap), minority government',
    since: '14 October 2021',
    portrait: storePortrait,
    portraitCredit: 'Torbjørn Kjosvold/SMK, CC BY 4.0, via Wikimedia Commons',
    bio: 'Labour leader since 2014 and Prime Minister since 2021, re-elected in September 2025 after a late surge. A wealthy former foreign minister (2012–13) and health diplomat, he leads a one-party minority cabinet that relies on the Socialist Left, Centre, Red and Green parties for votes in the Storting.',
    wiki: 'https://en.wikipedia.org/wiki/Jonas_Gahr_St%C3%B8re',
  },
  power: {
    holders: [
      {
        name: 'Prime Minister and cabinet',
        role: 'Run the country',
        detail: 'The King formally appoints the cabinet, but it needs the support, or at least the toleration, of a majority in the Storting. Minority governments are the norm, so deals with other parties decide each budget.',
      },
      {
        name: 'The Storting',
        role: 'Makes the laws, passes the budget',
        detail: 'The 169-seat parliament, elected every four years by proportional representation. It cannot be dissolved early, which gives governments stability but forces them to bargain.',
      },
      {
        name: 'Norges Bank and the wealth fund',
        role: 'Money and oil income',
        detail: 'Norges Bank sets interest rates against a 2% inflation target and manages the Government Pension Fund Global, which holds the state’s oil and gas income abroad. A fiscal rule lets the state spend about 3% of the fund’s value a year.',
      },
      {
        name: 'The King',
        role: 'Head of state, a symbol',
        detail: 'Signs laws in the Council of State and opens parliament. In practice the King acts only on the advice of ministers; the Sámi Parliament and the church are separate bodies.',
      },
      {
        name: 'Supreme Court and the courts',
        role: 'Guards the Constitution of 1814',
        detail: 'The Supreme Court (chief justice and 18 justices) can set aside laws that breach the Constitution. Judges are appointed by the King in Council on the advice of an independent board.',
      },
    ],
    source: { name: 'CIA World Factbook (final edition, Jan 2026): Norway, government', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/no.json' },
  },
  parliament: {
    name: 'Storting',
    seats: 169,
    lastElection: '8 September 2025',
    nextElection: '2029',
    source: PARLIAMENT,
    parties: [
      { short: 'Ap', spectrum: -1.2, name: 'Labour Party', seats: 53, color: '#e4003b', ideology: 'Social democratic', inGovernment: true },
      { short: 'FrP', spectrum: 2.5, name: 'Progress Party', seats: 47, color: '#1f3a8a', ideology: 'Right-wing populist, low taxes, tighter migration' },
      { short: 'H', spectrum: 1.5, name: 'Conservative Party', seats: 24, color: '#3d86c6', ideology: 'Conservative, market liberal' },
      { short: 'SV', spectrum: -2.2, name: 'Socialist Left Party', seats: 9, color: '#c8102e', ideology: 'Democratic socialist, green' },
      { short: 'Sp', spectrum: 0.2, name: 'Centre Party', seats: 9, color: '#2a8a4a', ideology: 'Agrarian, rural-interest, EU-sceptic' },
      { short: 'R', spectrum: -3, name: 'Red Party', seats: 9, color: '#9c1218', ideology: 'Socialist, far-left' },
      { short: 'MDG', spectrum: -1.8, name: 'Green Party', seats: 8, color: '#6aa84f', ideology: 'Green, environmentalist' },
      { short: 'KrF', spectrum: 0.8, name: 'Christian Democratic Party', seats: 7, color: '#f0b323', ideology: 'Christian democratic, centre' },
      { short: 'V', spectrum: 0.5, name: 'Liberal Party', seats: 3, color: '#2f9a8a', ideology: 'Social liberal, centre' },
    ],
  },
  ideas: [
    {
      title: 'A minority government by deal',
      text: 'Labour won 53 of 169 seats on 8 September 2025, the best result among parties but short of a majority. Støre rules alone and negotiates each budget with SV, Sp, R and MDG, which together with Labour hold 88 seats, a majority.',
    },
    {
      title: 'Oil, the wealth fund and the fiscal rule',
      text: 'The state spends about 3% of its sovereign wealth fund a year. The structural non-oil deficit keeps rising, at 12.6% of trend mainland GDP in the IMF’s 2026 review, and debates focus on how long this can last as oil income eventually falls.',
    },
    {
      title: 'Outside the EU, close to it',
      text: 'Norway trades in the single market through the EEA and joined Schengen, but twice voted no to EU membership. Energy exports to the continent, and security ties in NATO, grew sharply after Russia’s 2022 invasion of Ukraine.',
    },
    {
      title: 'Inflation and rates',
      text: 'Inflation fell from its peak but stays above the 2% target, expected near 3% by end-2026 according to the IMF, keeping interest rates higher than many wanted. Unemployment stays low, near 2% on the register.',
    },
    {
      title: 'Migration and the Sámi',
      text: 'Immigrants are 17.5% of residents. The government is tightening some rules, while the Sámi Parliament and Indigenous land rights, notably wind farms on reindeer land at Fosen, remain live questions.',
    },
  ],
  laws: [
    { topic: 'Same-sex marriage', status: 'legal', since: '2009', summary: 'The Marriage Act of 2009 made marriage gender-neutral, replacing registered partnerships (since 1993). Same-sex couples can adopt and the Church of Norway has allowed weddings since 2017.', confidence: 'official' },
    { topic: 'Abortion', status: 'legal', since: '1978', summary: 'On request in the early weeks since 1978; the limit was raised from 12 to 18 weeks by a change passed in 2024. After that a hospital committee decides. Not verified against the statute text, hence the estimate.', confidence: 'estimate' },
    { topic: "Women's rights", status: 'legal', since: '1913', summary: 'Women won full voting rights in 1913. Norway was among the first countries to enact quotas, with at least 40% of each sex on company boards since 2003, and has a strong record on parental leave.', confidence: 'official' },
    { topic: 'Gender self-identification', status: 'legal', since: '2016', summary: 'Since 2016 anyone over 16 can change their legal gender by declaration to the tax authority, without medical diagnosis or surgery; children from 6 with parental consent.', confidence: 'official' },
    { topic: 'Assisted dying', status: 'banned', since: '1902', summary: 'Euthanasia and assisted suicide are illegal under the Penal Code. Passive measures such as stopping treatment at a patient’s request are allowed.', confidence: 'estimate' },
    { topic: 'Drug possession', status: 'restricted', since: '2022', summary: 'Possession for personal use remains a crime. A reform to treat use as a health matter was proposed but voted down in 2022; police usually give fines or warnings for small amounts. Not verified against the current statute, hence the estimate.', confidence: 'estimate' },
    { topic: 'Face coverings', status: 'restricted', since: '2018', summary: 'Since 2018 face-covering garments are banned in kindergartens, schools and universities; there is no general ban in public.', confidence: 'official' },
    { topic: 'Citizenship', status: 'restricted', since: '2020', summary: 'Naturalisation after 8 years of residence in the last 11, with language and civics tests. Dual citizenship has been allowed since 2020.', confidence: 'official' },
    { topic: 'Family reunification', status: 'restricted', since: '2010', summary: 'Spouses and children can join a sponsor who earns enough to support them; there are income, housing and age conditions and a waiting period for refugees.', confidence: 'estimate' },
    { topic: 'Death penalty', status: 'banned', since: '1979', summary: 'Abolished in peacetime in 1902 and in law for all crimes in 1979. The last execution was in 1948, for wartime treason.', confidence: 'official' },
  ],
  lawSources: [
    { name: 'CIA World Factbook (final edition, Jan 2026): Norway, government', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/no.json' },
    { name: 'Wikipedia: LGBT rights in Norway', url: 'https://en.wikipedia.org/wiki/LGBT_rights_in_Norway' },
    { name: 'Wikipedia: Abortion in Norway', url: 'https://en.wikipedia.org/wiki/Abortion_in_Norway' },
    { name: 'Wikipedia: Euthanasia in Norway', url: 'https://en.wikipedia.org/wiki/Euthanasia_in_Norway' },
    { name: 'Wikipedia: Norwegian nationality law', url: 'https://en.wikipedia.org/wiki/Norwegian_nationality_law' },
    { name: 'IMF: Norway, staff concluding statement of the 2026 Article IV mission', url: 'https://www.imf.org/en/news/articles/2026/09/03/mcs090326-norway-staff-concluding-statement-of-the-2026-article-iv-mission' },
    { name: 'Norwegian Government: Office of the Prime Minister', url: 'https://www.regjeringen.no/en/dep/smk/id875/' },
  ],
};
