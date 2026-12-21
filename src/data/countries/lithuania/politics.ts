import type { Politics, Source } from '../../types';
// Portraits from Wikimedia Commons (credits below)
import nausedaPortrait from './portraits/nauseda.jpg';
import sinkeviciusPortrait from './portraits/sinkevicius.jpg';

const PARLIAMENT: Source = {
  name: 'Wikipedia: 2024 Lithuanian parliamentary election (seats won, 13 and 27 October 2024)',
  url: 'https://en.wikipedia.org/wiki/2024_Lithuanian_parliamentary_election',
};

const OSW_2026: Source = {
  name: 'OSW: New government in Lithuania, the third Social Democratic cabinet (15 July 2026)',
  url: 'https://www.osw.waw.pl/en/publikacje/analyses/2026-07-15/new-government-lithuania-third-social-democratic-cabinet',
};

export const politics: Politics = {
  system: 'Semi-presidential republic',
  systemDefinition:
    'A president elected directly by voters for five years (at most two terms) is head of state, leads foreign and defence policy and must approve the Prime Minister and cabinet. The Prime Minister is appointed on the Seimas’s approval and runs the government, which needs the confidence of the 141-seat parliament.',
  headOfState: {
    title: 'President',
    name: 'Gitanas Nausėda',
    since: '12 July 2019',
    portrait: nausedaPortrait,
    portraitCredit: 'FinnishGovernment, CC BY 4.0, via Wikimedia Commons',
    bio: 'Born in 1964 in Klaipėda, an economist who was chief economist of SEB bank in Vilnius before politics. He won the 2019 presidential election as an independent and was re-elected in May 2024 with about 75% in the run-off. He leads foreign and defence policy and chairs the State Defence Council.',
    wiki: 'https://en.wikipedia.org/wiki/Gitanas_Naus%C4%97da',
  },
  headOfGovernment: {
    title: 'Prime Minister',
    name: 'Mindaugas Sinkevičius',
    party: 'Social Democratic Party (LSDP)',
    since: '30 June 2026',
    portrait: sinkeviciusPortrait,
    portraitCredit: 'Saeima, CC BY-SA 4.0, via Wikimedia Commons',
    bio: 'Born in 1984, an economist from Jonava, where he was mayor in 2011–2016 and 2019–2023, and agriculture minister in 2016–2017. He became chair of the Social Democrats on 1 May 2026 and was approved by the Seimas on 30 June 2026 as the third Social Democratic prime minister of this term, after Inga Ruginienė resigned. His cabinet took office on 14 July 2026.',
    wiki: 'https://en.wikipedia.org/wiki/Mindaugas_Sinkevi%C4%8Dius',
  },
  power: {
    holders: [
      {
        name: 'Prime Minister and cabinet',
        role: 'Run the country',
        detail: 'The President nominates the Prime Minister with the Seimas’s consent and appoints the ministers on his advice. Sinkevičius’s cabinet of 14 members is a three-party majority coalition: the Social Democrats hold most ministries, Democrats “For Lithuania” energy, health and agriculture, and the Farmers and Greens with the Electoral Action of Poles justice and economy.',
      },
      {
        name: 'The Seimas',
        role: 'Makes the laws, controls the government',
        detail: 'The 141-seat parliament: 71 members are elected from single-seat districts and 70 by proportional lists, for four years. The coalition holds 75 seats. It can pass a no-confidence vote and approves the government programme, which won 72 votes in July 2026.',
      },
      {
        name: 'The President',
        role: 'Foreign policy, defence, and a check on the cabinet',
        detail: 'Directly elected, he represents Lithuania at the European Council and NATO, commands the armed forces and can veto laws. He must approve the ministers, which gave Nausėda leverage during the coalition change in June 2026.',
      },
      {
        name: 'Constitutional Court',
        role: 'Guards the Constitution',
        detail: 'Nine judges can annul laws and government acts. Its April 2025 ruling that the lack of recognition for same-sex couples is unconstitutional forced the partnership debate in parliament.',
      },
      {
        name: 'Voters by referendum',
        role: 'Direct democracy',
        detail: 'Constitutional change can need a referendum; the May 2024 vote allowed more Lithuanians to hold dual citizenship, with a large majority in favour.',
      },
    ],
    source: { name: 'Constitution of the Republic of Lithuania (English)', url: 'https://www.lrkt.lt/en/about-the-court/legal-information/the-constitution/192' },
  },
  parliament: {
    name: 'Seimas',
    seats: 141,
    lastElection: '13 and 27 October 2024',
    nextElection: 'October 2028',
    source: PARLIAMENT,
    parties: [
      { short: 'LSDP', spectrum: -1.3, name: 'Social Democratic Party of Lithuania', seats: 52, color: '#d6342c', ideology: 'Social democratic', inGovernment: true },
      { short: 'TS-LKD', spectrum: 1.5, name: 'Homeland Union – Lithuanian Christian Democrats', seats: 28, color: '#1d79b8', ideology: 'Conservative, Christian-democratic' },
      { short: 'NA', spectrum: 2.4, name: 'Dawn of Nemunas', seats: 20, color: '#2e6b3a', ideology: 'Populist, national-conservative (expelled from the coalition in 2026)' },
      { short: 'DSVL', spectrum: -0.3, name: 'Union of Democrats “For Lithuania”', seats: 14, color: '#1fa98a', ideology: 'Centre-left, social-liberal', inGovernment: true },
      { short: 'LS', spectrum: 1.1, name: 'Liberals’ Movement', seats: 12, color: '#e38b1f', ideology: 'Liberal, centre-right' },
      { short: 'LVŽS', spectrum: 0.3, name: 'Farmers and Greens Union', seats: 8, color: '#6aa84f', ideology: 'Agrarian, centrist', inGovernment: true },
      { short: 'LLRA-KŠS', spectrum: 0.8, name: 'Electoral Action of Poles – Christian Families Alliance', seats: 3, color: '#b02f4b', ideology: 'Polish-minority interests, Christian-conservative', inGovernment: true },
      { short: 'Others', spectrum: 0.2, name: 'National Alliance, Freedom and Justice, independents', seats: 4, color: '#8a8a8a', ideology: 'Small parties and independents' },
    ],
  },
  ideas: [
    {
      title: 'A new prime minister, a new coalition',
      text: 'In June 2026 the Social Democrats removed the populist Dawn of Nemunas from the ruling coalition for obstructing its work and brought in the Farmers and Greens group and the Polish minority party. Inga Ruginienė resigned and Mindaugas Sinkevičius became Prime Minister on 30 June 2026 with a 75-seat majority.',
    },
    {
      title: 'Defence above 5% of GDP',
      text: 'The programme promises defence spending above 5% of GDP, stronger air defence, a division headquarters by 2030 and the full deployment of the German brigade stationed in Lithuania by 2027. Defence is planned at about €4.8 billion in 2027 amid a large budget deficit.',
    },
    {
      title: 'A reset with China?',
      text: 'The new government wants to restore diplomatic representation with China to the level of other EU states after the 2021 Taiwanese Representative Office row. Whether it scales back Taiwan cooperation is seen as the key test, and the president and the Conservatives are wary.',
    },
    {
      title: 'Constitutional dispute over the cabinet',
      text: 'The Conservatives and Liberals argue that the programme was submitted before the president approved the ministers and plan to go to the Constitutional Court. Critics also question some ministers’ qualifications and the programme’s missing funding.',
    },
    {
      title: 'Partnership law still pending',
      text: 'Since the Constitutional Court ruled in April 2025 that same-sex couples must be recognised, courts have registered the first unions but parliament has not passed a law. Conservative MPs proposed a referendum in March 2026 to write opposite-sex marriage into the Constitution; the Justice Ministry has challenged the court route.',
    },
  ],
  laws: [
    { topic: 'Same-sex marriage', status: 'banned', since: 'Constitution 1992', summary: 'Marriage is defined in the Constitution (Article 38) and the Civil Code as between a man and a woman. Since a Constitutional Court ruling in April 2025, same-sex couples can have a partnership recognised through the courts, the first in August 2025, but no partnership law has been passed.', confidence: 'official' },
    { topic: 'Abortion', status: 'restricted', since: 'Soviet era', summary: 'Allowed on request up to 12 weeks of pregnancy and later for medical reasons or after rape. Seimas bills to ban it have repeatedly failed. Exact post-12-week limits not re-checked.', confidence: 'estimate' },
    { topic: "Women's rights", status: 'legal', since: '1998', summary: 'The Constitution guarantees equal rights for women and men (Article 29) and a 1998 Law on Equal Opportunities for Women and Men created an ombudsperson. Women have had the vote since 1918.', confidence: 'official' },
    { topic: 'Gender self-identification', status: 'restricted', since: '2016', summary: 'There is no administrative procedure and no law on legal gender change. Since a European Court of Human Rights ruling in 2007 (L. v. Lithuania) and later court cases, the change is decided case by case by a court. Current practice was not re-verified.', confidence: 'estimate' },
    { topic: 'Assisted dying', status: 'banned', since: 'Criminal Code', summary: 'Euthanasia and assisted suicide are illegal; the Seimas has rejected bills to allow them. Patients can refuse treatment.', confidence: 'estimate' },
    { topic: 'Drug possession', status: 'restricted', since: '2018', summary: 'Since 2018 possession of small amounts for personal use is an administrative offence rather than a crime; larger amounts and dealing carry prison. Cannabis is not legal for recreation.', confidence: 'estimate' },
    { topic: 'Face coverings', status: 'legal', since: 'No national ban', summary: 'There is no national ban on covering the face in public; the issue is rarely debated.', confidence: 'estimate' },
    { topic: 'Citizenship', status: 'restricted', since: '2024', summary: 'Naturalisation needs 10 years of residence and exams in Lithuanian and the Constitution. Dual citizenship was traditionally barred except for Lithuanians who left; a May 2024 referendum widened it for emigrants, citizens by birth and descendants.', confidence: 'estimate' },
    { topic: 'Family reunification', status: 'restricted', since: 'EU law', summary: 'Non-EU residents can bring spouses and minor children if they have lawful income, housing and health insurance, under EU Directive 2003/86. National tightening in 2025–26 was not checked.', confidence: 'estimate' },
    { topic: 'Death penalty', status: 'banned', since: '1998', summary: 'Abolished in 1998 after the Constitutional Court ruled it unconstitutional; the last execution was in 1995. Lithuania ratified Protocols 6 and 13 to the European Convention on Human Rights.', confidence: 'official' },
  ],
  lawSources: [
    { name: 'Wikipedia: Recognition of same-sex unions in Lithuania', url: 'https://en.wikipedia.org/wiki/Recognition_of_same-sex_unions_in_Lithuania' },
    { name: 'LRT: Justice Ministry challenges ruling ordering same-sex partnership recognition (Apr 2026)', url: 'https://www.lrt.lt/en/news-in-english/19/2906202/justice-ministry-challenges-ruling-ordering-same-sex-partnership-recognition' },
    { name: 'Wikipedia: Abortion in Lithuania', url: 'https://en.wikipedia.org/wiki/Abortion_in_Lithuania' },
    { name: 'Wikipedia: Capital punishment in Lithuania', url: 'https://en.wikipedia.org/wiki/Capital_punishment_in_Lithuania' },
    { name: 'Wikipedia: LGBTQ rights in Lithuania (gender recognition)', url: 'https://en.wikipedia.org/wiki/LGBTQ_rights_in_Lithuania' },
    { name: 'Wikipedia: Lithuanian nationality law', url: 'https://en.wikipedia.org/wiki/Lithuanian_nationality_law' },
    { name: 'Wikipedia: Drug policy in Lithuania', url: 'https://en.wikipedia.org/wiki/Drug_policy_of_Lithuania' },
    OSW_2026,
    { name: 'LRT: Lithuania plans €4.8 billion for defence in 2027', url: 'https://www.lrt.lt/en/news-in-english/19/3076225/lithuania-plans-eur4-8-billion-for-defence-in-2027-substantial-budget-deficit' },
    { name: 'Euronews: Lithuania’s parliament approves Sinkevičius as prime minister (30 Jun 2026)', url: 'https://www.euronews.com/my-europe/2026/06/30/lithuanias-parliament-approves-sinkevicius-as-prime-minister' },
  ],
};
