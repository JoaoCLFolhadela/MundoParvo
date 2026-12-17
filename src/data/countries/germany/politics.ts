import type { Politics, Source } from '../../types';
// Portraits from Wikimedia Commons (thumbnails of the photos used on each English Wikipedia article)
import steinmeierPortrait from './portraits/steinmeier.jpg';
import merzPortrait from './portraits/merz.jpg';

const PARLIAMENT: Source = {
  name: 'Bundestag seat distribution (Nov 2026)',
  url: 'https://www.bundestagwahlumfrage.de/bundestag/sitzverteilung/',
};

export const politics: Politics = {
    system: 'Federal parliamentary republic',
    systemDefinition:
      'Power is split between the federal government and 16 states with their own parliaments and laws. The Chancellor is elected by, and answers to, parliament; the President is head of state with a mostly ceremonial role.',
    headOfState: {
      title: 'Federal President',
      name: 'Frank-Walter Steinmeier',
      since: '19 March 2017',
      portrait: steinmeierPortrait,
      portraitCredit: "The President's Office, Maldives, CC BY 4.0, via Wikimedia Commons",
      bio: 'Social Democrat (SPD) who has been President since 2017; his second and last term ends on 18 March 2027. He was Foreign Minister in 2005–2009 and 2013–2017 and Vice-Chancellor in 2007–2009.',
      wiki: 'https://en.wikipedia.org/wiki/Frank-Walter_Steinmeier',
    },
    headOfGovernment: {
      title: 'Chancellor',
      name: 'Friedrich Merz',
      party: 'CDU (CDU/CSU–SPD coalition)',
      since: '6 May 2025',
      portrait: merzPortrait,
      portraitCredit: 'Steffen Prößdorf, CC BY-SA 4.0, via Wikimedia Commons',
      bio: 'Leader of the Christian Democratic Union (CDU) since January 2022. He led the CDU/CSU group as Leader of the Opposition in the Bundestag from 2022 until becoming Chancellor in May 2025.',
      wiki: 'https://en.wikipedia.org/wiki/Friedrich_Merz',
    },
    power: {
      holders: [
        {
          name: 'Chancellor',
          role: 'Runs the country',
          detail: 'Elected by the Bundestag, sets the main lines of policy and picks the ministers. Can only be removed by a "constructive" vote of no confidence: parliament must elect a successor in the same vote, so a government cannot be toppled without a replacement ready.',
        },
        {
          name: 'Bundestag',
          role: 'Makes the laws, elects the Chancellor',
          detail: 'The directly elected parliament (630 seats). Passes laws and the budget and controls the government. Changing the Basic Law (constitution) needs two-thirds here and in the Bundesrat.',
        },
        {
          name: 'Bundesrat and the Länder',
          role: 'The states have a say',
          detail: 'The 16 state governments sit in the Bundesrat. It must approve laws that touch state powers or finances, and can delay others. The states run schools, police and most day-to-day administration.',
        },
        {
          name: 'Federal President',
          role: 'Head of state, a referee',
          detail: 'Chosen for five years (max two terms) by a Federal Convention of MPs and state delegates, not by the people. Signs laws and can refuse if they are clearly unconstitutional, proposes the Chancellor and can dissolve the Bundestag only in narrow cases.',
        },
        {
          name: 'Federal Constitutional Court',
          role: 'Guards the Basic Law',
          detail: 'In Karlsruhe. Strikes down laws that break the constitution and can ban anti-democratic parties. Its 2020 ruling on assisted suicide, for example, overturned a ban passed by the Bundestag.',
        },
      ],
      source: { name: 'Basic Law for the Federal Republic of Germany (English)', url: 'https://www.gesetze-im-internet.de/englisch_gg/' },
    },
    parliament: {
      name: 'Bundestag',
      seats: 630,
      lastElection: '23 February 2025',
      nextElection: '2029',
      source: PARLIAMENT,
      parties: [
        { short: 'CDU/CSU', spectrum: 1.5, name: 'Christian Democrats (CDU/CSU)', seats: 208, color: '#3a3a3a', ideology: 'Centre-right, Christian democratic', inGovernment: true },
        { short: 'AfD', spectrum: 3, name: 'Alternative for Germany', seats: 150, color: '#3f8fc5', ideology: 'Far-right, nationalist' },
        { short: 'SPD', spectrum: -1, name: 'Social Democratic Party', seats: 120, color: '#c4413a', ideology: 'Centre-left, social democratic', inGovernment: true },
        { short: 'Grüne', spectrum: -1.3, name: 'Alliance 90/The Greens', seats: 85, color: '#5a9a3c', ideology: 'Green, progressive' },
        { short: 'Linke', spectrum: -2.5, name: 'The Left', seats: 64, color: '#a3245e', ideology: 'Democratic socialist' },
        { short: 'SSW', spectrum: -0.5, name: 'South Schleswig Voters’ Association', seats: 1, color: '#d4a72c', ideology: 'Danish and Frisian minority' },
        { short: 'Ind.', spectrum: 2.8, name: 'Independents (ex-AfD)', seats: 2, color: '#8a8a7a', ideology: 'Non-attached, right-wing' },
      ],
    },
    ideas: [
      {
        title: 'Black–red coalition, thin majority',
        text: 'CDU/CSU and SPD hold 328 of 630 seats, just 12 above a majority. The record 2027 budget (€556 bn, with heavy borrowing for defence and infrastructure) passed 317–260 on 27 November 2026.',
      },
      {
        title: 'The far right and the "firewall"',
        text: 'The AfD is the main opposition and polls near 28%. On 8 December 2026 Ulrich Siegmund became the first AfD head of a state government (Saxony-Anhalt) in a secret ballot, with votes from outside his party.',
      },
      {
        title: 'A bruising year of state elections',
        text: 'In 2026 the AfD set records in the west (Rhineland-Palatinate) and won about 44% in Saxony-Anhalt. In September the Left came first in Berlin and the SPD narrowly held Mecklenburg-Western Pomerania; Merz called the CDU’s results a disaster.',
      },
      {
        title: 'Tougher on migration',
        text: 'The coalition scrapped 3-year fast-track citizenship, suspended family reunification for people with subsidiary protection until July 2027 and wrote the EU asylum reform (faster border procedures) into German law in 2026.',
      },
      {
        title: 'A new head of state in 2027',
        text: 'Steinmeier’s term ends in March 2027. The CDU has nominated Ilse Aigner (CSU), who would be the first woman in the post; the Federal Convention votes on 30 January 2027.',
      },
    ],
    laws: [
      { topic: 'Same-sex marriage', status: 'legal', since: '2017', summary: 'Bundestag approved "marriage for all" by 393 votes on 30 June 2017, including joint adoption; in force since October 2017.', confidence: 'official' },
      { topic: 'Abortion', status: 'restricted', since: '1995', summary: 'Formally illegal under §218 of the Criminal Code, but unpunished in the first 12 weeks after mandatory counselling and a 3-day wait. A 2024–25 bill to legalise it failed before the 2025 election.', confidence: 'official' },
      { topic: "Women's rights", status: 'legal', since: '1949', summary: 'The Basic Law (Article 3) states that men and women have equal rights and obliges the state to promote real equality.', confidence: 'official' },
      { topic: 'Gender self-identification', status: 'legal', since: '2024', summary: 'Since 1 November 2024, legal gender and first name can be changed by a declaration at the registry office (from 14 with parental consent). The coalition has agreed to evaluate the law.', confidence: 'official' },
      { topic: 'Assisted dying', status: 'restricted', since: '2020', summary: 'Constitutional Court struck down the ban on organised assisted suicide in 2020, so it is legal but unregulated; both reform bills failed in July 2023. Active euthanasia (killing on request) remains a crime.', confidence: 'official' },
      { topic: 'Drug possession', status: 'restricted', since: '2024', summary: 'Cannabis is legal for adults since 1 April 2024: carry 25 g, grow 3 plants, join non-profit growing clubs; no shops. Other drugs stay a crime, though small amounts are often not prosecuted. A 2026 evaluation fed calls from ministers for stricter cannabis rules.', confidence: 'official' },
      { topic: 'Face coverings', status: 'restricted', since: '2017', summary: 'No general burqa ban. Since 2017 civil servants, judges and soldiers may not cover their faces at work, and people must show their faces for ID checks.', confidence: 'official' },
      { topic: 'Citizenship', status: 'restricted', since: '2024', summary: 'Naturalisation after 5 years of residence, and dual citizenship allowed since 2024. The 3-year fast track for well-integrated migrants was abolished on 30 October 2025.', confidence: 'official' },
      { topic: 'Family reunification', status: 'restricted', since: '2025', summary: 'Suspended for people with subsidiary protection from 24 July 2025 to 23 July 2027. EU asylum reform enacted in 2026 adds border procedures at airports and seaports.', confidence: 'official' },
      { topic: 'Death penalty', status: 'banned', since: '1949', summary: 'Abolished by Article 102 of the Basic Law: "Capital punishment is abolished."', confidence: 'official' },
    ],
    lawSources: [
      { name: 'Basic Law (English translation)', url: 'https://www.gesetze-im-internet.de/englisch_gg/' },
      { name: 'LTO: Bundestag approves marriage for all (Jun 2017)', url: 'https://www.lto.de/recht/nachrichten/n/bundestag-stimmt-fuer-ehe-fuer-alle-homosexualitaet-heirat-konservative-klage-bverfg' },
      { name: 'Ärzteblatt: abortion reform uncertain (Feb 2025)', url: 'https://www.aerzteblatt.de/themen/schwangerschaftsabbruch/reform-von-schwangerschaftsabbruechen-bleibt-fraglich-68fb9d03-3829-42b6-bde9-0d29a282f39c' },
      { name: 'Federal Government: Self-Determination Act in force (Nov 2024)', url: 'https://www.bundesregierung.de/breg-de/service/archiv/selbstbestimmungsgesetz-2215426' },
      { name: 'Der Standard: self-determination law to be evaluated (Jan 2026)', url: 'https://www.derstandard.at/story/3000000305571/deutsche-queer-beauftragte-selbstbestimmungsgesetz-fuer-geschlechtsstatus-wird-evaluiert' },
      { name: 'Federal Constitutional Court: assisted suicide ruling (Feb 2020)', url: 'https://www.bundesverfassungsgericht.de/SharedDocs/Pressemitteilungen/EN/2020/bvg20-012.html' },
      { name: 'Ärzte Zeitung: both assisted-suicide bills fail (Jul 2023)', url: 'https://www.aerztezeitung.de/Politik/Beide-Antraege-zur-Suizidassistenz-fallen-im-Bundestag-durch-440953.html' },
      { name: 'Euronews: Germany legalises limited cannabis (Apr 2024)', url: 'https://www.euronews.com/health/2024/04/01/germany-legalises-limited-amounts-of-marijuana' },
      { name: 'Health Ministry: second cannabis evaluation (Apr 2026)', url: 'https://www.bundesgesundheitsministerium.de/ministerium/meldungen/zweite-evaluation-zur-cannabis-teillegalisierung-01-04-26' },
      { name: 'IamExpat: fast-track citizenship scrapped (Oct 2025)', url: 'https://www.iamexpat.de/expat-info/germany-news/law-scrapping-route-german-citizenship-after-3-years-comes-effect' },
      { name: 'RLI blog: family reunification suspension (Aug 2026)', url: 'https://rli.blogs.sas.ac.uk/2026/08/06/the-status-that-was-always-meant-to-bend-germanys-second-suspension-of-family-reunification/' },
      { name: 'LTO: Bundestag passes EU asylum reform law (Feb 2026)', url: 'https://www.lto.de/recht/nachrichten/n/asylrecht-verschaerfung-arbeiten-geas-eu-bundestag' },
      { name: 'Times of Israel: partial face-veil ban for public servants (Apr 2017)', url: 'https://www.timesofisrael.com/german-lawmakers-pass-burqa-ban-for-public-servants/' },
      { name: 'ZDF: Bundestag passes 2027 budget (Nov 2026)', url: 'https://zdfheute.de/politik/deutschland/haushalt-2027-beschlossen-abstimmung-bundestag-100.html' },
      { name: 'EUobserver: AfD’s Siegmund elected in Saxony-Anhalt (Dec 2026)', url: 'https://euobserver.com/254363/secret-ballot-hands-far-right-afd-party-power-in-saxony-anhalt-breaking-germanys-post-ww2-taboo/' },
      { name: 'Brookings: three state elections (Sep 2026)', url: 'https://www.brookings.edu/articles/three-state-elections-throw-german-politics-into-disarray/' },
      { name: 'Euronews: AfD record in Rhineland-Palatinate (Mar 2026)', url: 'https://euronews.com/2026/03/22/election-in-rhineland-palatinate-afd-achieves-record-result-in-western-germany' },
      { name: 'deutschland.de: Aigner nominated for Federal President (Nov 2026)', url: 'https://www.deutschland.de/en/news/aigner-nominated-for-federal-president' },
      { name: 'wahlrecht.de: 18th Federal Convention (30 Jan 2027)', url: 'https://www.wahlrecht.de/lexikon/bundesversammlung.html' },
    ],
  };
